<?php
/**
 * Eklenti güncelleme sunucusu: sürüm yükleme/yayın (yönetim), POST /v1/update-check, GET /v1/download.
 *
 * Lisans kuralları Validator::checkLicense'tan gelir (kopya yok). Zip ASLA çıkarılmaz/çalıştırılmaz:
 * yalnız merkezi dizin okunur ve ana dosyanın ilk 8 KB'ı başlık için okunur.
 * api_key ve indirme belirteci hiçbir kayda/loga yazılmaz.
 */
declare(strict_types=1);

namespace QRLicense\Update;

use PDO;
use QRLicense\License\Validator;
use ZipArchive;

final class Releases
{
	public const SLUG = 'qr-menu-suite';

	public const TOKEN_TTL = 900;

	public const DOWNLOAD_IP_MAX = 20;

	public const DOWNLOAD_LICENSE_MAX = 10;

	public const DEFAULT_MAX_BYTES = 26214400;

	private const MAX_ENTRIES = 5000;

	private const SEMVER = '/^(0|[1-9][0-9]{0,4})\.(0|[1-9][0-9]{0,4})\.(0|[1-9][0-9]{0,4})(?:-[0-9A-Za-z.-]{1,20})?$/';

	private const WPVER = '/^[0-9]{1,2}(?:\.[0-9]{1,3}){0,2}$/';

	private PDO $pdo;

	private Validator $validator;

	private string $tokenKey;

	private string $baseUrl;

	private string $storageDir;

	private int $maxBytes;

	public function __construct(PDO $pdo, Validator $validator, string $tokenKey, string $baseUrl, string $storageDir, int $maxBytes = self::DEFAULT_MAX_BYTES)
	{
		$this->pdo = $pdo;
		$this->validator = $validator;
		$this->tokenKey = self::parseKey($tokenKey);
		$this->baseUrl = rtrim($baseUrl, '/');
		$this->storageDir = rtrim($storageDir, '/');
		$this->maxBytes = $maxBytes > 0 ? $maxBytes : self::DEFAULT_MAX_BYTES;
	}

	/** base64 ya da hex, en az 32 bayt; değilse '' (güncelleme uçları kapalı kalır). */
	private static function parseKey(string $value): string
	{
		$value = trim($value);
		if (preg_match('/^[a-fA-F0-9]{64,}$/', $value) === 1) {
			$raw = hex2bin($value);
			return $raw !== false ? $raw : '';
		}
		$raw = base64_decode($value, true);

		return $raw !== false && strlen($raw) >= 32 ? $raw : '';
	}

	public function enabled(): bool
	{
		return $this->tokenKey !== '';
	}

	/* ================================================================ istemci */

	/**
	 * @param array<string, mixed> $payload
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	public function updateCheck(array $payload, string $ip): array
	{
		if (!$this->enabled()) {
			return self::json(404, array('status' => 'not_found'));
		}
		foreach (array('version', 'php', 'wp') as $k) {
			if (isset($payload[$k]) && (!is_string($payload[$k]) || strlen($payload[$k]) > 32)) {
				return self::json(400, array('status' => 'error', 'error' => 'missing_field'));
			}
		}
		$version = isset($payload['version']) ? trim((string) $payload['version']) : '';
		$php = isset($payload['php']) ? trim((string) $payload['php']) : '';
		$domain = (string) $payload['domain'];

		$license = null;
		$result = $this->validator->checkLicense((string) $payload['api_key'], $domain, $version, $ip, 'update', $license);
		$status = (string) ($result['body']['status'] ?? '');
		if ($result['status'] === 429 || !in_array($status, array('active', 'inactive', 'expired', 'domain_mismatch', 'invalid'), true)) {
			return $result;
		}

		$now = $this->validator->now();
		$exp = $now->getTimestamp() + self::TOKEN_TTL;
		$signedDomain = Validator::normalizeDomain($domain);
		if ($status !== 'active' || $license === null) {
			return $this->signed($result['status'], array('status' => $status), $signedDomain, $exp);
		}

		$this->pdo->prepare('UPDATE licenses SET last_update_check_at = :t WHERE id = :id')
			->execute(array('t' => $now->format('Y-m-d H:i:s'), 'id' => $license['id']));

		$current = preg_match(self::SEMVER, $version) === 1 ? $version : '0.0.0';
		$blocked = null;
		$offer = null;
		foreach ($this->published() as $row) {
			if (version_compare($row['version'], $current, '<=')) {
				break;
			}
			if ($row['requires_php'] !== '' && $php !== '' && version_compare($php, $row['requires_php'], '<')) {
				$blocked = $blocked ?? $row;
				continue;
			}
			$offer = $row;
			break;
		}

		if ($offer === null) {
			$body = array('status' => 'active', 'guncel' => true);
			if ($blocked !== null) {
				$body['neden'] = 'php_yetersiz';
				$body['requires_php'] = $blocked['requires_php'];
				$body['engellenen_surum'] = $blocked['version'];
			}

			return $this->signed(200, $body, $signedDomain, $exp);
		}

		$token = $this->makeToken((int) $offer['id'], $signedDomain, $license['id'], $exp);

		return $this->signed(200, array(
			'status' => 'active',
			'guncel' => false,
			'version' => $offer['version'],
			'changelog' => $offer['changelog'],
			'requires_php' => $offer['requires_php'],
			'requires_wp' => $offer['requires_wp'],
			'tested_wp' => $offer['tested_wp'],
			'sha256' => $offer['sha256'],
			'size' => (int) $offer['size'],
			'package_url' => $this->baseUrl . '/v1/download?t=' . $token,
		), $signedDomain, $exp);
	}

	/**
	 * İmzalanan mesaj (eklenti aynısını kurar):
	 * qrmsu1\n status \n domain \n guncel(1|0) \n version \n sha256 \n size \n package_url \n
	 * requires_php \n requires_wp \n tested_wp \n sha256(changelog) \n neden \n expires_at
	 *
	 * @param array<string, mixed> $b
	 */
	public static function signedMessage(array $b): string
	{
		$s = static function (string $k) use ($b): string {
			return isset($b[$k]) && (is_string($b[$k]) || is_int($b[$k])) ? (string) $b[$k] : '';
		};

		return implode("\n", array(
			'qrmsu1',
			$s('status'),
			$s('domain'),
			!empty($b['guncel']) ? '1' : '0',
			$s('version'),
			$s('sha256'),
			$s('size'),
			$s('package_url'),
			$s('requires_php'),
			$s('requires_wp'),
			$s('tested_wp'),
			hash('sha256', $s('changelog')),
			$s('neden'),
			$s('expires_at'),
		));
	}

	/**
	 * @param array<string, mixed> $body
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	private function signed(int $http, array $body, string $domain, int $exp): array
	{
		$body['domain'] = $domain;
		$body['expires_at'] = $exp;
		$sig = $this->validator->signDetached(self::signedMessage($body));
		if ($sig !== null) {
			$body['sig'] = $sig;
		}

		return self::json($http, $body);
	}

	/**
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>,file?:string}
	 */
	public function download(string $token, string $ip): array
	{
		$deny = self::json(404, array('status' => 'not_found'));
		if (!$this->enabled()) {
			return $deny;
		}
		$limit = $this->validator->hit('dl-ip:' . hash('sha256', $ip !== '' ? $ip : 'unknown'), self::DOWNLOAD_IP_MAX, 3600);
		if (!$limit['allowed']) {
			return self::json(429, array('status' => 'rate_limited'), array('Retry-After' => (string) $limit['retry_after']));
		}

		$claims = $this->readToken($token);
		if ($claims === null || $claims['e'] < $this->validator->now()->getTimestamp()) {
			return $deny;
		}
		if (!$this->validator->licenseUsable($claims['l'], $claims['d'])) {
			return $deny;
		}
		$statement = $this->pdo->prepare('SELECT id, version, sha256, size, file_path FROM plugin_releases WHERE id = :id AND slug = :slug AND status = \'yayinda\'');
		$statement->execute(array('id' => $claims['r'], 'slug' => self::SLUG));
		$row = $statement->fetch();
		if (!is_array($row)) {
			return $deny;
		}
		$path = $this->storageDir . '/' . basename((string) $row['file_path']);
		if ($this->storageDir === '' || !is_file($path) || filesize($path) !== (int) $row['size']) {
			return $deny;
		}

		$limit = $this->validator->hit('dl-lic:' . $claims['l'], self::DOWNLOAD_LICENSE_MAX, 3600);
		if (!$limit['allowed']) {
			return self::json(429, array('status' => 'rate_limited'), array('Retry-After' => (string) $limit['retry_after']));
		}

		$this->audit($claims['l'], 'sistem', 'eklenti_indirildi', 'v' . $row['version'] . ' ip:' . substr(hash_hmac('sha256', $ip, $this->tokenKey), 0, 12));

		return array(
			'status' => 200,
			'body' => '',
			'headers' => array(
				'Content-Type' => 'application/zip',
				'Content-Length' => (string) (int) $row['size'],
				'Content-Disposition' => 'attachment; filename="' . self::SLUG . '-' . $row['version'] . '.zip"',
				'Cache-Control' => 'no-store',
				'X-Content-SHA256' => (string) $row['sha256'],
			),
			'file' => $path,
		);
	}

	public function makeToken(int $releaseId, string $domain, int $licenseId, int $exp): string
	{
		$payload = self::b64(json_encode(array('r' => $releaseId, 'd' => $domain, 'l' => $licenseId, 'e' => $exp), JSON_UNESCAPED_SLASHES) ?: '');

		return $payload . '.' . self::b64(hash_hmac('sha256', 'qrmsdl1.' . $payload, $this->tokenKey, true));
	}

	/**
	 * @return array{r:int,d:string,l:int,e:int}|null
	 */
	private function readToken(string $token): ?array
	{
		if (strlen($token) > 512 || preg_match('/^([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]{43})$/', $token, $m) !== 1) {
			return null;
		}
		$expected = self::b64(hash_hmac('sha256', 'qrmsdl1.' . $m[1], $this->tokenKey, true));
		if (!hash_equals($expected, $m[2])) {
			return null;
		}
		$json = base64_decode(strtr($m[1], '-_', '+/'), true);
		$c = is_string($json) ? json_decode($json, true) : null;
		if (!is_array($c) || !is_int($c['r'] ?? null) || !is_int($c['l'] ?? null) || !is_int($c['e'] ?? null) || !is_string($c['d'] ?? null) || $c['d'] === '') {
			return null;
		}

		return array('r' => $c['r'], 'd' => $c['d'], 'l' => $c['l'], 'e' => $c['e']);
	}

	private static function b64(string $raw): string
	{
		return rtrim(strtr(base64_encode($raw), '+/', '-_'), '=');
	}

	/**
	 * Yayındaki sürümler, büyükten küçüğe.
	 *
	 * @return list<array<string, mixed>>
	 */
	private function published(): array
	{
		$statement = $this->pdo->prepare('SELECT id, version, sha256, size, changelog, requires_php, requires_wp, tested_wp FROM plugin_releases WHERE slug = :slug AND status = \'yayinda\'');
		$statement->execute(array('slug' => self::SLUG));
		$rows = array();
		foreach ($statement->fetchAll() as $r) {
			foreach (array('changelog', 'requires_php', 'requires_wp', 'tested_wp') as $k) {
				$r[$k] = (string) ($r[$k] ?? '');
			}
			$rows[] = $r;
		}
		usort($rows, static function (array $a, array $b): int {
			return version_compare((string) $b['version'], (string) $a['version']);
		});

		return $rows;
	}

	/* ================================================================ yönetim */

	/**
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	public function listReleases(): array
	{
		$statement = $this->pdo->prepare('SELECT id, version, sha256, size, changelog, requires_php, requires_wp, tested_wp, status, created_at, published_at FROM plugin_releases WHERE slug = :slug');
		$statement->execute(array('slug' => self::SLUG));
		$rows = $statement->fetchAll();
		usort($rows, static function (array $a, array $b): int {
			return version_compare((string) $b['version'], (string) $a['version']);
		});
		foreach ($rows as &$r) {
			$r['id'] = (int) $r['id'];
			$r['size'] = (int) $r['size'];
		}

		$log = $this->pdo->query(
			"SELECT occurred_at, actor, action, detail FROM audit_events
			 WHERE license_id IS NULL AND action IN ('surum_yuklendi','surum_yayinlandi','surum_geri_cekildi')
			 ORDER BY id DESC LIMIT 20"
		);
		$events = $log !== false ? $log->fetchAll() : array();

		return self::json(200, array('status' => 'ok', 'releases' => $rows, 'events' => $events, 'max_bytes' => $this->maxBytes, 'enabled' => $this->enabled()));
	}

	/**
	 * @param array<string, mixed> $file $_FILES girdisi
	 * @param array<string, mixed> $post
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	public function upload(array $file, array $post, string $actor): array
	{
		$version = isset($post['version']) && is_string($post['version']) ? trim($post['version']) : '';
		$changelog = isset($post['changelog']) && is_string($post['changelog']) ? str_replace("\r\n", "\n", trim($post['changelog'])) : '';
		$meta = array();
		$bad = array();
		if (preg_match(self::SEMVER, $version) !== 1) {
			$bad[] = 'version';
		}
		if (strlen($changelog) > 20000 || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $changelog) === 1 || !mb_check_encoding($changelog, 'UTF-8')) {
			$bad[] = 'changelog';
		}
		foreach (array('requires_php', 'requires_wp', 'tested_wp') as $k) {
			$v = isset($post[$k]) && is_string($post[$k]) ? trim($post[$k]) : '';
			if ($v !== '' && preg_match(self::WPVER, $v) !== 1) {
				$bad[] = $k;
			}
			$meta[$k] = $v;
		}
		if ($bad !== array()) {
			return self::json(422, array('status' => 'error', 'error' => 'invalid_field', 'fields' => $bad));
		}

		$tmp = isset($file['tmp_name']) && is_string($file['tmp_name']) ? $file['tmp_name'] : '';
		if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_INI_SIZE || ($file['error'] ?? 0) === UPLOAD_ERR_FORM_SIZE) {
			return self::json(422, array('status' => 'error', 'error' => 'file_too_large'));
		}
		if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK || $tmp === '' || (!is_uploaded_file($tmp) && !defined('QR_TESTING'))) {
			return self::json(400, array('status' => 'error', 'error' => 'upload_failed'));
		}
		$name = isset($file['name']) && is_string($file['name']) ? $file['name'] : '';
		if (strtolower(pathinfo($name, PATHINFO_EXTENSION)) !== 'zip') {
			return self::json(422, array('status' => 'error', 'error' => 'not_zip'));
		}
		$size = filesize($tmp);
		if ($size === false || $size <= 0 || $size > $this->maxBytes) {
			return self::json(422, array('status' => 'error', 'error' => 'file_too_large'));
		}
		$check = self::inspectZip($tmp, $version);
		if ($check !== null) {
			return self::json(422, array('status' => 'error', 'error' => $check));
		}

		$exists = $this->pdo->prepare('SELECT 1 FROM plugin_releases WHERE slug = :s AND version = :v');
		$exists->execute(array('s' => self::SLUG, 'v' => $version));
		if ($exists->fetchColumn() !== false) {
			return self::json(409, array('status' => 'error', 'error' => 'version_exists'));
		}

		if (!$this->storageReady()) {
			return self::json(500, array('status' => 'error', 'error' => 'storage_unavailable'));
		}
		$stored = bin2hex(random_bytes(16)) . '.zip';
		$dest = $this->storageDir . '/' . $stored;
		$moved = defined('QR_TESTING') && !is_uploaded_file($tmp) ? copy($tmp, $dest) : move_uploaded_file($tmp, $dest);
		if (!$moved) {
			return self::json(500, array('status' => 'error', 'error' => 'storage_unavailable'));
		}
		@chmod($dest, 0600);
		$sha = hash_file('sha256', $dest);
		$now = $this->validator->now()->format('Y-m-d H:i:s');

		try {
			$this->pdo->prepare(
				'INSERT INTO plugin_releases (slug, version, sha256, size, file_path, changelog, requires_php, requires_wp, tested_wp, status, created_at)
				 VALUES (:slug, :version, :sha, :size, :path, :changelog, :rphp, :rwp, :twp, \'taslak\', :now)'
			)->execute(array(
				'slug' => self::SLUG, 'version' => $version, 'sha' => $sha, 'size' => $size, 'path' => $stored,
				'changelog' => $changelog, 'rphp' => $meta['requires_php'], 'rwp' => $meta['requires_wp'], 'twp' => $meta['tested_wp'], 'now' => $now,
			));
		} catch (\PDOException $e) {
			@unlink($dest);
			throw $e;
		}
		$id = (int) $this->pdo->lastInsertId();
		$this->audit(null, $actor, 'surum_yuklendi', 'v' . $version . ' sha256:' . substr((string) $sha, 0, 16));

		return self::json(201, array('status' => 'ok', 'release' => array('id' => $id, 'version' => $version, 'sha256' => $sha, 'size' => $size, 'status' => 'taslak')));
	}

	/**
	 * taslak → yayinda (publish), taslak|yayinda → geri_cekildi (withdraw). Geri çekilen geri dönmez.
	 *
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	public function transition(int $id, string $action, string $actor): array
	{
		$statement = $this->pdo->prepare('SELECT version, status FROM plugin_releases WHERE id = :id AND slug = :slug');
		$statement->execute(array('id' => $id, 'slug' => self::SLUG));
		$row = $statement->fetch();
		if (!is_array($row)) {
			return self::json(404, array('status' => 'error', 'error' => 'not_found'));
		}
		$from = (string) $row['status'];
		$to = $action === 'publish' ? 'yayinda' : 'geri_cekildi';
		$allowed = $action === 'publish' ? $from === 'taslak' : ($from === 'taslak' || $from === 'yayinda');
		if (!$allowed) {
			return self::json(409, array('status' => 'error', 'error' => 'invalid_transition'));
		}
		$now = $this->validator->now()->format('Y-m-d H:i:s');
		$update = $this->pdo->prepare('UPDATE plugin_releases SET status = :to, published_at = CASE WHEN :to2 = \'yayinda\' THEN :now ELSE published_at END WHERE id = :id AND status = :from');
		$update->execute(array('to' => $to, 'to2' => $to, 'now' => $now, 'id' => $id, 'from' => $from));
		if ($update->rowCount() !== 1) {
			return self::json(409, array('status' => 'error', 'error' => 'invalid_transition'));
		}
		$this->audit(null, $actor, $to === 'yayinda' ? 'surum_yayinlandi' : 'surum_geri_cekildi', 'v' . $row['version']);

		return self::json(200, array('status' => 'ok', 'release' => array('id' => $id, 'status' => $to)));
	}

	/**
	 * Zip'i çıkarmadan doğrular. null = geçerli, aksi halde hata kodu.
	 */
	public static function inspectZip(string $path, string $version): ?string
	{
		if (!class_exists(ZipArchive::class)) {
			return 'zip_unsupported';
		}
		$fh = fopen($path, 'rb');
		$magic = $fh !== false ? fread($fh, 4) : '';
		if ($fh !== false) {
			fclose($fh);
		}
		if ($magic !== "PK\x03\x04") {
			return 'not_zip';
		}
		$zip = new ZipArchive();
		if ($zip->open($path, ZipArchive::RDONLY | ZipArchive::CHECKCONS) !== true) {
			return 'not_zip';
		}
		try {
			$count = $zip->numFiles;
			if ($count < 1 || $count > self::MAX_ENTRIES) {
				return 'zip_entries';
			}
			$root = self::SLUG . '/';
			$main = $root . self::SLUG . '.php';
			$hasMain = false;
			for ($i = 0; $i < $count; $i++) {
				$name = $zip->getNameIndex($i, ZipArchive::FL_UNCHANGED);
				if (!is_string($name) || $name === '' || strlen($name) > 400) {
					return 'zip_unsafe_path';
				}
				if (strpbrk($name, "\\\0:") !== false || $name[0] === '/' || preg_match('#(^|/)\.\.?(/|$)#', $name) === 1 || preg_match('#//#', $name) === 1 || preg_match('/[\x00-\x1F\x7F]/', $name) === 1) {
					return 'zip_unsafe_path';
				}
				$opsys = 0;
				$attr = 0;
				if ($zip->getExternalAttributesIndex($i, $opsys, $attr) && $opsys === ZipArchive::OPSYS_UNIX && ((($attr >> 16) & 0170000) === 0120000)) {
					return 'zip_symlink';
				}
				if (!str_starts_with($name, $root)) {
					return 'zip_root';
				}
				if ($name === $main) {
					$hasMain = true;
				}
			}
			if (!$hasMain) {
				return 'zip_main_missing';
			}
			$head = $zip->getFromName($main, 8192);
			if (!is_string($head) || preg_match('/^(?:[ \t]*<\?php)?[ \t\/*#@]*Plugin Name:/mi', $head) !== 1 || preg_match('/^(?:[ \t]*<\?php)?[ \t\/*#@]*Version:[ \t]*([^\r\n]+)/mi', $head, $m) !== 1) {
				return 'zip_header';
			}
			// WP _cleanup_header_comment ile aynı: satır sonundaki yorum kapanışı veya PHP kapanış etiketi atılır.
			if (trim(preg_replace('/\s*(?:\*\/|\?>).*/', '', $m[1]) ?? '') !== $version) {
				return 'version_mismatch';
			}

			return null;
		} finally {
			$zip->close();
		}
	}

	private function storageReady(): bool
	{
		if ($this->storageDir === '') {
			return false;
		}
		if (!is_dir($this->storageDir) && !@mkdir($this->storageDir, 0700, true) && !is_dir($this->storageDir)) {
			return false;
		}

		return is_writable($this->storageDir);
	}

	private function audit(?int $licenseId, string $actor, string $action, string $detail): void
	{
		$this->pdo->prepare(
			'INSERT INTO audit_events (license_id, occurred_at, actor, action, detail) VALUES (:l, :t, :a, :x, :d)'
		)->execute(array(
			'l' => $licenseId,
			't' => $this->validator->now()->format('Y-m-d H:i:s'),
			'a' => substr($actor, 0, 64),
			'x' => $action,
			'd' => substr(preg_replace('/[\x00-\x1F\x7F]/', '', $detail) ?? '', 0, 255),
		));
	}

	/**
	 * @param array<string, mixed> $body
	 * @param array<string, string> $headers
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	private static function json(int $status, array $body, array $headers = array()): array
	{
		$headers['Cache-Control'] = 'no-store';

		return array('status' => $status, 'body' => $body, 'headers' => $headers);
	}

	/**
	 * Depolama dizini belge kökünün dışında mı? İçindeyse yapılandırma kullanılmaz (yükleme/indirme kapalı).
	 */
	public static function outsideRoot(string $dir, string $docRoot): bool
	{
		$d = realpath($dir) ?: $dir;
		$r = realpath($docRoot) ?: $docRoot;

		return $d !== '' && $r !== '' && !str_starts_with(rtrim($d, '/') . '/', rtrim($r, '/') . '/');
	}
}

<?php
/**
 * Yönetim → Sistem: canlı kurulumun eksiklerini gösterir ve bekleyen veritabanı güncellemesini uygular.
 * Gizli değer (anahtar, parola, dosya yolu) döndürmez; yalnız var/yok bilgisi verir.
 */
declare(strict_types=1);

namespace QRLicense\Site;

use PDO;
use QRLicense\Store\Schema;
use QRLicense\Update\Releases;

final class System
{
	private PDO $pdo;

	private Schema $schema;

	private Releases $releases;

	private string $releaseDir;

	private string $dataDir;

	/** @var array<string, mixed> */
	private array $config;

	/** @param array<string, mixed> $config */
	public function __construct(PDO $pdo, Schema $schema, Releases $releases, string $releaseDir, string $dataDir, array $config)
	{
		$this->pdo = $pdo;
		$this->schema = $schema;
		$this->releases = $releases;
		$this->releaseDir = $releaseDir;
		$this->dataDir = $dataDir;
		$this->config = $config;
	}

	/**
	 * @return array{pending:list<string>, checks:list<array{id:string,ok:bool,level:string,title:string,detail:string}>}
	 */
	public function status(): array
	{
		$pending = $this->schema->pending();
		$has = fn (string $k): bool => isset($this->config[$k]) && is_string($this->config[$k]) && trim($this->config[$k]) !== '';
		$check = static fn (string $id, bool $ok, string $level, string $title, string $detail): array => array('id' => $id, 'ok' => $ok, 'level' => $level, 'title' => $title, 'detail' => $detail);

		$dirOk = $this->releaseDir !== '' && (is_dir($this->releaseDir) ? is_writable($this->releaseDir) : is_writable(dirname($this->releaseDir)));
		$published = '';
		if (!in_array('007_plugin_releases.sql', $pending, true)) {
			$q = $this->pdo->query("SELECT version FROM plugin_releases WHERE status = 'yayinda'");
			foreach ($q === false ? array() : $q->fetchAll(PDO::FETCH_COLUMN) as $v) {
				$published = $published === '' || version_compare((string) $v, $published, '>') ? (string) $v : $published;
			}
		}
		$index = json_decode((string) @file_get_contents($this->dataDir . '/posts-index.json'), true);
		$repo = is_array($index) ? count($index) : 0;
		$live = 0;
		if (!in_array('003_site.sql', $pending, true)) {
			$q = $this->pdo->query("SELECT COUNT(*) FROM blog_posts WHERE status = 'yayinda' AND published_on <= '" . gmdate('Y-m-d', time() + 10800) . "'");
			$live = $q === false ? 0 : (int) $q->fetchColumn();
		}
		$smtp = $has('smtp_host');

		return array('pending' => $pending, 'checks' => array(
			$check('db', $pending === array(), 'error', 'Veritabanı şeması', $pending === array() ? 'Güncel.' : count($pending) . ' güncelleme bekliyor.'),
			$check('imza', $has('license_signing_key'), 'error', 'Lisans imza anahtarı', $has('license_signing_key') ? 'Tanımlı.' : 'license_signing_key boş: müşteri eklentileri lisansı doğrulayamaz.'),
			$check('guncelleme', $this->releases->enabled(), 'error', 'Eklenti güncelleme sunucusu', $this->releases->enabled() ? 'Açık.' : 'update_token_key boş: müşterilere güncelleme gitmez.'),
			$check('depo', $dirOk, 'error', 'Sürüm dosyaları klasörü', $dirOk ? 'Yazılabilir.' : 'Klasör yok ya da yazılamıyor: sürüm yüklenemez.'),
			$check('surum', $published !== '', 'warn', 'Yayındaki eklenti sürümü', $published !== '' ? $published : 'Henüz yayınlanmış sürüm yok: müşteriler güncelleme görmez.'),
			$check('eposta', $smtp, 'warn', 'E-posta gönderimi', $smtp ? 'SMTP tanımlı.' : 'SMTP yok, sunucunun mail() işlevi kullanılıyor: doğrulama ve parola e-postaları istenmeyene düşebilir.'),
			$check('gorsel', function_exists('imagewebp'), 'warn', 'Görsel işleme (GD + WebP)', function_exists('imagewebp') ? 'Açık.' : 'Kapalı: blog kapağı yüklenemez.'),
			$check('blog', $live > 0, 'warn', 'Blog', $live . ' yazı yayında, depoda ' . $repo . ' hazır yazı var.'),
			$check('indexnow', function_exists('curl_init'), 'warn', 'Arama motoruna bildirim (IndexNow)', function_exists('curl_init') ? 'Yeni yazılar Bing ve Yandex\'e kendiliğinden bildirilir. Google site haritasını kullanır.' : 'PHP cURL kapalı: yeni yazı bildirimi gönderilemez.'),
		));
	}

	/**
	 * @return array{status:int,body:array<string,mixed>,headers:array<string,string>}
	 */
	public function migrate(): array
	{
		try {
			$done = $this->schema->apply();
		} catch (\Throwable $e) {
			error_log('qr-migrate ' . $e::class . ' ' . $e->getCode());

			return array('status' => 500, 'body' => array('status' => 'error', 'error' => 'migration_failed', 'pending' => $this->schema->pending()), 'headers' => array('Cache-Control' => 'no-store'));
		}

		return array('status' => 200, 'body' => array('status' => 'ok', 'applied' => $done) + $this->status(), 'headers' => array('Cache-Control' => 'no-store'));
	}
}

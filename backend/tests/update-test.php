<?php
/**
 * Eklenti güncelleme sunucusu testi (sqlite bellek veritabanı, gerçek ağ/DB yok).
 *   php backend/tests/update-test.php
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	http_response_code(404);
	exit(1);
}
define('QR_TESTING', true);

spl_autoload_register(static function (string $c): void {
	if (str_starts_with($c, 'QRLicense\\')) {
		require dirname(__DIR__) . '/src/' . str_replace('\\', '/', substr($c, 10)) . '.php';
	}
});

use QRLicense\Http\Router;
use QRLicense\License\Keys;
use QRLicense\License\Validator;
use QRLicense\Update\Releases;

$tmp = sys_get_temp_dir() . '/qr-upd-' . bin2hex(random_bytes(4));
mkdir($tmp . '/in', 0700, true);
$store = $tmp . '/store';
$logFile = $tmp . '/php.log';
ini_set('log_errors', '1');
ini_set('error_log', $logFile);

$pdo = new PDO('sqlite::memory:', null, null, array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC));
foreach (array(
	'CREATE TABLE rate_buckets (bucket TEXT PRIMARY KEY, hits INT, reset_at TEXT)',
	"CREATE TABLE licenses (id INTEGER PRIMARY KEY AUTOINCREMENT, company_name TEXT, api_key_hmac TEXT UNIQUE, api_key_encrypted BLOB, domain TEXT, status TEXT DEFAULT 'aktif', starts_on TEXT, expires_on TEXT, amount_paid TEXT DEFAULT '', notes TEXT, tier_slug TEXT, last_seen_at TEXT, client_version TEXT DEFAULT '', last_update_check_at TEXT, archived_at TEXT, created_at TEXT, updated_at TEXT)",
	'CREATE TABLE license_modules (license_id INT, module_slug TEXT, PRIMARY KEY(license_id,module_slug))',
	"CREATE TABLE audit_events (id INTEGER PRIMARY KEY AUTOINCREMENT, license_id INT NULL, occurred_at TEXT, actor TEXT, action TEXT, detail TEXT DEFAULT '')",
	"CREATE TABLE plugin_releases (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL DEFAULT 'qr-menu-suite', version TEXT NOT NULL, sha256 TEXT NOT NULL, size INT NOT NULL, file_path TEXT NOT NULL, changelog TEXT NOT NULL DEFAULT '', requires_php TEXT NOT NULL DEFAULT '', requires_wp TEXT NOT NULL DEFAULT '', tested_wp TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'taslak' CHECK (status IN ('taslak','yayinda','geri_cekildi')), created_at TEXT NOT NULL, published_at TEXT, UNIQUE(slug, version))",
) as $q) {
	$pdo->exec($q);
}

$keys = new Keys(str_repeat('p', 40), bin2hex(random_bytes(32)));
$lic = static function (string $key, string $domain, string $status = 'aktif', ?string $exp = null) use ($pdo, $keys): int {
	$pdo->prepare('INSERT INTO licenses (company_name, api_key_hmac, domain, status, expires_on) VALUES (\'T\', :h, :d, :s, :e)')
		->execute(array('h' => $keys->hmac($key), 'd' => $domain, 's' => $status, 'e' => $exp));
	return (int) $pdo->lastInsertId();
};
$GOOD = 'GOODKEY-aaaaaaaaaaaaaaaaaaaaaaaa';
$idGood = $lic($GOOD, 'site.com');
$idOff = $lic('OFFKEY-bbbbbbbbbbbbbbbbbbbbbbbbb', 'off.com', 'pasif');
$idOld = $lic('OLDKEY-ccccccccccccccccccccccccc', 'old.com', 'aktif', '2020-01-01');
$idOther = $lic('OTHERKEY-dddddddddddddddddddddd', 'other.com');

$pair = sodium_crypto_sign_keypair();
$pub = sodium_crypto_sign_publickey($pair);
$clock = new DateTimeImmutable('2026-12-20 10:00:00', new DateTimeZone('UTC'));
$now = static function () use (&$clock): DateTimeImmutable {
	return $clock;
};
$v = new Validator($pdo, $keys, $now, 1000, 60, base64_encode(sodium_crypto_sign_secretkey($pair)));
$TOKEN_KEY = base64_encode(random_bytes(32));
$rel = new Releases($pdo, $v, $TOKEN_KEY, 'https://lisans.example', $store, 200000);
$router = new Router($v, null, null, $rel);

$fail = 0;
$pass = 0;
$t = static function (string $name, bool $ok) use (&$fail, &$pass): void {
	echo ($ok ? 'ok   ' : 'FAIL ') . $name . "\n";
	$ok ? $pass++ : $fail++;
};

/* ---------- zip üretimi ---------- */
$n = 0;
$mkzip = static function (array $entries, ?string $ext = 'zip') use ($tmp, &$n): string {
	$p = $tmp . '/in/p' . (++$n) . '.' . $ext;
	$z = new ZipArchive();
	$z->open($p, ZipArchive::CREATE | ZipArchive::OVERWRITE);
	foreach ($entries as $name => $content) {
		if (is_array($content)) {
			$z->addFromString($name, $content[0]);
			$z->setExternalAttributesName($name, ZipArchive::OPSYS_UNIX, (0120777 << 16));
			continue;
		}
		$z->addFromString($name, $content);
	}
	$z->close();
	return $p;
};
$plugin = static function (string $ver, array $extra = array()) use ($mkzip): string {
	return $mkzip(array_merge(array(
		'qr-menu-suite/qr-menu-suite.php' => "<?php\n/**\n * Plugin Name: QR Menu Suite\n * Version: $ver\n */\nexit;\n",
		'qr-menu-suite/readme.txt' => 'x',
	), $extra));
};
$file = static function (string $path, string $name = 'qr-menu-suite.zip'): array {
	return array('name' => $name, 'tmp_name' => $path, 'size' => filesize($path), 'error' => UPLOAD_ERR_OK);
};
$up = static function (string $path, string $ver, array $more = array(), string $name = 'qr-menu-suite.zip') use ($rel, $file): array {
	return $rel->upload($file($path, $name), array_merge(array('version' => $ver, 'changelog' => "Düzeltmeler\n- x"), $more), 'admin');
};

echo "-- zip doğrulama\n";
$r = $up($plugin('1.1.0'), '1.2.0');
$t('yanlış Version başlığı reddedilir', $r['status'] === 422 && $r['body']['error'] === 'version_mismatch');
$r = $up($mkzip(array('qr-menu-suite/qr-menu-suite.php' => "<?php\n/* Plugin Name: X\n Version: 1.2.0 */", 'qr-menu-suite/../evil.php' => 'x')), '1.2.0');
$t('zip-slip (../) reddedilir', $r['status'] === 422 && $r['body']['error'] === 'zip_unsafe_path');
$r = $up($mkzip(array('qr-menu-suite/qr-menu-suite.php' => "<?php\n/* Plugin Name: X\n Version: 1.2.0 */", '/etc/evil.php' => 'x')), '1.2.0');
$t('mutlak yol reddedilir', $r['status'] === 422 && $r['body']['error'] === 'zip_unsafe_path');
$r = $up($mkzip(array('qr-menu-suite/qr-menu-suite.php' => "<?php\n/* Plugin Name: X\n Version: 1.2.0 */", 'qr-menu-suite\\a.php' => 'x')), '1.2.0');
$t('ters bölü reddedilir', $r['status'] === 422 && $r['body']['error'] === 'zip_unsafe_path');
$r = $up($plugin('1.2.0', array('qr-menu-suite/link' => array('/etc/passwd'))), '1.2.0');
$t('symlink reddedilir', $r['status'] === 422 && $r['body']['error'] === 'zip_symlink');
$r = $up($mkzip(array('baska/qr-menu-suite.php' => "<?php\n/* Plugin Name: X\n Version: 1.2.0 */")), '1.2.0');
$t('yanlış kök klasör reddedilir', $r['status'] === 422 && $r['body']['error'] === 'zip_root');
$r = $up($plugin('1.2.0', array('qr-menu-suite/big.bin' => random_bytes(210000))), '1.2.0');
$t('boyut sınırı aşılırsa reddedilir', $r['status'] === 422 && $r['body']['error'] === 'file_too_large');
$r = $up($plugin('1.2.0'), '1.2.0', array(), 'qr-menu-suite.tar');
$t('.zip dışı uzantı reddedilir', $r['status'] === 422 && $r['body']['error'] === 'not_zip');
$fake = $tmp . '/in/fake.zip';
file_put_contents($fake, '<?php echo 1;');
$r = $up($fake, '1.2.0');
$t('zip olmayan içerik reddedilir', $r['status'] === 422 && $r['body']['error'] === 'not_zip');
$r = $up($plugin('1.2.0'), '1.2');
$t('semver olmayan sürüm reddedilir', $r['status'] === 422 && $r['body']['error'] === 'invalid_field');
$t('reddedilen yüklemeler depoya dosya bırakmaz', !is_dir($store) || count(glob($store . '/*')) === 0);

$r = $up($plugin('1.2.0'), '1.2.0', array('requires_php' => '8.1', 'requires_wp' => '6.0', 'tested_wp' => '6.7'));
$t('geçerli zip taslak olarak yüklenir', $r['status'] === 201 && $r['body']['release']['status'] === 'taslak');
$id120 = (int) $r['body']['release']['id'];
$row = $pdo->query('SELECT * FROM plugin_releases WHERE id = ' . $id120)->fetch();
$stored = $store . '/' . $row['file_path'];
$t('dosya rastgele adla saklanır', preg_match('/^[a-f0-9]{32}\.zip$/', $row['file_path']) === 1 && is_file($stored));
$t('sha256 sunucuda hesaplanır', $row['sha256'] === hash_file('sha256', $stored));
$t('tek satır yorum başlığı (Version: x */) WP gibi okunur', Releases::inspectZip($mkzip(array('qr-menu-suite/qr-menu-suite.php' => "<?php /* Plugin Name: Q\n Version: 1.9.9 */")), '1.9.9') === null);
$t('aynı sürüm ikinci kez yüklenemez', $up($plugin('1.2.0'), '1.2.0')['status'] === 409);
$id130 = (int) $up($plugin('1.3.0'), '1.3.0', array('requires_php' => '8.3'))['body']['release']['id'];
$id140 = (int) $up($plugin('1.4.0'), '1.4.0')['body']['release']['id'];
$idDraft = (int) $up($plugin('2.0.0'), '2.0.0')['body']['release']['id'];

/* ---------- update-check ---------- */
$check = static function (array $body, string $ip = '9.9.9.9') use ($router): array {
	return $router->dispatch('POST', '/v1/update-check', json_encode($body), $ip, true, '', '', 'application/json');
};
$verify = static function (array $b) use ($pub): bool {
	if (!isset($b['sig']) || !is_string($b['sig'])) {
		return false;
	}
	$sig = base64_decode($b['sig'], true);
	return $sig !== false && sodium_crypto_sign_verify_detached($sig, Releases::signedMessage($b), $pub);
};
$base = array('api_key' => $GOOD, 'domain' => 'https://www.site.com', 'version' => '1.1.0', 'php' => '8.2.10', 'wp' => '6.6');

echo "-- güncelleme denetimi\n";
$r = $check($base);
$t('yayında sürüm yokken guncel:true', $r['status'] === 200 && $r['body']['guncel'] === true && $verify($r['body']));
$t('taslak sürüm teklif edilmez', !isset($r['body']['version']));

$rel->transition($id120, 'publish', 'admin');
$rel->transition($id130, 'publish', 'admin');
$rel->transition($id140, 'publish', 'admin');
$t('geri çekilen yeniden yayına alınamaz', $rel->transition($id140, 'withdraw', 'admin')['status'] === 200 && $rel->transition($id140, 'publish', 'admin')['status'] === 409);

$r = $check($base);
$b = $r['body'];
$t('eski sürüm: en yüksek uygun sürüm teklif edilir (1.3.0 PHP 8.3 ister → 1.2.0)', $b['guncel'] === false && $b['version'] === '1.2.0');
$t('geri çekilmiş (1.4.0) ve taslak (2.0.0) teklif edilmez', $b['version'] !== '1.4.0' && $b['version'] !== '2.0.0');
$t('cevap alanları tam', isset($b['changelog'], $b['requires_php'], $b['requires_wp'], $b['tested_wp'], $b['sha256'], $b['size'], $b['package_url'], $b['expires_at']) && $b['expires_at'] === $clock->getTimestamp() + 900);
$t('imza sodium_crypto_sign_verify_detached ile doğrulanır', $verify($b));
$tam = $b;
$tam['package_url'] .= 'x';
$t('package_url değişirse imza bozulur', !$verify($tam));
$tam = $b;
$tam['changelog'] .= '!';
$t('changelog değişirse imza bozulur', !$verify($tam));
$t('cevap sır içermez', strpos(json_encode($b), $GOOD) === false && strpos(json_encode($b), $row['file_path']) === false && strpos(json_encode($b), $TOKEN_KEY) === false);
$t('takma ad /wp-json/qmls/v1/update-check aynı', $router->dispatch('POST', '/wp-json/qmls/v1/update-check', json_encode($base), '9.9.9.9', true, '', '', 'application/json')['body']['version'] === '1.2.0');

$r = $check(array_merge($base, array('php' => '8.3.1')));
$t('PHP 8.3 istemciye 1.3.0 teklif edilir', $r['body']['version'] === '1.3.0');
$r = $check(array_merge($base, array('version' => '1.2.0', 'php' => '8.1.0')));
$t('requires_php yüksekse teklif yok + neden', $r['body']['guncel'] === true && $r['body']['neden'] === 'php_yetersiz' && $r['body']['requires_php'] === '8.3' && $verify($r['body']));
$r = $check(array_merge($base, array('version' => '1.3.0', 'php' => '8.3.1')));
$t('güncel sürüm: guncel:true', $r['body']['guncel'] === true && !isset($r['body']['neden']));
$lr = $pdo->query('SELECT client_version, last_update_check_at FROM licenses WHERE id = ' . $idGood)->fetch();
$t('sürüm ve son denetim lisansa kaydedilir', $lr['client_version'] === '1.3.0' && $lr['last_update_check_at'] === '2026-12-20 10:00:00');

$r = $check(array_merge($base, array('api_key' => 'YOKKEY-xxxxxxxxxxxxxxxxxxxxxx')));
$t('geçersiz lisans: 404 invalid, imzalı, paket yok', $r['status'] === 404 && $r['body']['status'] === 'invalid' && !isset($r['body']['package_url']) && $verify($r['body']));
$r = $check(array_merge($base, array('api_key' => 'OFFKEY-bbbbbbbbbbbbbbbbbbbbbbbbb', 'domain' => 'off.com')));
$t('pasif lisans: inactive, paket yok', $r['body']['status'] === 'inactive' && !isset($r['body']['package_url']));
$r = $check(array_merge($base, array('api_key' => 'OLDKEY-ccccccccccccccccccccccccc', 'domain' => 'old.com')));
$t('süresi dolmuş lisans: expired, paket yok', $r['body']['status'] === 'expired' && !isset($r['body']['package_url']));
$r = $check(array_merge($base, array('domain' => 'baska.com')));
$t('yanlış domain: domain_mismatch, paket yok', $r['body']['status'] === 'domain_mismatch' && !isset($r['body']['package_url']) && $verify($r['body']));
$t('eksik api_key 400', $check(array('domain' => 'site.com'))['status'] === 400);

/* ---------- indirme ---------- */
echo "-- indirme\n";
$url = $check($base)['body']['package_url'];
$tok = substr($url, strpos($url, '?t=') + 3);
$dl = static function (string $token, string $ip = '7.7.7.7') use ($router): array {
	return $router->dispatch('GET', '/v1/download?t=' . rawurlencode($token), '', $ip, true, '', '', null);
};
$r = $dl($tok);
$t('geçerli belirteç: 200 + dosya akışı', $r['status'] === 200 && isset($r['file']) && is_file($r['file']) && hash_file('sha256', $r['file']) === $row['sha256']);
$t('başlıklar: application/zip, Content-Length, no-store', $r['headers']['Content-Type'] === 'application/zip' && $r['headers']['Content-Length'] === (string) $row['size'] && $r['headers']['Cache-Control'] === 'no-store');
$t('indirme audit_events\'e düşer (lisans, sürüm, IP özeti)', (int) $pdo->query("SELECT COUNT(*) FROM audit_events WHERE action='eklenti_indirildi' AND license_id=$idGood AND detail LIKE 'v1.2.0 ip:%' AND detail NOT LIKE '%7.7.7.7%'")->fetchColumn() === 1);

$parts = explode('.', $tok);
$bad = $parts[0] . '.' . strrev($parts[1]);
$r1 = $dl($bad);
$t('yanlış imza: 404', $r1['status'] === 404);
$forged = rtrim(strtr(base64_encode(json_encode(array('r' => $id120, 'd' => 'other.com', 'l' => $idOther, 'e' => $clock->getTimestamp() + 900))), '+/', '-_'), '=') . '.' . $parts[1];
$r2 = $dl($forged);
$t('başka lisansa çevrilmiş belirteç: 404', $r2['status'] === 404);
$r3 = $dl('rastgele');
$t('ayrım sızdırmaz (tüm retler aynı gövde)', $r1['body'] === $r2['body'] && $r2['body'] === $r3['body'] && $r3['status'] === 404);
$mismatch = $rel->makeToken($id120, 'site.com', $idOther, $clock->getTimestamp() + 900);
$t('lisans/domain uyuşmayan (geçerli imzalı) belirteç: 404', $dl($mismatch)['status'] === 404);
$t('geri çekilmiş sürüm indirilemez', $dl($rel->makeToken($id140, 'site.com', $idGood, $clock->getTimestamp() + 900))['status'] === 404);
$t('taslak sürüm indirilemez', $dl($rel->makeToken($idDraft, 'site.com', $idGood, $clock->getTimestamp() + 900))['status'] === 404);

$clock = $clock->modify('+901 seconds');
$t('süresi dolan belirteç: 404', $dl($tok)['status'] === 404);
$clock = $clock->modify('-901 seconds');
$pdo->exec("UPDATE licenses SET status='pasif' WHERE id=$idGood");
$t('lisans pasife dönünce indirme reddi', $dl($tok)['status'] === 404);
$pdo->exec("UPDATE licenses SET status='aktif' WHERE id=$idGood");
$pdo->exec("UPDATE licenses SET expires_on='2026-12-19' WHERE id=$idGood");
$t('lisans süresi dolunca indirme reddi', $dl($tok)['status'] === 404);
$pdo->exec("UPDATE licenses SET expires_on=NULL WHERE id=$idGood");
$t('Origin/Host değil belirteçteki domain esas (farklı IP\'den de çalışır)', $dl($tok, '5.5.5.5')['status'] === 200);

echo "-- hız sınırı\n";
$pdo->exec('DELETE FROM rate_buckets');
$codes = array();
for ($i = 0; $i < 11; $i++) {
	$codes[] = $dl($tok, '10.0.0.' . $i)['status'];
}
$t('lisans başına 10/saat (11. istek 429)', count(array_filter($codes, static fn ($c) => $c === 200)) === 10 && end($codes) === 429);
$pdo->exec('DELETE FROM rate_buckets');
$codes = array();
for ($i = 0; $i < 21; $i++) {
	$codes[] = $dl('gecersiz' . $i, '6.6.6.6')['status'];
}
$t('IP başına 20/saat (21. istek 429, geçersiz belirteçler dahil)', end($codes) === 429 && $codes[19] === 404);
$r = $dl('x', '6.6.6.6');
$t('429 Retry-After içerir', $r['status'] === 429 && (int) $r['headers']['Retry-After'] > 0);
$clock = $clock->modify('+3601 seconds');
$t('pencere dolunca yeniden açılır', $dl('x', '6.6.6.6')['status'] === 404);

echo "-- yönetim\n";
$t('geri çekme taslaktan da yapılabilir', $rel->transition($idDraft, 'withdraw', 'admin')['status'] === 200);
$t('olmayan sürüm 404', $rel->transition(999, 'publish', 'admin')['status'] === 404);
$t('yönetim işlemleri audit_events\'e düşer', (int) $pdo->query("SELECT COUNT(*) FROM audit_events WHERE license_id IS NULL AND actor='admin' AND action IN ('surum_yuklendi','surum_yayinlandi','surum_geri_cekildi')")->fetchColumn() === 4 + 3 + 2);
$list = $rel->listReleases()['body'];
$t('liste dosya yolunu sızdırmaz, sürüme göre sıralı', strpos(json_encode($list), $row['file_path']) === false && $list['releases'][0]['version'] === '2.0.0');
$t('dizin belge kökü içindeyse kullanılmaz', !Releases::outsideRoot(__DIR__ . '/x', dirname(__DIR__, 2)) && Releases::outsideRoot('/tmp/qr-releases', dirname(__DIR__, 2)));
$off = new Router($v, null, null, new Releases($pdo, $v, '', 'https://x', $store));
$t('update_token_key yoksa uçlar 404', $off->dispatch('POST', '/v1/update-check', json_encode($base), '1.1.1.1', true, '', '', 'application/json')['status'] === 404);
$t('Releases verilmemişse /v1/validate etkilenmez', (new Router($v))->dispatch('POST', '/v1/update-check', json_encode($base), '1.1.1.1')['status'] === 404);

echo "-- kayıtlarda sır yok\n";
$all = json_encode($pdo->query('SELECT * FROM audit_events')->fetchAll()) . (is_file($logFile) ? (string) file_get_contents($logFile) : '');
$t('audit/log api_key, belirteç, belirteç anahtarı içermez', strpos($all, $GOOD) === false && strpos($all, $tok) === false && strpos($all, $parts[1]) === false && strpos($all, $TOKEN_KEY) === false);

array_map('unlink', glob($store . '/*') ?: array());
array_map('unlink', glob($tmp . '/in/*') ?: array());
@unlink($logFile);
@rmdir($store);
@rmdir($tmp . '/in');
@rmdir($tmp);

echo "\n$pass geçti, $fail başarısız\n";
exit($fail === 0 ? 0 : 1);

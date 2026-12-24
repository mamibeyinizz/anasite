<?php
/**
 * Yazı eşitleme ve şema güncelleme testi (gerçek MySQL/MariaDB gerekir).
 *   QR_TEST_DSN='mysql:host=127.0.0.1;dbname=qr_test' QR_TEST_USER=… QR_TEST_PASS=… php backend/tests/sync-test.php
 * Veritabanı adı "_test" ile bitmeli ve BOŞ olmalıdır; test sonunda yalnız kendi oluşturduğu tabloları kaldırır.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	http_response_code(404);
	exit(1);
}
spl_autoload_register(static function (string $c): void {
	if (str_starts_with($c, 'QRLicense\\')) {
		require dirname(__DIR__) . '/src/' . str_replace('\\', '/', substr($c, 10)) . '.php';
	}
});

use QRLicense\Site\Blog;
use QRLicense\Site\BlogView;
use QRLicense\Site\PostSync;
use QRLicense\Store\Database;
use QRLicense\Store\Schema;

$pdo = Database::connect(array('db' => array('dsn' => (string) getenv('QR_TEST_DSN'), 'user' => (string) getenv('QR_TEST_USER'), 'password' => (string) getenv('QR_TEST_PASS'))));
$db = (string) $pdo->query('SELECT DATABASE()')->fetchColumn();
$tables = $pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
if (!str_ends_with($db, '_test') || $tables !== array()) {
	fwrite(STDERR, "Boş ve adı _test ile biten bir veritabanı gerekir.\n");
	exit(1);
}

$fail = 0;
$n = 0;
$ok = static function (string $name, bool $cond) use (&$fail, &$n): void {
	++$n;
	echo($cond ? 'ok   ' : 'FAIL ') . $name . "\n";
	$fail += $cond ? 0 : 1;
};

$backend = dirname(__DIR__);
$schema = new Schema($pdo, $backend . '/migrations');
$ok('boş veritabanında bütün dosyalar bekler', $schema->pending() === array_keys(Schema::FILES));

/* Canlıdaki durum: 001–007 uygulanmış, 008 yok. */
foreach (array_slice(array_keys(Schema::FILES), 0, 7) as $f) {
	foreach (Schema::statements((string) file_get_contents($backend . '/migrations/' . $f)) as $sql) {
		$pdo->query($sql)->closeCursor();
	}
}
$ok('yalnız 008 bekler', $schema->pending() === array('008_paket_siparis.sql'));
$bad = static function (string $slug) use ($pdo): bool {
	try {
		$pdo->prepare("INSERT INTO tier_modules (tier_slug, module_slug) VALUES ('baslangic', :s)")->execute(array('s' => $slug));
		$pdo->prepare("DELETE FROM tier_modules WHERE tier_slug = 'baslangic' AND module_slug = :s")->execute(array('s' => $slug));

		return false;
	} catch (PDOException $e) {
		return true;
	}
};
$ok('008 öncesi yeni modül kısıta takılır', $bad('qr-paket-siparis'));
$ok('panelden uygulama', $schema->apply() === array('008_paket_siparis.sql'));
$ok('bekleyen kalmaz', $schema->pending() === array());
$ok('008 sonrası yeni modül kabul edilir', !$bad('qr-paket-siparis'));
$ok('bozuk ad yine reddedilir', $bad('X <b>'));
$ok('pro ve plus şablonda paket sipariş', (int) $pdo->query("SELECT COUNT(*) FROM tier_modules WHERE module_slug = 'qr-paket-siparis'")->fetchColumn() === 2);
/* Paket şablonu sitede satılan pakete eşit mi? (paketler/packages-data.js → modül) */
$tier = static function (string $t) use ($pdo): array {
	$m = $pdo->query('SELECT module_slug FROM tier_modules WHERE tier_slug = ' . $pdo->quote($t))->fetchAll(PDO::FETCH_COLUMN);
	sort($m);

	return $m;
};
$sorted = static function (array $m): array {
	sort($m);

	return $m;
};
$temel = array('restoran-menu', 'qr-masa', 'qr-ceviri', 'header-footer-builder');
$pro = array_merge($temel, array('qr-servis-paneli', 'qr-masa-oturum-guvenligi', 'qr-acilis-ekrani', 'qr-galeri', 'qr-calisma-saatleri', 'qr-paket-siparis'));
$plus = array_merge($pro, array('qr-analiz', 'yorum-feedback', 'qr-menu-muhendisligi', 'qr-chatbot'));
$ok('Temel şablonu', $tier('baslangic') === $sorted($temel));
$ok('Pro şablonu', $tier('pro') === $sorted($pro));
$ok('Plus şablonu bütün modüller', $tier('kurumsal') === $sorted($plus) && $sorted($plus) === $sorted(QRLicense\License\Validator::MODULE_SLUGS));
$ok('paket adları siteyle aynı', $pdo->query('SELECT label FROM tiers ORDER BY sort_order')->fetchAll(PDO::FETCH_COLUMN) === array('Temel', 'Pro', 'Plus'));
foreach (Schema::statements((string) file_get_contents($backend . '/migrations/008_paket_siparis.sql')) as $sql) {
	$pdo->query($sql)->closeCursor();
}
$ok('008 ikinci kez hatasız', true);

/* Eşitleme: küçük bir depo kopyasıyla. */
$dir = sys_get_temp_dir() . '/qr-sync-' . bin2hex(random_bytes(4));
mkdir($dir);
$post = static fn (string $slug, string $date, array $x = array()): array => $x + array(
	'slug' => $slug, 'category' => 'isletme', 'date' => $date, 'readMin' => 3, 'title' => 'Başlık ' . $slug, 'seoTitle' => 'Seo', 'description' => 'Açıklama',
	'excerpt' => 'Özet', 'answer' => 'Cevap', 'body' => '<h2 id="a">A</h2><p>Metin</p>', 'cover' => 'x', 'coverAlt' => 'alt', 'faq' => array(), 'sources' => array(), 'products' => array(), 'related' => array(),
);
$write = static function (array $posts) use ($dir): void {
	file_put_contents($dir . '/posts.json', json_encode(array('categories' => array(array('id' => 'isletme', 'name' => 'İşletme', 'lead' => 'L')), 'posts' => $posts)));
	file_put_contents($dir . '/posts-index.json', json_encode(array_combine(array_column($posts, 'slug'), array_map(static fn (array $p): string => $p['updated'] ?? $p['date'], $posts))));
};
$run = static fn (): array => (new PostSync($pdo, $dir))->run();
$body = static fn (string $slug): string => (string) $pdo->query("SELECT body FROM blog_posts WHERE slug = " . $pdo->quote($slug))->fetchColumn();
$blog = static fn (): Blog => new Blog($pdo, $dir, null, new PostSync($pdo, $dir));

$ok('dizin yoksa işlem yok', $run() === array('added' => array(), 'updated' => array()));
$write(array($post('bir', '2026-10-30')));
$ok('ilk yazı eklenir', $run()['added'] === array('bir'));
$ok('ikinci çalıştırma boş', $run() === array('added' => array(), 'updated' => array()));
$ok('eksik kategori eklenir', in_array('isletme', array_column($blog()->categories(), 'slug'), true));
$write(array($post('iki', '2026-10-31'), $post('bir', '2026-10-30')));
$ok('yeni yazı eklenir, eskisi atlanır', $run()['added'] === array('iki'));
$write(array($post('iki', '2026-10-31'), $post('bir', '2026-10-30', array('updated' => '2026-12-24', 'body' => '<h2 id="a">Yeni</h2>'))));
$r = $run();
$ok('tarihi ilerleyen yazı yenilenir', $r['updated'] === array('bir') && str_contains($body('bir'), 'Yeni'));
$ok('yenileme tekrarlanmaz', $run()['updated'] === array());
$pdo->exec("UPDATE blog_posts SET body = 'panel', updated_at = '2030-01-01 00:00:00' WHERE slug = 'iki'");
$write(array($post('iki', '2026-10-31', array('updated' => '2026-12-25')), $post('bir', '2026-10-30', array('updated' => '2026-12-24'))));
$ok('panelden düzenlenen yazıya dokunulmaz', $run()['updated'] === array() && $body('iki') === 'panel');
$id = (int) $pdo->query("SELECT id FROM blog_posts WHERE slug = 'bir'")->fetchColumn();
$d = $blog()->delete($id);
$ok('depo yazısı silinince taslağa döner', ($d['body']['unpublished'] ?? false) === true && $run()['added'] === array());
$ok('taslak sitede görünmez', !in_array('bir', array_column($blog()->published(), 'slug'), true));
$pdo->exec("INSERT INTO blog_posts (slug,status,category,title,answer,body,published_on,faq,sources,products,related,created_at,updated_at) VALUES ('panel-yazisi','yayinda','qr-menu','P','','','2026-10-01','[]','[]','[]','[]','2026-10-01','2026-10-01')");
$d = $blog()->delete((int) $pdo->lastInsertId());
$ok('panel yazısı gerçekten silinir', ($d['body']['deleted'] ?? false) === true && (int) $pdo->query("SELECT COUNT(*) FROM blog_posts WHERE slug = 'panel-yazisi'")->fetchColumn() === 0);

/* Gerçek depo verisi de sorunsuz girer. */
$real = new PostSync($pdo, $backend . '/data');
$index = json_decode((string) file_get_contents($backend . '/data/posts-index.json'), true);
$ok('depodaki bütün yazılar eklenir (' . count($index) . ')', count($real->run()['added']) === count($index));
$list = $blog()->published();
$view = new BlogView(dirname($backend), $list, $blog()->categories());
$map = $view->sitemap();
$today = gmdate('Y-m-d', time() + 10800);
$due = array_keys(array_filter($index, static fn (string $d): bool => $d <= $today));
$ok('site haritasında hepsi var', array_filter($due, static fn (string $s): bool => !str_contains($map, '/blog/' . $s . '/')) === array());

array_map('unlink', glob($dir . '/*') ?: array());
rmdir($dir);
$pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
foreach ($pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN) as $t) {
	$pdo->exec('DROP TABLE `' . $t . '`');
}
echo $fail === 0 ? "\nHepsi geçti ($n)\n" : "\n$fail hata\n";
exit($fail === 0 ? 0 : 1);

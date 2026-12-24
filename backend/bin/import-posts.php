<?php
/**
 * backend/data/posts.json (node backend/bin/export-posts.mjs çıktısı) → blog_posts.
 * İsteğe bağlı: site aynı eşitlemeyi blog açıldığında kendisi yapar (Site\PostSync).
 * Kullanım: php backend/bin/import-posts.php
 */
declare(strict_types=1);

use QRLicense\Site\PostSync;
use QRLicense\Store\Database;

if (PHP_SAPI !== 'cli') {
	http_response_code(404);
	exit(1);
}
$root = dirname(__DIR__);
require_once $root . '/src/Store/Database.php';
require_once $root . '/src/Site/PostSync.php';

$configPath = getenv('QR_LICENSE_CONFIG');
if (!is_string($configPath) || $configPath === '') {
	$configPath = $root . '/config.php';
}
$config = require $configPath;

$r = (new PostSync(Database::connect($config), $root . '/data'))->run();
fwrite(STDOUT, count($r['added']) . ' yazı eklendi, ' . count($r['updated']) . " yazı yenilendi.\n");

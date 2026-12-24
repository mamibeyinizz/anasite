<?php
/**
 * Şema güncellemeleri: hangi migration dosyası eksik, panelden uygulama.
 * Komut satırı olmayan barındırmada Yönetim → Sistem ekranı bunu kullanır; kurulum betiği de aynı listeyi okur.
 * 001–007 iz tablosundan önce yazıldığı için varlıkları şemadan anlaşılır; sonrakiler schema_migrations'a kaydolur.
 */
declare(strict_types=1);

namespace QRLicense\Store;

use PDO;

final class Schema
{
	/** dosya → varlık ölçüsü: tablo, "tablo.sütun" veya boş (schema_migrations kaydı). */
	public const FILES = array(
		'001_schema.sql' => 'licenses',
		'002_license_tier.sql' => 'licenses.tier_slug',
		'003_site.sql' => 'blog_posts',
		'004_customers.sql' => 'customers',
		'005_customer_recovery.sql' => 'customer_tokens',
		'006_customer_licenses.sql' => 'customer_licenses',
		'007_plugin_releases.sql' => 'licenses.last_update_check_at',
		'008_paket_siparis.sql' => '',
	);

	private PDO $pdo;

	private string $dir;

	public function __construct(PDO $pdo, string $dir)
	{
		$this->pdo = $pdo;
		$this->dir = rtrim($dir, '/');
	}

	/**
	 * @return list<string>
	 */
	public function pending(): array
	{
		$have = array();
		$q = $this->pdo->query('SELECT TABLE_NAME AS t, COLUMN_NAME AS c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE()');
		foreach ($q === false ? array() : $q->fetchAll(PDO::FETCH_NUM) as $r) {
			$have[(string) $r[0]] = true;
			$have[$r[0] . '.' . $r[1]] = true;
		}
		$done = array();
		if (isset($have['schema_migrations'])) {
			$q = $this->pdo->query('SELECT name FROM schema_migrations');
			$done = $q === false ? array() : array_flip(array_map('strval', $q->fetchAll(PDO::FETCH_COLUMN)));
		}
		$out = array();
		foreach (self::FILES as $file => $mark) {
			if ($mark === '' ? !isset($done[$file]) : !isset($have[$mark])) {
				$out[] = $file;
			}
		}

		return $out;
	}

	/**
	 * Eksikleri sırayla uygular. Dosyalar yeniden çalıştırılabilir yazıldığı için yarım kalan uygulama tekrarlanabilir.
	 *
	 * @return list<string> Uygulanan dosyalar.
	 */
	public function apply(): array
	{
		$done = array();
		foreach ($this->pending() as $file) {
			foreach (self::statements((string) file_get_contents($this->dir . '/' . $file)) as $sql) {
				$st = $this->pdo->query($sql);
				if ($st !== false) {
					$st->closeCursor();
				}
			}
			$done[] = $file;
		}

		return $done;
	}

	/**
	 * @return list<string>
	 */
	public static function statements(string $sql): array
	{
		$sql = (string) preg_replace('/^\s*--.*$/m', '', $sql);
		$parts = preg_split('/;[ \t]*(?:\r?\n|$)/', $sql) ?: array();

		return array_values(array_filter(array_map('trim', $parts), static fn (string $s): bool => $s !== ''));
	}
}

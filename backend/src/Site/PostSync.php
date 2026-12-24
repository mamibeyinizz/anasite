<?php
/**
 * Depodaki yazılar (backend/data/posts.json) → blog_posts.
 *
 * Yeni yazı dosyaları sunucuya yüklendiğinde elle komut gerekmez: blog sayfası veya panel listesi
 * açıldığında hafif dizin (posts-index.json: slug → tarih) tabloyla karşılaştırılır. Fark yoksa
 * maliyeti tek kısa sorgudur; posts.json yalnız eksik ya da eskimiş yazı varsa okunur.
 *
 * - Tabloda olmayan yazı eklenir.
 * - Depodaki güncelleme tarihi daha yeniyse yazı yenilenir; panelden düzenlenmiş yazıya (updated_at ≠ created_at) dokunulmaz.
 * - Panelde silinen depo yazısı taslağa döner (Blog::delete), bu yüzden kendiliğinden geri gelmez.
 */
declare(strict_types=1);

namespace QRLicense\Site;

use PDO;

final class PostSync
{
	private const COLUMNS = array(
		'category', 'title', 'seo_title', 'description', 'excerpt', 'answer', 'body', 'cover', 'cover_alt', 'read_min',
		'featured', 'published_on', 'updated_on', 'faq', 'sources', 'products', 'related',
	);

	private PDO $pdo;

	private string $dir;

	/** @var array<string, string>|null */
	private ?array $index = null;

	public function __construct(PDO $pdo, string $dataDir)
	{
		$this->pdo = $pdo;
		$this->dir = rtrim($dataDir, '/');
	}

	public function owns(string $slug): bool
	{
		return isset($this->index()[$slug]);
	}

	/**
	 * @return array{added:list<string>, updated:list<string>}
	 */
	public function run(): array
	{
		$none = array('added' => array(), 'updated' => array());
		$index = $this->index();
		if ($index === array()) {
			return $none;
		}
		$rows = array();
		$q = $this->pdo->query('SELECT slug, COALESCE(updated_on, published_on) AS day, created_at = updated_at AS untouched FROM blog_posts');
		foreach ($q === false ? array() : $q->fetchAll() as $r) {
			$rows[(string) $r['slug']] = array((string) $r['day'], (int) $r['untouched'] === 1);
		}
		$add = array();
		$refresh = array();
		foreach ($index as $slug => $day) {
			if (!isset($rows[$slug])) {
				$add[$slug] = true;
			} elseif ($rows[$slug][1] && $day > $rows[$slug][0]) {
				$refresh[$slug] = true;
			}
		}
		if ($add === array() && $refresh === array()) {
			return $none;
		}

		$raw = @file_get_contents($this->dir . '/posts.json');
		$data = is_string($raw) ? json_decode($raw, true, 16) : null;
		if (!is_array($data) || !isset($data['posts'], $data['categories']) || !is_array($data['posts']) || !is_array($data['categories'])) {
			return $none;
		}

		$out = $none;
		$this->pdo->beginTransaction();
		try {
			$cat = $this->pdo->prepare('INSERT IGNORE INTO blog_categories (slug, name, lead, sort_order) VALUES (:s, :n, :l, :o)');
			foreach (array_values($data['categories']) as $i => $c) {
				$cat->execute(array('s' => $c['id'], 'n' => $c['name'], 'l' => $c['lead'], 'o' => $i + 1));
			}
			$set = implode(', ', array_map(static fn (string $c): string => $c . ' = :' . $c, self::COLUMNS));
			$update = $this->pdo->prepare("UPDATE blog_posts SET $set WHERE slug = :slug AND created_at = updated_at");
			$insert = $this->pdo->prepare(
				'INSERT IGNORE INTO blog_posts (slug, status, ' . implode(', ', self::COLUMNS) . ", created_at, updated_at)
				 VALUES (:slug, 'yayinda', :" . implode(', :', self::COLUMNS) . ', :now1, :now2)'
			);
			$now = gmdate('Y-m-d H:i:s');
			/* Eskiden yeniye eklenir: aynı günün yazılarında listenin başı dosyanın başıdır. */
			foreach (array_reverse($data['posts']) as $p) {
				$slug = (string) ($p['slug'] ?? '');
				if (isset($refresh[$slug])) {
					$update->execute($this->params($p));
					if ($update->rowCount() > 0) {
						$out['updated'][] = $slug;
					}
				} elseif (isset($add[$slug])) {
					$insert->execute($this->params($p) + array('now1' => $now, 'now2' => $now));
					if ($insert->rowCount() > 0) {
						$out['added'][] = $slug;
					}
				}
			}
			$this->pdo->commit();
		} catch (\Throwable $e) {
			if ($this->pdo->inTransaction()) {
				$this->pdo->rollBack();
			}
			throw $e;
		}

		return $out;
	}

	/**
	 * @return array<string, string>
	 */
	private function index(): array
	{
		if ($this->index === null) {
			$raw = @file_get_contents($this->dir . '/posts-index.json');
			$data = is_string($raw) ? json_decode($raw, true) : null;
			$this->index = is_array($data) ? array_filter($data, 'is_string') : array();
		}

		return $this->index;
	}

	/**
	 * @param array<string, mixed> $p
	 * @return array<string, mixed>
	 */
	private function params(array $p): array
	{
		$json = static fn ($v): string => (string) json_encode($v ?? array(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

		return array(
			'slug' => $p['slug'], 'category' => $p['category'], 'title' => $p['title'], 'seo_title' => $p['seoTitle'],
			'description' => $p['description'], 'excerpt' => $p['excerpt'], 'answer' => $p['answer'], 'body' => $p['body'],
			'cover' => $p['cover'], 'cover_alt' => $p['coverAlt'], 'read_min' => (int) ($p['readMin'] ?? 1), 'featured' => empty($p['featured']) ? 0 : 1,
			'published_on' => $p['date'], 'updated_on' => $p['updated'] ?? null, 'faq' => $json($p['faq'] ?? null),
			'sources' => $json($p['sources'] ?? null), 'products' => $json($p['products'] ?? null), 'related' => $json($p['related'] ?? null),
		);
	}
}

<?php
/**
 * IndexNow bildirimi: yeni/güncellenen sayfa adresini Bing, Yandex vb. arama motorlarına haber verir.
 * (Google bu protokolü kullanmaz; Google için sitemap yeterlidir.)
 * Anahtar gizli değildir: protokol gereği kökteki <anahtar>.txt dosyasında herkese açık durur.
 */
declare(strict_types=1);

namespace QRLicense\Site;

final class IndexNow
{
	public const KEY = '7c1f0b52d9e84a6fb3a5c2e1908d47f6';

	private const ENDPOINT = 'https://api.indexnow.org/indexnow';

	private string $host;

	/** @var array<string, true> */
	private array $urls = array();

	/** @param string $host Boşsa bildirim kapalıdır (yerel/kopya site). */
	public function __construct(string $host = '')
	{
		$this->host = $host;
	}

	/** @param list<string> $paths "/blog/yazi/" biçiminde yollar. */
	public function add(array $paths): void
	{
		if ($this->host === '') {
			return;
		}
		foreach ($paths as $p) {
			$this->urls['https://' . $this->host . $p] = true;
		}
	}

	/** Yanıt ziyaretçiye gittikten sonra çağrılır; hata yayını etkilemez. */
	public function flush(): void
	{
		if ($this->urls === array() || !function_exists('curl_init')) {
			return;
		}
		$body = (string) json_encode(array(
			'host' => $this->host, 'key' => self::KEY, 'keyLocation' => 'https://' . $this->host . '/' . self::KEY . '.txt', 'urlList' => array_keys($this->urls),
		), JSON_UNESCAPED_SLASHES);
		$this->urls = array();
		$ch = curl_init(self::ENDPOINT);
		if ($ch === false) {
			return;
		}
		curl_setopt_array($ch, array(
			CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => array('Content-Type: application/json; charset=utf-8'),
			CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 5,
		));
		curl_exec($ch);
		$code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
		if ($code !== 200 && $code !== 202) {
			error_log('qr-indexnow ' . $code);
		}
	}
}

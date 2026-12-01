<?php
/**
 * Bağımlılıksız SMTP istemcisi (düz metin e-posta). 'ssl' (465) veya 'tls' (STARTTLS, 587).
 * Sertifika doğrulaması açıktır. Hata ayrıntısı error_log'a yazılır; parola asla günlüğe girmez.
 */
declare(strict_types=1);

namespace QRLicense\Mail;

final class Smtp
{
	/** @var array{host:string,port:int,secure:string,user:string,pass:string,timeout:int} */
	private $c;

	/** @param array<string, mixed> $config */
	public function __construct(array $config)
	{
		$secure = (string) ($config['smtp_secure'] ?? 'tls');
		$this->c = array(
			'host'    => (string) ($config['smtp_host'] ?? ''),
			'port'    => (int) ($config['smtp_port'] ?? ($secure === 'ssl' ? 465 : 587)),
			'secure'  => in_array($secure, array('ssl', 'tls'), true) ? $secure : 'tls',
			'user'    => (string) ($config['smtp_user'] ?? ''),
			'pass'    => (string) ($config['smtp_pass'] ?? ''),
			'timeout' => 15,
		);
	}

	public function enabled(): bool
	{
		return $this->c['host'] !== '' && $this->c['user'] !== '' && $this->c['pass'] !== '';
	}

	public function send(string $fromEmail, string $fromName, string $to, string $subject, string $text): bool
	{
		if (preg_match('/[\r\n]/', $fromEmail . $fromName . $to . $subject) === 1) {
			return false;
		}
		$remote = ($this->c['secure'] === 'ssl' ? 'ssl://' : 'tcp://') . $this->c['host'] . ':' . $this->c['port'];
		$ctx = stream_context_create(array('ssl' => array('verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $this->c['host'])));
		$fp = @stream_socket_client($remote, $errno, $errstr, $this->c['timeout'], STREAM_CLIENT_CONNECT, $ctx);
		if ($fp === false) {
			error_log('qr-smtp baglanamadi: ' . $errno . ' ' . $errstr);
			return false;
		}
		stream_set_timeout($fp, $this->c['timeout']);
		try {
			$this->expect($fp, array(220));
			$host = gethostname() ?: 'localhost';
			$this->cmd($fp, 'EHLO ' . $host, array(250));
			if ($this->c['secure'] === 'tls') {
				$this->cmd($fp, 'STARTTLS', array(220));
				if (!@stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
					throw new \RuntimeException('STARTTLS kurulamadi');
				}
				$this->cmd($fp, 'EHLO ' . $host, array(250));
			}
			$this->cmd($fp, 'AUTH LOGIN', array(334));
			$this->cmd($fp, base64_encode($this->c['user']), array(334));
			$this->cmd($fp, base64_encode($this->c['pass']), array(235), true);
			$this->cmd($fp, 'MAIL FROM:<' . $fromEmail . '>', array(250));
			$this->cmd($fp, 'RCPT TO:<' . $to . '>', array(250, 251));
			$this->cmd($fp, 'DATA', array(354));

			$body = preg_replace('/\r\n|\r|\n/', "\r\n", $text);
			$body = preg_replace('/^\./m', '..', (string) $body);
			$headers = 'From: =?UTF-8?B?' . base64_encode($fromName) . '?= <' . $fromEmail . ">\r\n"
				. 'To: <' . $to . ">\r\n"
				. 'Subject: =?UTF-8?B?' . base64_encode($subject) . "?=\r\n"
				. 'Date: ' . date('r') . "\r\n"
				. 'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($fromEmail, '@') ?: '@localhost', 1) . ">\r\n"
				. "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";
			fwrite($fp, $headers . "\r\n" . $body . "\r\n.\r\n");
			$this->expect($fp, array(250));
			@fwrite($fp, "QUIT\r\n");
			return true;
		} catch (\Throwable $e) {
			error_log('qr-smtp hata: ' . $e->getMessage());
			return false;
		} finally {
			@fclose($fp);
		}
	}

	/** @param resource $fp @param int[] $ok */
	private function cmd($fp, string $line, array $ok, bool $secret = false): void
	{
		fwrite($fp, $line . "\r\n");
		$this->expect($fp, $ok, $secret ? 'AUTH' : $line);
	}

	/** @param resource $fp @param int[] $ok */
	private function expect($fp, array $ok, string $what = ''): void
	{
		$reply = '';
		while (($l = fgets($fp, 1024)) !== false) {
			$reply .= $l;
			if (strlen($l) < 4 || $l[3] === ' ') {
				break;
			}
		}
		$code = (int) substr($reply, 0, 3);
		if (!in_array($code, $ok, true)) {
			throw new \RuntimeException('SMTP ' . $code . ' (' . ($what !== '' ? $what : 'yanit') . ') ' . trim(substr($reply, 4, 120)));
		}
	}
}

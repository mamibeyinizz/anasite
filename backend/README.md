# Backend (PHP + MySQL): yönetim paneli, ziyaretçi takibi, blog, lisans sunucusu

Statik site aynen kalır; bu klasör yalnızca `/api/*`, `/blog…`, `/v1/validate` ve
`/wp-json/qmls/v1/validate` yollarını sunar (kök `.htaccess` yönlendirir). Gereksinim:
PHP 8.1+ (PDO MySQL, openssl, mbstring, GD+WebP), MySQL 5.7+/MariaDB 10.4+, Apache/LiteSpeed (`mod_rewrite`).

## Kurulum

1. Siteyi PHP destekli hostinge yükleyin (kök `.htaccess` dahil). **Nginx** kullanıyorsanız `.htaccess` kurallarını
   `location` karşılıklarına çevirin ve `backend/` ile `*.sql` dosyalarını dışarıya kapatın.
2. Boş bir MySQL veritabanı + yalnızca ona yetkili kullanıcı açın.
3. `backend/config.example.php` → **belge kökü dışında** bir yere `config.php` olarak kopyalayın (izin 0600), değerleri doldurun
   (`key_pepper` ≥32 karakter, `encryption_key` 64 hex: `php -r 'echo bin2hex(random_bytes(32));'`).
   Yol: ortam değişkeni `QR_LICENSE_CONFIG` (cPanel'de `.htaccess` içine `SetEnv QR_LICENSE_CONFIG /home/KULLANICI/qr-config.php`).
   **pepper ve encryption_key'i yedekleyin; kaybolursa lisans anahtarları çözülemez.**
4. Tabloları kurup yönetici oluşturun (parola stdin'den, ≥12 karakter; tarayıcıdan yönetici oluşturulmaz):
   `echo 'PAROLA' | php backend/bin/install.php kullanici`
5. Mevcut blog yazılarını veritabanına alın: `node backend/bin/export-posts.mjs && php backend/bin/import-posts.php`
   (yazılar `backend/data/posts.json` olarak depoda; Node yoksa dosya hazırdır, yalnızca ikinci komutu çalıştırın).
6. Günlük temizlik cron'u (saklama süresi `retention_days`, varsayılan 180 gün): `17 3 * * * php /yol/backend/bin/prune.php`
7. `https://alanadi/yonetim/` adresinden giriş yapın. Giriş yalnızca HTTPS ile açılır (`require_https`).

## Müşteri hesapları (`/api/account/*`)

`004_customers.sql` (install.php uygular; mevcut kurulumda dosyayı bir kez çalıştırın). Üye ol / giriş / çıkış / `me` / profil / parola / test siparişi / hesabı sil.
Parola `password_hash`; oturum belirteci çerezde (`__Host-qrc_session`, HttpOnly, SameSite=Lax), veritabanında yalnız SHA-256 özeti; durum değiştiren isteklerde `X-CSRF-Token`.
Hız sınırı (`rate_buckets`): üye ol 5/10 dk, giriş 10/dk + e-posta başına 10/15 dk, parola/silme 5/5 dk (IP başına). Yönetici oturumundan ayrıdır.
Config: `customer_session_ttl` (30 gün), `customer_cookie`, `test_orders` (gerçek ödeme bağlanınca `false`). `prune.php` süresi dolan oturumları siler.
E-posta: doğrulama, parola sıfırlama (1 sa) ve e-posta değiştirme bağlantıları `mail()` ile gider (`005_customer_recovery.sql`, `site_url`, `mail_from`). Belirteçler yalnız SHA-256 özeti olarak saklanır, tek kullanımlıktır. **Canlıya almadan önce bir hesap açıp e-postanın gerçekten ulaştığını doğrulayın** (SPF/DKIM yoksa spam'e düşebilir). Geliştirmede `mail_file` e-postaları dosyaya yazar.
Lisans bağlama: `006_customer_licenses.sql` (`customer_licenses`; `licenses` şemasına dokunmaz). Yönetim panelinde Lisans → "Müşteri hesabı" kartından müşterinin üyelik e-postası yazılır (`POST /api/admin/licenses/{id}/customer`, boş e-posta bağlantıyı kaldırır). Müşteri Hesabım › Lisans'ta paket, modüller, tarihler, alan adı ve maskeli anahtarı görür; anahtarı yalnız parolasını yeniden girerek açar (`POST /api/account/license-key`, 5/5 dk, `audit_events`'e `anahtar_musteri_goruntuledi` düşer). Yeni bağlamada müşteriye "lisansınız hesabınıza eklendi" e-postası gider (anahtar içermez; aynı müşteriye yeniden bağlamada ve kaldırmada gitmez; gönderilemezse panel bunu söyler). Arşivlenen lisans müşteriye görünmez; hesap silinince bağlantı silinir, lisans kalır.
Test: `/odeme/` test modunda giriş yapmış müşterinin siparişini `customer_orders`'a yazar (`status=test`).

### Hesap güvenliği notları

- **Lisans yalnız doğrulanmış e-postaya bağlanır.** Aksi halde adresi önceden kapan biri, yöneticinin gerçek müşteriye bağladığını sandığı lisansın anahtarını alabilirdi. Doğrulanmamışsa panel `email_not_verified` der.
- Parola sıfırlama e-postayı doğrulanmış sayar ve önceden başlatılmış tüm belirteçleri (e-posta değiştirme dahil) ile tüm oturumları iptal eder. Parola değişimi de aynı belirteçleri siler.
- Parolalar bcrypt'e SHA-256+base64 ön özetle verilir (bcrypt 72 baytta kırpar). **Bu değişiklikten önce açılmış hesaplar varsa parolalarını "Parolamı unuttum" ile yenilemeleri gerekir** (canlıda hesap yoksa etkisi yoktur).
- Hız sınırı eklemeyi önce dener, çakışmada yeniden dener; tükenirse reddeder (açık bırakmaz). Giriş sınırı e-posta+IP çiftine göredir: başkası bir hesabı kilitleyemez. Parola doğrulayan işlemler (parola, silme, e-posta, lisans anahtarı) hesap başına ortak sınıra tabidir; aynı adrese onay e-postası ve doğrulama yeniden gönderimi de sınırlıdır.
- Parola sıfırlama yanıtı e-posta gönderilmeden döner (`fastcgi_finish_request`/LiteSpeed eşdeğeri); kayıtlı ve kayıtsız adres süreyle ayırt edilemez.
- **Cloudflare/vekil arkasındaysanız** `trusted_proxies` + `real_ip_header` (örn. `HTTP_CF_CONNECTING_IP`) verin; aksi halde tüm kullanıcılar tek uç adresi sayılır ve hız sınırları birbirini engeller. Başlık yalnız güvenilen eşten okunur.
- `mail_file` yalnızca `php -S` (cli-server) altında geçerlidir.
- `giris/`, `hesabim/`, `odeme/` içindeki `.htaccess` çerçeveye gömmeyi (`X-Frame-Options`, `frame-ancestors`) ve Referer sızıntısını (`no-referrer`) kapatır; `mod_headers` gerekir. Bu sayfalar ziyaret ölçümüne de girmez.
- **E-posta numaralandırma kapalı:** `POST /api/account/register` adres kayıtlı olsun olmasın aynı `202` yanıtını verir ve oturum açmaz. Parola kayıt formunda alınmaz; adrese giden e-postadaki bağlantıda (`/giris/?dogrula=…`) posta kutusunun sahibi belirler (`POST /api/account/activate`). Böylece adresi önceden kapan biri parolayı bilemez. Kayıtlı (etkinleşmiş) adrese yalnız "zaten hesabınız var" bilgilendirmesi gider; bekleyen kaydı yeniden göndermek eski bağlantıyı geçersiz kılar; aynı adrese saatte en fazla 3 e-posta gider (aşıldığında yanıt yine aynıdır). Parolasız (bekleyen) hesapla giriş denemesi, bilinmeyen kullanıcıyla aynı süre ve yanıtla reddedilir. **Kayıt artık bir posta turu gerektirir; e-posta teslimatı çalışmıyorsa kimse üye olamaz — yayından önce doğrulayın.**
- Test: `php backend/tests/account-test.php` (sqlite, 64 kontrol; yukarıdaki açıkların regresyonlarını içerir). MySQL'e özgü davranış ve gerçek `mail()` burada denenmez.

## Yönetim paneli (`/yonetim/`)

- **Genel bakış / Canlı:** ziyaretçi, oturum, sayfa görüntüleme, tıklama, süre, çıkış oranı, önceki dönemle kıyas, kaynaklar, cihaz/tarayıcı/OS/ülke, utm.
- **Ziyaretçiler / Oturumlar:** kim, nereden, hangi cihazla geldi; oturum içi adım adım gezinti akışı. Bir ziyaretçinin verisi tek tıkla silinebilir (KVKK silme talebi).
- **Gezilen sayfalar / Tıklamalar / Olay akışı:** sayfa bazında görüntüleme, ortalama süre ve kaydırma; en çok tıklanan düğme ve bağlantılar.
- **Blog yazıları:** taslak/yayın, kapak yükleme (1200/720/OG otomatik), SSS/kaynak/ilgili çözümler, SEO alanları, önizleme. Yayınlanan yazı anında `/blog/`, `sitemap-blog.xml` ve `blog/feed.xml` içinde görünür.
- **Eklenti sürümleri:** zip yükle (taslak), yayına al, geri çek (bkz. Eklenti güncelleme).
- **Lisanslar:** oluştur/düzenle, paket şablonları, anahtarı göster/yeniden üret, domain kilidini kaldır, arşivle, aktivite geçmişi.
- **Sistem:** bekleyen veritabanı güncellemeleri ("Şimdi güncelle"), blog eşitleme durumu, sunucu gereksinimleri. Yeni sürüm yüklendikten sonra
  bu ekranı açın; bekleyen güncelleme varsa önce veritabanı yedeği alın.

## Eklenti güncelleme (`/v1/update-check`, `/v1/download`)

Müşteri eklentisi (qr-menu-suite) WP'nin güncelleme ekranından tek tıkla güncellenir. Lisans kuralları `/v1/validate` ile aynıdır
(`Validator::checkLicense`: geçerli + aktif + süresi dolmamış + domain eşleşmesi/kilidi + sürüm kaydı).

**Kurulum:** `007_plugin_releases.sql` (yeni `plugin_releases`; `audit_events.license_id` NULL olabilir; `licenses.last_update_check_at`).
Config: `update_token_key` (yeni, ≥32 bayt rastgele; `key_pepper`'dan türetilmez — boşsa uçlar 404), `release_dir` (belge kökü DIŞI;
içindeyse yükleme/indirme kapanır), `release_max_bytes` (varsayılan 25 MB; PHP `upload_max_filesize`/`post_max_size` ≥ bu değer), isteğe bağlı `update_base_url`.

### `POST /v1/update-check` (takma ad: `/wp-json/qmls/v1/update-check`)

İstek (`Content-Type: application/json`):
```json
{"api_key":"ORNEK-ANAHTAR-0000","domain":"ornek-restoran.com","version":"1.2.0","php":"8.2.10","wp":"6.6.2"}
```
Güncelleme var:
```json
{"status":"active","guncel":false,"version":"1.3.0","changelog":"- Düzeltmeler","requires_php":"8.1","requires_wp":"6.0",
 "tested_wp":"6.7","sha256":"<64 hex>","size":1843200,"package_url":"https://qrmenuofficial.com/v1/download?t=<belirteç>",
 "domain":"ornek-restoran.com","expires_at":1797795000,"sig":"<base64>"}
```
Güncel: `{"status":"active","guncel":true,"domain":"…","expires_at":…,"sig":"…"}`. Daha yeni sürüm PHP yüzünden verilemiyorsa ek olarak
`"neden":"php_yetersiz","requires_php":"8.3","engellenen_surum":"1.4.0"` (uyan daha düşük yayın varsa o teklif edilir).
Lisans sorunu: `status` = `invalid` (404) / `inactive` / `expired` / `domain_mismatch` (200), paket alanı yok, yine imzalı. 429 imzasızdır.
Yalnız `yayinda` ve istemciden büyük sürümler (semver, `version_compare`) teklif edilir; `taslak` ve `geri_cekildi` asla.

**İmza (Ed25519, `license_signing_key`):** eklenti `sig`'i `/v1/validate` ile AYNI açık anahtarla doğrular
(`php backend/bin/gen-signing-key.php` çıktısındaki `PUBLIC_KEY`; eklentide `QRMS_License_Client::PUBLIC_KEY` sabiti — sunucudan çekilmez,
eklentiye gömülüdür). İmzalanan mesaj satır satır (`\n`), eksik alan boş dize:
```
qrmsu1 · status · domain · guncel(1|0) · version · sha256 · size · package_url · requires_php · requires_wp · tested_wp · sha256(changelog) · neden · expires_at
```
Eklenti: `domain` kendi alan adına eşit, `expires_at` gelecekte olmalı; indirilen zip'in SHA-256'sı `sha256` ile karşılaştırılmalı.

### `GET /v1/download?t=<belirteç>`

Belirteç: `base64url({r:release_id,d:domain,l:license_id,e:exp})` + `.` + HMAC-SHA256 (`update_token_key`), 15 dk.
Domain isteğin Origin/Host'undan değil belirteçten alınır; lisansın hâlâ aktif/süresi dolmamış/domain'inin aynı olduğu yeniden kontrol edilir.
Başarılı: `application/zip`, `Content-Length`, `Cache-Control: no-store`, dosya akış olarak. Her ret tek tip `404 {"status":"not_found"}`.
Hız: IP başına 20/saat (geçersiz belirteçler dahil), lisans başına 10/saat → 429 + `Retry-After`. Her indirme `audit_events`
(`eklenti_indirildi`, `v1.3.0 ip:<HMAC özeti>`). api_key ve belirteç hiçbir kayda yazılmaz.

### Yayın adımları (telefondan)

1. Eklentiyi zip'leyin: kök klasör `qr-menu-suite/`, ana dosya `qr-menu-suite/qr-menu-suite.php`, başlıkta `Version: 1.3.0`.
2. `/yonetim/` → **Eklenti sürümleri** → zip seç, sürüm (`1.3.0`), PHP/WP alanları, değişiklik notları → **Yükle (taslak)**.
   Sunucu zip'i çıkarmadan dizinini okur; kök klasör/başlık sürümü uyuşmazsa, `../`, mutlak yol, ters bölü veya symlink varsa reddeder; SHA-256'yı hesaplar.
3. Kartta SHA-256'yı kontrol edin → **Yayına al**. Sorun çıkarsa **Geri çek** (geri alınamaz; düzeltip yeni sürüm yükleyin).
4. Tüm işlemler kartın altındaki "Son işlemler"de ve `audit_events`'te görünür.

Test: `php backend/tests/update-test.php` (sqlite, 61 kontrol).

## Ziyaretçi takibi

`global/src/analytics.js` (tüm sayfalarda, `node global/build.mjs` ile paketlenir) çerez onay çubuğunu gösterir.
**Onay yoksa tarayıcıda kimlik üretilmez, sunucuya istek gitmez.** DNT/GPC açıksa çubuk da çıkmaz. Onayla: sayfa görüntüleme,
tıklanan bağlantı/düğme etiketi, kaydırma derinliği, etkin süre → `POST /api/collect`. Form içeriği ve tuş vuruşu okunmaz.
Bot UA'ları, yanlış `Origin` ve IP başına 120 istek/dk üstü atılır. Yasal metinler (`yasal/legal-data.mjs`) bu davranışı anlatır;
kapsam, saklama süresi veya veri alanları değişirse metinler aynı değişiklikte güncellenmelidir.
Ülke için CDN başlığı (`CF-IPCountry`) gerekir; yoksa ülke boş kalır.

## Blog

İçerik veritabanındadır. Sayfalar `BlogView.php` ile `blog/build.mjs` şablonuyla aynı HTML'i üretir; header/footer
`global/dist/partials/*` dosyalarından gelir (global header değişince `node global/build.mjs` çalıştırıp commit'leyin).
Veritabanı erişilemezse depodaki statik `blog/**/index.html` çıktısı sunulur.

**Depodan yazı yayınlama (`Site/PostSync.php`):** `blog/posts*.mjs` değişince `node blog/build.mjs` çalıştırılır; bu komut statik sayfaları,
`backend/data/posts.json` ve `posts-index.json` dosyalarını üretir. Sunucuya yüklendiğinde ilk blog isteği dosyanın değiştiğini görür ve
yeni yazıları veritabanına ekler, depodan güncellenen yazıları yeniler. Panelden düzenlenmiş yazıya dokunulmaz, panelden silinen yazı geri gelmez.
Elle içe aktarma (`backend/bin/import-posts.php`) gerekmez. Yeni ve değişen adresler `IndexNow.php` ile Bing/Yandex'e bildirilir
(Google IndexNow kullanmaz; onun için `sitemap.xml` ve Search Console geçerlidir).

## Lisans sunucusunu WordPress'ten aktarma

Anahtarlar aynen korunur, müşteri eklentilerinde değişiklik gerekmez; eski adres `/wp-json/qmls/v1/validate` çalışmaya devam eder.

1. Eski WP sitesinde: `wp eval-file wp-content/plugins/qr-menu-license-server/tools/qmls-export.php > ~/lisanslar.json`
2. Yeni sistemde: `php backend/bin/import-wp-licenses.php ~/lisanslar.json --dry-run`, sonra `--dry-run` olmadan.
3. Dosyayı silin (düz API anahtarı içerir). Alan adı yeni sunucuya yönlendiğinde müşteri sitelerine dokunmanız gerekmez.

Not: İstemci eklentisi `domain` karşılaştırmasını `www.`/protokol/port farklarını yok sayarak yapar (WP'deki kuralla aynı); kayıtlı domainler normalize edilerek aktarılır.

## Test

`php -S 127.0.0.1:8080 -t . backend/tests/dev-router.php` (`require_https => false` yapılandırmasıyla, boş bir test veritabanında), sonra
`BASE=… ADMIN_PASS=… bash backend/tests/smoke.sh` (analitik sayaçları boş veritabanı ister): takip, analitik, blog CRUD + XSS temizliği, lisans doğrulama ve erişim kapalılığını doğrular.
Blog eşitleme ve sürüm göçleri: `QR_TEST_DSN='mysql:host=…;dbname=test' QR_TEST_USER=… QR_TEST_PASS=… php backend/tests/sync-test.php`
(boş test veritabanı; tabloları kendisi kurar). Diğerleri: `account-test.php`, `signing-test.php`, `update-test.php`.

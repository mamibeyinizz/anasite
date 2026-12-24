# QR Menu Official — Ana Site

QR Menu Official'ın ana satış sitesi için çalışma alanı.

## Backend ve yönetim paneli

Site artık **PHP + MySQL** destekli hostingde çalışır: `/yonetim/` yönetim paneli (ziyaretçi analitiği, blog yazma, lisans sunucusu), onaylı ziyaretçi takibi, veritabanından blog ve eski WordPress lisans sunucusunun yerine geçen `/v1/validate` (+ `/wp-json/qmls/v1/validate`). Kurulum, mimari ve aktarım: **`backend/README.md`**. Tüm sayfalara giren çerez onay çubuğu `global/src/analytics.js` içindedir; yasal metinler buna göre güncellenmiştir.

## Branch ve kod durumu

- **`main`:** Homepage Section 1–12, `/paketler/` ve `/moduller/` birleşik durumdadır (`086f81b` — `claude/paketler-pricing-page-xtgd41` merge).
- Birleştirme kaynağı: `claude/paketler-pricing-page-xtgd41` (içinde `claude/qr-menu-section-9-strategy-eircho` geçmişi, `/paketler/`, `/moduller/` ve doküman senkronu).
- Yedek referans (merge öncesi Hero-only `main`): `backup/main-before-active-branch-merge` → `7708e45`.
- Paralel branch'ler (`claude/section-6-chatbot-qa-wzuiu1`, `claude/qr-menu-site-structure-0oxcst`) ayrı geçmişte kaldı; ayrıntılar merge raporunda.

## Yapı

- `index.html` — Ana sayfa. Section 1–12 bu dosyada entegredir.
- `HOMEPAGE_ARCHITECTURE.md` — Section mimarisi ve güncel section sırası (**kaynak doküman**)
- `HOMEPAGE_BLUEPRINT.md` — Section bazlı içerik ve görsel blueprint
- `PRODUCT_SCREEN_ASSETS.md` — Gerçek ürün ekranı asset kaynakları ve durumu
- `DESIGN_SYSTEM.md` — Tasarım sistemi dokümantasyonu
- `CONTENT_STRATEGY.md` — İçerik/copy stratejisi ve ürün gerçekliği sınırları
- `sections/` — Sayfa bölümlerinin ayrı kaynak dosyaları
- `paketler/` — `/paketler/` fiyat sayfası (içerik: `paketler/packages-data.js`)
- `moduller/` — `/moduller/` modül dizini + 11 modül sayfası. İçerik ve sunum (bölüm sırası, sahne tipi, temsili arayüz tanımı) `moduller/module-data.js`; üretim `node moduller/build.js`; ortak tasarım `module-page.css`. Kalite kontrolü: `node moduller/qa.mjs` (Playwright varsa 12 genişlikte taşma, dokunma hedefi, klavye, reduced-motion ve gerçek kaydırma testi).
- `global/` — **Ana site global header + footer** (tek kaynak). `nav-data.mjs` (bağlantılar; modül adları `module-data.js`'ten), `render.mjs` (HTML), `inject.mjs` (sayfaya yerleştirme), `src/` (header/footer CSS+JS), `dist/` (üretilmiş CSS/JS + başvuru HTML). **Statik yayında Node çalışmaz:** `node global/build.mjs` yerelde çalıştırılır ve sonuç commit edilir; `index.html` ve `paketler/index.html` içine header/footer doğrudan yazılır (`<!-- QRMO:HEADER:START -->…END -->` işaretçileri arasında; komut tekrar çalıştırılabilir). Modül sayfaları (`moduller/build.js`) ve SSS (`sss/build.mjs`) aynı `applyGlobal()` fonksiyonunu kendi üretimlerinde çağırır. Sıra: `node sss/build.mjs && node moduller/build.js && node yasal/build.mjs && node global/build.mjs`. Kontrol: `node global/qa.mjs`. Bağlantılar sayfa derinliğine göre **göreli** yazılır (alt dizinde yayında da çalışır). SSS iki adrese üretilir (`sss/index.html` = `/sss/`, `sss.html` eski adres; bağlantılar göreli). İletişim sayfası `/iletisim/` (`iletisim/index.html`): telefon ve e-posta. Header'daki birincil CTA ("İletişime Geçin") ve footer "Talep Formu" bu sayfaya gider (`global/nav-data.mjs`); aynı sayfaya giden ikinci bir "Bize Ulaşın" bağlantısı bilerek yoktur. "Canlı Menüyü Gör" (header, drawer, footer) `/canli-menu/` sayfasına gider (`nav-data.mjs` → `secondary.path`).
- `canli-menu/` — `/canli-menu/` canlı demo sayfası: Temel/Pro/Plus sekmeleri, deneme görevleri, masaüstü/tablette masa kartı QR'ı, mobilde alt dock. Demo adresleri `canli-menu/index.html` içindeki bağlantılarda (temel → `temel.`, Pro → `test.`, Plus → `full.qrmenuofficial.com`); fiyat satırı `paketler/packages-data.js`'ten okunur. Adres değişirse `canli-menu/make-qr.py` (gerekir: `pip install segno`) ile `canli-menu/qr/*.svg` yeniden üretilir.
- `giris/` · `hesabim/` · `hesap/` — **Müşteri hesabı.** `/giris/` giriş + üye ol (sekmeli; `?sekme=uye`, `?next=odeme/…` ile ödemeden dönüş), `/hesabim/` genel bakış, siparişler, profil (alan adı dahil), güvenlik (parola, çıkış, hesabı sil). Ortak CSS/JS `hesap/` (`hesap.js` = API istemcisi). Sunucu: `backend/src/Account/Accounts.php`, `/api/account/*`, `backend/migrations/004_customers.sql` (PHP+MySQL gerekir; statik barındırmada sayfalar "hesap hizmetine ulaşılamıyor" der). `/odeme/` artık giriş ister; test siparişi hesaba `QMO-…` referansıyla kaydedilir (tutar saklanmaz, fiyat `paketler/packages-data.js`'ten okunur). **Lisans:** yönetim panelinde Lisans → "Müşteri hesabı" ile müşteri e-postasına bağlanır; Hesabım › Lisans anahtarı parola doğrulamasıyla gösterir (`backend/migrations/006_customer_licenses.sql`). Header'daki "Giriş Yap/Hesabım" bağlantısı `global/src/account-link.js` ile `localStorage.qrmo_hesap` işaretine göre değişir. Üye olurken parola istenmez: adrese gelen bağlantıda parola belirlenir (adres kayıtlı olsun olmasın aynı yanıt, e-posta numaralandırması yok). E-posta doğrulama, parola sıfırlama (`/giris/?sifirla=…`) ve e-posta değiştirme vardır (PHP `mail()`; `backend/config.php` → `site_url`, `mail_from`). Header'da birincil CTA "İletişime Geçin" olarak kalır; solunda minimal "Giriş Yap / Kayıt Ol" bağlantıları durur (oturum varsa yalnız "Hesabım"; `global/src/account-link.js`). Dar masaüstünde yalnız hesap simgesi, 1140px'ten itibaren "Giriş Yap", 1280px'ten itibaren "Kayıt Ol" görünür (`global/src/header.css`, genişlik bantları); mobilde drawer'daki hesap kartı kullanılır. 
- `yasal/` — Yasal sayfalar: `/gizlilik/` (Gizlilik Politikası + KVKK Aydınlatma Metni), `/cerez-politikasi/`, `/kullanim-sartlari/`. İçerik `yasal/legal-data.mjs`, tasarım `yasal/yasal.css`, üretim `node yasal/build.mjs`. Footer "Yasal Bilgiler" kolonu bunlara bağlanır. Metinler yalnızca sitenin gerçekte yaptığını anlatır (form e-posta taslağı hazırlar, sunucuya kaydetmez; çerez ve üçüncü taraf betik yok; yalnızca sessionStorage). **Siteye analiz/reklam aracı, form sunucusu veya çerez eklenirse ilgili metin aynı değişiklikte güncellenir.**
- `sitemap-paketler-moduller.xml` — `build.js` çıktısı; `lastmod` değerleri `seo/lastmod.js` ile yalnız `<main>` içeriği değişince ilerler (`seo/lastmod.json` commit edilir)
- `blog/` — `/blog/` blog ana sayfası + yazılar. İçerik `blog/posts.mjs` (tek kaynak); üretim `node blog/build.mjs` (header/footer `applyGlobal()` ile; `sitemap-blog.xml` ve `blog/feed.xml` de yazılır). Kapaklar özgün SVG sahnelerden `node blog/covers.mjs` ile `assets/blog/` altına WebP/JPG üretilir. Kontrol: `node blog/qa.mjs`. Yeni sıra: `node sss/build.mjs && node moduller/build.js && node global/build.mjs && node global/build404.mjs && node blog/build.mjs`.
- `seo/` — Keyword araştırması (`keywords.csv`), 20 içerik takvimi (`content-calendar.csv`), yöntem notu (`README.md`).
- **Tipografi:** tüm sayfalar tek ölçeği kullanır (Manrope, 14 rol, mobil/tablet/masaüstü sabit değerler): kaynak `global/src/type-scale.css`, sınıf→rol eşlemesi `global/src/type-scale-pages.css`, ana sayfa `css/home-type-scale.css`. Kurallar `CLAUDE.md` ve `DESIGN_SYSTEM.md` §3. Denetim: `node tools/type-scale-qa.mjs` (statik sunucu gerekir). Yeni sayfa bu ölçeğe tabidir.
- `robots.txt`, `sitemap.xml` (index → `sitemap-paketler-moduller.xml` + `sitemap-landing.xml` + `sitemap-blog.xml`)
- `css/` — Stil dosyaları
- `js/` — JavaScript dosyaları
- `assets/` — Görsel ve statik dosyalar

### `sections/` dosyaları

| Dosya | Durum |
|---|---|
| `section-6-chatbot.html` | Aktif kaynak (Section 6) |
| `section-7-service.html` | Aktif kaynak (Section 7) |
| `section-8-analytics.html` | Aktif kaynak (Section 8) |
| `section-9-transition.html` | **Aktif kaynak** (Section 9 — Geçiş Kararı) |
| `section-10-installation.html` | **Aktif kaynak** (Section 10 — Kurulum) |
| `section-11-faq.html` | **Aktif kaynak** (Section 11 — FAQ / İtirazlar) |
| `section-8c-demo-cta.html` | **Aktif kaynak** (Section 8C — Demo CTA: modüllerden sonra, `/canli-menu/`; Section 12 tasarımını kullanır) |
| `section-12-final-cta.html` | **Aktif kaynak** (Section 12 — Son CTA) |
| `section-9-security.html` | **Arşiv / yetim kaynak.** Güvenlik artık homepage section'ı değildir; `index.html` bu dosyayı kullanmaz |

## Güncel section sırası

| # | Section | Durum |
|---|---|---|
| 1 | Hero | Uygulanmış |
| 2 | Ürün Haritası / Neler Sunuyoruz | Uygulanmış |
| 3 | Çoklu Dil (eski ad: Dil Çeviri Modülü) | Uygulanmış |
| 4 | QR Masa | Uygulanmış |
| 5 | Akıllı Filtre | Uygulanmış |
| 6 | Chatbot / Menü Asistanı | Uygulanmış |
| 7 | Garson + Hesap + Servis Paneli | Uygulanmış |
| 8 | Analytics | Uygulanmış (Menü Mühendisliği uygulanmadı) |
| 9 | Geçiş Kararı | Uygulanmış |
| 10 | Kurulum | Uygulanmış |
| 11 | FAQ / İtirazlar | Uygulanmış (kilitli) |
| 12 | Son CTA | Uygulanmış (kilitli) — CTA hedefi TBD |

## Homepage akışı dışındaki kayıtlar

- **Yorum / Feedback:** **Planlı — mevcut akıştaki yeri henüz belirlenmedi.** Hiç kodlanmamıştır ve "çıkarıldı" olarak işaretlenmemiştir. Ürün modülü mevcuttur; ayrıntılar `HOMEPAGE_ARCHITECTURE.md` (Ek A).
- **Güvenlik:** Aktif homepage section'ı **değildir.** Section 9 olarak `1f87b17`'de eklenmiş, `3fc368e`'de yerine Geçiş Kararı konmuştur. Kaynak `sections/section-9-security.html` arşivdir; masa oturumu güvenliği itirazı artık FAQ'de (Section 11) cevaplanır; arşiv dosyası kaynak referansı olarak kalır. Ayrıntılar `HOMEPAGE_ARCHITECTURE.md` (Ek B).

## Bilinçli olarak açık kalan konular

- **Yasal sayfalar (`/gizlilik/`, `/cerez-politikasi/`, `/kullanim-sartlari/`) hukuki inceleme bekler.** Ticaret unvanı, açık adres, MERSİS/VERBİS bilgisi ve yetkili mahkeme repoda yoktur; `yasal/legal-data.mjs` içindeki `TODO (site sahibi)` yorumlarına eklenmelidir. "Hakkımızda" sayfası da bu bilgiler olmadan yazılmadı (uydurma şirket bilgisi yok).

- Section 9 ve Section 12 CTA'larının (ikisi de "Geçiş İçin Bilgi Alın") hedefi **TBD**. Telefon ve e-posta `/iletisim/` sayfasındadır; bu, randevu formu, demo, WhatsApp veya checkout değildir. Bu iki CTA ve paket seçim düğmeleri bağlanmamıştır. CTA'lar klavyeyle erişilebilsin diye `href`'siz `<a>` yerine gerçek `<button type="button" data-cta-target="TBD">`'dır; tıklanınca "henüz etkin değil" bilgisi gösterir. Hedef gelince elemanı `<a href="…">` yapmak yeterlidir (CSS `[href]` durumunu zaten tanır). `/paketler/` "… paketi seç" düğmeleri aynı mantıkla `paketler/packages-data.js` içindeki `cta.href` alanına bağlıdır.
- Section 8B (Menü Mühendisliği) uygulanmamıştır.
- Yorum/Feedback modülünde Google yorum yönlendirmesi (review gating, varsayılan açık, eşik 3.5) ve Google yorumu karşılığı indirim (varsayılan kapalı) bulunur; bu davranış CONTENT_STRATEGY.md madde 8/10 ile çelişir ve ayrı bir karar konusudur.
- Kurulum: ürün kodundan (qr-menu-suite `ed14cb3`) doğrulanan — WordPress eklentisi (WP 6.0+, PHP 7.4+), alan adına bağlı lisans anahtarıyla etkinleştirme, modüllerin lisansa göre açılması, Menü Asistanı için Gemini API anahtarı alanı, Servis Paneli için Firebase ayarları. Hâlâ **TBD**: kurulumu kimin yaptığı, süre, paket/lisans içerikleri, API anahtarını kimin sağladığı, toplu ürün içe aktarma, personelin panele erişim yolu.
- Section 3–8'deki "… İncele" bağlantıları (hepsi `href="#"` idi) kaldırılmıştır; repo içinde gerçek bir hedefleri yoktu. Bu bölümlerde bölüm içi CTA bulunmaz.
- Hero CTA'sı: metin "Paketleri İnceleyin", hedef `https://qrmenuofficial.com/paketler/` (repo geçmişinde Hero'nun orijinal production kodu bu adresi "paketler sayfası" olarak tanımlar; sayfanın içeriği bu ortamdan doğrulanamamıştır). Hero'daki "Teknik bilgi gerekmez" satırı kaldırılmış, yerine doğrulanmış "Müşteri menüyü uygulama indirmeden, tarayıcıdan açar" yazılmıştır.
- Section 3'teki doğrulanmamış "+150% Gelir potansiyeli" / "86% Tekrar ziyaret potansiyeli" istatistikleri kaldırılmış, yerine rakamsız ve doğrulanmış bir not konmuştur.

Ayrıntılar: `HOMEPAGE_ARCHITECTURE.md` madde 13.

### SEO yardımcı komutları
- `node tools/home-css-extract.mjs` — Ana sayfadaki ardışık gömülü `<style>` bloklarını kural sırasını koruyarak `css/home-sections.css`'e taşır (önbelleğe alınır, HTML küçülür). Bir bölüm `sections/*.html`'den yeniden yapıştırılırsa tekrar çalıştırın; tekrar çalıştırmak güvenlidir.
- `node tools/home-jsonld.mjs` — Ana sayfanın Organization + WebSite + SoftwareApplication yapılandırılmış verisini yazar; fiyatları `paketler/packages-data.js`'ten okur. Fiyat değişince tekrar çalıştırın.
- `node tools/llms-txt.mjs` — Yapay zekâ arama motorları için `llms.txt` (site özeti, paketler, modüller, blog). `node blog/build.mjs` her çalıştığında kendiliğinden yenilenir. Canlı blog veritabanında olduğu için panelden eklenen yazılar bu dosyaya `blog/posts.mjs`'e de eklenmedikçe girmez.
- `node tools/paketler-statik.mjs` — `/paketler/` sayfasındaki `<noscript>` özetine paket verisinden tam fiyat ve özellik tablosu yazar (JavaScript çalıştırmayan tarayıcılar ve yapay zekâ tarayıcıları için). `packages-data.js` değişince tekrar çalıştırın.
- Site haritası (`sitemap-paketler-moduller.xml`) `node moduller/build.js` ile üretilir; `noindex` sayfalar (ör. mesafeli satış) haritaya konmaz.

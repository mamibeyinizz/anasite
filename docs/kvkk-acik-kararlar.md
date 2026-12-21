> **Taslak — yayından önce avukat incelemesi gerekir.** Bu dosya hukuki görüş değil, koddan çıkarılmış tespitler ve açık soru listesidir (21 Aralık 2026; `aiapp`, `qr-menu-suite`, `anasite`).

# KVKK — Açık Kararlar, Avukata Sorular, Kod–Metin Uyumsuzlukları

Taslaklar: `docs/kvkk/veri-isleme-sozlesmesi.md`, `aydinlatma-personel.md`, `aydinlatma-qr-menu-musteri.md`, `saklama-sureleri.md`.

## 1. Engelleyici bulgular (imzadan / yayından önce çözülmeli)

1. **Servis hesabı anahtarı müşteri sitesinde.** Eklenti eski bağlantı yolunda Firebase servis hesabı JSON'unu İşletmenin WordPress veritabanında (`qmo_firebase_sa`) saklayabiliyor. Firebase projesi (`mami-af076`) tüm işletmeler için tek ise bir işletmenin WP yöneticisi (veya o siteyi ele geçiren biri) **tüm işletmelerin** personel ve sipariş verisine erişebilir. Bu durumda KVKK m.12 kapsamında yeterli tedbir iddia edilemez. İmzalı site anahtarı yolu (`pairSite`) varken eski yol kapatılmalı ve kurulu sitelerdeki anahtarlar iptal edilmeli.
2. **Şube silme tam silme değil.** Uygulamadaki "Şube sil" (`AppViewModel.deleteBranch`) yalnız `branches/{id}` belgesini siler. Personel, Auth hesapları, vardiya, sipariş, çağrı ve kayıtlar sahipsiz kalır. Sözleşme sonunda silme taahhüdü için Admin SDK ile çalışan bir şube silme betiği gerekir (kodda yok).
3. **Çok kiracılı tek proje + `admin` rolü.** Firestore kurallarında `admin` tüm şubeleri okur ve yazar. Bu rol Hizmet Sağlayıcıda mı, İşletmede mi? İki farklı işletmenin sahibi `admin` ise birbirinin verisini görür. Rol dağılımı (işleyen mi, sorumlu mu) buna göre değişir.

## 2. Avukata sorular

1. **Yurt dışı aktarım (m.9, 7499 s.K.):** Veri uygulamadan ve eklentiden doğrudan Google'a akıyor. Aktaran İşletme mi, Hizmet Sağlayıcı mı? Hangi standart sözleşme türü (sorumlu→işleyen, işleyen→işleyen) ve kimin imzalayıp 5 iş günü içinde Kurula bildireceği? Google'ın kendi veri işleme şartları Kurul standart sözleşmesinin yerine geçer mi?
2. **Gemini:** İşletme kendi API anahtarını giriyor (`gemini_api_key`). Google bu durumda İşletmenin doğrudan işleyeni mi; Hizmet Sağlayıcının alt işleyen listesinden çıkarılabilir mi? İşletmeye anahtar biz sağlıyorsak ne değişir?
3. **Sipariş notları:** Müşteri serbest metne alerji/sağlık bilgisi yazabiliyor ve bu metin yurt dışına (Firebase, Gemini) gidiyor. Özel nitelikli veri (m.6) riski nasıl yönetilmeli: uyarı yeterli mi, açık rıza mı, alan kısıtı mı?
4. **Çalışan konumu:** Vardiya başlatırken konum cihazda kontrol ediliyor, saklanmıyor; şubelerde varsayılan **açık**. Meşru menfaat yeterli mi; varsayılanın açık olması sorun mu?
5. **VERBİS:** Hizmet Sağlayıcı (çalışan sayısı/ciro eşiği, ana faaliyetin özel nitelikli veri olmaması) ve işletmeler için kayıt yükümlülüğü var mı? Veri işleyen sıfatı VERBİS kaydını gerektirir mi?
6. **Eklenti desteği:** Kurulum/destek için İşletmenin WP paneline erişiyorsak eklenti verisi için de veri işleyen sayılır mıyız?
7. **İhlal bildirim süresi:** İşleyen → sorumlu için 24 saat önerildi (sorumlunun Kurula 72 saati olduğu için). Uygun mu?
8. **Personel kayıtlarının saklanması:** Vardiya/mola kayıtları iş hukuku saklama sürelerine tabi mi; silinen personelin adı `kullaniciOlaylari` ve `calls.onaylayanAd` içinde ne kadar kalabilir?
9. **Ana sözleşme eksik:** Kullanım şartları yalnız siteyi kapsıyor; uygulama + eklenti için bir hizmet/lisans sözleşmesi (DPA'nın eki olacağı) yok. Mesafeli satış metni bunun yerine geçer mi?

## 3. Karar bekleyen maddeler

| Madde | Seçenekler / not |
|---|---|
| Yurt dışı aktarım mekanizması | Standart sözleşme (tür ve imzacılar), Kurula bildirim — §2.1 |
| Firestore konumu | Repoda yazmıyor (`firebase-applet-config.json` yalnız `(default)` diyor); Firebase konsolundan okunup metinlere yazılmalı. Fonksiyonlar `europe-west1`. |
| Firebase saklama süreleri | `orders`, `calls`, `tickets`, `shifts`, `audit_logs`, `kullaniciOlaylari`, `siteAnahtarOlaylari`, `announcements` için süre yok (bkz. `saklama-sureleri.md`). Öneri: süre belirlenip zamanlanmış silme veya Firestore TTL. |
| `pairings` TTL | `expiresAt` üzerinde TTL politikası (functions README de öneriyor) |
| `rate_limits` TTL | Firestore'da temizlik yok |
| Eklenti varsayılanları | `qrm_saklama_gun` varsayılan 0 (yorum ad/telefon, ödül e-posta/IP, form verisi süresiz). Varsayılan değer verilmeli mi? |
| Lisans kayıtları | `licenses`, `audit_events` için silme yok; vergi saklama süresine bağlanmalı |
| VERBİS | §2.5 |
| Kimlik bilgileri | Unvan, adres, MERSİS, VERBİS, KVKK iletişim e-postası, KEP: hiçbiri repoda yok (`SELLER` boş) |
| Personel uygulaması gizlilik politikası | Play Store bir gizlilik politikası URL'si ister; `aiapp` deposunda yok. Personel aydınlatma metni işletmenin, uygulama gizlilik politikası Hizmet Sağlayıcının yükümlülüğüdür. |

## 4. Kod ↔ metin uyumsuzlukları

| Metin ne diyor | Kod ne yapıyor | Durum |
|---|---|---|
| `mesafeli-satis`: eklenti "lisans anahtarını ve alan adını" gönderir | Ayrıca **eklenti sürümü** gönderiliyor, `client_version` ve `last_seen_at` olarak saklanıyor (`Validator.php`) | **Düzeltildi** (legal-data.mjs) |
| `gizlilik` lisans doğrulamasından hiç söz etmiyordu | Lisans sunucusu anahtar, alan adı, sürüm, alan adı kilit olayı ve IP özeti (hız sınırı) işliyor | **Eklendi**: "Lisans doğrulaması" bölümü |
| `gizlilik` "işletmelerin menü ve panel verileri kapsam dışı" diyip kimin sorumlu olduğunu söylemiyordu | Personel ve sipariş verisi Firebase'de Hizmet Sağlayıcı altyapısında işleniyor | **Eklendi**: "İşletmeler adına işlenen veriler" bölümü (işleyen sıfatı) |
| Görevdeki veri listesi personel konumunu içermiyordu | Manifest `ACCESS_FINE_LOCATION`; vardiya başlatırken konum alınıyor (cihazda karşılaştırılıyor, saklanmıyor) | Taslaklara eklendi |
| Görevde "cleanupOrders temizlik" varsayımı | `cleanupOrders` **silmez**, yalnız durum değiştirir (`zaman_asimi`, `acikKaldi`) | Saklama tablosunda "süresiz" |
| functions README: eşleştirme kodu 15 dk ömürlü | Süresi dolan **kullanılmış** kodlar silinmiyor, birikiyor | TTL önerisi |
| Eklenti README: imza mesajı `"qrms1\n…"` | Sunucu `"qrms2\n…\n<validUntil>"` imzalıyor (`Validator::signedMessage`) | Hukuki değil; README güncellenmeli |
| `gizlilik` "Aktarım" bölümü: e-posta sağlayıcıları için "m.9 hükümlerine uygun olarak" | Hangi mekanizma olduğu belirtilmemiş; 7499 sonrası m.9 belirli bir güvence ister | Açık karar |
| `deleteStaffUser` açıklaması "Geçmiş KALIR" | Aydınlatma metinlerinde hesap silmenin her şeyi sildiği izlenimi verilmemeli | Personel metninde açıkça yazıldı |

## 5. Bu değişiklikte yayına giren metin

`yasal/legal-data.mjs` → `node yasal/build.mjs`: gizlilik sayfasına iki bölüm ve kapsam paragrafı, mesafeli satışa "eklenti sürümü", güncelleme tarihi 21 Aralık 2026. Kaynakta (`legal-data.mjs`) taslak işareti HTML yorumu olarak duruyor; site deploy edilirse bu bölümler avukat incelemesinden önce yayına çıkar. **İstenmiyorsa bu dal birleştirilmeden önce inceleme yapılmalı.**

## 6. Personel uygulaması gizlilik politikası (`/gizlilik/personel-uygulamasi/`)

Sayfa: `yasal/legal-personel-app.mjs` → `node yasal/build.mjs`. Sayfada görünür "Taslak — avukat incelemesi bekliyor" notu var (`draft` alanı); onaydan sonra kaldırılır. Play formu: `docs/kvkk/play-data-safety.md`.

| Karar | Not |
|---|---|
| **Uygulama dışı silme talebi kanalı** | Play "account deletion" şartı için zorunlu (e-posta veya web formu). Geçici kanal: kvkk@qrmenuofficial.com (posta kutusu henüz açılmadı/doğrulanmadı), yanıt süresi 30 gün. Kanal çalışmadan Data safety'de "silme talebi: Evet" denmemeli. Yanıt süresi (öneri: 30 gün, KVKK m.13) de boş |
| Uygulama içi silme | Personel kendi hesabını silemez; yalnız yönetici (`deleteStaffUser`). Hesaplar yönetici tarafından uygulama içinde açıldığı için Play bunu "uygulama içinde hesap oluşturma" sayıp uygulama içi silme yolu da isteyebilir. Seçenek: Ayarlar'a "Hesabımın silinmesini iste" (yöneticiye talep) ekle — `aiapp` değişikliği |
| İşleyen olarak talebi yerine getirme | Personel bize yazarsa: işletmeye bildirip talimatla mı sileriz, doğrudan mı? Metin "işletmeye bildirir, talimatla" diyor; DPA'daki ilgili madde ile uyumlu olmalı |
| Analitik / çökme SDK'sı | **Yok** (Crashlytics/Analytics bağımlılığı yok) → onay mekanizması gerekmiyor. Eklenirse metin + Data safety + onay kararı aynı değişiklikte |
| Konum açıklama ekranı | Uygulama konumu yalnız ön planda alıyor; Play'in zorunlu "prominent disclosure" şartı arka plan konum içindir. Yine de izin isteminden önce tek ekranlık açıklama önerilir (`WaiterMainScreen.kt:758-770` doğrudan sistem istemini açıyor) — `aiapp` değişikliği |
| Şube konumu Data safety'de | Müdürün cihaz GPS'iyle aldığı şube koordinatı sunucuya gidiyor. "Hassas konum — isteğe bağlı" beyanı önerildi (güvenli taraf) |
| OpenFreeMap / Nominatim | Repoda hiçbir metinde geçmiyordu; IP + şube koordinatı gidiyor. Nominatim kullanım politikası tanımlayıcı User-Agent ve düşük hacim ister (`QRServis-AndroidApp/1.0` var). Hizmet sağlayıcı istisnası mı, "paylaşım" mı — teyit |
| Süresiz kayıtlar | `announcements` (+`reads`), `audit_logs`, günlük görev/vardiya planı `retention.ts`'de yok → şube silinene kadar. Süre kararı gerekli (sayfada `[DOLDURULACAK: süre kararı]`) |
| Firestore konumu ve m.9 mekanizması | Sayfada `[DOLDURULACAK]` (§3 ile aynı) |
| Kimlik bilgileri | Unvan, adres, MERSİS/VERBİS, KVKK e-postası, KEP: `[DOLDURULACAK]` |
| Pil optimizasyonu | Manifest'te `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` yok ama doğrudan istek intent'i kullanılıyor; izin eklenirse Play kısıtlı izin beyanı gerekir |
| Sitemap + taslak | Sayfa sitemap'te ve `index,follow`. Play'e URL verilmeden önce taslak notu kaldırılmalı; dal deploy edilirse taslak hâliyle yayına çıkar |

### Kod ↔ metin uyumsuzlukları (personel uygulaması)

| Konu | Kod | Metindeki karşılığı |
|---|---|---|
| Hesap silmede anonimleştirme | `anonimlestir` yalnız `shifts.garsonAd`, `calls.onaylayanAd`, `kullaniciOlaylari.hedefAd`; **`calls.iptalEdenAd`, `audit_logs.actorName`, `announcements.senderName` dokunulmuyor** (`userAdmin.ts:283-290`) | Metin bunu açıkça yazıyor; düzeltme önerisi `aiapp`'te anonimleştirme listesine eklemek |
| `deleteStaffUser` yorumu "audit_logs adı Silinmiş kullanıcı olur" | `anonimlestir` `audit_logs`'u kapsamıyor (`userAdmin.ts:226-228` vs `:288`) | Yorum yanlış; metin koda göre yazıldı |
| Görev: "pil optimizasyonu izni" | Manifest'te böyle bir izin yok (`AndroidManifest.xml:5-13`) | İzinler bölümünde "isteğe bağlı ayar" olarak anlatıldı |
| Görev: "konum sunucuya gidiyor mu" | Personel konumu gitmiyor; **şube konumu** (müdür) gidiyor + Nominatim/OpenFreeMap | İkisi ayrı anlatıldı |

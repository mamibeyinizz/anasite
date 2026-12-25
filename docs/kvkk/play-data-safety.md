> **Taslak — avukat incelemesi bekliyor.** Play Console → Uygulama içeriği → Veri güvenliği formu için önerilen cevaplar. Kaynak: `aiapp` @ `793ca0d` (21 Aralık 2026). Kod değişirse (yeni SDK/izin) form ve `/gizlilik/personel-uygulamasi/` birlikte güncellenir.

# Play "Data safety" — QR Servis personel uygulaması (`com.aistudio.qrservis.pqwtzm`)

Yollar `aiapp` deposuna göredir. `VM` = `app/src/main/java/com/example/viewmodel/AppViewModel.kt`.

## Bölüm 1 — Veri toplama ve güvenlik

| Soru | Önerilen cevap | Kanıt |
|---|---|---|
| Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu? | **Evet** | Hesap, vardiya, çağrı verisi Firestore'a yazılıyor (`VM` `collection("shifts")`, `users`, `calls`) |
| Toplanan tüm veriler aktarım sırasında şifreleniyor mu? | **Evet** | `AndroidManifest.xml:21` `usesCleartextTraffic="false"`; Firebase SDK'ları ve `https://` uç noktaları (`LocationComponents.kt:493`, `LocationUtils.kt:299`) |
| Kullanıcıların verilerinin silinmesini isteyebilecekleri bir yol sunuyor musunuz? | **Evet** — URL: `https://qrmenuofficial.com/gizlilik/personel-uygulamasi/#silme` | Sunucu: `functions/src/userAdmin.ts:229-276` `deleteStaffUserCore`, `functions/src/branchData.ts` `deleteBranchData`. Uygulama dışı kanal: kvkk@qrmenuofficial.com (posta kutusu açılıp çalıştığı doğrulanmadan "Evet" denmemeli) |
| Hesap oluşturma | "Kullanıcılar uygulamada hesap oluşturamaz; hesabı işletme yöneticisi açar" — Play bunu da "uygulama içinde hesap oluşturma" sayabilir (bkz. açık kararlar) | `functions/src/staffUser.ts:12-14` `MANAGER_CREATABLE`/`ADMIN_CREATABLE`; uygulamada kendi kaydı ekranı yok |
| Bağımsız güvenlik incelemesi (MASA) | **Hayır** | Repoda kayıt yok |
| Aile politikası / çocuklar | Hedef kitle 18+ / çocuk değil | Personel uygulaması |

## Bölüm 2 — Veri türleri

Hiçbiri **paylaşılmıyor** (Play tanımı: üçüncü tarafa aktarma). Firebase "hizmet sağlayıcı" istisnasına girer; OpenFreeMap/Nominatim'e giden IP + şube koordinatı da hizmet sağlayıcı istisnasıyla "paylaşım değil" sayılabilir — avukat/Play politikası ile teyit edin.

| Play veri türü | Topla? | Zorunlu / isteğe bağlı | Amaç (Play listesi) | Geçici mi | Kanıt |
|---|---|---|---|---|---|
| Kişisel bilgiler → **Ad** | Evet | Zorunlu | Uygulama işlevi, Hesap yönetimi | Hayır | `Models.kt:27-37` `User.ad`; `staffUser.ts:105` `buildUserDoc`; vardiyada `garsonAd` (`VM:3058-3070`) |
| Kişisel bilgiler → **Kullanıcı kimlikleri** (kullanıcı adı, uid, işletme kodu, rol, şube) | Evet | Zorunlu | Uygulama işlevi, Hesap yönetimi, Güvenlik | Hayır | `Models.kt:27-37`; `isletmeKodu.ts:8` `ALAN_ADI="qrservis.local"` (giriş e-postası kullanıcı adından üretilir, gerçek e-posta değil) |
| Kişisel bilgiler → E-posta adresi | **Hayır** | — | — | — | Giriş e-postası `kullaniciadi@…qrservis.local` sentetik; gerçek e-posta istenmiyor. Avukat: "Kullanıcı kimlikleri" altında beyan yeterli |
| **Konum → Yaklaşık konum / Hassas konum** | **Toplanmıyor** (personelin konumu) | — | — | — | `VM:3016-3031`: cihazda `calculateDistanceMeters` ile karşılaştırılır; `startShift` (`VM:3045-3070`) konum yazmaz. Play: "yalnız cihazda işlenen veri toplanmış sayılmaz" |
| Konum → Hassas konum (**şube konumu**, müdür) | Tartışmalı — öneri: **Evet, isteğe bağlı** | İsteğe bağlı | Uygulama işlevi | Hayır | `BranchDetailScreen.kt:857-919, 1629-1638, 1781-1791`: `getCurrentLocation` → `lat/lng` + `getAddressFromCoordinates` şubeye kaydediliyor. Kişinin değil işyerinin konumu; ancak cihaz GPS'inden alınıp sunucuya gidiyor → güvenli taraf: beyan et |
| Uygulama etkinliği → **Uygulama içi işlemler** (vardiya/mola, çağrı onay/iptal, duyuru okundu) | Evet | Zorunlu | Uygulama işlevi | Hayır | Vardiya `VM:3045-3070`, mola `VM:3109`; çağrı `Models.kt` `Call.onaylayanUid/onaylayanAd/iptalEdenAd`; okundu `VM:1264` `reads/{uid}` ve `readUids` (`VM:961`) |
| Uygulama etkinliği → Diğer (son giriş, kullanıcı olay kaydı, audit) | Evet | Zorunlu | Güvenlik, Hesap yönetimi | Hayır | `userAdmin.ts:382-400` `staffLastSignIn`; `userAdmin.ts:56-74` `kullaniciOlaylari`; `VM:1310-1319` `audit_logs` |
| Cihaz veya diğer kimlikler (**FCM belirteci**) | Evet | Zorunlu | Uygulama işlevi (bildirim) | Hayır | `VM:1287-1296` `users.fcmToken`; çıkışta silinir `VM:519-540` |
| Uygulama bilgileri ve performansı (çökme, tanılama) | **Hayır** | — | — | — | `app/build.gradle.kts:69-90`: Crashlytics/Analytics/Performance yok; Timber yalnız DEBUG (`QrServisApp.kt:14`) |
| Mesajlar → Diğer uygulama içi mesajlar (duyurular) | Öneri: **Evet** (yönetici→personel duyuru metni) | Zorunlu | Uygulama işlevi | Hayır | `Models.kt` `Announcement.title/message/senderName` |
| Rehber, fotoğraf, ses, dosya, takvim, sağlık, finans, web geçmişi | Hayır | — | — | — | Manifest'te ilgili izin yok (`AndroidManifest.xml:5-13`) |

Reklam / pazarlama / analitik / kişiselleştirme amaçları: **hiçbir veri türü için işaretlenmez** (ilgili SDK yok, `build.gradle.kts:69-90`).

## Ek: izinler ve kullanım amacı

| İzin | Amaç | Kanıt |
|---|---|---|
| `ACCESS_FINE/COARSE_LOCATION` (`Manifest:6-7`) | Vardiya başlatma yarıçap kontrolü (yalnız ön planda, tek sefer), şube konumu ayarı | `VM:2998-3031`, `LocationUtils.kt:81-121`, `BranchDetailScreen.kt:857` |
| `POST_NOTIFICATIONS` (`:8`) | Çağrı/duyuru bildirimi | `MyFirebaseMessagingService` (`Manifest:51`) |
| `FOREGROUND_SERVICE`, `_DATA_SYNC` (`:9-10`) | Vardiya açıkken çağrı dinleme | `CallsForegroundService` `foregroundServiceType="dataSync"` (`Manifest:45-48`) — Play FGS beyan formu ayrıca doldurulmalı |
| `RECEIVE_BOOT_COMPLETED` (`:11`) | Yeniden başlatmada servis | `BootReceiver` (`Manifest:59-65`) |
| `WAKE_LOCK`, `VIBRATE` (`:12-13`) | Çağrı uyarısı | — |
| `INTERNET` (`:5`) | Sunucu | — |
| Pil optimizasyonu muafiyeti | Manifest'te `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` **yok**; `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` intent'i kullanılıyor (`BatteryOptimization.kt:40-46`) — izin olmadan bu intent çoğu cihazda düşer, yedek olarak ayarlar listesi açılır | Play bu izni kısıtlı sayar; eklenirse beyan gerekir |

Konum için Play "belirgin açıklama" (prominent disclosure): "Vardiya başlat" düğmesi izin yoksa doğrudan sistem istemini açıyor (`WaiterMainScreen.kt:758-770`); önce gösterilen bir açıklama ekranı yok. Play'in zorunlu belirgin açıklama şartı **arka plan** konum içindir (uygulama arka planda konum almıyor); ön plan için önerilir — bkz. açık kararlar.

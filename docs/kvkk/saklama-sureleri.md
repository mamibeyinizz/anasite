> **Taslak — yayından önce avukat incelemesi gerekir.** Süreler 21 Aralık 2026 tarihli koddan çıkarılmıştır. "Süresiz — karar gerekli" = kodda otomatik silme yok; veri, biri elle silene kadar kalır.

# Saklama Süreleri (koddaki gerçek davranış)

## A. Personel uygulaması — Firebase (`aiapp`; İşletme = sorumlu, siz = işleyen)

| Veri | Kodda ne oluyor | Fiili süre |
|---|---|---|
| `orders` (sipariş, kalemler, `musteriNotu`) | `cleanupOrders` saatte bir: 12 sa onay bekleyen → `zaman_asimi`; 24 sa açık kalan → `acikKaldi=true`. **Silmez, yalnız durum değiştirir.** | Süresiz — karar gerekli |
| `calls` (masa no, kalemler, `notOrijinal`, `notTr`, onaylayan adı) | Zaman aşımında `iptal` yapılır; silinmez | Süresiz — karar gerekli |
| `tickets`, `table_closes`, `tables` | Silme yok | Süresiz — karar gerekli |
| `users` (ad, kullanıcı adı, rol, şube, `fcmToken`) | `deleteStaffUser` ile silinir (Auth + belge) | Hesap silinene kadar |
| Firebase Auth hesabı, son giriş | `deleteStaffUser` ile silinir. "Şube sil" Auth hesaplarını **silmez** | Hesap silinene kadar |
| `fcmToken` | Geçersiz belirteç tespitinde boşaltılır (`ticketPush.ts`) | Geçerli olduğu sürece |
| `shifts`, `molalar`, `breaks` | Hesap silinince yalnız açık vardiya kapatılır; kayıt kalır | Süresiz — karar gerekli |
| `announcements`, `reads`, `readUids` | Admin veya gönderen silebilir; otomatik silme yok | Süresiz — karar gerekli |
| `audit_logs` | Kurallar istemciden silmeyi yasaklar | Süresiz — karar gerekli |
| `kullaniciOlaylari` (kullanıcı olay kaydı; silinen personelin adı/kullanıcı adı dahil) | Silme yok | Süresiz — karar gerekli |
| `siteAnahtarOlaylari` (eşleşme olayları, site adresi, eklenti sürümü) | Silme yok | Süresiz — karar gerekli |
| `pairings` (eşleştirme kodu) | 15 dk geçerli. Yeni kod üretilince yalnız **kullanılmamış** eski kodlar silinir; kullanılmışlar birikir | Süresiz — **öneri:** `expiresAt` alanına Firestore TTL politikası (README'de de öneriliyor), örn. 7 gün |
| `rate_limits` | Silme kodu görülmedi | Süresiz — karar gerekli (TTL önerilir) |
| `branches` (şube konumu `lat/lng/address` dahil) | Uygulamada "Şube sil" yalnız bu belgeyi siler; bağlı veriler sahipsiz kalır | Şube silinene kadar |
| Konum (personel cihazı) | Saklanmaz | — |
| FCM mesajı | Android `ttl` 10 dk (`PUSH_TTL_MS`) | 10 dk (iletim) |
| Firebase yedekleri / PITR | Repoda yapılandırma yok | [DOLDURULACAK: konsoldan] |

## B. WordPress eklentisi (`qr-menu-suite`; İşletme sunucusunda, İşletme = sorumlu)

| Veri | Kod | Varsayılan süre |
|---|---|---|
| Menü analitiği (`ip_hash` = AUTH_SALT'lı SHA-256, masa no, olay) | `class-qrms-analitik.php`: genel `SAKLAMA_GUN` 90 (ayar `qrms_analitik_saklama_gun`; 0/kapalı = sınırsız) | 90 gün; tip bazlı: sepet/açılış ekranı 14, chatbot mesajı/galeri/dil/filtre/açılış eylemi 30, arama/yorum/form 180, sipariş/ödül 365 |
| Chatbot öneri günlüğü | `qmo_chatbot_retention_days` | 30 gün |
| Chatbot öneri olayları | `RECOMMENDATION_EVENTS_SAKLAMA_GUN` | 90 gün |
| Yorumlar (ad, telefon, dahili not) | `qrm_saklama_gun`: süre dolunca ad/telefon anonimleştirilir, yorum metni kalır | **Varsayılan 0 = süresiz** — karar gerekli |
| Ödül kodları (e-posta, IP) | Aynı ayar: e-posta ve IP silinir | **Varsayılan süresiz** — karar gerekli |
| Özel form gönderimleri (JSON, IP) | Aynı ayar: satır silinir | **Varsayılan süresiz** — karar gerekli |
| Ödül olay tablosu | `qrm_reward_events_retention_days` | 180 gün |
| Masa oturum çerezi `qr_masa_token` | `hard_cap` / `idle_cap` (dakika, ayardan) | Ayara bağlı [DOLDURULACAK: varsayılan değer] |
| Eklenti kaldırılınca | `uninstall.php` yalnız `qrms_uninstall_veri_sil` açıksa siler | Varsayılan: kalır |

## C. Lisans sunucusu ve site (`anasite/backend`; siz = sorumlu)

| Veri | Kod | Süre |
|---|---|---|
| Ziyaret ölçümü (`an_*`) | `prune.php`, `retention_days` | 180 gün (cron kuruluysa) |
| Müşteri oturumları / tek kullanımlık belirteçler | `prune.php` süresi dolanı siler | 30 gün / 1 saat (+ cron gecikmesi) |
| `rate_buckets` (IP'nin SHA-256 özeti, lisans doğrulama + hesap) | `Analytics::prune` | Sıfırlanmadan 1 gün sonra |
| `licenses` (firma adı, alan adı, `client_version`, `last_seen_at`, notlar, ödenen tutar) | Arşivleme var, silme yok | Süresiz — karar gerekli (vergi saklama süresiyle ilişkilendirilmeli) |
| `audit_events` (lisans olayları) | Lisans silinirse CASCADE; lisans silinmiyor | Süresiz — karar gerekli |
| `customers`, `customer_orders`, `customer_licenses` | Kullanıcı "Hesabı sil" ile | Hesap açık kaldıkça |

> `prune.php` yalnız cron kurulursa çalışır (README adım 6). Cron canlıda kurulu mu: [DOLDURULACAK].

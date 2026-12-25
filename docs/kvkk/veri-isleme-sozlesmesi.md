> **Taslak — yayından önce avukat incelemesi gerekir.** Bu metin hukuki görüş değildir. Teknik tespitler 21 Aralık 2026 tarihli kodla (`aiapp`, `qr-menu-suite`, `anasite/backend`) karşılaştırılarak yazılmıştır; kod değişirse metin yeniden kontrol edilmelidir.

# Veri İşleme Sözleşmesi (KVKK m.12 kapsamında)

## 1. Taraflar

**Veri sorumlusu ("İşletme"):** [DOLDURULACAK: işletmenin ticaret unvanı] · Adres: [DOLDURULACAK: adres] · MERSİS: [DOLDURULACAK] · VERBİS kaydı: [DOLDURULACAK: varsa no / "muaf"] · İletişim: [DOLDURULACAK: e-posta, telefon]

**Veri işleyen ("Hizmet Sağlayıcı"):** [DOLDURULACAK: QR Menu Official ticaret unvanı] · Adres: [DOLDURULACAK] · MERSİS: [DOLDURULACAK] · VERBİS: [DOLDURULACAK] · KVKK iletişim: [DOLDURULACAK: kvkk@… e-postası, KEP]

Bu sözleşme, taraflar arasındaki [DOLDURULACAK: lisans / abonelik sözleşmesinin adı ve tarihi] ("Ana Sözleşme") ekidir. Çelişki halinde kişisel verilere ilişkin konularda bu sözleşme uygulanır.

## 2. Konu ve kapsam

Hizmet Sağlayıcı, İşletme adına ve yalnız onun talimatıyla aşağıdaki hizmetler için kişisel veri işler:

| Bileşen | Nerede çalışır | Bu sözleşmedeki rol |
|---|---|---|
| **Personel uygulaması** (Android) ve arka ucu | Google Firebase, proje `mami-af076`: Authentication, Cloud Firestore (`(default)` veritabanı), Cloud Functions (`europe-west1`), Cloud Messaging | Hizmet Sağlayıcı **veri işleyen**, Google **alt işleyen** |
| **QR Menu Suite WordPress eklentisi** | İşletmenin kendi alan adı ve barındırma hizmeti | Veri eklentinin kurulu olduğu İşletme sunucusunda kalır. Hizmet Sağlayıcı bu veriye **erişmez**; yazılım sağlayıcıdır. Eklenti siparişi ve çağrıyı Firebase'e gönderdiğinde o veri yukarıdaki satıra girer. |
| **Lisans sunucusu** (qrmenuofficial.com) | Hizmet Sağlayıcının sunucusu | Hizmet Sağlayıcı **kendi adına veri sorumlusu** (bkz. qrmenuofficial.com/gizlilik). Bu sözleşmenin kapsamı dışındadır. |

> Not (avukata): Eklenti verisi için Hizmet Sağlayıcı yalnız yazılım tedarikçisi midir, yoksa destek/kurulum sırasında İşletme'nin WordPress paneline eriştiğinde veri işleyen mi olur? Destek erişimi yapılıyorsa ilgili madde eklenmeli (bkz. `docs/kvkk-acik-kararlar.md`).

## 3. Süre

Sözleşme Ana Sözleşmeyle birlikte yürürlüğe girer ve Ana Sözleşme sona erdikten sonra 12. maddedeki silme/iade tamamlanana kadar yürürlükte kalır.

## 4. İşleme amaçları

1. Personelin uygulamaya girişi, rol ve şube bazlı yetkilendirme.
2. Vardiya ve mola kaydı.
3. Masadan gelen garson/hesap çağrılarının ve QR siparişlerinin personele iletilmesi, onaylanması, hesap kapatma.
4. Mutfak/bar fişlerinin ilgili personele cihaz bildirimiyle iletilmesi.
5. Duyuruların iletilmesi ve okundu bilgisinin tutulması.
6. Kullanıcı yönetimi işlemlerinin (oluşturma, rol/şube değişikliği, şifre belirleme, silme) ve İşletme sitesinin eşleştirilmesinin denetim kaydı.
7. Sipariş notlarının personelin okuyabileceği dile çevrilmesi (yalnız İşletme bu özelliği açarsa; bkz. 9.3).

Hizmet Sağlayıcı verileri kendi amaçları (pazarlama, profil oluşturma, model eğitimi, üçüncü kişiye satış) için işlemez.

## 5. Veri kategorileri ve ilgili kişiler

### 5.1 Personel (İşletmenin çalışanları)

| Kategori | Kodda karşılığı |
|---|---|
| Kimlik | Ad (`users.ad`), kullanıcı adı (`users.kullaniciAdi`), işletme kodu (`isletmeKodu`); işletme kodlu hesaplarda kullanıcı adından türetilen giriş e-postası (Firebase Auth) |
| Mesleki | Rol (admin, müdür, garson, istasyon rolleri), şube (`branchId`), aktif/pasif durumu |
| Çalışma kaydı | Vardiya başlangıç/bitiş, molalar (`shifts`, `shifts/*/molalar`, `breaks`) |
| İşlem kaydı | Çağrı onaylayan kişi ve adı (`calls.onaylayanUid/onaylayanAd`), sipariş oluşturan (`orders.olusturanUid/olusturanAd`), duyuru gönderen ve okuyanlar (`announcements.readUids`, `announcements/*/reads`), denetim kayıtları (`audit_logs`, `kullaniciOlaylari`, `siteAnahtarOlaylari`) |
| Hesap güvenliği | Son giriş zamanı (Firebase Auth meta verisi, `staffLastSignIn` ile okunur), şifre değişiklik zamanı (`passwordUpdatedAt`). **Şifrenin kendisi Firestore'a yazılmaz**; Firebase Authentication'a iletilir. |
| Cihaz | Bildirim belirteci (`users.fcmToken`) |
| Konum (yalnız cihazda) | Şubede `locationCheckEnabled` açıksa (varsayılan açık) vardiya başlatırken anlık konum alınır, şube konumuna uzaklık cihazda hesaplanır (`AppViewModel` vardiya akışı). Konum Firestore'a **yazılmaz**; işleyen tarafında saklanmaz. |

### 5.2 Masa müşterileri (İşletmenin ziyaretçileri)

| Kategori | Kodda karşılığı |
|---|---|
| İşlem | Masa numarası/adı, sipariş kalemleri, adet, fiyat, çağrı türü (garson/hesap/sipariş) ve durumu (`orders`, `calls`, `tables`) |
| Serbest metin | Ürün notu ve sipariş notu (`notOrijinal`, `notTr`, `musteriNotu`). **Müşteri buraya ad, alerji, sağlık bilgisi yazabilir** → özel nitelikli veri riski (bkz. 13. madde ve açık kararlar). |

Firebase'e masa müşterisinin adı, telefonu, IP adresi veya çerezi **gönderilmez** (createQrOrder/createCall gövdesinde bu alanlar yok). Yorum, ödül ve form verileri (ad, telefon, e-posta, IP) yalnız İşletmenin WordPress veritabanında kalır.

## 6. Talimatla işleme

6.1 Hizmet Sağlayıcı veriyi yalnız bu sözleşme, Ana Sözleşme ve İşletmenin uygulama içi ayarları (ör. personel ekleme/silme, çeviri özelliğini açma) ile verilen talimatlar doğrultusunda işler.
6.2 Bir talimatın KVKK'ya aykırı olduğunu düşünürse İşletmeyi gecikmeksizin yazılı olarak bilgilendirir.
6.3 Yasal zorunlulukla yetkili makama aktarım gerekirse, yasak olmadıkça önce İşletmeyi bilgilendirir.

## 7. Gizlilik

Hizmet Sağlayıcı, veriye erişen çalışanlarını ve yardımcılarını yazılı gizlilik yükümlülüğüne tabi tutar. Yükümlülük sözleşme sona erdikten sonra da devam eder (KVKK m.12/4).

> Not: Firestore kurallarında `admin` rolü tüm şubeleri okur. Bu rolü Hizmet Sağlayıcı personeli mi, İşletme sahibi mi kullanıyor? Hizmet Sağlayıcı çalışanı kullanıyorsa erişen kişiler ve erişim gerekçesi bu maddeye yazılmalı. [DOLDURULACAK]

## 8. Teknik ve idari tedbirler (kodda doğrulanmış olanlar)

Yalnız kodda bulunan tedbirler listelenmiştir. İdari tedbirler (eğitim, erişim politikası, yedekleme) kodda görünmez: [DOLDURULACAK].

1. **Kimlik doğrulama:** Personel Firebase Authentication ile giriş yapar. Personel oluşturma ve şifre belirleme sunucu tarafı fonksiyonlarla (`createStaffUser`, `updateStaffPassword`) yapılır; şifre Firestore'a ve olay kayıtlarına **yazılmaz** (`staffPassword.ts`: "şifre DEĞERİ yazılmaz").
2. **Rol ve şube bazlı erişim:** Firestore güvenlik kuralları (`firestore.rules`) her koleksiyonda rolü (admin, müdür, garson, istasyon) ve kullanıcının kendi şubesini denetler; müdür yalnız kendi şubesini yönetir.
3. **Değiştirilemez denetim kaydı:** `audit_logs` istemciden güncellenemez ve silinemez (`allow update, delete: if false`); kullanıcı yönetimi olayları (`kullaniciOlaylari`) ve site anahtarı olayları (`siteAnahtarOlaylari`) sunucu tarafında yazılır.
4. **İmzalı site anahtarı:** WordPress sitesinden gelen sipariş/çağrı/menü istekleri şubeye özel anahtarla HMAC-SHA256 imzalanır, ±5 dakikalık zaman penceresi uygulanır (`siteAuth.ts`). Anahtar tek kullanımlık, 15 dakika geçerli eşleştirme koduyla alınır (`sitePairing.ts`) ve yenilenebilir (hemen veya 24 saat geçişli).
5. **Hız sınırı:** Kullanıcı yönetimi, şifre ve site uçlarında istek sınırı (`rate_limits`, bellek içi sınırlayıcılar).
6. **Masa oturumu:** Eklenti, masayı istemciden değil imzalı oturum çerezinden (`qr_masa_token`, HMAC) okur; oturumun azami ve hareketsizlik süresi vardır.
7. **İletim güvenliği:** Firebase uçları HTTPS üzerinden çalışır. [DOLDURULACAK: İşletme sitesinde HTTPS zorunluluğu İşletme sorumluluğundadır.]
8. **Bildirim belirteci temizliği:** Geçersiz cihaz belirteci tespit edilince silinir (`ticketPush.ts`).

> Bilinen risk (avukat + teknik karar): Eklentinin eski bağlantı yolu Firebase **servis hesabı anahtarını** İşletmenin WordPress veritabanında (`qmo_firebase_sa`) saklayabiliyor. Proje tüm işletmeler için tek ise bu anahtar diğer işletmelerin verisine erişim sağlar. Bu madde, eski yol kapatılmadan imzalanmamalıdır.

## 9. Alt işleyenler

9.1 İşletme, aşağıdaki alt işleyenlere genel yazılı izin verir:

| Alt işleyen | Hizmet | Veri | Konum |
|---|---|---|---|
| Google LLC / Google Ireland Ltd. [DOLDURULACAK: sözleşme tarafı] — Firebase Authentication, Cloud Firestore, Cloud Functions, Cloud Messaging | Barındırma, giriş, veritabanı, sunucu fonksiyonları, anlık bildirim | 5.1 ve 5.2'deki tüm veriler | Fonksiyonlar: `europe-west1` (Belçika). Firestore: [DOLDURULACAK: Firebase konsolundaki veritabanı konumu — repoda yazmıyor]. Authentication ve FCM: Google'ın küresel altyapısı [DOLDURULACAK: Google sözleşmesinden doğrulanmalı] |

9.2 **İşletmenin kendi seçtiği hizmetler (alt işleyen değildir):** İşletmenin barındırma firması ve WordPress eklentileri İşletmenin doğrudan tedarikçisidir.

9.3 **Google Gemini API:** Not çevirisi ve menü asistanı, İşletmenin eklentiye **kendi girdiği** Gemini API anahtarıyla (`gemini_api_key`) İşletme sunucusundan doğrudan Google'a istek atar. Bu akış Hizmet Sağlayıcının sunucusundan geçmez; Google bu akışta İşletmenin doğrudan işleyenidir. [Karar: anahtar Hizmet Sağlayıcı tarafından sağlanıyorsa Gemini bu tabloya alt işleyen olarak eklenmeli.]

9.4 **Değişiklik bildirimi:** Hizmet Sağlayıcı yeni alt işleyen eklemeden veya değiştirmeden en az [DOLDURULACAK: 30] gün önce İşletmeye e-postayla bildirir. İşletme bu süre içinde haklı gerekçeyle itiraz edebilir; uzlaşılamazsa İşletme Ana Sözleşmeyi cezasız feshedebilir.

9.5 Hizmet Sağlayıcı alt işleyene bu sözleşmedekinden düşük olmayan yükümlülükler yükler ve alt işleyenin fiillerinden İşletmeye karşı sorumludur.

## 10. Yurt dışına aktarım (KVKK m.9, 7499 sayılı Kanunla değişik, 1 Haziran 2024'ten beri yürürlükte)

10.1 5.1 ve 5.2'deki veriler Google altyapısında Türkiye dışında işlenir. Bu, KVKK m.9 anlamında yurt dışına aktarımdır.

10.2 Güncel m.9'a göre aktarım, m.5/m.6 şartlarından biri bulunursa sırasıyla şu yollardan biriyle yapılabilir: (a) Kurulun **yeterlilik kararı**; yoksa (b) **uygun güvenceler**: kamu kurumları arası anlaşma, Kurulca onaylı bağlayıcı şirket kuralları, Kurulun ilan ettiği **standart sözleşme** (imzadan sonra 5 iş günü içinde Kuruma bildirilir) veya Kurul izniyle yazılı taahhütname; bunlar da yoksa (c) arızi hallere özgü istisnalar.

10.3 **Uygulanacak mekanizma:** [DOLDURULACAK: avukat kararı — örn. "Kurulun ilan ettiği veri işleyenden veri işleyene standart sözleşme (Hizmet Sağlayıcı ↔ Google)" ve bildirim tarihi].

**Bu alan neden bilerek boş bırakıldı:**
- Mekanizmanın seçimi hukuki karardır ve şu bilinmeyenlere bağlıdır: Firestore konumu repoda yazmıyor; Authentication ve FCM'nin işleme konumu Google sözleşmesinden doğrulanmalı; Google'ın Kurul standart sözleşmesini imzalayıp imzalamadığı (veya kendi metninin Kurul metnine eşdeğer kabul edilip edilmediği) kodda görünmez.
- **Aktaran kim?** Veri İşletmeden doğrudan Google'a mı akıyor (uygulama ve eklenti doğrudan Firebase'e bağlanıyor), yoksa Hizmet Sağlayıcı üzerinden mi? Standart sözleşmenin türü (sorumludan işleyene / işleyenden işleyene) ve imzacılar buna göre değişir.
- Yeterlilik kararı [Muhtemel] bugüne kadar hiçbir ülke için verilmemiştir; AB konumu (europe-west1) tek başına aktarımı meşru kılmaz.
- Yanlış mekanizmayı metne yazmak, uygulanmayan bir güvenceyi ilgili kişiye vaat etmek olur; boş bırakmak bu riski görünür tutar.

10.4 Hizmet Sağlayıcı, seçilen mekanizmanın belgelerini (imzalı standart sözleşme ve Kurula bildirim kanıtı) talep halinde İşletmeye sunar.

## 11. İhlal bildirimi

11.1 Hizmet Sağlayıcı, kişisel verilerin kanuna aykırı olarak üçüncü kişilerce elde edildiğini öğrendiğinde İşletmeyi **gecikmeksizin ve en geç [DOLDURULACAK: 24] saat içinde** bilgilendirir.
11.2 Bildirim en az şunları içerir: olayın zamanı ve tespit zamanı, etkilenen şube(ler), veri kategorileri, yaklaşık kişi sayısı, olası sonuçlar, alınan/önerilen tedbirler, irtibat kişisi.
11.3 İşletme, Kurulun 2019/10 sayılı kararı uyarınca Kurula **72 saat** içinde, ilgili kişilere makul en kısa sürede bildirim yapar; Hizmet Sağlayıcı bunun için gereken bilgiyi sağlar.

> Neden 72 değil 24 saat önerildi: Kurula 72 saatlik süre veri sorumlusuna (İşletmeye) işler. İşleyen de 72 saat kullanırsa İşletmeye süre kalmaz.

## 12. İlgili kişi başvurularına destek

12.1 İlgili kişi (personel veya masa müşterisi) başvurusu Hizmet Sağlayıcıya gelirse, Hizmet Sağlayıcı yanıt vermeden başvuruyu en geç [DOLDURULACAK: 5] iş günü içinde İşletmeye iletir.
12.2 Hizmet Sağlayıcı, İşletmenin 30 günlük yanıt süresine (KVKK m.13) uyabilmesi için talep üzerine şu desteği verir: kişinin Firestore kayıtlarının dışa aktarımı, düzeltilmesi ve silinmesi.
12.3 Uygulamada kendiliğinden mevcut araçlar: personel silme (`deleteStaffUser`: giriş hesabı ve kullanıcı belgesi silinir, açık vardiya kapatılır), oturumları kapatma (`revokeStaffSessions`), pasifleştirme. **Geçmiş kayıtlar (vardiyalar, çağrı onaylayan adı, denetim kayıtları, olay kayıtları) bu işlemle silinmez**; silme veya anonimleştirme talebi için Hizmet Sağlayıcı sunucu tarafında ayrıca işlem yapar.

## 13. Sözleşme sonunda silme veya iade

13.1 Ana Sözleşme sona erdiğinde İşletme [DOLDURULACAK: 30] gün içinde verilerin dışa aktarımını isteyebilir. Bu sürenin sonunda Hizmet Sağlayıcı, İşletmenin şubelerine ait şu verileri siler ve silme tutanağını İşletmeye gönderir:
`branches`, `users` (+ Firebase Authentication hesapları), `shifts` (+ `molalar`), `breaks`, `calls`, `orders`, `tickets`, `tables`, `table_closes`, `menu`, `announcements` (+ `reads`), `audit_logs`, `kullaniciOlaylari`, `siteAnahtarOlaylari`, `pairings`, `isletmeKodlari`, `rate_limits` içindeki ilgili kayıtlar.

13.2 **Kodla tutarlılık notu:** Uygulamadaki "Şube sil" işlemi yalnız `branches/{id}` belgesini siler; personel, vardiya, sipariş, çağrı ve kayıtlar kalır, Authentication hesapları silinmez. `audit_logs` istemciden silinemez. Bu yüzden 13.1'deki tam silme **uygulamadan yapılamaz**; Hizmet Sağlayıcı yönetici yetkisiyle (Admin SDK) [DOLDURULACAK: silme betiği/prosedürü adı] ile yapar. Bu betik yazılmadan 13.1 taahhüt edilmemelidir.

13.3 Firebase yedekleri: [DOLDURULACAK: projede zamanlanmış Firestore yedeği/PITR açık mı; açıksa yedekten silinme süresi].

13.4 İşletmenin WordPress veritabanındaki veriler İşletmenin kontrolündedir. Eklenti kaldırılırken veriler yalnız `qrms_uninstall_veri_sil` ayarı veya `QRMS_UNINSTALL_VERI_SIL` sabiti açıksa silinir; varsayılan olarak kalır.

13.5 Mevzuat saklama gerektiriyorsa (ör. vergi), ilgili kayıtlar yalnız o amaçla ve süreyle saklanır. [DOLDURULACAK: hangi kayıtlar — sipariş/hesap kayıtları İşletmenin VUK yükümlülüğüne girer mi?]

## 14. Denetim hakkı

14.1 Hizmet Sağlayıcı, bu sözleşmeye uyumu gösteren bilgi ve belgeleri talep halinde [DOLDURULACAK: 15] iş günü içinde sunar.
14.2 İşletme yılda en fazla bir kez, [DOLDURULACAK: 30] gün önceden yazılı bildirimle, kendi masrafıyla ve gizlilik taahhüdü vermiş bir denetçiyle denetim yapabilir. İhlal sonrası denetim bu sınırdan muaftır.
14.3 Alt işleyen (Google) tesislerinin denetimi, alt işleyenin yayımladığı bağımsız denetim raporlarıyla yapılır.

## 15. Sorumluluk ve uyuşmazlık

[DOLDURULACAK: sorumluluk sınırı, yetkili mahkeme — Ana Sözleşmeye atıf]

## İmza

| İşletme | Hizmet Sağlayıcı |
|---|---|
| [DOLDURULACAK: ad, unvan, tarih, imza] | [DOLDURULACAK: ad, unvan, tarih, imza] |

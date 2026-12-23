/* Personel uygulaması gizlilik politikası (Google Play). Yalnızca BUGÜN canlı olan davranışı anlatır; kapalı
   özellikler (otomatik silme, kullanıcı olay kaydı, işletme kodu, Cloud Functions) açılınca güncellenmeli. */

export const PERSONEL_APP = {
  slug: "gizlilik/personel-uygulamasi",
  nav: "Personel Uygulaması Gizlilik",
  title: "Personel Uygulaması Gizlilik Politikası",
  h1: "QR Servis Personel Uygulaması Gizlilik Politikası",
  description:
    "QR Servis personel uygulamasının (Android) hangi verileri, neden işlediği; konum kullanımı, saklama süreleri, hesap ve veri silme talebi.",
  lead: "Restoran ve kafe personelinin kullandığı QR Servis Android uygulamasında hangi bilgilerinizin işlendiğini, konumun ne için kullanıldığını, verilerin ne kadar saklandığını ve hesabınızın silinmesini nasıl isteyeceğinizi anlatır.",
  updated: "23 Aralık 2026",
  sections: [
    {
      id: "kapsam",
      h2: "Kapsam ve taraflar",
      html: `
<p>Bu metin, Google Play’de <strong>com.aistudio.qrservis.pqwtzm</strong> paket adıyla yayımlanan QR Servis personel uygulaması için geçerlidir. Uygulamayı, çalıştığınız işletme (restoran, kafe vb.) size hesap açtığı için kullanırsınız; kendi kendinize hesap açamazsınız.</p>
<ul>
<li><strong>Veri sorumlusu: çalıştığınız işletme.</strong> Hangi personelin hesap alacağına, vardiya kurallarına (konum kontrolü açık mı, yarıçap kaç metre) ve kayıtların ne için kullanılacağına işletme karar verir. Personel olarak size aydınlatma metnini işletme sunar.</li>
<li><strong>Veri işleyen: QR Menu Official (biz).</strong> Uygulamayı ve sunucu altyapısını işletme adına, işletmenin talimatıyla çalıştırırız. Verileri kendi amacımızla kullanmayız, satmayız, reklam için işlemeyiz.</li>
<li><strong>Bize ulaşma:</strong> telefon ve e-posta bilgileri <a href="#iletisim">İletişim</a> bölümündedir.</li>
</ul>
<p>Haklarınızı (bilgi alma, düzeltme, silme vb.) öncelikle işletmenize iletebilirsiniz. Bize iletirseniz talebinizi kimliğinizi ve bağlı olduğunuz işletmeyi doğruladıktan sonra işletmeye bildirir, işletmenin talimatıyla yerine getiririz. Başvuru yolları aşağıdaki <a href="#silme">Hesap ve veri silme</a> ile <a href="#iletisim">İletişim</a> bölümlerindedir.</p>`
    },
    {
      id: "veriler",
      h2: "Toplanan veriler ve amaçları",
      html: `
<ul>
<li><strong>Hesap bilgileri:</strong> kullanıcı adı, adınız, rolünüz ve bağlı olduğunuz şube. Hesabı işletme yöneticisi açar. Amaç: giriş, yetkilendirme ve sizi ekip içinde tanıtmak. Şifreniz giriş hizmetinde (Firebase Authentication) şifrelenmiş olarak tutulur; biz göremeyiz.</li>
<li><strong>Vardiya ve mola zamanları:</strong> vardiya başlangıç/bitiş ve mola başlangıç/bitiş saatleri ile adınız. Amaç: işletmenin çalışma saatlerini takip etmesi.</li>
<li><strong>Çağrı ve sipariş işlemleri:</strong> bir masa çağrısını veya siparişi onayladığınızda ya da iptal ettiğinizde adınız ve işlem saati kayda geçer. Amaç: servisin kim tarafından ve ne zaman yapıldığının görülmesi.</li>
<li><strong>Duyurular:</strong> size gönderilen duyuruyu okuduğunuzda okundu bilgisi ve saati. Duyuru gönderen yöneticinin adı duyuruda yer alır.</li>
<li><strong>Yönetim işlem kaydı:</strong> yöneticilerin yaptığı işlemler (ör. duyuru gönderme, şube bilgisi değiştirme), işlemi yapanın adı ve saati. Amaç: güvenlik ve hesap verebilirlik.</li>
<li><strong>Bildirim belirteci:</strong> cihazınıza çağrı ve duyuru bildirimi göndermek için Firebase Cloud Messaging belirteci. Çıkış yaptığınızda silinir.</li>
<li><strong>Müdürler için şube konumu:</strong> müdür, şubenin konumunu haritadan veya cihaz konumuyla ayarlarsa şubenin koordinatı ve açık adresi kaydedilir (personelin konumu değil, işyerinin konumu).</li>
</ul>
<p>Uygulamada <strong>reklam, analitik veya çökme raporlama aracı yoktur</strong>; kullanımınız izlenmez, profil çıkarılmaz. Uygulama cihazınızdaki rehber, fotoğraf, mikrofon veya kamera gibi verilere erişmez.</p>
<p>Uygulama, masa çağrılarında ve siparişlerde müşterilerin yazdığı notları da size gösterir; bu müşteri verileri işletmenin müşteri aydınlatma metnine tabidir.</p>`
    },
    {
      id: "konum",
      h2: "Konum kullanımı",
      html: `
<p><strong>Uygulama konumunuzu yalnızca vardiya başlatma düğmesine bastığınız anda, bir kez alır.</strong> Arka planda, vardiya boyunca veya uygulama kapalıyken konumunuz alınmaz ve izlenmez.</p>
<ul>
<li><strong>Ne için:</strong> İşletmeniz şubede “konum kontrolü”nü açtıysa, vardiyayı yalnızca işyerinin belirlenen yarıçapı (varsayılan 150 metre) içindeyken başlatabilirsiniz. Cihazınızın konumu şubenin konumuyla <strong>cihazınızda</strong> karşılaştırılır.</li>
<li><strong>Sunucuya gitmez, saklanmaz:</strong> Konumunuz bize, işletmeye veya başka bir yere gönderilmez; vardiya kaydında konum bulunmaz. Kayda yalnızca vardiyanın başlangıç saati yazılır.</li>
<li><strong>İzin vermezseniz:</strong> Konum kontrolü açık şubede vardiya başlatamazsınız; uygulamanın diğer bölümleri çalışır. Konum kontrolünü kapatmak işletmenin kararıdır.</li>
<li><strong>Müdür ekranında harita:</strong> Müdür şube konumunu ayarlarken harita görüntüsü OpenFreeMap’ten yüklenir; “konumumu kullan” seçilirse cihaz konumu bir kez alınır, adresi bulmak için koordinat cihazın adres hizmetine, o yoksa OpenStreetMap Nominatim hizmetine gönderilir ve şubenin konumu olarak kaydedilir.</li>
</ul>`
    },
    {
      id: "izinler",
      h2: "Uygulama izinleri",
      html: `
<ul>
<li><strong>Konum (yaklaşık ve hassas):</strong> yukarıda anlatılan vardiya kontrolü ve şube konumu ayarı. Yalnızca uygulama açıkken.</li>
<li><strong>Bildirim:</strong> yeni masa çağrısı, sipariş ve duyuru bildirimleri.</li>
<li><strong>Ön plan hizmeti, cihaz açılışında başlama, cihazı uyanık tutma, titreşim:</strong> vardiyanız açıkken gelen çağrıları kaçırmamanız için uygulama ön planda bir bildirimle çalışır ve sesli/titreşimli uyarı verir.</li>
<li><strong>Pil optimizasyonundan muafiyet:</strong> isteğe bağlıdır; Ayarlar’dan siz açarsınız. Telefonun çağrı bildirimlerini geciktirmemesi içindir, veri toplamaz.</li>
<li><strong>İnternet:</strong> sunucuyla iletişim.</li>
</ul>`
    },
    {
      id: "ucuncu-taraf",
      h2: "Veri aktarılan hizmetler",
      html: `
<ul>
<li><strong>Google Firebase</strong> (Google LLC / Google Ireland): giriş (Authentication), veritabanı (Cloud Firestore) ve bildirim (Cloud Messaging). Hesap, vardiya, çağrı ve duyuru verileri burada tutulur. Veritabanı Frankfurt, Almanya’dadır (europe-west3); veriler bu nedenle yurt dışında işlenir.</li>
<li><strong>Yönetim sunucumuz</strong> (qrmenuofficial.com alt alan adları): yeni personel hesabı açılırken girilen bilgiler, hesabı oluşturmak için güvenli bağlantıyla bu sunucudan geçer.</li>
<li><strong>OpenFreeMap</strong> (harita görüntüsü) ve <strong>OpenStreetMap Nominatim</strong> (koordinattan adres bulma): yalnızca müdür şube konumu ekranını açtığında; IP adresiniz ve şubenin koordinatı bu hizmetlere gider.</li>
<li>Cihazınızın adres hizmeti (Android Geocoder; çoğu cihazda Google): yalnızca şube konumu ayarlanırken.</li>
</ul>
<p>Verileriniz bunların dışında kimseyle paylaşılmaz, satılmaz. Yasal zorunluluk hâlinde yetkili kurumlara bilgi verilebilir.</p>`
    },
    {
      id: "saklama",
      h2: "Saklama süreleri",
      html: `
<ul>
<li><strong>Hesap bilgileri:</strong> hesabınız silinene kadar.</li>
<li><strong>Vardiya, mola, çağrı, duyuru ve yönetim işlem kayıtları:</strong> işletmeniz hizmeti kullandığı sürece veya silinmesi talep edilip talep sonuçlandırılana kadar.</li>
<li><strong>Bildirim belirteci:</strong> uygulamadan çıkış yapana kadar.</li>
<li><strong>Vardiya başlatırken alınan konum:</strong> saklanmaz.</li>
</ul>
<p>Uygulama cihazınızda yalnızca oturum ve tercih bilgisi tutar; bunlar Google yedeğine veya yeni cihaza aktarılmaz.</p>`
    },
    {
      id: "guvenlik",
      h2: "Güvenlik önlemleri",
      html: `
<ul>
<li>Uygulama ile sunucu arasındaki tüm iletişim şifrelidir (HTTPS/TLS); şifresiz bağlantı uygulamada kapalıdır.</li>
<li>Veritabanı erişim kuralları rol ve şubeye göre sınırlandırılır: personel yalnızca kendi şubesinin verisini görür; hesap açma ve silme yalnızca yetkili yöneticilere açıktır.</li>
<li>Uygulama verileri cihaz yedeğine alınmaz.</li>
</ul>`
    },
    {
      id: "silme",
      h2: "Hesap ve veri silme",
      html: `
<p><strong>Uygulamayı açmadan silme talebi:</strong> Hesabınızın ve verilerinizin silinmesini <a href="mailto:muhammedulusoyresmi@gmail.com?subject=QR%20Servis%20hesap%20silme">muhammedulusoyresmi@gmail.com</a> adresine yazarak isteyebilirsiniz. Kullanıcı adınızı ve çalıştığınız işletmeyi belirtin; şifrenizi yazmayın. Talebi işletmenizin yöneticisine de iletebilirsiniz.</p>
<p>Kimliğinizi ve işletmenizi doğrular, talebinizi en geç 30 gün içinde sonuçlandırırız.</p>
<ul>
<li><strong>Silinenler:</strong> giriş hesabınız ve kullanıcı kaydınız (ad, kullanıcı adı, rol, şube, bildirim belirteci).</li>
<li><strong>Kalabilenler:</strong> geçmiş vardiya ve çağrı kayıtları işletmenin çalışma geçmişidir. Talep ederseniz bu kayıtlardaki adınız silinir; işletmenin yasal olarak saklamak zorunda olduğu kayıtlar varsa size nedeniyle birlikte bildirilir.</li>
</ul>`
    },
    {
      id: "cocuklar",
      h2: "Çocuklar",
      html: `
<p>Uygulama işletme personeli içindir; çocuklara yönelik değildir ve çocuklardan bilerek veri toplanmaz. Hesaplar yalnızca işletme tarafından, çalışanları için açılır.</p>`
    },
    {
      id: "degisiklikler",
      h2: "Değişiklikler",
      html: `
<p>Uygulamaya yeni bir izin, veri türü veya hizmet eklenirse bu metin aynı anda güncellenir. Geçerli sürüm her zaman bu sayfadadır; son güncelleme tarihi sayfanın başında yazar.</p>`
    },
    {
      id: "iletisim",
      h2: "İletişim",
      html: `
<ul>
<li><strong>Gizlilik ve KVKK başvuruları:</strong> <a href="mailto:muhammedulusoyresmi@gmail.com">muhammedulusoyresmi@gmail.com</a></li>
<li><strong>Telefon:</strong> +90 542 204 35 87</li>
<li><strong>Genel iletişim:</strong> <a href="{rel}iletisim/">İletişim sayfası</a></li>
</ul>
<p>Yanıttan memnun kalmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.</p>`
    }
  ]
};

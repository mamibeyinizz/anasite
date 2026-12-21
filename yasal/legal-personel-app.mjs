/* =========================================================
   PERSONEL UYGULAMASI (Android, com.aistudio.qrservis.pqwtzm) — GİZLİLİK POLİTİKASI
   Play Console "Gizlilik politikası" URL'si: https://qrmenuofficial.com/gizlilik/personel-uygulamasi/
   Kaynak: aiapp deposu (kanıtlar docs/kvkk/play-data-safety.md). Kod değişirse (yeni SDK, yeni izin,
   saklama süresi — functions/src/retention.ts) bu metin AYNI değişiklikte güncellenir.
   TASLAK: "draft" alanı sayfada görünür not basar; avukat onayından sonra kaldırın.
   [DOLDURULACAK] alanları uydurulmaz; site sahibi doldurur.
========================================================= */

const todo = (label) => `<mark class="qrmo-legal-todo">[DOLDURULACAK: ${label}]</mark>`;

const SAKLAMA = [
  ["Garson/sipariş çağrıları ve onaylayan personelin adı", "90 gün"],
  ["Siparişler, mutfak/bar fişleri, hesap kapanışları", "365 gün"],
  ["Vardiya ve mola kayıtları", "730 gün (2 yıl)"],
  ["Kullanıcı olay kaydı (hesap açma, rol/şube değişikliği, şifre belirleme, pasife alma, silme)", "730 gün (2 yıl)"],
  ["Şube verisi silme işleminin kaydı", "5 yıl"],
  ["Hız sınırı ve tekrar önleme kayıtları", "1 gün"],
  ["Hesap bilgileri (kullanıcı adı, ad, rol, şube, işletme kodu, bildirim belirteci)", "Hesap silinene kadar"],
  ["Duyurular ve okundu bilgisi, yönetim işlem kaydı (audit), günlük görevler", `Şube silinene kadar (ayrı süre henüz yok; ${todo("süre kararı")})`],
  ["Konum (vardiya başlatırken)", "Saklanmaz; cihazda karşılaştırılır"]
];

export const PERSONEL_APP = {
  slug: "gizlilik/personel-uygulamasi",
  nav: "Personel Uygulaması Gizlilik",
  title: "Personel Uygulaması Gizlilik Politikası",
  h1: "QR Servis Personel Uygulaması Gizlilik Politikası",
  description:
    "QR Servis personel uygulamasının (Android) hangi verileri, neden işlediği; konum kullanımı, saklama süreleri, hesap ve veri silme talebi.",
  lead: "Restoran ve kafe personelinin kullandığı QR Servis Android uygulamasında hangi bilgilerinizin işlendiğini, konumun ne için kullanıldığını, verilerin ne kadar saklandığını ve hesabınızın silinmesini nasıl isteyeceğinizi anlatır.",
  draft: "yayından önce kaldırılacak.",
  sections: [
    {
      id: "kapsam",
      h2: "Kapsam ve taraflar",
      html: `
<p>Bu metin, Google Play’de <strong>com.aistudio.qrservis.pqwtzm</strong> paket adıyla yayımlanan QR Servis personel uygulaması için geçerlidir. Uygulamayı, çalıştığınız işletme (restoran, kafe vb.) size hesap açtığı için kullanırsınız; kendi kendinize hesap açamazsınız.</p>
<ul>
<li><strong>Veri sorumlusu: çalıştığınız işletme.</strong> Hangi personelin hesap alacağına, vardiya kurallarına (konum kontrolü açık mı, yarıçap kaç metre) ve kayıtların ne için kullanılacağına işletme karar verir. Personel olarak size aydınlatma metnini işletme sunar.</li>
<li><strong>Veri işleyen: QR Menu Official (biz).</strong> Uygulamayı ve sunucu altyapısını işletme adına, işletmenin talimatıyla çalıştırırız. Verileri kendi amacımızla kullanmayız, satmayız, reklam için işlemeyiz.</li>
<li><strong>Hizmet sağlayıcı bilgileri:</strong> ${todo("ticaret unvanı")}, ${todo("açık adres")}, ${todo("MERSİS / VERBİS bilgisi")}.</li>
</ul>
<p>Haklarınızı (bilgi alma, düzeltme, silme vb.) öncelikle işletmenize iletebilirsiniz. Bize iletirseniz talebinizi kimliğinizi ve bağlı olduğunuz işletmeyi doğruladıktan sonra işletmeye bildirir, işletmenin talimatıyla yerine getiririz. Başvuru yolları aşağıdaki <a href="#silme">Hesap ve veri silme</a> ile <a href="#iletisim">İletişim</a> bölümlerindedir.</p>`
    },
    {
      id: "veriler",
      h2: "Toplanan veriler ve amaçları",
      html: `
<ul>
<li><strong>Hesap bilgileri:</strong> kullanıcı adı, adınız, rolünüz (müdür, garson, mutfak, bar, komi), bağlı olduğunuz şube ve işletme kodu. Hesabı işletme yöneticisi açar. Amaç: giriş, yetkilendirme ve sizi ekip içinde tanıtmak. Şifreniz giriş hizmetinde (Firebase Authentication) şifrelenmiş olarak tutulur; biz göremeyiz.</li>
<li><strong>Vardiya ve mola zamanları:</strong> vardiya başlangıç/bitiş ve mola başlangıç/bitiş saatleri ile adınız. Amaç: işletmenin çalışma saatlerini takip etmesi.</li>
<li><strong>Çağrı ve sipariş işlemleri:</strong> bir masa çağrısını veya siparişi onayladığınızda ya da iptal ettiğinizde adınız ve işlem saati kayda geçer. Amaç: servisin kim tarafından ve ne zaman yapıldığının görülmesi.</li>
<li><strong>Duyurular:</strong> size gönderilen duyuruyu okuduğunuzda okundu bilgisi ve saati. Duyuru gönderen yöneticinin adı duyuruda yer alır.</li>
<li><strong>Son giriş zamanı:</strong> giriş hizmetinin tuttuğu son oturum açma zamanı; yöneticiniz kullanıcı listesinde görebilir.</li>
<li><strong>Kullanıcı olay kaydı:</strong> hesabınızın açılması, rol veya şube değişikliği, şifre belirlenmesi, hesabın pasife alınması, oturumların kapatılması ve silinmesi; işlemi yapan yöneticinin adı ve saat. Amaç: yetki değişikliklerinin hesap verebilirliği ve güvenlik.</li>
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
<li><strong>Google Firebase</strong> (Google LLC / Google Ireland): giriş (Authentication), veritabanı (Cloud Firestore), sunucu fonksiyonları (Cloud Functions, Avrupa — europe-west1 bölgesi) ve bildirim (Cloud Messaging). Tüm hesap, vardiya, çağrı ve duyuru verileri burada tutulur. Veritabanının bulunduğu bölge: ${todo("Firestore konumu")}. Google’ın sunucuları yurt dışında olabileceğinden bu bir yurt dışı aktarımdır; dayanağı: ${todo("KVKK m.9 aktarım mekanizması")}.</li>
<li><strong>OpenFreeMap</strong> (harita görüntüsü) ve <strong>OpenStreetMap Nominatim</strong> (koordinattan adres bulma): yalnızca müdür şube konumu ekranını açtığında; IP adresiniz ve şubenin koordinatı bu hizmetlere gider.</li>
<li>Cihazınızın adres hizmeti (Android Geocoder; çoğu cihazda Google): yalnızca şube konumu ayarlanırken.</li>
</ul>
<p>Verileriniz bunların dışında kimseyle paylaşılmaz, satılmaz. Yasal zorunluluk hâlinde yetkili kurumlara bilgi verilebilir.</p>`
    },
    {
      id: "saklama",
      h2: "Saklama süreleri",
      html: () => `
<p>Süreler dolunca kayıtlar sunucuda otomatik olarak silinir. Silme zamanlanmış görevle yapıldığından birkaç gün gecikebilir.</p>
<div class="qrmo-legal-table-wrap"><table class="qrmo-legal-table">
<thead><tr><th scope="col" class="ts-capb">Veri</th><th scope="col" class="ts-capb">Süre</th></tr></thead>
<tbody>${SAKLAMA.map(([v, s]) => `<tr><td class="ts-cap">${v}</td><td class="ts-cap qrmo-num">${s}</td></tr>`).join("")}</tbody>
</table></div>
<p>Uygulama cihazınızda yalnızca oturum ve tercih bilgisi tutar; bunlar Google yedeğine veya yeni cihaza aktarılmaz. Çıkış yaptığınızda bildirim belirteci silinir.</p>`
    },
    {
      id: "guvenlik",
      h2: "Güvenlik önlemleri",
      html: `
<ul>
<li>Uygulama ile sunucu arasındaki tüm iletişim şifrelidir (HTTPS/TLS); şifresiz bağlantı uygulamada kapalıdır.</li>
<li>Veritabanı erişim kuralları rol ve şubeye göre sınırlandırılır: personel yalnızca kendi şubesinin verisini görür; hesap açma, rol/şube değiştirme ve silme yalnızca yetkili yöneticinin sunucu üzerinden yapabildiği işlemlerdir.</li>
<li>Yönetici işlemleri hız sınırına tabidir ve kullanıcı olay kaydına yazılır.</li>
<li>Yönetici bir hesabın tüm oturumlarını uzaktan kapatabilir.</li>
<li>Uygulama verileri cihaz yedeğine alınmaz.</li>
</ul>`
    },
    {
      id: "silme",
      h2: "Hesap ve veri silme",
      html: `
<p><strong>Uygulama dışından silme talebi:</strong> Hesabınızın ve verilerinizin silinmesini, uygulamayı açmadan <a href="mailto:kvkk@qrmenuofficial.com">kvkk@qrmenuofficial.com</a> adresine e-posta göndererek isteyebilirsiniz. Talebinizde kullanıcı adınızı, işletme kodunu ve çalıştığınız şubeyi yazın. Talebi işletmenize de iletebilirsiniz; yöneticiniz hesabı uygulamadan silebilir.</p>
<p>Biz işletme adına veri işlediğimiz için talebinizi işletmenize bildirir, kimliğinizi doğrularız; talep 30 gün içinde sonuçlandırılır.</p>
<p><strong>Hesap silindiğinde:</strong></p>
<ul>
<li>Giriş hesabınız ve kullanıcı kaydınız (ad, kullanıcı adı, rol, şube, bildirim belirteci) hemen silinir; açık vardiyanız kapatılır.</li>
<li>Geçmiş vardiya kayıtlarında, onayladığınız çağrılarda ve kullanıcı olay kayıtlarında adınız “Silinmiş kullanıcı” olarak değiştirilir; bu kayıtlar işletmenin çalışma ve servis geçmişi olarak yukarıdaki süreler dolana kadar kimlik numarası ile kalır, sonra silinir.</li>
<li>İptal ettiğiniz çağrılardaki ad, yönetim işlem kaydı (audit) ve duyurularda geçen adlar hesap silindiğinde şu an değişmez; çağrılarda 90 gün sonra, diğerlerinde şube silindiğinde silinir.</li>
</ul>
<p><strong>İşletme hizmeti bıraktığında</strong> şubenin tüm verisi (personel hesapları, vardiyalar, çağrılar, siparişler, duyurular, kayıtlar) sunucudan silinir; silme işleminin kendisi 5 yıl kayıt altında tutulur.</p>
<p>Silmeden önce verilerinizin bir kopyasını isterseniz yöneticiniz uygulamadan dışa aktarabilir.</p>`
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
<li><strong>KVKK ve gizlilik başvuruları:</strong> <a href="mailto:kvkk@qrmenuofficial.com">kvkk@qrmenuofficial.com</a></li>
<li><strong>KEP:</strong> Yoktur</li>
<li><strong>Telefon:</strong> +90 542 204 35 87</li>
<li><strong>Genel iletişim:</strong> <a href="{rel}iletisim/">İletişim sayfası</a></li>
</ul>
<p>Yanıttan memnun kalmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.</p>`
    }
  ]
};

/* =========================================================
   BLOG — 4. PAKET (1/4): mevzuat ve açılış. posts.mjs bu diziyi POSTS'a ekler.
   Kurallar posts.mjs başlığındakiyle aynı. Mevzuat bilgileri 24.12.2026'da
   sources'taki resmî metinlerden okunmuştur; metin değişirse `updated` ile güncelleyin.
========================================================= */

export const POSTS_4A = [
  /* ------------------------------------------------------------------ 26 */
  {
    slug: "menude-kalori-icerik-bilgisi-zorunlulugu",
    category: "mevzuat",
    date: "2026-12-24",
    readMin: 9,
    title: "Menüde İçerik ve Kalori Bilgisi Zorunluluğu: Hangi İşletme, Hangi Tarihe Kadar?",
    seoTitle: "Menüde Kalori ve İçerik Zorunluluğu 2026-2027",
    description:
      "Restoran ve kafelerde içerik bilgisi 31.12.2026, kalori bilgisi 31.12.2027'ye kadar menüde olmalı. Zincirler için tarihler, karekodla sunum ve hazırlık listesi.",
    excerpt:
      "Tek şubeli bir kafe için bile ilk son tarih 31 Aralık 2026. Hangi bilginin hangi tarihte istendiğini ve menüye nasıl ekleneceğini tablo halinde topladık.",
    cover: "menude-kalori-icerik-bilgisi-zorunlulugu",
    coverAlt: "Ürün kartında kalori değeri ve içerik listesini, yanında takvim yaprağını gösteren illüstrasyon",
    answer:
      "Restoran, kafe ve benzeri toplu tüketim yerlerinde sunulan gıdaların içerik ve enerji (kalori) bilgisini tüketiciye sunmak zorunlu hale geldi. Ulusal zincirler 1 Temmuz 2026'dan beri kapsamda; aynı ilde üç ve üzeri şubesi olanlar için son tarih 31 Aralık 2026. Diğer işletmeler içerik bilgisini 31 Aralık 2026'ya, kalori bilgisini 31 Aralık 2027'ye kadar eklemelidir.",
    body: `
<p class="qb-note">Bu yazı genel bilgilendirme amaçlıdır, hukuki görüş değildir. İşletmeniz için güncel metni Tarım ve Orman Bakanlığı'ndan ya da ilçe tarım müdürlüğünüzden doğrulayın.</p>

<h2 id="takvim">Hangi işletme, hangi tarihe kadar?</h2>
<p>Yükümlülük, Türk Gıda Kodeksi Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği'nin 13 Mart 2026'da güncellenen kılavuzuyla somutlaştı. Takvim işletmenin büyüklüğüne göre değişiyor:</p>
<div class="qb-table-wrap"><table>
  <thead><tr><th>İşletme</th><th>İçerik bilgisi</th><th>Kalori bilgisi</th></tr></thead>
  <tbody>
    <tr><td>Ulusal zincir</td><td>1 Temmuz 2026</td><td>1 Temmuz 2026</td></tr>
    <tr><td>Aynı ilde 3 ve üzeri şube</td><td>31 Aralık 2026</td><td>31 Aralık 2026</td></tr>
    <tr><td>Diğer restoran, kafe, pastane ve benzeri</td><td>31 Aralık 2026</td><td>31 Aralık 2027</td></tr>
  </tbody>
</table></div>
<p>Tek şubeli işletmelerin en sık yaptığı hata, "kalori bana 2027'de" diyerek içerik bilgisini de ertelemek. İki bilginin tarihi farklı: içerik tarafında ek bir yıl yok.</p>

<h2 id="icerik-nedir">İçerik bilgisi ne demek?</h2>
<p>İçerik bilgisi, tabaktaki ürünün hangi bileşenlerden yapıldığıdır. Misafirin tercihini etkileyen ya da birbirinin yerine kullanılabilen bileşenlerin ürün adıyla birlikte açıkça yazılması da isteniyor. Bakanlığın kılavuzundaki örnekler bunu iyi anlatıyor: "baklava" yerine "yer fıstıklı baklava", "kaşarlı tost" izlenimi vermek yerine "eritme peynirli tost".</p>
<p>Uygulamada menünüzde şu soruların cevabı bulunmalı:</p>
<ul>
  <li>Peynir, yağ, et ve çikolata gibi ana bileşenlerin gerçek türü nedir?</li>
  <li>Üründe 14 alerjen grubundan hangileri var?</li>
  <li>Alkol ya da domuz kaynaklı bir bileşen var mı?</li>
</ul>
<p>Alerjen gruplarının listesi ve menüde gösterme biçimi için <a href="@/blog/restoran-menude-alerjen-bilgisi/">alerjen bilgisi rehberine</a> bakın.</p>

<h2 id="kalori">Kalori değeri nasıl hesaplanır?</h2>
<p>Kalori, reçetedeki her malzemenin gramajı ile o malzemenin enerji değerinin çarpımının toplamıdır. Malzeme değerleri için Türkiye'nin ulusal gıda kompozisyon veri tabanı TürKomp kullanılabilir; hazır sos ya da hamur gibi ambalajlı ürünlerde etiketteki değer esas alınır.</p>
<p><strong>Porsiyon kalorisi = Σ (malzeme gramajı ÷ 100 × 100 gramdaki kcal)</strong></p>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Malzeme (örnek)</th><th>Gramaj</th><th>100 g'da kcal</th><th>Katkı</th></tr></thead>
  <tbody>
    <tr><td>Malzeme A</td><td>150 g</td><td>200</td><td>300 kcal</td></tr>
    <tr><td>Malzeme B</td><td>80 g</td><td>250</td><td>200 kcal</td></tr>
    <tr><td>Yağ</td><td>10 g</td><td>900</td><td>90 kcal</td></tr>
    <tr><td colspan="3"><strong>Porsiyon toplamı</strong></td><td><strong>590 kcal</strong></td></tr>
  </tbody>
</table></div>
<p class="qb-note">Tablodaki değerler hesap yöntemini göstermek içindir. Gerçek menüde kendi reçetenizi ve doğrulanmış enerji değerlerini kullanın.</p>
<p>Sektör derneği TÜRES, değerlerin uzman raporuyla belgelenmesini ve yapay zekâ tahminlerine güvenilmemesini öneriyor. Göz kararı porsiyon veren bir mutfakta hesap ne kadar özenli olursa olsun menüdeki sayı yanlış çıkar; önce gramajı sabitleyin.</p>

<h2 id="nasil-sunulur">Bilgi nerede sunulabilir?</h2>
<p>Bilgiler menüde, panoda, broşürde, dijital ekranda ya da karekodla sunulabilir. Yani her masaya yeni bir basılı menü koymak zorunda değilsiniz. Karekod kullanıyorsanız ek bir şart var: karekod kullanamayan misafire bilginin ayrıca sunulacağını görünür bir yerde yazmanız gerekiyor.</p>
<p>Haberlerde aktarılan örnek ifade şu: <em>"Bu bilgilere karekod ile ulaşabilirsiniz. Karekod kullanamayan tüketiciler talep ederse bilgi kendilerine ayrıca sunulur."</em> Bu nedenle kasada güncel bir çıktı bulundurun ve personele yerini söyleyin.</p>

<h2 id="hazirlik">Bir haftada bitecek hazırlık planı</h2>
<ol>
  <li><strong>Menüyü dökün.</strong> Satışta olan bütün ürünleri tek listede toplayın; satmadığınız ürünü bu fırsatla çıkarın.</li>
  <li><strong>Reçeteleri yazın.</strong> Sos, garnitür ve kızartma yağı dahil. Reçete kartı nasıl hazırlanır, <a href="@/blog/recete-maliyeti-hesaplama/">reçete maliyeti rehberinde</a> anlattık; aynı kart hem maliyet hem içerik için kullanılır.</li>
  <li><strong>Etiketleri toplayın.</strong> Hazır ürünlerin etiket fotoğrafını bir klasörde saklayın.</li>
  <li><strong>İçerik ve alerjeni girin.</strong> Bütün işletmeler için öncelik bu; tarih 31 Aralık 2026.</li>
  <li><strong>En çok satan 20 üründen kaloriye başlayın.</strong> Kalan ürünleri 2027 içinde tamamlayın.</li>
  <li><strong>Karekod uyarı yazısını asın</strong> ve talep edene verilecek çıktıyı hazırlayın.</li>
</ol>

<h2 id="dijital">Dijital menüde nasıl eklenir?</h2>
<p>QR Menu Official'da ürün kaydında içerik açıklaması, alerjenler, kalori değeri, alkol ve domuz işareti ile et menşei için ayrı alanlar vardır. Bilgiyi bir kez girersiniz; misafir ürün detayında görür ve <a href="@/moduller/akilli-filtreleme/">Akıllı Filtreleme</a> aynı bilgiyi kullanır. Sistem kaloriyi ya da içeriği kendisi hesaplamaz; doğru değeri girmek işletmenin sorumluluğundadır.</p>

<div class="qb-cta-inline">
  <p><strong>Ürün detayında içerik ve alerjen nasıl görünüyor?</strong> Demo menüden bir ürün açın.</p>
  <a class="qb-btn" href="@/canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Küçük bir kafe menüye kalori yazmak zorunda mı?", a: "Evet, ama tarihi farklı. Ulusal zincir olmayan ve aynı ilde üç şubesi bulunmayan işletmeler içerik bilgisini 31 Aralık 2026'ya, kalori bilgisini 31 Aralık 2027'ye kadar sunmalıdır." },
      { q: "Kalori bilgisi yalnızca QR menüde verilebilir mi?", a: "Karekod geçerli bir sunum yoludur. Ancak karekod kullanamayan misafire bilginin ayrıca sunulacağını görünür bir yerde yazmanız ve talep edildiğinde bilgiyi vermeniz gerekir." },
      { q: "Kaloriyi kim hesaplayabilir?", a: "Hesap, reçete gramajı ve malzemelerin enerji değerleriyle yapılır. Sektör derneği değerlerin gıda mühendisi ya da diyetisyen gibi bir uzmanın raporuyla belgelenmesini öneriyor." },
      { q: "İçerik bilgisi ile alerjen bilgisi aynı şey mi?", a: "Hayır. Alerjen bilgisi 14 alerjen grubunun bildirilmesidir ve daha önceden beri zorunludur. İçerik bilgisi ise ürünün hangi bileşenlerden yapıldığını anlatır." },
      { q: "Günlük değişen menüde ne yapılmalı?", a: "Sık dönen yemekler için reçete ve bilgi kartı hazırlayıp o gün menüye alınan yemeğin kartını yayına almak en pratik yoldur. Dijital menüde ürünü silmek yerine gizleyip gerektiğinde yeniden açabilirsiniz." }
    ],
    sources: [
      { label: "TOBB/Kırıkkale TSO — Gıda Etiketleme ve Tüketicileri Bilgilendirmeye Yönelik Mevzuat Düzenlemeleri (15.04.2026)", url: "https://www.kirikkaletso.org.tr/ktso/dosyalar/g%C4%B1da%20etiketi%20mevzuat%C4%B1.pdf" },
      { label: "TRT Haber — Menülerde içerik belirtme zorunluluğu başladı", url: "https://www.trthaber.com/haber/gundem/menulerde-icerik-belirtme-zorunlulugu-basladi-950025.html" },
      { label: "TRT Haber — Restoranlarda şeffaf menü dönemi", url: "https://www.trthaber.com/haber/yasam/restoranlarda-seffaf-menu-donemi-964649.html" },
      { label: "T.C. Tarım ve Orman Bakanlığı", url: "https://www.tarimorman.gov.tr/" }
    ],
    related: ["restoran-menude-alerjen-bilgisi", "karekod-fiyat-listesi-yonetmeligi", "recete-maliyeti-hesaplama"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Akıllı Filtreleme modülü", path: "moduller/akilli-filtreleme/" }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "servis-ucreti-kuver-yasagi",
    category: "mevzuat",
    date: "2026-12-24",
    readMin: 7,
    title: "Servis Ücreti, Masa Ücreti ve Kuver Yasağı: Restoranlar Ne Yapmalı?",
    seoTitle: "Servis Ücreti ve Kuver Yasağı 2026: Restoran Rehberi",
    description:
      "30 Ocak 2026'dan beri restoran ve kafelerde servis, masa ve kuver ücreti istenemiyor. Yönetmelik maddesi, bahşiş, ikram ve menüde değiştirilecek ifadeler.",
    excerpt:
      "Menünün altındaki 'yüzde 10 servis ücreti eklenir' cümlesi artık çözüm değil, sorunun kendisi. Neyin yasak, neyin serbest olduğunu madde metninden okuyun.",
    cover: "servis-ucreti-kuver-yasagi",
    coverAlt: "Üzerinde servis ücreti satırı çizilmiş bir hesap fişini gösteren illüstrasyon",
    answer:
      "Fiyat Etiketi Yönetmeliği'nin 30 Ocak 2026'da değişen 8. maddesine göre lokanta, kafe, restoran, pastane ve benzeri işyerlerinde tüketiciden servis ücreti, masa ücreti, kuver ücreti ya da başka bir ad altında ek ödeme istenemez. Menüye yazmak bu ücreti geçerli kılmaz. Bahşiş ise misafirin kendi isteğiyle bırakılabilir.",
    body: `
<p class="qb-note">Bu yazı genel bilgilendirme amaçlıdır, hukuki görüş değildir. Somut durumunuz için ticaret il müdürlüğüne ya da danışmanınıza başvurun.</p>

<h2 id="madde">Yönetmelik tam olarak ne diyor?</h2>
<p>30 Ocak 2026 tarihli ve 33153 sayılı Resmî Gazete'de yayımlanan değişiklikle, Fiyat Etiketi Yönetmeliği'nin 8. maddesinin 6. fıkrası şu hükmü içeriyor: yiyecek ve içecek hizmeti sunulan işyerlerinde, 4857 sayılı İş Kanunu'nun 51. maddesi saklı kalmak kaydıyla, <strong>tüketiciden servis ücreti, masa ücreti, kuver ücreti ve benzeri herhangi bir isim altında ilave ödeme talep edilemez.</strong></p>
<p>Önceki yaklaşımda tartışma "ücret menüde yazıyor mu?" sorusu etrafında dönüyordu. Yeni metinde bu tartışma bitti: yiyecek-içecek işletmesinde ücretin menüde ilan edilmesi onu talep edilebilir yapmıyor.</p>

<h2 id="yasak-serbest">Ne yasak, ne serbest?</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kalem</th><th>Durum</th><th>Ne yapmalı?</th></tr></thead>
  <tbody>
    <tr><td>Hesaba yüzde servis ücreti eklemek</td><td>Talep edilemez</td><td>Satırı kasadan ve menüden kaldırın</td></tr>
    <tr><td>Kişi başı kuver</td><td>Talep edilemez</td><td>Ekmek, su ve meze maliyetini ürün fiyatına yansıtın</td></tr>
    <tr><td>Masa, manzara ya da teras ücreti</td><td>"Benzeri isim altında" kapsamında</td><td>Farklı fiyat politikası için danışmanınıza sorun</td></tr>
    <tr><td>İstenmeden getirilen ürünün bedeli</td><td>Bakanlık açıklamasına göre istenemez</td><td>İkram edin ya da önce sorun</td></tr>
    <tr><td>Bahşiş</td><td>Gönüllüyse serbest</td><td>Zorunluymuş gibi yazmayın, tutar dayatmayın</td></tr>
  </tbody>
</table></div>

<h2 id="is-kanunu">İş Kanunu 51. madde istisnası ne anlama geliyor?</h2>
<p>Madde metni, İş Kanunu'nun "yüzdelerin ödenmesi" başlıklı 51. maddesini saklı tutuyor. O madde, yüzde usulünün uygulandığı işyerlerinde servis karşılığı toplanan paraların ve müşterinin kendi isteğiyle bıraktığı tutarların işçilere eksiksiz ödenmesini düzenler. Bu atfı "yüzde eklemek serbest" diye okumak risklidir; böyle bir uygulamanız varsa mutlaka hukuk ya da mali danışmanınızla değerlendirin.</p>

<h2 id="fiyat">Kaybolan tutar fiyata nasıl yansıtılır?</h2>
<p>Servis ücretinden gelen geliri bir günde silmek nakit akışını bozar. Yapılacak iş basit bir hesaptır: ek ücretin son üç aydaki toplamını aynı dönemdeki ürün satış tutarına bölün, çıkan oran ürün fiyatlarına yansıtmanız gereken ortalama artıştır.</p>
<p><strong>Yansıtma oranı = Dönemde toplanan ek ücret ÷ Dönemdeki ürün cirosu</strong></p>
<p>Örnek: dönemde 90.000 TL ek ücret ve 1.200.000 TL ürün cirosu varsa oran 90.000 ÷ 1.200.000 = %7,5'tir. Bu oranı bütün ürünlere aynı şekilde uygulamak zorunda değilsiniz; fiyatı misafirin dikkatini daha az çeken ürünlere daha fazla, giriş ürünlerine daha az yansıtabilirsiniz. Yöntem için <a href="@/blog/restoran-fiyat-artisi-menuye-nasil-yansitilir/">fiyat artışını menüye yansıtma rehberine</a> bakın.</p>
<p class="qb-note">Rakamlar yalnızca hesabı göstermek içindir.</p>

<h2 id="menude">Menüde değiştirilecek ifadeler</h2>
<ul>
  <li>"Fiyatlarımıza %10 servis ücreti eklenecektir." → Kaldırın.</li>
  <li>"Kuver kişi başı ... TL" → Kaldırın.</li>
  <li>"Servis ücreti dahil değildir." → Kaldırın; ek ücret beklentisi yaratır.</li>
  <li>Ekmek sepeti, su, meze tabağı → Ücretliyse ayrı ürün olarak menüye fiyatıyla yazın ve ancak sipariş edilirse getirin.</li>
</ul>
<p>İngilizce ve diğer dillerdeki menüleri de kontrol edin. "Service charge not included" cümlesi Türkçe menü düzeltildiğinde çoğu zaman unutuluyor.</p>

<h2 id="kontrol-listesi">15 dakikalık kontrol listesi</h2>
<ol>
  <li>Kapıdaki, masadaki ve karekodla açılan fiyat listesinde ek ücret cümlesi arayın.</li>
  <li>Kasa ve adisyon programında otomatik eklenen servis satırını kapatın.</li>
  <li>Personelin hesabı sunarken kullandığı cümleyi netleştirin: "Bahşiş isteğe bağlıdır."</li>
  <li>Masaya kendiliğinden konan ürünlerin hesaba yazılmadığından emin olun.</li>
  <li>Bütün ürünlerin fiyat listesinde olduğunu doğrulayın; denetimde eksik ürün sayısı dikkate alınıyor.</li>
</ol>
<p>Karekodla fiyat listesinin diğer şartları <a href="@/blog/karekod-fiyat-listesi-yonetmeligi/">karekodlu fiyat listesi rehberinde</a>.</p>

<h2 id="tek-panel">Menüyü tek yerden düzeltmek</h2>
<p>Birden fazla dil ve şubede aynı cümleyi temizlemek basılı menüde yeniden baskı demektir. Dijital menüde açıklama ve fiyat <a href="@/moduller/restoran-menu/">tek panelden</a> değişir, masadaki karekod aynı kalır.</p>

<div class="qb-cta-inline">
  <p><strong>Fiyatı bir kez değiştirin, bütün masalarda güncellensin.</strong> Paketlerin menü özelliklerini karşılaştırın.</p>
  <a class="qb-btn" href="@/paketler/">Paketleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Restoranda servis ücreti almak yasak mı?", a: "Evet. Fiyat Etiketi Yönetmeliği'nin 30 Ocak 2026'da değişen 8. maddesine göre restoran, kafe, lokanta ve pastanelerde servis, masa, kuver ya da benzeri bir ad altında ek ödeme talep edilemez." },
      { q: "Servis ücretini menüye yazarsam alabilir miyim?", a: "Hayır. Yeni metin yiyecek-içecek işletmelerinde bu ücretlerin talep edilmesini yasaklıyor; menüde ilan etmek durumu değiştirmiyor." },
      { q: "Bahşiş de yasak mı?", a: "Hayır. Misafirin kendi isteğiyle bıraktığı bahşiş serbesttir. Zorunlu ya da belirli bir oranda bahşiş istemek ise ek ücret talebi sayılabilir." },
      { q: "Masaya gelen ekmek ve su için ücret alınabilir mi?", a: "Bakanlık açıklamasına göre talep edilmeden getirilen kuver ürünlerinin bedeli istenemez. Ücretli bir ürünse menüde fiyatıyla yer almalı ve misafir sipariş ettiğinde getirilmelidir." },
      { q: "Misafir haksız ücreti nereye bildirir?", a: "Tüketiciler Ticaret Bakanlığı'nın şikâyet kanallarını, ticaret il müdürlüklerini ve tüketici hakem heyetlerini kullanabilir. Bu yüzden hesaptaki satırların menüyle birebir aynı olması önemlidir." }
    ],
    sources: [
      { label: "Resmî Gazete — 30.01.2026 tarihli ve 33153 sayılı değişiklik", url: "https://www.resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm" },
      { label: "T.C. Ticaret Bakanlığı — Fiyat Etiketi Yönetmeliğinde değişiklik", url: "https://ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-fiyat-etiketi-yonetmeliginde-degisiklik-yapildi" },
      { label: "Anadolu Ajansı — Bakanlığın değişikliğe ilişkin açıklaması", url: "https://www.aa.com.tr/tr/ekonomi/ticaret-bakanligindan-fiyat-etiketi-yonetmeligindeki-degisiklige-iliskin-aciklama/3814937" }
    ],
    related: ["karekod-fiyat-listesi-yonetmeligi", "restoran-fiyat-artisi-menuye-nasil-yansitilir", "menu-fiyatlandirma"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Çoklu Dil modülü", path: "moduller/coklu-dil/" }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "e-adisyon-nedir",
    category: "mevzuat",
    date: "2026-12-24",
    readMin: 8,
    title: "e-Adisyon Nedir? Zorunluluk, Geçiş ve QR Siparişle Farkı",
    seoTitle: "e-Adisyon Nedir, Zorunlu mu? Restoran ve Kafe Rehberi",
    description:
      "e-Adisyon kimler için zorunlu, hangi bilgileri içerir, nasıl geçilir? 509 sıra no.lu tebliğe göre açıklama, QR sipariş ve kasa fişiyle farkı, geçiş adımları.",
    excerpt:
      "İnternette 'e-Adisyon 2026'da herkese zorunlu' diyen onlarca yazı var. Tebliğ metni öyle demiyor. Zorunluluğun nasıl doğduğunu kaynağından anlattık.",
    cover: "e-adisyon-nedir",
    coverAlt: "Tablet ekranında masa adisyonu ve yanında elektronik belge simgesini gösteren illüstrasyon",
    answer:
      "e-Adisyon, masada servis yapan işletmelerin düzenlediği kâğıt adisyonun elektronik halidir; yeni bir belge türü değildir. Tebliğe göre zorunluluk otomatik değildir: Gelir İdaresi Başkanlığı, satış hasılatını dikkate alarak ve en az üç ay süre vererek yazılı bildirim ya da ebelge.gib.gov.tr duyurusuyla geçiş zorunluluğu getirebilir. Bildirim almayan işletme isterse gönüllü geçebilir.",
    body: `
<p class="qb-note">Bu yazı genel bilgilendirme amaçlıdır, mali danışmanlık değildir. Yükümlülüğünüzü mali müşavirinizle ve ebelge.gib.gov.tr duyurularıyla doğrulayın.</p>

<h2 id="tanim">e-Adisyon nedir?</h2>
<p>Adisyon, masada sipariş alınırken açılan ve servis edilen ürünlerin cins ve miktarını gösteren belgedir. e-Adisyon ise 509 sıra no.lu Vergi Usul Kanunu Genel Tebliği'nin IV.12 bölümünde düzenlenen elektronik karşılığıdır. Tebliğ açıkça söylüyor: e-Adisyon yeni bir belge türü değildir, kâğıt adisyonla aynı hukuki niteliktedir.</p>
<p>Kapsamdaki işletmeler, masada servis yapan ve gerçek usulde vergilendirilen lokanta, kafeterya, pastane, bar gibi hizmet işletmeleridir.</p>

<h2 id="zorunlu-mu">e-Adisyon zorunlu mu?</h2>
<p>Tebliğin IV.12.4 bölümü, zorunluluğun nasıl doğduğunu anlatır:</p>
<ul>
  <li>Gelir İdaresi Başkanlığı, yıllık ya da aylık satış hasılatını dikkate alarak işletmelere geçiş zorunluluğu getirmeye <strong>yetkilidir</strong>.</li>
  <li>Bunu yazılı bildirimle ya da ebelge.gib.gov.tr'de duyurarak yapar.</li>
  <li>Hazırlık için en az üç ay süre tanır.</li>
</ul>
<p>Bu bildirimi ya da duyuru kapsamını kontrol etmeden "2026'da herkese zorunlu" cümlesiyle hareket etmek yanlış bütçe demektir. Tersi de doğru: bildirim aldığınız halde kâğıt adisyonla devam ederseniz Kanun'daki cezalar uygulanır. İlk iş, e-tebligat kutunuzu ve ebelge.gib.gov.tr duyurularını kontrol etmektir.</p>

<h2 id="icerik">Belgede hangi bilgiler olur?</h2>
<ul>
  <li>İşletmenin adı veya unvanı, vergi dairesi, VKN/TCKN'si ve adresi</li>
  <li>Düzenlenme tarihi ile saat ve dakikası, evrensel tekil numara (ETTN) ve belge numarası</li>
  <li>Sunulan ürün ya da hizmetin adı ve miktarı</li>
  <li>Vergiler hariç ve dahil toplam tutar</li>
</ul>
<p>Kâğıt çıktının masada durması zorunlu değildir. Açılan her adisyon kapandığında, üzerinde e-Adisyon numarasının yer aldığı e-Fatura, e-Arşiv Fatura ya da yeni nesil ödeme kaydedici cihaz fişi düzenlenir.</p>

<h2 id="fark">e-Adisyon, QR sipariş ve kasa fişi arasındaki fark</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th></th><th>QR sipariş / garson çağrısı</th><th>e-Adisyon</th><th>Fiş / e-Arşiv Fatura</th></tr></thead>
  <tbody>
    <tr><td>Amacı</td><td>Misafirin isteğini ekibe iletmek</td><td>Servis edileni mali belge olarak kaydetmek</td><td>Satışı belgelemek</td></tr>
    <tr><td>Kim düzenler?</td><td>Misafir gönderir, ekip onaylar</td><td>İşletme, onaylı sistem üzerinden</td><td>İşletme</td></tr>
    <tr><td>Mali belge mi?</td><td>Hayır</td><td>Evet</td><td>Evet</td></tr>
  </tbody>
</table></div>
<p>Bu ayrım önemli: QR menü programı almak e-Adisyon yükümlülüğünü karşılamaz. QR Menu Official da bir e-Adisyon ya da kasa sistemi değildir; misafirin siparişini ve çağrısını <a href="@/moduller/servis-paneli/">Servis Paneli</a>'ne iletir. Mali belgeyi kasa ya da adisyon programınız düzenler.</p>

<h2 id="gecis">Geçiş adımları</h2>
<ol>
  <li><strong>Durumunuzu netleştirin.</strong> Bildirim var mı, varsa son tarih ne?</li>
  <li><strong>Ön koşulu tamamlayın.</strong> Uygulamaya katılmak için e-Fatura ve e-Arşiv Fatura'ya dahil olmak gerekir.</li>
  <li><strong>Yöntemi seçin.</strong> Tebliğ iki yol sayar: özel entegratör ya da doğrudan entegrasyon. Küçük işletmeler çoğunlukla entegratör yolunu kullanır.</li>
  <li><strong>Kasa programınıza sorun.</strong> e-Adisyon desteği var mı, hangi entegratörle çalışıyor, belge başına ücret ne?</li>
  <li><strong>Masa düzenini sadeleştirin.</strong> Masa adları kasada, menüde ve servis ekranında aynı olsun; geçişte en çok zaman kaybettiren konu budur.</li>
  <li><strong>Paralel deneyin.</strong> Yoğun olmayan bir günde açma, taşıma, birleştirme ve kapatma senaryolarını ekiple prova edin.</li>
</ol>

<h2 id="entegrator">Entegratöre sorulacak beş soru</h2>
<ul>
  <li>İnternet kesildiğinde adisyon nasıl açılıyor, sonra nasıl gönderiliyor?</li>
  <li>Masa taşıma ve hesap bölme destekleniyor mu?</li>
  <li>Belge başına mı, aylık mı ücret alıyorsunuz?</li>
  <li>Belgeler kaç yıl ve nerede saklanıyor?</li>
  <li>Mevcut yazar kasam ya da POS'umla çalışıyor mu?</li>
</ul>

<div class="qb-cta-inline">
  <p><strong>Sipariş ve çağrı tarafını ayrı görün.</strong> Masadan gelen isteklerin ekibe nasıl düştüğünü inceleyin.</p>
  <a class="qb-btn" href="@/moduller/servis-paneli/">Servis Panelini İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "e-Adisyon 2026'da zorunlu mu?", a: "Tebliğe göre zorunluluk, Gelir İdaresi Başkanlığı'nın yazılı bildirimi ya da ebelge.gib.gov.tr duyurusuyla doğar ve en az üç ay geçiş süresi verilir. Kapsamda olup olmadığınızı e-tebligat kutunuzdan ve mali müşavirinizden doğrulayın." },
      { q: "Self servis kafe e-Adisyon düzenler mi?", a: "Tebliğ, masada servis yapılan hizmet işletmelerini esas alır. Siparişin tezgâhta alınıp hemen ödendiği bir modelde durum farklı olabilir; mali müşavirinize sorun." },
      { q: "e-Adisyon için e-Fatura'ya geçmek gerekir mi?", a: "Evet. Tebliğde uygulamaya dahil olmak isteyen mükellefin e-Fatura ve e-Arşiv Fatura uygulamalarına dahil olması şartı yer alır." },
      { q: "QR menüden gelen sipariş e-Adisyon yerine geçer mi?", a: "Hayır. QR menüden gelen sipariş ekibe iletilen bir taleptir. Mali belge olan adisyonu kasa ya da adisyon programınız düzenler." },
      { q: "Adisyonun çıktısını masaya koymak zorunlu mu?", a: "Tebliğe göre elektronik ortamda düzenlenen adisyonun kâğıt çıktısının servis süresince masada bulunması zorunlu değildir." }
    ],
    sources: [
      { label: "Mevzuat Bilgi Sistemi — 509 sıra no.lu VUK Genel Tebliği, bölüm IV.12", url: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/9.5.33905.pdf" },
      { label: "Gelir İdaresi Başkanlığı — e-Belge portalı", url: "https://ebelge.gib.gov.tr/" }
    ],
    related: ["qr-ile-masadan-siparis", "restoran-siparis-hatalari", "qr-menu-programi-secimi"],
    products: [
      { label: "Servis Paneli modülü", path: "moduller/servis-paneli/" },
      { label: "QR Masa modülü", path: "moduller/qr-masa/" }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "kafe-acmak-icin-gerekli-belgeler",
    category: "isletme",
    date: "2026-12-24",
    readMin: 9,
    title: "Kafe Açmak İçin Gerekli Belgeler ve Adımlar: Sırasıyla Yapılacaklar",
    seoTitle: "Kafe Açmak İçin Gerekli Belgeler: Adım Adım Liste",
    description:
      "Kafe veya küçük restoran açarken işyeri açma ruhsatı, gıda işletmesi kayıt belgesi, vergi açılışı ve menü yükümlülükleri. Doğru sırayla yapılacaklar listesi.",
    excerpt:
      "Kafe açarken en pahalı hata yanlış belge değil, yanlış sıra: kirayı imzalayıp sonra tapuya bakmak. Belgeleri başvuru sırasına göre dizdik.",
    cover: "kafe-acmak-icin-gerekli-belgeler",
    coverAlt: "Kafe tabelası, ruhsat belgesi ve kontrol listesini gösteren illüstrasyon",
    answer:
      "Alkol satmayan bir kafe için temel belgeler; vergi mükellefiyeti, belediyeden alınan işyeri açma ve çalışma ruhsatı ile ilçe tarım müdürlüğünden alınan gıda işletmesi kayıt belgesidir. Kafeterya ve lokanta sıhhî işyeri sayılır; başvuru şartlara uygunsa ruhsat yönetmeliğe göre aynı gün verilir. Alkollü içki satılacaksa işletme umuma açık istirahat ve eğlence yeri olur ve süreç uzar.",
    body: `
<p class="qb-note">Bu yazı genel bilgilendirme amaçlıdır. Belediye uygulamaları ve ücretler değişebilir; başvurudan önce belediyenizin ruhsat birimine ve ilçe tarım müdürlüğünüze sorun.</p>

<h2 id="sira">Doğru sıra: önce mekân, sonra belge</h2>
<p>Belge listesi her yerde var. Asıl para kaybettiren şey sıradır. Kira sözleşmesini imzaladıktan sonra dükkânın tapuda uygun olmadığını ya da baca çekilemeyeceğini öğrenmek, bütün planı durdurur.</p>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Sıra</th><th>İş</th><th>Nereye?</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Mekânın uygunluğunu sorma</td><td>Belediye ruhsat birimi, tapu, apartman yönetimi</td></tr>
    <tr><td>2</td><td>Kira sözleşmesi</td><td>Mal sahibi</td></tr>
    <tr><td>3</td><td>Vergi açılışı, şirket ya da esnaf kaydı</td><td>Vergi dairesi, ticaret sicili veya esnaf odası</td></tr>
    <tr><td>4</td><td>Mekânın düzenlenmesi</td><td>Mutfak, havalandırma, tuvalet, yangın önlemi</td></tr>
    <tr><td>5</td><td>İşyeri açma ve çalışma ruhsatı</td><td>Belediye (belediye sınırı dışında il özel idaresi)</td></tr>
    <tr><td>6</td><td>Gıda işletmesi kayıt belgesi</td><td>İlçe Tarım ve Orman Müdürlüğü</td></tr>
    <tr><td>7</td><td>Personel, SGK, hijyen eğitimi</td><td>SGK, halk eğitim merkezi veya yetkili kurum</td></tr>
    <tr><td>8</td><td>Fiyat listesi, alerjen ve içerik bilgisi</td><td>İşletme içi</td></tr>
  </tbody>
</table></div>

<h2 id="kira-oncesi">Kirayı imzalamadan önce sorulacaklar</h2>
<ul>
  <li>Tapuda işyeri olarak mı görünüyor? Konut görünen yerde komşu onayı gibi ek konular çıkabilir.</li>
  <li>Baca ya da havalandırma çekilebiliyor mu? Pişirme yapacaksanız belirleyicidir.</li>
  <li>Önceki işletmenin ruhsatı var mıydı, faaliyet konusu neydi?</li>
  <li>Kaldırıma masa koymak için belediyenin işgaliye kuralı ne?</li>
  <li>Elektrik gücü espresso makinesi, fırın ve klimayı birlikte kaldırıyor mu?</li>
</ul>
<p>Aynı adreste devir alıyorsanız iyi haber: faaliyet konusu, alanı ve adres değişmiyorsa ruhsat, dosyadaki belgeler esas alınarak yeni işletmeci adına düzenlenebilir.</p>

<h2 id="ruhsat">İşyeri açma ve çalışma ruhsatı</h2>
<p>Ruhsatsız işyeri açılamaz; açılırsa kapatılır. Kafeterya ve lokantalar yönetmelikte <strong>sıhhî işyeri</strong> grubundadır. Başvuru, yönetmelik ekindeki başvuru ve beyan formuyla yapılır. Başvuru kriterlere uygunsa ruhsatın aynı gün verilmesi, belediyenin de ruhsat tarihinden itibaren bir ay içinde işyerini kontrol etmesi öngörülür. Eksik çıkarsa bir defaya mahsus on beş gün süre verilir.</p>
<p>Kafeterya ve yemeği pakette satan yerler için aranan özel şartlar kısadır: pişirme ve bulaşık için en az iki bölüm, en azından aspiratörle havalandırma. Lokantada sınıfa göre ustalık belgeli aşçı ve tuvalet gibi ek şartlar vardır. Otuzdan fazla çalışanı olan ya da kapalı çarşı ve iş hanı içindeki işyerlerinde itfaiye raporu gündeme gelir.</p>

<h3 id="alkol">Alkol satılacaksa süreç değişir</h3>
<p>İçkili yer olarak çalışan kafe, umuma açık istirahat ve eğlence yeri listesindedir. Bu durumda kolluk görüşü alınır, okul ve yurtlara mesafe aranır, yerin içkili yer bölgesinde olması gerekir ve başvuru bir ay içinde sonuçlandırılır. "Sonra ekleriz" demeden önce mekânın bu şartlara uyup uymadığını öğrenin.</p>

<h2 id="gida-kayit">Gıda işletmesi kayıt belgesi</h2>
<p>Yiyecek-içecek sunan işyerleri toplu tüketim yeri olarak ilçe tarım müdürlüğüne kayıt yaptırır. Başvuru beyannamesinde unvan, adres ve faaliyet konusu yer alır; müdürlük dosyayı on beş iş günü içinde inceler. Unvan, adres ya da faaliyet konusu değişirse belge geçerliliğini kaybeder, yeniden başvurmanız gerekir.</p>

<h2 id="acilis-gunu">Açılış gününde menüde bulunması gerekenler</h2>
<ul>
  <li><strong>Fiyat listesi:</strong> kapı önünde ve masalarda. Masada karekod kullanılabilir, isteyene basılı liste verilir. Ayrıntı: <a href="@/blog/karekod-fiyat-listesi-yonetmeligi/">karekodlu fiyat listesi rehberi</a>.</li>
  <li><strong>Alerjen ve içerik bilgisi:</strong> tarihler için <a href="@/blog/menude-kalori-icerik-bilgisi-zorunlulugu/">içerik ve kalori zorunluluğu yazısına</a> bakın.</li>
  <li><strong>Ek ücret yok:</strong> servis, masa ve kuver ücreti talep edilemez. Fiyatı baştan buna göre kurun.</li>
</ul>

<h2 id="butce">Bütçede unutulan kalemler</h2>
<p>Dekorasyon ve makine herkesin listesinde var. Şunlar ise genellikle açılış haftasında hatırlanıyor: depozito ve peşin kira, tabela vergisi, açılış stoku, personelin ilk maaşı satıştan önce ödenecek olması, bulaşık ve temizlik sarfı, müzik yayını için telif ödemesi, menü ve karekod baskısı. İlk üç ayın sabit giderini kenara koymadan açılış tarihi vermeyin; ne kadar satış gerektiğini <a href="@/blog/restoran-basabas-noktasi-hesaplama/">başabaş hesabıyla</a> önceden görebilirsiniz.</p>

<div class="qb-cta-inline">
  <p><strong>Menünüz açılışa hazır mı?</strong> Karekodla açılan örnek bir kafe menüsünü telefonunuzda gezin.</p>
  <a class="qb-btn" href="@/canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Kafe açmak için hangi ruhsat gerekir?", a: "Belediyeden işyeri açma ve çalışma ruhsatı gerekir. Alkolsüz kafeterya sıhhî işyeri grubundadır. Ayrıca ilçe tarım müdürlüğünden gıda işletmesi kayıt belgesi alınır." },
      { q: "Ruhsat ne kadar sürede çıkar?", a: "Yönetmeliğe göre sıhhî işyerlerinde başvuru kriterlere uygunsa ruhsat aynı gün verilir. Umuma açık istirahat ve eğlence yerlerinde başvuru bir ay içinde sonuçlandırılır. Eksik belge varsa süre, eksik tamamlanınca başlar." },
      { q: "Kafe açmak için aşçılık belgesi şart mı?", a: "Yönetmelikte ustalık belgeli aşçı şartı lokanta sınıfları için sayılır. Kafeterya ve yemeği pakette satan yerler için aranan özel şartlar farklıdır. Faaliyet konunuzu belediyeye net yazın." },
      { q: "Devir aldığım kafede yeni ruhsat gerekir mi?", a: "Evet, yeni işletmeci adına ruhsat düzenlenir. Faaliyet konusu, alanı ve adres değişmiyorsa dosyadaki mevcut belgeler esas alınır." },
      { q: "Kafe açarken QR menü zorunlu mu?", a: "Hayır. Zorunlu olan fiyat listesinin kapıda ve masada bulunmasıdır. Karekod, masadaki liste için kullanılabilecek yollardan biridir." }
    ],
    sources: [
      { label: "Mevzuat Bilgi Sistemi — İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik", url: "https://www.mevzuat.gov.tr/MevzuatMetin/21.5.20059207.pdf" },
      { label: "T.C. Tarım ve Orman Bakanlığı — Gıda işletmeleri kayıt ve onay", url: "https://www.tarimorman.gov.tr/Konular/Gida-Ve-Yem-Hizmetleri/Gida-Hizmetleri/Kayit-Onay" },
      { label: "Tarım ve Orman Bakanlığı — Kayıt prosedürü ve istenen belgeler", url: "https://www.tarimorman.gov.tr/Konu/1052/kayit_proseduru_istenen_bilgi_belge" }
    ],
    related: ["restoran-basabas-noktasi-hesaplama", "karekod-fiyat-listesi-yonetmeligi", "kafe-menusu-ornekleri"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "whatsapp-paket-siparis",
    category: "servis",
    date: "2026-12-24",
    readMin: 8,
    title: "WhatsApp ile Paket Sipariş Almak: Kurulum, Mesaj Düzeni ve Sık Hatalar",
    seoTitle: "WhatsApp ile Paket Sipariş Alma: Restoran Rehberi",
    description:
      "Restoranlar WhatsApp'tan nasıl düzenli paket sipariş alır? wa.me bağlantısı, menüden sepetle sipariş, adres ve ödeme bilgisi, KVKK metni ve yoğun saat düzeni.",
    excerpt:
      "WhatsApp'tan sipariş almak kolay; düzenli almak zor. 'Bir de ayran' mesajlarını tek ve eksiksiz bir sipariş metnine çevirmenin yolu.",
    cover: "whatsapp-paket-siparis",
    coverAlt: "Telefonda sipariş mesajı balonu, yanında paket çantası ve sepet gösteren illüstrasyon",
    answer:
      "WhatsApp'tan paket sipariş almak için menünüze, numaranızı ve hazır mesajı içeren bir wa.me bağlantısı eklersiniz. En düzenli yöntem, müşterinin ürünleri menüden sepete ekleyip ad, adres ve ödeme tercihini doldurması, siparişin tek mesaj olarak WhatsApp'a düşmesidir. Mesajı müşteri kendisi gönderir; işletme onaylayıp hazırlığa başlar.",
    body: `
<h2 id="neden">Neden WhatsApp?</h2>
<p>Müşterinin yeni bir uygulama indirmesi ya da üye olması gerekmez. Platform komisyonu ödemezsiniz ve müşteriyle doğrudan yazışırsınız. Karşılığında platformun sizin yerinize yaptığı işleri üstlenirsiniz: sipariş düzeni, teslimat, iptal ve müşteri kaydı.</p>
<p>Bu yüzden WhatsApp siparişi, platformun yerine geçen değil yanında duran bir kanaldır. Komisyon karşılaştırması için <a href="@/blog/paket-servis-komisyon-hesaplama/">paket servis komisyonu hesabına</a> bakın.</p>

<h2 id="uc-yontem">Üç yöntem, üç farklı iş yükü</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Yöntem</th><th>Müşteri ne yapar?</th><th>İşletmenin yükü</th></tr></thead>
  <tbody>
    <tr><td>Numara paylaşmak</td><td>Serbest metin yazar</td><td>Yüksek: porsiyon, adres, ödeme tek tek sorulur</td></tr>
    <tr><td>Hazır mesajlı wa.me bağlantısı</td><td>Boşlukları doldurur</td><td>Orta: ürün ve fiyat yine kontrol edilir</td></tr>
    <tr><td>Menüden sepetle sipariş</td><td>Ürün, porsiyon ve ekstra seçer, formu doldurur</td><td>Düşük: tek ve eksiksiz mesaj gelir</td></tr>
  </tbody>
</table></div>

<h2 id="wa-me">wa.me bağlantısı nasıl hazırlanır?</h2>
<p>WhatsApp'ın yardım sayfasındaki biçim şudur:</p>
<p><strong>https://wa.me/905321234567?text=Merhaba%2C%20sipari%C5%9F%20vermek%20istiyorum</strong></p>
<ul>
  <li>Numara ülke koduyla ve baştaki 0 olmadan yazılır; boşluk, tire, parantez ve + kullanılmaz.</li>
  <li>text bölümündeki metin URL olarak kodlanmalıdır; boşluk %20 olur.</li>
  <li>Müşteri dokunduğunda mesaj hazır gelir ama <strong>kendiliğinden gönderilmez</strong>; müşteri gönder tuşuna basar.</li>
</ul>

<h2 id="mesaj">Eksiksiz bir sipariş mesajında ne olmalı?</h2>
<ol>
  <li>Ürün, porsiyon, ekstra ve adet</li>
  <li>Satır tutarları ve toplam</li>
  <li>Ad ve telefon</li>
  <li>Açık adres ve tarif</li>
  <li>Kapıda ödeme tercihi: nakit, kart ya da yemek kartı</li>
  <li>Not: "zili çalmayın", "soğansız" gibi</li>
</ol>
<p>Bu altı bilgiden biri eksikse en az bir ek mesaj gerekir. Yoğun saatte on siparişin her biri için iki ek mesaj, yirmi kesinti demektir.</p>

<h2 id="yogun-saat">Yoğun saat düzeni</h2>
<ul>
  <li><strong>Tek sorumlu.</strong> Vardiyada WhatsApp'a bakan kişi belli olsun; "herkes bakıyor" kimse bakmıyor demektir.</li>
  <li><strong>Onay cümlesi.</strong> "Siparişinizi aldık, 40 dakika içinde kapınızda" gibi hazır yanıtlar tanımlayın.</li>
  <li><strong>En az tutar ve bölge.</strong> Teslimat bölgesini ve en az sipariş tutarını menüde yazın, mesajda pazarlık etmeyin.</li>
  <li><strong>Kapalı saat.</strong> Gece 02.00'de gelen siparişi sabah görmek müşteri kaybettirir; kapalıyken düğmeyi gizleyin ya da mesajla bildirin.</li>
  <li><strong>Biten ürün.</strong> Menüde kapatılmayan ürün, telefonda özür dilemek demektir.</li>
</ul>

<h2 id="kvkk">Kişisel veriler</h2>
<p>Ad, telefon ve adres kişisel veridir. Müşteriye bu bilgileri ne için kullandığınızı anlatan bir aydınlatma metni sunun, siparişle ilgisi olmayan bilgi istemeyin ve sipariş için alınan numaraya izinsiz kampanya mesajı göndermeyin. Pazarlama mesajı ayrı bir onay konusudur; metni danışmanınızla netleştirin.</p>

<h2 id="modul">QR Menu Official'da WhatsApp Paket Sipariş</h2>
<p>Paket Sipariş modülüyle masada olmayan müşteri aynı dijital menüden ürünleri porsiyon ve ekstralarıyla paket sepetine ekler, teslimat formunu doldurur ve sipariş metni WhatsApp'ta hazır açılır. İşletme panelden mesaj şablonunu, en az tutarı, hazırlık süresini, kapıda ödeme seçeneklerini ve onay metnini düzenler; çalışma saatlerine bağlayabilir. Masadaki müşteri bu seçeneği görmez, o <a href="@/moduller/qr-masa/">masadan sipariş</a> akışını kullanır.</p>
<p>Sınırları da bilin: modül online ödeme almaz, kurye takibi yapmaz ve sipariş müşteri mesajı gönderdiğinde size ulaşır. Modül Pro paketinden itibaren sunulur.</p>

<div class="qb-cta-inline">
  <p><strong>Kendi menünüzden WhatsApp siparişi alın.</strong> Pro paketinin içeriğini inceleyin.</p>
  <a class="qb-btn" href="@/paketler/">Paketleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "WhatsApp'tan sipariş almak ücretli mi?", a: "wa.me bağlantısını kullanmak için WhatsApp'a ayrıca ücret ödenmez. Menüden sepetle sipariş, kullandığınız menü programının paketine bağlıdır." },
      { q: "Sipariş mesajı otomatik mi gönderilir?", a: "Hayır. Mesaj hazır metinle açılır, müşteri gönder tuşuna basar. Bu adım atlanırsa sipariş size ulaşmaz; sipariş ekranında bunu açıkça yazın." },
      { q: "WhatsApp Business gerekli mi?", a: "Zorunlu değildir, bağlantı normal hesapla da çalışır. İşletme uygulaması hazır yanıt, etiket ve çalışma saati mesajı gibi kolaylıklar sunar." },
      { q: "Menüden gelen siparişte ödeme nasıl alınır?", a: "QR Menu Official online ödeme almaz. Müşteri nakit, kart ya da yemek kartı gibi kapıda ödeme tercihini seçer, tahsilatı teslimatta siz yaparsınız." },
      { q: "Masadaki müşteri de WhatsApp'tan sipariş verebilir mi?", a: "Paket Sipariş modülü masa oturumu açık olan müşteriye gösterilmez. Masadaki müşteri QR Masa üzerinden sipariş verir, böylece iki akış birbirine karışmaz." }
    ],
    sources: [
      { label: "WhatsApp Yardım Merkezi — Tıkla ve sohbet et bağlantısı", url: "https://faq.whatsapp.com/5913398998672934" },
      { label: "Kişisel Verileri Koruma Kurumu", url: "https://www.kvkk.gov.tr/" }
    ],
    related: ["paket-servis-komisyon-hesaplama", "restoran-siparis-hatalari", "instagram-menu-linki"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  }
];

/* =========================================================
   BLOG — 4. PAKET (4/4): dönemsel menü ve görünürlük. posts.mjs bu diziyi POSTS'a ekler.
   Ramazan tarihleri Diyanet 2027 takvimine dayanan haberlerden alınmıştır; her yıl güncelleyin.
========================================================= */

export const POSTS_4D = [
  /* ------------------------------------------------------------------ 41 */
  {
    slug: "iftar-menusu-hazirlama-2027",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 8,
    title: "Ramazan 2027 İçin İftar Menüsü Hazırlama: Takvim, Fiyat ve Servis Planı",
    seoTitle: "İftar Menüsü Hazırlama: Ramazan 2027 Restoran Planı",
    description:
      "Ramazan 8 Şubat 2027'de başlıyor. Restoranlar için iftar menüsü iskeleti, kişi başı fiyat hesabı, rezervasyon ve kapora düzeni, haftalık hazırlık takvimi.",
    excerpt:
      "İftar servisi iki saatte biten bir maratondur. Menüyü, fiyatı ve rezervasyon kuralını ocak ayında kapatan işletme şubatta sadece servis yapar.",
    cover: "iftar-menusu-hazirlama-2027",
    coverAlt: "Hilal, iftar sofrası ve takvim yaprağı gösteren illüstrasyon",
    answer:
      "Ramazan, Diyanet takvimine göre 8 Şubat 2027 Pazartesi başlıyor, bayram 9 Mart 2027 Salı. İftar menüsünü hazırlarken aynı anda çıkabilen az seçenekli bir set kurun, kişi başı fiyatı malzeme, ek personel ve ikramı toplayarak belirleyin, rezervasyon ve iptal kuralını önceden yazın. Menüyü en geç ocak ortasında yayınlayın.",
    body: `
<h2 id="takvim">Önemli tarihler</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Gün</th><th>Tarih</th></tr></thead>
  <tbody>
    <tr><td>İlk sahur</td><td>7 Şubat Pazar gecesi</td></tr>
    <tr><td>İlk iftar</td><td>8 Şubat 2027 Pazartesi</td></tr>
    <tr><td>Kadir Gecesi</td><td>5 Mart 2027 Cuma</td></tr>
    <tr><td>Arife ve son iftar</td><td>8 Mart 2027 Pazartesi</td></tr>
    <tr><td>Ramazan Bayramı</td><td>9–11 Mart 2027</td></tr>
  </tbody>
</table></div>
<p>İftar saati ile ve ilçeyle değişir, ay boyunca da kayar. Menüde sabit saat yazmak yerine "ilçe imsakiyesine göre" ifadesini kullanın ve günün iftar saatini kapıya asın.</p>

<h2 id="hazirlik">Altı haftalık hazırlık planı</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Hafta</th><th>Yapılacak</th></tr></thead>
  <tbody>
    <tr><td>28 Aralık – 3 Ocak</td><td>Geçen yılın rezervasyon ve şikâyet notlarını okuyun, kapasiteyi belirleyin</td></tr>
    <tr><td>4 – 10 Ocak</td><td>Set menüyü yazın, reçeteleri ve maliyeti çıkarın</td></tr>
    <tr><td>11 – 17 Ocak</td><td>Fiyatı ve iptal kuralını kapatın, menüyü ve rezervasyonu yayınlayın</td></tr>
    <tr><td>18 – 24 Ocak</td><td>Kurumsal iftar teklifleri, fotoğraf çekimi</td></tr>
    <tr><td>25 – 31 Ocak</td><td>Tedarikçiyle miktar ve teslim günü anlaşması, ekstra personel</td></tr>
    <tr><td>1 – 7 Şubat</td><td>Tam prova: aynı anda bütün masalara servis denemesi</td></tr>
  </tbody>
</table></div>

<h2 id="iskelet">Aynı anda çıkabilen menü iskeleti</h2>
<p>İftarda bütün masalar aynı dakikada oturur. Bu yüzden menüyü lezzete göre değil, önce <strong>çıkış sırasına</strong> göre kurun:</p>
<ul>
  <li><strong>Ezandan önce masada:</strong> hurma, zeytin, peynir, su, pide.</li>
  <li><strong>İlk 5 dakika:</strong> çorba. Tek çeşit yeterli, ikinci çeşit servis süresini uzatır.</li>
  <li><strong>15. dakika:</strong> soğuk başlangıç ya da salata, önceden tabaklanmış.</li>
  <li><strong>25. dakika:</strong> ana yemek. En fazla üç seçenek: et, tavuk, etsiz.</li>
  <li><strong>50. dakika:</strong> tatlı ve çay.</li>
</ul>
<p>Etsiz seçeneği ekleyin; tek bir vejetaryen misafir için bütün masanın başka yere gittiği olur. Ana yemek seçimini rezervasyonda almak mutfağa bir saatlik rahatlık kazandırır.</p>

<h2 id="fiyat">Kişi başı fiyat hesabı</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kalem (80 kişilik örnek)</th><th>Kişi başı</th></tr></thead>
  <tbody>
    <tr><td>Malzeme (bütün set)</td><td>220 TL</td></tr>
    <tr><td>Ek personel: 6.000 TL ÷ 80</td><td>75 TL</td></tr>
    <tr><td>İkram, pide, çay</td><td>25 TL</td></tr>
    <tr><td><strong>Doğrudan maliyet</strong></td><td><strong>320 TL</strong></td></tr>
    <tr><td>%50 katkı payı hedefiyle fiyat (320 ÷ 0,50)</td><td>640 TL + KDV</td></tr>
  </tbody>
</table></div>
<p class="qb-note">Tutarlar hesap örneğidir, piyasa fiyatı değildir. Katkı payı hedefinizi sabit giderinize göre belirleyin.</p>
<p>Menüde tüketiciye KDV dahil tek fiyat gösterin. Ayrıca servis, masa ya da kuver ücreti istenemediği için pide ve ikramı fiyatın içine yerleştirin; ayrıntı <a href="@/blog/servis-ucreti-kuver-yasagi/">servis ücreti ve kuver yasağı</a> yazısında.</p>

<h2 id="rezervasyon">Gelmeyen rezervasyonun bedeli</h2>
<p>80 kişilik dolu bir akşamda 8 kişi gelmezse örnek fiyatla 5.120 TL kaybedersiniz ve o masayı iftardan sonra dolduramazsınız. Önlemler:</p>
<ol>
  <li>Kapora alın ve iade koşulunu rezervasyon mesajına yazın.</li>
  <li>Bir gün önce teyit mesajı gönderin, cevap vermeyeni arayın.</li>
  <li>Son iptal saatini net belirtin.</li>
  <li>Bekleme listesi tutun.</li>
</ol>

<h2 id="menude">Dijital menüde nasıl yönetilir?</h2>
<p>İftar menüsünü ayrı bir kategori olarak hazırlayın, 8 Şubat sabahı açın, bayramda kapatın. Gündüz gelen misafir için normal menü açık kalsın. QR Menu Official'da kategori ve ürünler <a href="@/moduller/restoran-menu/">panelden</a> gizlenip açılır; iftar saatine göre kendiliğinden değişmez, sorumlu kişi elle değiştirir. Turistik bölgedeyseniz set menünün içeriğini İngilizce de yazın.</p>

<h2 id="servis-sonrasi">İftardan sonraki saat</h2>
<p>İftar biten masada çay, kahve ve tatlı siparişi başlar ve ekip en yorgun andadır. Bu bir saat için ayrı bir kısa menü ve iki kişilik ayrı sorumluluk belirleyin. Sahur servisi düşünüyorsanız önce cuma ve cumartesi deneyin; bütün aya yayılmış boş bir sahur vardiyası iftarın kârını götürür.</p>

<div class="qb-cta-inline">
  <p><strong>İftar kategorinizi ocakta hazırlayın.</strong> Menü yönetimi için paketleri karşılaştırın.</p>
  <a class="qb-btn" href="@/paketler/">Paketleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Ramazan 2027 ne zaman başlıyor?", a: "Diyanet'in 2027 dini günler takvimine dayanan haberlere göre Ramazan 8 Şubat 2027 Pazartesi başlıyor; ilk sahur 7 Şubat gecesi, bayram 9 Mart 2027 Salı." },
      { q: "İftar menüsünde kaç ana yemek seçeneği olmalı?", a: "Bütün masalar aynı anda servis beklediği için en fazla üç seçenek yönetilebilir bir sınırdır. Seçimi rezervasyon sırasında almak mutfağı rahatlatır." },
      { q: "İftar rezervasyonunda kapora alınabilir mi?", a: "Alınabilir; tutarı, iade koşulunu ve son iptal saatini müşteriye önceden yazılı bildirin. Uyuşmazlık durumunda bu metin belirleyici olur." },
      { q: "İftar menüsü fiyatına KDV dahil mi yazılmalı?", a: "Evet. Tüketiciye gösterilen fiyat listesinde vergiler dahil satış fiyatı yer almalıdır." },
      { q: "İftar menüsü ne zaman duyurulmalı?", a: "Kurumsal gruplar erken planlama yapar. Ramazan'ın 8 Şubat'ta başladığı 2027 için ocak ortası, duyuru ve rezervasyon açılışı için uygun bir hedeftir." }
    ],
    sources: [
      { label: "Dünya Gazetesi — 2027 Ramazan ayı başlangıcı", url: "https://www.dunya.com/gundem/2027-ramazan-ayi-baslangici-2027de-ramazan-ayi-ne-zaman-baslayacak-haberi-830140" },
      { label: "Diyanet İşleri Başkanlığı — Dini günler ve namaz vakitleri", url: "https://vakithesaplama.diyanet.gov.tr/" },
      { label: "Resmî Gazete — Fiyat Etiketi Yönetmeliği değişikliği (30.01.2026)", url: "https://www.resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm" }
    ],
    related: ["gunun-menusu-hazirlama", "restoran-basabas-noktasi-hesaplama", "servis-ucreti-kuver-yasagi"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "gunun-menusu-hazirlama",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 7,
    title: "Günün Menüsü Nasıl Hazırlanır? Öğle Menüsünde Maliyet ve Döngü Planı",
    seoTitle: "Günün Menüsü Hazırlama: Öğle Menüsü ve Maliyet",
    description:
      "Esnaf lokantası, kafe ve restoran için günün menüsü nasıl kurulur? Dört haftalık döngü, porsiyon maliyeti hesabı, artan malzeme kullanımı ve duyuru düzeni.",
    excerpt:
      "Her sabah 'bugün ne pişirsek' diye başlayan mutfak pahalı alışveriş yapar. Dört haftalık döngü bu soruyu bir kez cevaplar.",
    cover: "gunun-menusu-hazirlama",
    coverAlt: "Kara tahtada günün menüsü ve haftalık döngü tablosunu gösteren illüstrasyon",
    answer:
      "Günün menüsünü çorba, ana yemek, yan ürün ve içecekten oluşan sabit bir kalıpla kurun ve dört haftalık döngüye yayın. Her set için porsiyon maliyetini çıkarın, hedef maliyet oranına bölerek fiyatı bulun. Menüyü bir gün önce duyurun, biten seti hemen kapatın ve elde kalan malzemeyi ertesi günün setinde kullanın.",
    body: `
<h2 id="neden">Günün menüsü neyi çözer?</h2>
<p>Öğle misafirinin iki derdi var: süre ve toplam tutar. Günün menüsü ikisine birden cevap verir; ne yiyeceği hazır, ne ödeyeceği bellidir. İşletme için de alışverişi, hazırlığı ve porsiyonu öngörülebilir yapar. Kârlı olması ise kendiliğinden gerçekleşmez; bunun için hesap gerekir.</p>

<h2 id="kalip">Önce kalıbı sabitleyin</h2>
<p>Kalıp değişmez, içerik değişir. Üç yaygın kalıp:</p>
<ul>
  <li><strong>Esnaf lokantası:</strong> çorba + ana yemek + pilav ya da makarna + salata ya da cacık</li>
  <li><strong>Kafe:</strong> sandviç ya da bowl + günün çorbası + içecek</li>
  <li><strong>Restoran:</strong> başlangıç + iki ana yemekten biri + kahve</li>
</ul>

<h2 id="dongu">Dört haftalık döngü</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Gün</th><th>1. ve 3. hafta</th><th>2. ve 4. hafta</th></tr></thead>
  <tbody>
    <tr><td>Pazartesi</td><td>Mercimek, kuru fasulye, pilav</td><td>Ezogelin, nohut, bulgur</td></tr>
    <tr><td>Salı</td><td>Tavuk suyu, tavuk sote, pilav</td><td>Domates, fırın tavuk, patates</td></tr>
    <tr><td>Çarşamba</td><td>Yayla, izmir köfte, makarna</td><td>Mercimek, dalyan köfte, pilav</td></tr>
    <tr><td>Perşembe</td><td>Sebze, etli taze fasulye, bulgur</td><td>Tarhana, etli türlü, pilav</td></tr>
    <tr><td>Cuma</td><td>Balık günü ya da etli ekmek</td><td>Mantı, yoğurt, salata</td></tr>
  </tbody>
</table></div>
<p>Döngünün faydası alışverişte ortaya çıkar: salı sotesinden artan tavuk çarşamba yayla çorbasına gitmez, ama perşembe sandviçine gidebilir. Bu geçişleri planın üstüne yazın.</p>

<h2 id="maliyet">Set maliyeti ve fiyat</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kalem</th><th>Örnek maliyet</th></tr></thead>
  <tbody>
    <tr><td>Çorba (250 ml) ve ekmek</td><td>18 TL</td></tr>
    <tr><td>Ana yemek</td><td>62 TL</td></tr>
    <tr><td>Pilav</td><td>12 TL</td></tr>
    <tr><td>Salata</td><td>13 TL</td></tr>
    <tr><td><strong>Set maliyeti</strong></td><td><strong>105 TL</strong></td></tr>
    <tr><td>%35 maliyet oranı hedefiyle fiyat (105 ÷ 0,35)</td><td>300 TL + KDV</td></tr>
  </tbody>
</table></div>
<p class="qb-note">Tutarlar yöntemi göstermek içindir.</p>
<p>Ürünleri ayrı ayrı alan misafirin ödeyeceği toplamla karşılaştırın. Set, tek tek almaktan belirgin biçimde avantajlı değilse kimse seçmez; çok avantajlıysa normal menünüzü sizin elinizle ucuzlatır. Aradaki dengeyi <a href="@/blog/kombo-menu/">kombo menü rehberindeki</a> yöntemle kurabilirsiniz.</p>

<h2 id="adet">Kaç porsiyon hazırlanmalı?</h2>
<p>Geçen dört haftanın aynı günündeki satışı alın: 34, 38, 31, 37 ise ortalama 35'tir. İlk hazırlığı 35 porsiyon yapın, saat 13.00'te satışa bakıp ikinci tura karar verin. "Ne olur ne olmaz" diye eklenen 15 porsiyon ay sonunda ciddi bir fire kalemine dönüşür; azaltma yöntemleri <a href="@/blog/restoranda-fire-azaltma/">fire yazısında</a>.</p>

<h2 id="duyuru">Duyuru: aynı bilgi, üç yer</h2>
<ol>
  <li><strong>Kapıdaki tahta:</strong> set içeriği ve KDV dahil fiyat.</li>
  <li><strong>Dijital menünün ilk bölümü:</strong> günün menüsü kategorisi en üstte.</li>
  <li><strong>Instagram hikâyesi ya da WhatsApp durumu:</strong> saat 10.30–11.00 arası, öğle kararı verilmeden önce.</li>
</ol>
<p>Üçünde de fiyat aynı olmalı. En sık hata, tahtayı değiştirip dijital menüyü dünkü yemekte bırakmaktır.</p>

<h2 id="dijital">Dijital menüde günlük iş yükünü azaltmak</h2>
<p>Döngüdeki yirmi seti bir kez ürün olarak girin: fotoğraf, içerik, alerjen bilgisi. Her sabah yalnızca dünkü seti gizleyip bugünküyü açarsınız. QR Menu Official'da ürün gizleme ve öne çıkarma <a href="@/moduller/restoran-menu/">panelden</a> yapılır. Değişiklik saate bağlı otomatik çalışmaz; açma ve kapama işini sabah vardiyasının görev listesine ekleyin.</p>

<h2 id="hatalar">Sık yapılan hatalar</h2>
<ul>
  <li>Set bittiğinde "yerine şunu verelim" deyip maliyeti yüksek ürünü aynı fiyattan vermek.</li>
  <li>Her gün aynı çorbayı koymak; döngünün sadakat etkisi kaybolur.</li>
  <li>İçeceği sete dahil edip en kârlı kalemi bedavaya vermek.</li>
  <li>Alerjen bilgisini "günlük değişiyor" diye yazmamak.</li>
</ul>

<div class="qb-cta-inline">
  <p><strong>Günün ürünleri menüde nasıl öne çıkıyor?</strong> Canlı menüde ilk bölüme bakın.</p>
  <a class="qb-btn" href="@/canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Günün menüsü fiyatı nasıl belirlenir?", a: "Setin porsiyon maliyetini hesaplayıp hedef maliyet oranına bölün. Örneğin 105 TL maliyet ve %35 hedefle KDV hariç fiyat 300 TL olur. Sonra ürünleri ayrı alma tutarıyla karşılaştırın." },
      { q: "Tabldot ile günün menüsü arasındaki fark nedir?", a: "Tabldot genellikle seçeneksiz, sabit içerikli toplu yemektir. Günün menüsü ise restoranın o güne özel hazırladığı, sınırlı seçenek sunabilen settir." },
      { q: "Günün menüsü kaç gün önceden planlanmalı?", a: "Dört haftalık döngü bir kez hazırlanır, haftalık alışveriş ona göre yapılır. Taze ürün ve fiyat değişimine göre haftada bir gözden geçirin." },
      { q: "Günün menüsüne içecek dahil edilmeli mi?", a: "İçecek çoğu işletmede marjı yüksek kalemdir. Sete dahil edecekseniz maliyetini ekleyin ya da küçük bir farkla isteğe bağlı sunun." },
      { q: "Biten günün menüsünü ne yapmalı?", a: "Tahtadan ve dijital menüden hemen kaldırın. Yerine sunulan alternatifin fiyatını ayrıca yazın; misafir sipariş verirken öğrenmemeli." }
    ],
    sources: [
      { label: "QR Menu Official — Restoran Menü modül sayfası", url: "https://qrmenuofficial.com/moduller/restoran-menu/" }
    ],
    related: ["restoranda-fire-azaltma", "kombo-menu", "menu-fiyatlandirma"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Menü Mühendisliği (maliyet ve reçete)", path: "moduller/menu-muhendisligi/" }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "instagram-menu-linki",
    category: "isletme",
    date: "2026-12-24",
    readMin: 6,
    title: "Instagram, Google ve WhatsApp'a Menü Linki Nasıl Eklenir?",
    seoTitle: "Instagram ve Google'a Menü Linki Ekleme Rehberi",
    description:
      "Restoran menü linki Instagram biyografisine, Google İşletme Profili'ne ve WhatsApp'a nasıl eklenir? Adım adım anlatım, tek adres kuralı ve takip yöntemi.",
    excerpt:
      "'Menü alabilir miyim?' mesajına her gün fotoğraf gönderiyorsanız sorun menüde değil, linkin görünmediği yerdedir.",
    cover: "instagram-menu-linki",
    coverAlt: "Telefon profil ekranında bağlantı düğmesi ve menü sayfasına giden ok gösteren illüstrasyon",
    answer:
      "Menü linkini Instagram'da Profili düzenle → Bağlantılar bölümünden, Google İşletme Profili'nde menü bağlantısı alanından, WhatsApp Business'ta işletme profilindeki web sitesi alanından ekleyin. Üçünde de aynı kalıcı menü adresini kullanın. Google, menü bağlantısının üçüncü taraf sipariş sitesine değil işletmenin menüsüne gitmesini ister.",
    body: `
<h2 id="tek-adres">Önce tek bir kalıcı adres</h2>
<p>Hikâyeye yüklenen menü fotoğrafı yirmi dört saat sonra kaybolur, öne çıkanlara atılan fotoğraf da bir fiyat değişikliğinde eskir. Her yerde <strong>aynı adresi</strong> kullanın ve menüyü o adresin arkasında güncelleyin. Adres kısa, sizin alan adınızda ve telefonda söylenebilir olsun: "restoranadi.com/menu".</p>

<h2 id="instagram">Instagram'a menü linki ekleme</h2>
<ol>
  <li>Profilinizde <strong>Profili düzenle</strong>'ye dokunun.</li>
  <li><strong>Bağlantılar</strong> → <strong>Dış bağlantı ekle</strong> seçin.</li>
  <li>Adresi yapıştırın, başlığa "Menü ve fiyatlar" yazın.</li>
  <li>Birden fazla bağlantınız varsa menüyü ilk sıraya alın; ilk sıradaki profilde görünür.</li>
</ol>
<p>Biyografi metnine de yön ekleyin: "Menü ve fiyatlar ↓". Hikâyelerde bağlantı çıkartmasını kullanın ve çıkartmanın adını "Menüyü aç" yapın; varsayılan alan adı çıkartması ne açılacağını söylemez. Menü adımlarının yeri uygulama güncellemelerinde değişebilir.</p>

<h2 id="google">Google İşletme Profili'ne menü linki</h2>
<ol>
  <li>İşletme hesabınızla Google'da işletmenizin adını aratın.</li>
  <li><strong>Profili düzenle</strong> → işletme bilgilerinde <strong>Menü</strong> bağlantısı alanını bulun.</li>
  <li>Adresi girip kaydedin. Değişikliğin görünmesi zaman alabilir.</li>
</ol>
<p>Google'ın kuralı açık: menü adresi işletmenin menüsüne gitmeli, üçüncü taraf sipariş sitesine değil. Sipariş için ayrı bağlantı alanları vardır. Profilin geri kalanı için <a href="@/blog/google-isletme-profili-restoran-yerel-seo/">Google İşletme Profili rehberine</a> bakın.</p>

<h2 id="whatsapp">WhatsApp'ta menü linki</h2>
<ul>
  <li><strong>İşletme profili:</strong> web sitesi alanına menü adresini yazın.</li>
  <li><strong>Karşılama mesajı:</strong> "Merhaba, menümüz ve güncel fiyatlarımız: ..." metnini otomatik yanıt olarak ekleyin.</li>
  <li><strong>Hazır yanıt:</strong> "/menu" kısayoluyla aynı cümleyi gönderin.</li>
</ul>
<p>Paket sipariş de alıyorsanız menüden doğrudan sipariş mesajı oluşturma yöntemini <a href="@/blog/whatsapp-paket-siparis/">WhatsApp paket sipariş rehberinde</a> anlattık.</p>

<h2 id="karsilastirma">Hangi bağlantı nereye?</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Yer</th><th>Kim görür?</th><th>Hangi adres?</th></tr></thead>
  <tbody>
    <tr><td>Masadaki karekod</td><td>Oturan misafir</td><td>Masa numarası taşıyan masa adresi</td></tr>
    <tr><td>Instagram, Google, WhatsApp</td><td>Henüz gelmemiş misafir</td><td>Masasız, genel menü adresi</td></tr>
    <tr><td>Paket içindeki kart</td><td>Daha önce sipariş vermiş müşteri</td><td>Paket siparişe açık menü adresi</td></tr>
  </tbody>
</table></div>
<p>Masa karekodunun adresini Instagram'a koymak sık yapılan bir hatadır: evdeki biri "Masa 5" adına menü açmış olur. Masadan sipariş açık olan işletmede bu karışıklık yanlış sipariş demektir.</p>

<h2 id="takip">Bağlantının işe yaradığını nasıl anlarsınız?</h2>
<p>Her yere farklı etiketli adres verin: <strong>/menu?utm_source=instagram</strong>, <strong>/menu?utm_source=google</strong>. Site analitiğiniz hangi kaynaktan kaç kişinin geldiğini ayrı gösterir. Basılı karekodda uzun etiket kullanmayın; kodu yoğunlaştırır ve okumayı zorlaştırır.</p>

<h2 id="kontrol">Beş dakikalık kontrol</h2>
<ol>
  <li>Instagram profilinizi başka bir telefondan açın, bağlantıya dokunun.</li>
  <li>Google'da işletmenizi aratın, menü düğmesinin güncel menüye gittiğini görün.</li>
  <li>WhatsApp numaranıza boş bir mesaj atıp karşılama metnini kontrol edin.</li>
  <li>Üçünde de fiyatların aynı olduğunu doğrulayın.</li>
  <li>Eski menü fotoğraflarını öne çıkanlardan kaldırın.</li>
</ol>

<div class="qb-cta-inline">
  <p><strong>Tek adreste, hep güncel menü.</strong> Örnek menüyü açıp bağlantı deneyimini görün.</p>
  <a class="qb-btn" href="@/canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Instagram'da menü linki kaç kişiyle görünür?", a: "Takipçi sayısı şartı yoktur; biyografi bağlantısı bütün hesaplarda eklenebilir. Hikâyede bağlantı çıkartması kullanabilirsiniz." },
      { q: "Google'da menü fotoğrafları eski görünüyor, ne yapmalı?", a: "Kendi eklediğiniz fotoğrafları silebilir, müşterilerin eklediklerini ancak içerik kurallarına aykırıysa bildirebilirsiniz. Güncel menü bağlantısını ekleyip yeni fotoğraf yüklemek en etkili yoldur." },
      { q: "Menü linki olarak PDF verebilir miyim?", a: "Verebilirsiniz ama telefonda yakınlaştırma gerektirir ve dosya büyüdükçe geç açılır. Dosyayı değiştirirken adresin aynı kalmasına dikkat edin." },
      { q: "Yemek platformu sayfamı Google menü linki yapabilir miyim?", a: "Google'ın işletme bağlantısı kuralları menü adresinin üçüncü taraf sipariş sitesine gitmemesini ister. Kendi menü sayfanızı kullanın." },
      { q: "Linki değiştirirsem basılı karekod bozulur mu?", a: "Karekod eski adresi gösteriyorsa evet. Eski adresten yenisine kalıcı yönlendirme kurarak kodu yenilemeden devam edebilirsiniz." }
    ],
    sources: [
      { label: "Google İşletme Profili Yardım — Menü ekleme", url: "https://support.google.com/business/answer/9455840?hl=tr" },
      { label: "Google İşletme Profili Yardım — Yerel işletme bağlantıları", url: "https://support.google.com/business/answer/6218037?hl=tr" },
      { label: "Instagram Yardım Merkezi", url: "https://help.instagram.com/" }
    ],
    related: ["google-isletme-profili-restoran-yerel-seo", "whatsapp-paket-siparis", "restoran-web-sitesi-seo"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "QR Masa modülü", path: "moduller/qr-masa/" }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "restoran-web-sitesi-seo",
    category: "isletme",
    date: "2026-12-24",
    readMin: 9,
    title: "Restoran Web Sitesi SEO Rehberi: Menünüz Google'da Neden Görünmüyor?",
    seoTitle: "Restoran Web Sitesi SEO: Menü Google'da Nasıl Çıkar?",
    description:
      "Restoran sitesinin Google'da görünmesi için sayfa planı, metin menü, başlık örnekleri, Restaurant yapısal verisi, hız ve Search Console kontrol listesi.",
    excerpt:
      "Menüsü resim ya da PDF olan bir restoranın 'adana dürüm + semt' aramasında çıkması zordur. Google'ın okuyabileceği bir site kurmanın sırası.",
    cover: "restoran-web-sitesi-seo",
    coverAlt: "Arama sonuç satırları ve büyüteç altında menü sayfasını gösteren illüstrasyon",
    answer:
      "Restoran sitesinin Google'da görünmesi için menüyü resim ya da PDF değil metin olarak yayınlayın, sayfa başlığına mutfak türünü ve semti yazın, adres ile çalışma saatlerini her sayfada tutarlı gösterin, Restaurant yapısal verisi ekleyin ve siteyi Search Console'a tanıtıp dizine alınmayı kontrol edin. Harita sonuçları için ayrıca Google İşletme Profili gerekir.",
    body: `
<h2 id="iki-yer">İki ayrı görünürlük var</h2>
<p>"Google'da çıkmıyoruz" diyen işletme çoğunlukla iki farklı şeyi karıştırır. Harita kutusu Google İşletme Profili'nden, altındaki mavi bağlantılar web sitenizden gelir. Profil tarafını <a href="@/blog/google-isletme-profili-restoran-yerel-seo/">yerel SEO rehberinde</a> anlattık; bu yazı site tarafıdır.</p>

<h2 id="dizin">1. Önce dizinde misiniz?</h2>
<p>Google'a <strong>site:alanadiniz.com</strong> yazın. Hiç sonuç yoksa sıralama değil dizin sorununuz var. Olağan nedenler: siteyi yaparken açık unutulan "arama motorlarını engelle" ayarı, yeni alan adı, hiç bağlantı almamış site ya da sunucunun sık hata vermesi. Google Search Console'a siteyi ekleyin, site haritasını gönderin ve <strong>Sayfalar</strong> raporunda dizine alınmama nedenini okuyun.</p>

<h2 id="metin">2. Menüyü metin olarak yayınlayın</h2>
<p>Fotoğraf olarak yüklenen menüde "zeytinyağlı enginar" yazısı arama motoru için güvenilir bir metin değildir. Metin menü ayrıca ekran okuyucu kullanan misafir için de okunabilir. Her ürünün adı, kısa açıklaması ve fiyatı sayfada yazı olarak bulunmalı.</p>

<h2 id="sayfalar">3. Az ama doğru sayfa</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Sayfa</th><th>Ne için aranır?</th><th>Başlık örneği</th></tr></thead>
  <tbody>
    <tr><td>Ana sayfa</td><td>Mutfak + semt</td><td>Kadıköy Ev Yemekleri Lokantası | İşletme Adı</td></tr>
    <tr><td>Menü</td><td>İşletme adı + menü, fiyat</td><td>Menü ve Fiyatlar | İşletme Adı</td></tr>
    <tr><td>Konum ve iletişim</td><td>Adres, park, çalışma saati</td><td>Adres ve Çalışma Saatleri | İşletme Adı</td></tr>
    <tr><td>Grup ve organizasyon</td><td>Doğum günü, iftar, toplu yemek</td><td>Grup Yemeği ve Rezervasyon | İşletme Adı</td></tr>
  </tbody>
</table></div>
<p>On ilçe adı için aynı metinle on sayfa açmayın. Birbirinin kopyası sayfalar sıralama getirmez, sitenin güvenilirliğini düşürür. Gerçekten şubeniz varsa her şubeye kendi adresi, fotoğrafı ve menüsüyle ayrı sayfa açın.</p>

<h2 id="baslik">4. Başlık ve açıklama</h2>
<ul>
  <li><strong>Zayıf:</strong> "Ana Sayfa" ya da "Hoş geldiniz"</li>
  <li><strong>Güçlü:</strong> "Moda'da Kahvaltı ve Brunch | İşletme Adı"</li>
</ul>
<p>Her sayfanın başlığı farklı olsun. Açıklamada misafirin karar bilgisini yazın: mutfak, semt, açık günler, rezervasyon.</p>

<h2 id="yapisal">5. Yapısal veri</h2>
<p>Yapısal veri, sayfadaki bilgileri arama motoruna etiketli biçimde sunar. Restoran için Google'ın yerel işletme belgesindeki <strong>Restaurant</strong> türü kullanılır: ad, adres, telefon, çalışma saatleri, mutfak türü (servesCuisine) ve menü adresi (menu). Sayfada görünmeyen bilgiyi ya da uydurma puanı buraya yazmak kurallara aykırıdır. Eklediğiniz kodu Google'ın Zengin Sonuçlar Testi'nde deneyin.</p>

<h2 id="tutarlilik">6. Ad, adres, telefon her yerde aynı</h2>
<p>Sitede "Cad. No:12", haritada "Caddesi 12/A", Instagram'da eski telefon varsa hem misafir hem arama motoru tereddüt eder. Tek bir doğru yazım belirleyip her yerde onu kullanın.</p>

<h2 id="hiz">7. Hız: önce sunucu, sonra görsel</h2>
<ul>
  <li>Sayfa bazen açılıp bazen açılmıyorsa sorun tasarımda değil barındırmadadır. Google'ın tarayıcısı da aynı hatayı görür.</li>
  <li>Ana sayfadaki büyük fotoğrafı telefona uygun boyutta ve WebP biçiminde verin.</li>
  <li>Otomatik oynayan video ve kayan fotoğraf galerisi mobilde en pahalı iki ögedir.</li>
</ul>

<h2 id="icerik">8. Blog gerekli mi?</h2>
<p>Haftada bir genel "sağlıklı beslenme" yazısı bir restorana müşteri getirmez. Bunun yerine misafirin gerçekten sorduğu birkaç soruya sayfa açın: park yeri, çocuk menüsü, glutensiz seçenek, grup rezervasyonu, evcil hayvan kuralı. Bu cevaplar hem aramada hem telefonda işinize yarar.</p>

<h2 id="takip">9. Neyi izlemeli?</h2>
<p>Search Console'da ayda bir üç şeye bakın: hangi aramalarda gösterildiniz, hangi sayfalar dizinde değil, tıklama oranı düşük sayfa hangisi. Yeni bir sitede birkaç hafta sonuç görmemek olağandır; kimsenin "bir haftada ilk sıra" garantisi veremeyeceğini bilin.</p>

<h2 id="qr-menu">QR menü siteye nasıl katkı sağlar?</h2>
<p>Menünüz kendi alan adınızda metin olarak yayınlanıyorsa masadaki karekod, Google'daki menü bağlantısı ve sitenizdeki menü tek sayfaya gider; bir kez güncellersiniz. QR Menu Suite menüyü WordPress sitenizin içinde yayınlar. Seçerken bakılacakları <a href="@/blog/wordpress-qr-menu-eklentisi/">WordPress QR menü eklentisi</a> yazısında topladık.</p>

<div class="qb-cta-inline">
  <p><strong>Menünüzü kendi alan adınızda yayınlayın.</strong> Restoranlar için neler sunduğumuza bakın.</p>
  <a class="qb-btn" href="@/restoran-icin-qr-menu/">Restoran İçin QR Menü <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Restoranın web sitesi olmadan Google'da çıkması mümkün mü?", a: "Evet, Google İşletme Profili ile harita sonuçlarında görünebilirsiniz. Web sitesi, menü ve grup yemeği gibi daha ayrıntılı aramalarda görünmenizi sağlar." },
      { q: "Yeni sitem ne zaman Google'da görünür?", a: "Google kesin süre vermez; birkaç gün ile birkaç hafta arasında değişebilir. Search Console'a site haritası göndermek ve diğer sayfalarınızdan bağlantı vermek bulunmasını kolaylaştırır." },
      { q: "PDF menü Google'da çıkar mı?", a: "Metin içeren PDF dizine alınabilir, ama telefonda kullanımı zayıftır ve ürün bazında öne çıkması zordur. Taranmış resim PDF ise okunabilir metin içermez." },
      { q: "Google reklamı vermek SEO sıralamasını yükseltir mi?", a: "Hayır. Google reklam harcamasının organik sıralamayı etkilemediğini belirtir. Reklam, organik sonuçlar gelene kadar görünürlük sağlar." },
      { q: "Yapısal veri ekleyince sıralama artar mı?", a: "Tek başına sıralama garantisi değildir. Google'ın işletme bilgilerinizi doğru anlamasına yardım eder ve uygun olduğunda daha zengin görünüm sağlayabilir." }
    ],
    sources: [
      { label: "Google Arama Merkezi — SEO başlangıç kılavuzu", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=tr" },
      { label: "Google Arama Merkezi — Yerel işletme yapısal verisi", url: "https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=tr" },
      { label: "Google — Zengin Sonuçlar Testi", url: "https://search.google.com/test/rich-results" }
    ],
    related: ["google-isletme-profili-restoran-yerel-seo", "instagram-menu-linki", "wordpress-qr-menu-eklentisi"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Restoran için QR menü", path: "restoran-icin-qr-menu/" }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "olumsuz-yoruma-cevap-ornekleri",
    category: "isletme",
    date: "2026-12-24",
    readMin: 8,
    title: "Restoranda Olumsuz Yoruma Cevap Örnekleri: 8 Durum, 8 Hazır Metin",
    seoTitle: "Olumsuz Yoruma Cevap Örnekleri (Restoran, Kafe)",
    description:
      "Google'da kötü yoruma nasıl cevap verilir? Soğuk yemek, geç servis, fiyat, hijyen, kaba personel ve haksız yorum için kopyalanabilir cevap örnekleri.",
    excerpt:
      "Kötü yoruma verdiğiniz cevabı yazan kişi değil, kararsız yüz kişi okur. Sekiz sık durum için uyarlayabileceğiniz metinler.",
    cover: "olumsuz-yoruma-cevap-ornekleri",
    coverAlt: "Düşük puanlı yorum balonu ve altında yazılan işletme cevabını gösteren illüstrasyon",
    answer:
      "Olumsuz yoruma kısa sürede, sakin ve kişisel bilgi paylaşmadan cevap verin: teşekkür edin, sorunu somut olarak adlandırın, sorumluluk alın, yaptığınız düzeltmeyi yazın ve konuşmayı telefona taşıyın. Tartışmayın, indirim karşılığı yorum silmeyi teklif etmeyin; bu Google politikasına aykırıdır.",
    body: `
<h2 id="kime">Cevabı kime yazıyorsunuz?</h2>
<p>Yorumu yazan kişi büyük olasılıkla cevabınızı okuyup fikrini değiştirmeyecek. Okuyanlar, bu akşam size gelip gelmeyeceğine karar veren insanlar. Haklı çıkmaya çalışan cevap onlara "burada sorun yaşarsam bana da böyle davranırlar" der.</p>

<h2 id="iskelet">Beş cümlelik iskelet</h2>
<ol>
  <li><strong>Teşekkür:</strong> geri bildirim için, klişesiz.</li>
  <li><strong>Sorunun adı:</strong> "yaşadığınız olumsuzluk" değil, "45 dakika beklemeniz".</li>
  <li><strong>Sorumluluk:</strong> bahane değil, bir cümle özür.</li>
  <li><strong>Düzeltme:</strong> gerçekten yaptığınız şey. Yapmadıysanız yazmayın.</li>
  <li><strong>İletişim:</strong> isim ve telefon ya da e-posta.</li>
</ol>

<h2 id="ornekler">Sekiz durum için örnek metin</h2>
<h3 id="soguk">1. Yemek soğuk geldi</h3>
<blockquote><p>Merhaba, bize yazdığınız için teşekkür ederiz. Ana yemeğinizin soğuk gelmesi kabul edilebilir değil, özür dileriz. O akşam servis geçişinde tabakların beklediğini gördük ve sıcak ürünlerin çıkış sırasını değiştirdik. Size ulaşabilmemiz için 0XXX numarasından bizi arayabilir misiniz?</p></blockquote>

<h3 id="gec">2. Servis çok geç geldi</h3>
<blockquote><p>Merhaba, 45 dakika beklemeniz için üzgünüz; bunu size önceden söylememiz gerekirdi. Cumartesi akşamları için ekibimize bir kişi ekledik ve bekleme süresini masaya baştan bildiriyoruz. Yeniden gelmek isterseniz haberimiz olsun.</p></blockquote>

<h3 id="fiyat">3. Fiyatlar pahalı</h3>
<blockquote><p>Görüşünüz için teşekkürler. Fiyatlarımız ürün ve porsiyon bilgisiyle birlikte kapıda ve menümüzde yer alıyor. Daha uygun bir seçenek arayan misafirlerimiz için hafta içi 12.00–15.00 arası günün menüsünü sunuyoruz.</p></blockquote>

<h3 id="hesap">4. Hesapta fazla tutar</h3>
<blockquote><p>Merhaba, bunu bildirdiğiniz için teşekkür ederiz. Adisyonunuzu kontrol etmek istiyoruz. Ziyaret tarihini ve saatini 0XXX numarasına iletirseniz aynı gün inceleyip hata varsa farkı iade edeceğiz.</p></blockquote>

<h3 id="kaba">5. Personel kabaydı</h3>
<blockquote><p>Merhaba, böyle hissetmenize yol açtığımız için özür dileriz. Konuyu o vardiyadaki ekiple konuştuk. Olayı sizden de dinlemek isteriz; müsaitseniz 0XXX numarasından işletme müdürümüze ulaşabilirsiniz.</p></blockquote>

<h3 id="hijyen">6. Hijyen ya da yabancı madde iddiası</h3>
<blockquote><p>Merhaba, bu bildirimi çok ciddiye alıyoruz. Aynı gün mutfakta kontrol yaptık ve ilgili ürünün hazırlık kaydını inceliyoruz. Ayrıntıları sizinle paylaşmak için lütfen 0XXX numarasından bize ulaşın.</p></blockquote>
<p class="qb-note">Sağlık şikâyeti içeren yorumlarda kabul ya da ret yazmadan önce olayı araştırın, gerekirse danışmanınıza sorun.</p>

<h3 id="yanlis-isletme">7. Yorum başka bir işletmeye ait görünüyor</h3>
<blockquote><p>Merhaba, yorumunuzda geçen pizza menümüzde bulunmuyor, bu yüzden başka bir işletmeyle karışmış olabilir. Bizi ziyaret ettiyseniz tarihi paylaşırsanız hemen kontrol edelim.</p></blockquote>

<h3 id="yildiz">8. Yalnızca bir yıldız, metin yok</h3>
<blockquote><p>Merhaba, beklentinizi karşılayamadığımızı görüyoruz. Neyin eksik kaldığını bilmek isteriz; 0XXX numarasına iki cümle yazmanız bile bize yardımcı olur.</p></blockquote>

<h2 id="yapmayin">Yapılmaması gerekenler</h2>
<ul>
  <li>Misafirin adını, masasını, ne yediğini ya da kamera kaydını yazmak. Kişisel bilgi paylaşmayın.</li>
  <li>Bütün yorumlara aynı metni yapıştırmak.</li>
  <li>"Bizi hiç böyle eleştiren olmadı" gibi yorumu geçersiz sayan cümleler.</li>
  <li>Yorumu silmesi ya da puanı yükseltmesi için indirim ya da ikram teklif etmek. Google bunu teşvikli yorum sayar.</li>
  <li>Yalnızca memnun misafirden yorum istemek. Google, olumsuz yorumu caydırmayı ve seçerek olumlu yorum toplamayı yasaklar.</li>
</ul>

<h2 id="bildirme">Hangi yorum bildirilebilir?</h2>
<p>Beğenmediğiniz için değil, içerik politikasına aykırı olduğu için: sahte deneyim, hakaret, rakip tarafından yazılan, konu dışı ya da kişisel bilgi içeren yorumlar. Google İşletme Profili'nde yorumun yanındaki menüden bildirin, kanıtınızı saklayın ve o sırada yine de kısa bir cevap yazın.</p>

<h2 id="once">Yorumu masadayken yakalamak</h2>
<p>En iyi cevap, hiç yazılmamış olandır. Misafir masadan kalkmadan sorunu söyleyebilirse çözme şansınız olur. QR Menu Official'ın Plus paketindeki <a href="@/moduller/yorum-geri-bildirim/">Yorum ve Geri Bildirim</a> modülü misafire kısa bir form sunar, düşük puanda sizi e-postayla uyarabilir. Google bağlantısını puandan bağımsız, herkese aynı şekilde gösterin.</p>
<p>Yorum sayısını kurallara uygun artırmak için <a href="@/blog/restoran-google-yorumlari-nasil-artirilir/">Google yorumları rehberine</a> bakın.</p>

<div class="qb-cta-inline">
  <p><strong>Geri bildirimi masadayken alın.</strong> Formun nasıl çalıştığını inceleyin.</p>
  <a class="qb-btn" href="@/moduller/yorum-geri-bildirim/">Modülü İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Olumsuz yoruma ne kadar sürede cevap verilmeli?", a: "Google kısa sürede cevap vermeyi öneriyor. Pratik hedef bir iş günüdür; hijyen ve sağlık şikâyetlerinde aynı gün dönmeye çalışın." },
      { q: "Google'daki kötü yorumu sildirebilir miyim?", a: "Yalnızca içerik politikasına aykırıysa bildirerek. Doğru ama olumsuz bir yorum kaldırılmaz; en iyi karşılık, iyi bir cevap ve yeni gerçek yorumlardır." },
      { q: "Her olumsuz yoruma cevap vermek gerekir mi?", a: "Kısa da olsa evet. Cevapsız olumsuz yorum, okuyana sorunun sürdüğünü düşündürür. Hakaret içeren yorumlarda önce bildirin, sonra tek cümle yazın." },
      { q: "Yorum karşılığı indirim verebilir miyim?", a: "Google politikası yorum yazma, değiştirme ya da silme karşılığında indirim, ücretsiz ürün ya da ödeme teklif edilmesini yasaklar." },
      { q: "Cevaba kampanya ya da indirim yazılır mı?", a: "Hayır. Google, cevapların tanıtım içermemesini önerir. Okuyana güven veren şey teklif değil, sorunun nasıl çözüldüğüdür." }
    ],
    sources: [
      { label: "Google İşletme Profili Yardım — Yorum alma ve cevaplama ipuçları", url: "https://support.google.com/business/answer/3474122?hl=tr" },
      { label: "Google İşletme Profili Yardım — Yasaklanmış ve kısıtlanmış içerik", url: "https://support.google.com/business/answer/7400114?hl=tr" }
    ],
    related: ["restoran-google-yorumlari-nasil-artirilir", "google-isletme-profili-restoran-yerel-seo", "restoran-siparis-hatalari"],
    products: [
      { label: "Yorum ve Geri Bildirim modülü", path: "moduller/yorum-geri-bildirim/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  }
];

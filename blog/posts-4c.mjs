/* =========================================================
   BLOG — 4. PAKET (3/4): QR menü ve menü tasarımı. posts.mjs bu diziyi POSTS'a ekler.
   Ürün iddiaları CONTENT_STRATEGY.md §1 sınırlarındadır.
========================================================= */

export const POSTS_4C = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "kafe-menusu-ornekleri",
    category: "qr-menu",
    date: "2026-12-24",
    readMin: 8,
    title: "Kafe Menüsü Nasıl Hazırlanır? 4 Hazır İskelet ve Ürün Örnekleri",
    seoTitle: "Kafe Menüsü Örnekleri ve Hazırlama Rehberi",
    description:
      "Kahveci, kahvaltı kafesi, tatlıcı ve çalışma kafesi için dört menü iskeleti. Kategori sırası, ürün sayısı, açıklama ve fiyat yazımı için örneklerle rehber.",
    excerpt:
      "Boş sayfadan başlamayın. Mekân tipinize en yakın iskeleti seçin, ürün sayısını sınırlayın, sonra isimleri ve açıklamaları yazın.",
    cover: "kafe-menusu-ornekleri",
    coverAlt: "Kahve fincanı, pasta dilimi ve kategorilere ayrılmış menü kartını gösteren illüstrasyon",
    answer:
      "Kafe menüsü hazırlarken önce mekânın ana satış nedenini (kahve, kahvaltı, tatlı ya da uzun oturma) belirleyin, 5–8 kategori açın ve her kategoride mutfağın aksatmadan çıkarabileceği kadar ürün tutun. En çok satmak istediğiniz kategoriyi en üste koyun, her ürüne tek satırlık açıklama, fiyat, porsiyon ve alerjen bilgisi ekleyin.",
    body: `
<h2 id="once">Menüden önce tek bir soru</h2>
<p>Misafir size ne için geliyor? "Her şey için" diyorsanız menü de her şeyi satmaya çalışır ve hiçbiri öne çıkmaz. Kafeniz aşağıdaki dört tipten hangisine en yakınsa o iskeletle başlayın, sonra kendi imza ürünlerinizi ekleyin.</p>

<h2 id="iskeletler">Dört hazır menü iskeleti</h2>
<h3 id="kahveci">1. Üçüncü nesil kahveci</h3>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kategori</th><th>Ürün sayısı</th><th>Örnek</th></tr></thead>
  <tbody>
    <tr><td>Espresso bazlı</td><td>6–8</td><td>Espresso, americano, cortado, flat white, latte</td></tr>
    <tr><td>Demleme</td><td>3–4</td><td>V60, Chemex, günün çekirdeği</td></tr>
    <tr><td>Soğuk kahve</td><td>4–5</td><td>Cold brew, buzlu latte, espresso tonik</td></tr>
    <tr><td>Kahve dışı</td><td>4–5</td><td>Çay, sıcak çikolata, matcha</td></tr>
    <tr><td>Yanında</td><td>4–6</td><td>Kurabiye, kruvasan, cheesecake</td></tr>
  </tbody>
</table></div>

<h3 id="kahvalti">2. Kahvaltı ve brunch kafesi</h3>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kategori</th><th>Ürün sayısı</th><th>Örnek</th></tr></thead>
  <tbody>
    <tr><td>Kahvaltı tabakları</td><td>3–5</td><td>Serpme (kişi sayısı yazılı), köy, vejetaryen</td></tr>
    <tr><td>Yumurtalar</td><td>5–6</td><td>Menemen, sahanda, omlet, çılbır</td></tr>
    <tr><td>Tost ve sandviç</td><td>5–6</td><td>Ayvalık tostu, avokadolu ekmek</td></tr>
    <tr><td>Hamur işi</td><td>4–5</td><td>Pankek, gözleme, börek</td></tr>
    <tr><td>Sıcak ve soğuk içecek</td><td>8–10</td><td>Çay, filtre kahve, taze portakal suyu</td></tr>
  </tbody>
</table></div>

<h3 id="tatlici">3. Tatlı ve pasta kafesi</h3>
<p>Vitrin her gün değiştiği için sabit kategoriler az, "bugün vitrinde" bölümü öne çıkar: günün pastaları, sütlü tatlılar, şerbetli tatlılar, dondurma, sıcak içecek. Dilim ve bütün pasta fiyatını ayrı porsiyon olarak yazın.</p>

<h3 id="calisma">4. Çalışma ve uzun oturma kafesi</h3>
<p>Burada misafir saatlerce oturur; menünün işi ikinci siparişi kolaylaştırmaktır. Büyük boy içecek, atıştırmalık tabak, hafif öğün ve akşamüstü kombosu ekleyin. Priz ve Wi-Fi bilgisini menünün başına yazın.</p>

<h2 id="sira">Kategori sırası nasıl olmalı?</h2>
<ul>
  <li><strong>İlk ekran en değerli yerdir.</strong> En çok sattığınız değil, en çok satmak istediğiniz kategoriyi buraya koyun.</li>
  <li><strong>İçecek üstte mi altta mı?</strong> Kahvecide üstte, kahvaltıcıda altta. Müşterinin geliş nedenini izleyin.</li>
  <li><strong>"Diğer" kategorisi açmayın.</strong> Oraya koyacağınız ürün muhtemelen menüden çıkmalıdır.</li>
</ul>

<h2 id="aciklama">Açıklama örnekleri: önce ve sonra</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Zayıf</th><th>Güçlü</th></tr></thead>
  <tbody>
    <tr><td>Avokadolu tost, enfes!</td><td>Ekşi mayalı ekmek, ezilmiş avokado, poşe yumurta, pul biber</td></tr>
    <tr><td>Cheesecake</td><td>Fırınlanmış limonlu cheesecake, yer fıstıklı taban</td></tr>
    <tr><td>Özel kahvemiz</td><td>Çift shot espresso, yulaf sütü, tarçın · soğuk servis edilir</td></tr>
  </tbody>
</table></div>
<p>Güçlü açıklama sıfat değil bilgi verir: ana malzeme, pişirme biçimi, servis şekli. Ayrıca 2026 sonunda başlayan içerik bilgisi yükümlülüğünü de büyük ölçüde karşılamaya yardım eder; tarihler için <a href="@/blog/menude-kalori-icerik-bilgisi-zorunlulugu/">içerik ve kalori bilgisi yazısına</a> bakın.</p>

<h2 id="fiyat">Fiyat ve porsiyon yazımı</h2>
<ul>
  <li>Boy farkı varsa tek ürün altında porsiyon olarak yazın: 250 ml, 350 ml.</li>
  <li>Süt değişikliği ve ek shot gibi seçenekleri ekstra olarak fiyatlandırın.</li>
  <li>Serpme kahvaltıda "kişi başı" mı "iki kişilik" mi olduğunu fiyatın yanına yazın.</li>
  <li>Servis ya da kuver ücreti cümlesi yazmayın; restoran ve kafelerde talep edilemez.</li>
</ul>

<h2 id="yayin">Yayına almadan önce son kontrol</h2>
<ol>
  <li>Menüyü hiç görmemiş birine verin, 60 saniyede ne sipariş edeceğini sorun.</li>
  <li>Her ürünün gerçekten çıkarılabildiğini mutfakla doğrulayın.</li>
  <li>İlk üç kategorideki ürünlerin fotoğrafını kendi mekânınızda çekin.</li>
  <li>Bir ay sonra en az satan beş ürünü gözden geçirin.</li>
</ol>
<p>Tasarım ve düzen tarafı için <a href="@/blog/restoran-menu-tasarimi/">menü tasarımı rehberine</a>, sisteme aktarmak için <a href="@/blog/dijital-menu-nasil-hazirlanir/">dijital menü hazırlama rehberine</a> geçin.</p>

<div class="qb-cta-inline">
  <p><strong>Kafenize uygun QR menüyü inceleyin.</strong> Kahve, kahvaltı ve tatlı menüleri için neler sunuluyor?</p>
  <a class="qb-btn" href="@/kafe-icin-qr-menu/">Kafe İçin QR Menü <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Kafe menüsünde kaç ürün olmalı?", a: "Kesin bir sayı yoktur. Küçük bir ekip için 5–8 kategori ve toplam 30–45 ürün yönetilebilir bir başlangıçtır; ölçü, mutfağın yoğun saatte aksamadan çıkarabildiği üründür." },
      { q: "Küçük bir kafe menüye yemek eklemeli mi?", a: "Havalandırma, ekipman ve ruhsattaki faaliyet konusu uygunsa ve misafir gerçekten soruyorsa. Önce az malzemeyle çıkan iki üç ürünü sınırlı süre deneyin." },
      { q: "Menüde fotoğraf her üründe olmalı mı?", a: "Hayır. İmza ürünlerde ve ilk ekranda kaliteli birkaç fotoğraf, her üründe zayıf fotoğraftan iyidir. Fotoğraf tabağa sadık olmalıdır." },
      { q: "Mevsimlik ürünler ayrı kategori mi olmalı?", a: "Üç ve üzeri ürün varsa ayrı bölüm işe yarar. Tek ürünse kendi kategorisinde rozetle göstermek daha iyidir." },
      { q: "Kafe menüsünü ücretsiz hazırlayabilir miyim?", a: "İskeleti bir tabloda ücretsiz hazırlayabilirsiniz. Karekodla yayınlamak için seçenekleri ve sınırlarını ücretsiz QR menü yazısında anlattık." }
    ],
    sources: [
      { label: "Resmî Gazete — Fiyat Etiketi Yönetmeliği değişikliği (30.01.2026)", url: "https://www.resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm" }
    ],
    related: ["restoran-menu-tasarimi", "dijital-menu-nasil-hazirlanir", "qr-menu-ornekleri"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Kafe için QR menü", path: "kafe-icin-qr-menu/" }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "masa-qr-kodu-baski-rehberi",
    category: "qr-menu",
    date: "2026-12-24",
    readMin: 7,
    title: "Masa QR Kodu Baskısı: Boyut, Malzeme ve Yerleşim Rehberi",
    seoTitle: "Masa QR Kodu Baskı Rehberi: Boyut ve Malzeme",
    description:
      "Restoran masası için karekod kaç cm olmalı, hangi malzemeye basılmalı? Boş kenar payı, kontrast, hata düzeltme seviyesi ve baskı öncesi test listesi.",
    excerpt:
      "Okunmayan karekod, kapalı menü demektir. 200 adet bastırmadan önce boyutu, kenar payını ve yüzeyi bu listeyle kontrol edin.",
    cover: "masa-qr-kodu-baski-rehberi",
    coverAlt: "Masa kartı üzerindeki karekodu cetvelle ölçen illüstrasyon",
    answer:
      "Masa üstü karekod için 3–4 cm kenar uzunluğu çoğu telefonla rahat okunur; pratik kural, okuma mesafesinin onda biridir. Kodun dört yanında en az dört modül genişliğinde boş kenar bırakın, koyu kod ve açık zemin kullanın, parlak yüzeyden kaçının. Toplu baskıdan önce gerçek ışıkta farklı telefonlarla test edin.",
    body: `
<h2 id="boyut">Karekod kaç santimetre olmalı?</h2>
<p>Yaygın kullanılan pratik kural 10'a 1'dir: kodun kenarı, okuma mesafesinin en az onda biri olsun. Bu bir standart değil, iyi bir başlangıç noktasıdır.</p>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Yer</th><th>Okuma mesafesi</th><th>Önerilen kenar</th></tr></thead>
  <tbody>
    <tr><td>Masa kartı, masa etiketi</td><td>25–40 cm</td><td>3–4 cm</td></tr>
    <tr><td>Bar tezgâhı, kasa önü</td><td>50–80 cm</td><td>6–8 cm</td></tr>
    <tr><td>Duvar posteri</td><td>1–1,5 m</td><td>10–15 cm</td></tr>
    <tr><td>Vitrin camı, kaldırımdan</td><td>2 m</td><td>20 cm</td></tr>
  </tbody>
</table></div>
<p>Boyut kadar <strong>adresin uzunluğu</strong> da önemlidir. Uzun bir adres daha çok küçük kare demektir; aynı 3 cm içinde kareler küçülür ve okuma zorlaşır. Kısa ve sade adres kullanın.</p>

<h2 id="kenar">En çok unutulan şey: boş kenar</h2>
<p>Karekodu geliştiren Denso Wave, kodun dört tarafında en az <strong>dört modül</strong> (dört küçük kare) genişliğinde boşluk istiyor. Tasarımcılar kodu çerçeveye yasladığında ya da kenarına yazı bindirdiğinde kod kusursuz görünür ama bazı telefonlar okumaz. 3 cm'lik bir kodda bu boşluk kabaca 3–4 mm'dir.</p>

<h2 id="renk">Renk ve logo</h2>
<ul>
  <li>Koyu kod, açık zemin. Ters renk (açık kod, koyu zemin) bazı okuyucularda sorun çıkarır.</li>
  <li>Marka renginiz sarı, altın ya da pastelse koda değil çerçeveye verin.</li>
  <li>Ortaya logo koyacaksanız yüksek hata düzeltme seviyesi seçin. Denso Wave'in tanımladığı dört seviyeden H, kodun yaklaşık %30'u, L ise yaklaşık %7'si zarar gördüğünde bile okumayı hedefler.</li>
  <li>Logo küçük kalsın ve üç köşedeki büyük karelere değmesin.</li>
</ul>

<h2 id="malzeme">Hangi malzeme?</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Malzeme</th><th>Artısı</th><th>Eksisi</th><th>Nereye uygun?</th></tr></thead>
  <tbody>
    <tr><td>Mat laminasyonlu etiket</td><td>Ucuz, hızlı</td><td>Kenardan kalkabilir</td><td>İç mekân masa</td></tr>
    <tr><td>Akrilik ayaklık</td><td>Şık, silinebilir</td><td>Parlama, kaybolma</td><td>Kafe, restoran</td></tr>
    <tr><td>Ahşap ya da metal lazer</td><td>Uzun ömürlü</td><td>Kontrast düşük kalabilir</td><td>Sabit masalar</td></tr>
    <tr><td>Karton üçgen</td><td>Bilgi alanı geniş</td><td>Islanır, sık yenilenir</td><td>Kampanya dönemi</td></tr>
    <tr><td>Dış mekân folyo</td><td>Güneşe ve suya dayanıklı</td><td>Birim maliyeti yüksek</td><td>Bahçe, teras</td></tr>
  </tbody>
</table></div>
<p>Parlak yüzey en sık görülen sorundur: masanın üstündeki lamba tam kodun üzerinde beyaz bir leke bırakır. Mat yüzey seçin.</p>

<h2 id="kart">Kartın üzerinde başka ne yazmalı?</h2>
<ul>
  <li>Kısa bir çağrı: "Menü ve sipariş için okutun"</li>
  <li>Masa numarası, büyük ve okunur</li>
  <li>Karekod okutamayan için: "Basılı menü isteyebilirsiniz"</li>
  <li>Wi-Fi adı ve şifresi</li>
</ul>
<p>Basılı menü cümlesi nezaket değil gerekliliktir; misafir isterse fiyat listesi ayrıca verilmek zorunda. Ayrıntı: <a href="@/blog/karekod-fiyat-listesi-yonetmeligi/">karekodlu fiyat listesi rehberi</a>.</p>

<h2 id="masa-bazli">Her masaya aynı kod mu, ayrı kod mu?</h2>
<p>Yalnızca menü gösterecekseniz tek kod yeter. Garson çağrısı ya da sipariş alacaksanız her masanın kendi kodu olmalı; yoksa istek hangi masadan geldi bilinmez. QR Menu Official'da <a href="@/moduller/qr-masa/">QR Masa</a> her masa için ayrı kod üretir ve bütün masaları tek PDF olarak yazdırmanızı sağlar. Kod masanın adresine bağlı olduğu için menüyü değiştirdiğinizde kartları yeniden bastırmazsınız.</p>

<h2 id="test">Toplu baskıdan önce test listesi</h2>
<ol>
  <li>Bir adet gerçek boyutta basın, ekrandan değil kâğıttan deneyin.</li>
  <li>En az üç telefonla okutun; biri eski bir Android olsun.</li>
  <li>Akşam ışığında, masanın gerçek yerinde deneyin.</li>
  <li>Oturarak, telefonu masadan kaldırmadan okutun.</li>
  <li>Açılan sayfanın doğru masa olduğunu kontrol edin.</li>
  <li>Wi-Fi kapalıyken mobil internetle açılış süresine bakın.</li>
  <li>Kodun altına küçük yazıyla kısa adresi ekleyin; kamera çalışmazsa elle yazılabilir.</li>
</ol>

<h2 id="bakim">Baskıdan sonra bakım</h2>
<p>Ayda bir kez bütün masaları tek tek okutun. Çizilen, solan ya da değiştirilmiş kodu hemen yenileyin; masa kodunun üstüne yapıştırılan yabancı etiketler misafiri başka bir siteye götürebilir. Güvenlik tarafı için <a href="@/blog/qr-menu-guvenligi/">QR menü güvenliği yazısına</a> bakın.</p>

<div class="qb-cta-inline">
  <p><strong>Masa kodları nasıl üretiliyor?</strong> QR Masa modülünü inceleyin.</p>
  <a class="qb-btn" href="@/moduller/qr-masa/">Modülü İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Masa QR kodu en az kaç cm olmalı?", a: "Masa üstünde 25–40 cm mesafeden okutulduğu için 3–4 cm kenar uzunluğu iyi bir başlangıçtır. Adres uzunsa ya da yüzey desenliyse büyütün." },
      { q: "Karekodun kenarında ne kadar boşluk bırakılmalı?", a: "Denso Wave'in tanımına göre dört tarafta en az dört modül, yani kodun en küçük karesinin dört katı genişlikte boşluk gerekir." },
      { q: "Menüyü değiştirince QR kodu yeniden basmak gerekir mi?", a: "Kod sabit bir adresi gösteriyorsa hayır; menü o adresin arkasında değişir. Adres değişirse kodları yenilemeniz gerekir." },
      { q: "Karekodun ortasına logo koymak sorun olur mu?", a: "Yüksek hata düzeltme seviyesi seçilir ve logo küçük tutulursa genellikle sorun olmaz. Toplu baskıdan önce farklı telefonlarla mutlaka deneyin." },
      { q: "QR kod dış mekânda nasıl korunur?", a: "Güneşe dayanıklı mürekkep ve mat dış mekân laminasyonu kullanın. Islanan ve çizilen kodları aylık kontrolde değiştirin." }
    ],
    sources: [
      { label: "Denso Wave — Karekod alanı ve boş kenar (İngilizce)", url: "https://www.qrcode.com/en/howto/code.html" },
      { label: "Denso Wave — Hata düzeltme seviyeleri (İngilizce)", url: "https://www.qrcode.com/en/about/error_correction.html" }
    ],
    related: ["qr-menu-guvenligi", "qr-ile-masadan-siparis", "karekod-fiyat-listesi-yonetmeligi"],
    products: [
      { label: "QR Masa modülü", path: "moduller/qr-masa/" },
      { label: "Masa Oturum Güvenliği", path: "moduller/masa-oturum-guvenligi/" }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "qr-menu-ornekleri",
    category: "qr-menu",
    date: "2026-12-24",
    readMin: 7,
    title: "QR Menü Örnekleri: İyi Bir Menüyü Kötüsünden Ayıran 10 Ayrıntı",
    seoTitle: "QR Menü Örnekleri: İyi Menüyü Ayıran 10 Ayrıntı",
    description:
      "QR menü örneklerine bakarken neye dikkat etmeli? Açılış hızı, kategori çubuğu, ürün kartı, filtre, dil ve sipariş akışı için 10 maddelik puanlama tablosu.",
    excerpt:
      "Örnek menülerin hepsi ekran görüntüsünde güzel görünür. Farkı, masada tek elle ve zayıf internetle kullanınca anlarsınız.",
    cover: "qr-menu-ornekleri",
    coverAlt: "Yan yana üç farklı telefon menü ekranını karşılaştıran illüstrasyon",
    answer:
      "İyi bir QR menü örneği mobil internette birkaç saniyede açılır, uygulama indirtmez, kategorileri ekranda sabit tutar, ürün kartında fiyat ve kısa açıklama gösterir, alerjen ve dil seçeneği sunar. Örnekleri ekran görüntüsünden değil, kendi telefonunuzda gerçek bir menüyü gezerek ve aynı puan listesini kullanarak karşılaştırın.",
    body: `
<h2 id="nasil">Örnek menüye nasıl bakılmalı?</h2>
<p>Tasarım galerisine bakıp seçim yapmak, araba fotoğrafına bakıp satın almaya benzer. Üç koşul altında deneyin: telefonunuzda, Wi-Fi kapalı ve tek elle. Ardından misafir gibi üç görev verin:</p>
<ol>
  <li>İçinde süt olmayan bir tatlı bulun.</li>
  <li>Bir ürünün büyük boy fiyatını öğrenin.</li>
  <li>Garson çağırın ya da hesap isteyin.</li>
</ol>
<p>Bu üç görev 60 saniyeyi geçiyorsa menü güzel ama kullanışsızdır.</p>

<h2 id="on-ayrinti">Farkı yaratan 10 ayrıntı</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Ayrıntı</th><th>İyi örnek</th><th>Kötü örnek</th></tr></thead>
  <tbody>
    <tr><td>1. Açılış</td><td>Doğrudan menü</td><td>Uygulama indir, üye ol</td></tr>
    <tr><td>2. Hız</td><td>Görseller sırayla yüklenir</td><td>10 MB'lık PDF iner</td></tr>
    <tr><td>3. Kategori</td><td>Üstte sabit, dokununca kayar</td><td>Her kategori ayrı sayfa</td></tr>
    <tr><td>4. Ürün kartı</td><td>Ad, kısa açıklama, fiyat, görsel</td><td>Yalnızca fotoğraf</td></tr>
    <tr><td>5. Porsiyon</td><td>Aynı üründe seçenek</td><td>Üç ayrı ürün satırı</td></tr>
    <tr><td>6. Alerjen</td><td>Simge ve yazı birlikte, filtre var</td><td>Sayfa sonunda genel uyarı</td></tr>
    <tr><td>7. Dil</td><td>Görünür dil seçici</td><td>Tarayıcı çevirisine bırakmak</td></tr>
    <tr><td>8. Biten ürün</td><td>Gizlenmiş ya da tükendi yazılı</td><td>Sipariş edilince öğreniliyor</td></tr>
    <tr><td>9. Yazı</td><td>En az 16 px gövde, güçlü kontrast</td><td>Açık gri üstüne altın yazı</td></tr>
    <tr><td>10. Yardım</td><td>Garson ve hesap düğmesi el altında</td><td>İletişim sayfasına yönlendirme</td></tr>
  </tbody>
</table></div>

<h2 id="tipler">İşletme tipine göre neye bakmalı?</h2>
<h3 id="kafe">Kafe</h3>
<p>Kısa liste, hızlı karar. Porsiyon ve ekstra seçimi (süt, shot, şurup) rahat olmalı. Örnek iskeletler için <a href="@/blog/kafe-menusu-ornekleri/">kafe menüsü örneklerine</a> bakın.</p>
<h3 id="restoran">Restoran</h3>
<p>Kategori çoktur; sabit kategori çubuğu ve arama belirleyicidir. Etin pişme derecesi, yanındaki garnitür ve alerjen bilgisi ürün detayında bulunmalı.</p>
<h3 id="turistik">Turistik işletme</h3>
<p>Dil seçici ilk ekranda görünmeli, çeviri ürün açıklamalarını da kapsamalı. Yalnızca kategori adları çevrilmiş menü yarım menüdür.</p>
<h3 id="bar">Bar ve gece mekânı</h3>
<p>Karanlıkta bakılacağı için koyu tema ve parlak olmayan fotoğraflar tercih edilir. İçecek menüsünde hacim (cl) yazılı olmalı.</p>

<h2 id="canli-ornek">Canlı örnek üzerinde deneyin</h2>
<p>Yukarıdaki on maddeyi önce kendi örneğimize uygulayın. <a href="@/canli-menu/">Canlı menü sayfasındaki</a> karekodu okutup aynı üç görevi yapın; eksik bulduğunuzu bize yazın. Diğer markaların örneklerine de aynı listeyle bakın, yoksa karşılaştırma ilk görülen lehine sonuçlanır.</p>

<h2 id="puan">Karar için puan tablosu</h2>
<p>Her ayrıntıya 0, 1 ya da 2 puan verin; en fazla 20 puan. 14'ün altındaki bir menüyü yalnızca tasarımı için seçmeyin. Puanı yakın iki örnek arasında kararı panel versin: fiyatı değiştirmek, ürünü kapatmak ve yeni ürün eklemek kaç dokunuş sürüyor? Bunu satış görüşmesinde ekran paylaşımıyla göstermelerini isteyin. Sorulacak diğer sorular <a href="@/blog/qr-menu-programi-secimi/">QR menü programı seçimi</a> yazısında.</p>

<h2 id="kopyalama">Örnekten ne alınır, ne alınmaz?</h2>
<ul>
  <li><strong>Alın:</strong> kategori mantığını, açıklama uzunluğunu, fotoğraf açısını.</li>
  <li><strong>Almayın:</strong> fotoğrafları (telif ve yanıltma sorunu), alerjen bilgisini (reçete farklıdır), fiyatı (maliyet farklıdır).</li>
</ul>

<div class="qb-cta-inline">
  <p><strong>10 maddeyi canlı örnekte deneyin.</strong> Karekodu okutun ya da doğrudan açın.</p>
  <a class="qb-btn" href="@/canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "QR menü örneği nerede görebilirim?", a: "QR Menu Official'ın canlı menü sayfasında karekodu okutarak ya da bağlantıyı açarak çalışan bir örneği gezebilirsiniz. Başka markalarda da ekran görüntüsü yerine canlı bağlantı isteyin." },
      { q: "İyi bir QR menüde fotoğraf şart mı?", a: "Her üründe şart değildir. İmza ürünlerde gerçek ve net fotoğraf yeterlidir; zayıf fotoğraf ürünü olduğundan kötü gösterir." },
      { q: "Hazır QR menü şablonu kullanmak doğru mu?", a: "Başlangıç için evet. Şablonun kategori sırasını kendi satışınıza göre değiştirin ve örnek ürünleri yayına almadan önce mutlaka silin." },
      { q: "QR menü açılmazsa misafir ne yapar?", a: "Basılı menü ister. Bu yüzden her zaman yedek basılı liste bulundurun; fiyat listesi talep edildiğinde ayrıca verilmek zorundadır." },
      { q: "QR menü örneğinin hızı nasıl ölçülür?", a: "Wi-Fi kapalı bir telefonda, sayfayı ilk kez açarken süre tutun. Google'ın PageSpeed Insights aracı da ücretsiz ölçüm sunar." }
    ],
    sources: [
      { label: "Google — PageSpeed Insights", url: "https://pagespeed.web.dev/" },
      { label: "W3C — WCAG 2.2 kontrast ölçütü (İngilizce)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" }
    ],
    related: ["qr-menu-programi-secimi", "kafe-menusu-ornekleri", "pdf-menu-mu-dijital-menu-mu"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Akıllı Filtreleme modülü", path: "moduller/akilli-filtreleme/" }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "otel-qr-menu",
    category: "qr-menu",
    date: "2026-12-24",
    readMin: 7,
    title: "Otel QR Menü: Oda Servisi, Restoran ve Havuz Barı İçin Kurulum Planı",
    seoTitle: "Otel QR Menü: Oda Servisi, Restoran, Havuz Barı",
    description:
      "Otellerde QR menü nasıl kurulur? Oda, restoran, lobi ve havuz barı için ayrı kod planı, dil seçimi, oda servisi akışı, gece menüsü ve personel düzeni.",
    excerpt:
      "Odadaki deri kaplı menü klasörü en son ne zaman silindi? Oteller için karekod planını alan alan kurun.",
    cover: "otel-qr-menu",
    coverAlt: "Otel odası kapısı, oda servisi tepsisi ve karekodlu kart gösteren illüstrasyon",
    answer:
      "Otelde QR menü, her alan için ayrı karekodla kurulur: odada oda servisi, restoranda masa kodu, havuz ve lobide alan kodu. Misafir uygulama indirmeden kendi dilinde menüyü açar. Kodların alan ya da oda adını taşıması, çağrı ve siparişin nereden geldiğini gösterir; ödeme ve oda hesabına yansıtma otelin kendi sisteminde yapılır.",
    body: `
<h2 id="neden-farkli">Otel, restorandan neden farklı?</h2>
<p>Restoranda misafir bir masada bir saat kalır. Otelde aynı misafir sabah kahvaltıda, öğlen havuzda, gece odadadır; menü, fiyat ve servis süresi her birinde değişir. Tek karekodla bütün oteli çözmeye çalışmak, havuzdaki misafire kapalı olan à la carte menüyü göstermek demektir.</p>

<h2 id="kod-plani">Alan alan kod planı</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Alan</th><th>Kod nereye?</th><th>Menü</th><th>Dikkat</th></tr></thead>
  <tbody>
    <tr><td>Oda</td><td>Komodin ya da çalışma masası</td><td>Oda servisi, gece menüsü</td><td>Oda adı kodda olsun, servis saati yazsın</td></tr>
    <tr><td>Ana restoran</td><td>Masa kartı</td><td>À la carte, içecek</td><td>Açık büfede yalnız ücretli içecek</td></tr>
    <tr><td>Havuz barı</td><td>Şezlong numarası, bar tezgâhı</td><td>Kısa ve hızlı çıkan ürünler</td><td>Suya dayanıklı baskı, büyük kod</td></tr>
    <tr><td>Lobi</td><td>Sehpa</td><td>Kahve, tatlı, kokteyl</td><td>Hesap yöntemi yazılı</td></tr>
    <tr><td>Toplantı salonu</td><td>Kapı girişi</td><td>Mola ve ikram listesi</td><td>Etkinlik gününe özel</td></tr>
  </tbody>
</table></div>

<h2 id="dil">Dil: ziyaretçi listenize göre seçin</h2>
<p>Dil sayısını artırmak kolay, güncel tutmak zordur. Son bir yılın konaklama kayıtlarında ilk dört ülkeye bakın ve onlarla başlayın. Çeviri yalnızca ürün adını değil açıklamayı ve alerjeni de kapsamalı. QR Menu Official'daki <a href="@/moduller/coklu-dil/">Çoklu Dil</a> özelliğinde çeviriler sizin girdiğiniz ya da onayladığınız metinlerdir; sistem kendiliğinden kusursuz çeviri vaat etmez. Yöntem için <a href="@/blog/turist-icin-cok-dilli-menu/">çok dilli menü rehberine</a> bakın.</p>

<h2 id="oda-servisi">Oda servisi akışı</h2>
<ol>
  <li>Misafir odadaki kodu okutur, menüyü kendi dilinde açar.</li>
  <li>Ürünü seçer ya da görevli çağırır.</li>
  <li>İstek, oda adıyla birlikte servis ekranına düşer.</li>
  <li>Görevli odayı arayıp siparişi ve süreyi teyit eder.</li>
  <li>Teslimde imza alınır, tutar otelin ön büro sistemine işlenir.</li>
</ol>
<p>Dördüncü adımı atlamayın. Odada yanlış kişinin eline geçen telefon ya da çocukların denediği sipariş, teyit aramasıyla ayıklanır.</p>
<p>QR Menu Official'da masa kayıtlarının adı serbesttir; "Oda 305" ya da "Şezlong 12" adıyla açıp her birine ayrı kod üretebilirsiniz. İstekler <a href="@/moduller/servis-paneli/">Servis Paneli</a>'nde bu adla görünür. Oda hesabına otomatik borç yazma ve otel yönetim sistemi bağlantısı yoktur; bu adım elle yapılır.</p>

<h2 id="gece">Gece menüsü ve servis saatleri</h2>
<p>Saat 02.00'de kapalı mutfağın menüsünü gösteren kod, resepsiyona gelen gereksiz bir telefondur. Gece için az ürünlü ayrı bir kategori açın, kategori başlığına saatini yazın: "Gece menüsü · 23.00–06.00". Vardiya değişiminde sorumlu kişi gündüz ürünlerini kapatır, gece ürünlerini açar.</p>

<h2 id="hijyen">Odadaki basılı klasörün yerine ne konmalı?</h2>
<p>Klasörü bütünüyle kaldırmayın; tek sayfalık, silinebilir bir kart yeterli: karekod, servis saatleri, acil numara, Wi-Fi bilgisi ve "Basılı menü isterseniz resepsiyonu arayın" cümlesi. Telefonunu şarja takmış ya da ekran okumak istemeyen misafir için bu cümle önemlidir.</p>

<h2 id="olcum">İlk ay neyi ölçmeli?</h2>
<ul>
  <li>Hangi alanın kodu daha çok okutuluyor?</li>
  <li>Hangi dil seçiliyor? İlk dörtte olmayan bir dil talep görüyor mu?</li>
  <li>Oda servisinde istek ile teslim arasındaki süre kaç dakika?</li>
  <li>Hangi ürün çok inceleniyor ama az sipariş ediliyor?</li>
</ul>
<p>Bu dört cevap, ikinci ayda menüyü nereden kısaltacağınızı söyler.</p>

<h2 id="kontrol">Kurulum kontrol listesi</h2>
<ol>
  <li>Alan listesini ve kod adlarını yazın.</li>
  <li>Her alan için menü ve servis saatini belirleyin.</li>
  <li>İlk dört dilin çevirisini ana dili olan birine okutun.</li>
  <li>Kodları alanın gerçek ışığında deneyin; boyutlar için <a href="@/blog/masa-qr-kodu-baski-rehberi/">baskı rehberi</a>.</li>
  <li>Resepsiyon, mutfak ve servis ekibine aynı akışı tek sayfada verin.</li>
</ol>

<div class="qb-cta-inline">
  <p><strong>Otelinizin alanlarına göre kurulum konuşalım.</strong> Oda ve restoran sayınızı yazın.</p>
  <a class="qb-btn" href="@/iletisim/">İletişime Geçin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Otelde her odaya ayrı QR kod gerekir mi?", a: "Yalnızca menü gösterilecekse tek kod yeter. Oda servisi isteği alınacaksa isteğin hangi odadan geldiğini görmek için her odaya ayrı kod gerekir." },
      { q: "QR menüden verilen sipariş oda hesabına otomatik yazılır mı?", a: "QR Menu Official'da otel yönetim sistemi bağlantısı yoktur. Sipariş servis ekranına düşer, tutar oda hesabına görevli tarafından işlenir." },
      { q: "Misafirin uygulama indirmesi gerekir mi?", a: "Hayır. Karekod telefonun kamerasıyla okutulur ve menü tarayıcıda açılır. Yabancı misafir için bu önemlidir, çünkü yurt dışı mağazasından uygulama indirmek istemeyebilir." },
      { q: "Otelde kaç dilde menü olmalı?", a: "Son bir yılda en çok konaklayan ülkelerin dilleriyle başlayın. Güncel tutamayacağınız altıncı dil, eksik bilgiyle şikâyet üretir." },
      { q: "Açık büfe restoranda QR menü işe yarar mı?", a: "Ücretli içecekler, alerjen bilgisi ve à la carte rezervasyon bilgisi için evet. Büfe ürünlerinin alerjen kartlarını yine büfede göstermelisiniz." }
    ],
    sources: [
      { label: "QR Menu Official — QR Masa modül sayfası", url: "https://qrmenuofficial.com/moduller/qr-masa/" },
      { label: "QR Menu Official — Çoklu Dil modül sayfası", url: "https://qrmenuofficial.com/moduller/coklu-dil/" }
    ],
    related: ["turist-icin-cok-dilli-menu", "masa-qr-kodu-baski-rehberi", "garson-cagirma-sistemi"],
    products: [
      { label: "QR Masa modülü", path: "moduller/qr-masa/" },
      { label: "Çoklu Dil modülü", path: "moduller/coklu-dil/" },
      { label: "Servis Paneli modülü", path: "moduller/servis-paneli/" }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "wordpress-qr-menu-eklentisi",
    category: "qr-menu",
    date: "2026-12-24",
    readMin: 8,
    title: "WordPress QR Menü Eklentisi Seçerken Bakılacak 9 Konu",
    seoTitle: "WordPress QR Menü Eklentisi: 9 Maddelik Seçim Rehberi",
    description:
      "WordPress sitesine QR menü eklentisi kurarken hız, güvenlik, Elementor ve WooCommerce uyumu, veri sahipliği ve güncelleme için kontrol listesi.",
    excerpt:
      "Menünüz kendi alan adınızda dursun istiyorsanız WordPress iyi bir yol. Yanlış eklenti ise siteyi yavaşlatır ve sizi kilitler.",
    cover: "wordpress-qr-menu-eklentisi",
    coverAlt: "Tarayıcı penceresinde eklenti parçası ve karekod gösteren illüstrasyon",
    answer:
      "WordPress QR menü eklentisi, dijital menüyü kendi sitenizde ve kendi alan adınızda yayınlamanızı sağlar. Seçerken menü sayfasının mobil hızına, eklentinin güncel WordPress ve PHP sürümünü desteklemesine, güvenlik güncellemelerine, menü verisini dışa aktarabilmenize ve temanızla uyumuna bakın. Satın almadan önce gerçek bir demo sitede deneyin.",
    body: `
<h2 id="neden">Neden kendi sitenizde?</h2>
<p>Hazır menü servislerinde menünüz çoğunlukla servisin alan adında durur. Kendi WordPress sitenizde ise adres sizindir: karekod sitenize gider, menü sayfanız Google'da işletmenizin adıyla görünür ve servis değiştirdiğinizde masadaki kod çalışmaya devam eder. Bunun bedeli de var; barındırma, yedek ve güncelleme sizin sorumluluğunuzdadır.</p>

<h2 id="uc-yol">Üç yolun karşılaştırması</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th></th><th>Hazır menü servisi</th><th>Genel amaçlı eklentiyle yapmak</th><th>QR menüye özel eklenti</th></tr></thead>
  <tbody>
    <tr><td>Alan adı</td><td>Genellikle servisin</td><td>Sizin</td><td>Sizin</td></tr>
    <tr><td>Masa, garson çağrısı</td><td>Pakete bağlı</td><td>Yok, ayrıca yazılır</td><td>Pakete bağlı</td></tr>
    <tr><td>Bakım</td><td>Serviste</td><td>Sizde</td><td>Eklenti geliştiricide, site sizde</td></tr>
    <tr><td>Esneklik</td><td>Düşük</td><td>Yüksek ama emek ister</td><td>Orta-yüksek</td></tr>
  </tbody>
</table></div>

<h2 id="dokuz-konu">Bakılacak 9 konu</h2>
<h3 id="hiz">1. Menü sayfasının mobil hızı</h3>
<p>Demo menüyü telefonla ve Wi-Fi kapalı açın. Sonra PageSpeed Insights'ta ölçün. Eklenti, menü sayfasında kullanılmayan betikleri de yüklüyorsa bütün siteniz yavaşlar.</p>
<h3 id="surum">2. Sürüm desteği</h3>
<p>Desteklenen en düşük WordPress ve PHP sürümünü sorun. Yalnızca eski PHP ile çalışan eklenti güvenlik riskidir.</p>
<h3 id="guncelleme">3. Güncelleme yolu</h3>
<p>Güncelleme WordPress panelinden mi geliyor, yoksa dosya mı yüklüyorsunuz? Son güncelleme ne zaman çıkmış, sürüm notu var mı?</p>
<h3 id="tema">4. Tema ve Elementor uyumu</h3>
<p>Menüyü sayfaya kısa kodla ya da Elementor bileşeniyle ekleyebilmelisiniz. Temanızın düğme ve başlık renklerini ezip ezmediğini demo sitede kontrol edin.</p>
<h3 id="woo">5. WooCommerce gerekli mi?</h3>
<p>Masada menü göstermek için mağaza altyapısı gerekmez. WooCommerce'in sepet ve ödeme sayfaları, masadaki misafir için fazla adımdır; online satış yapmıyorsanız kurmayın.</p>
<h3 id="veri">6. Verinin sahibi</h3>
<p>Ürünleri CSV olarak dışa aktarabiliyor musunuz? Lisans bittiğinde menü verisi silinir mi, salt okunur mu kalır?</p>
<h3 id="guvenlik">7. Güvenlik</h3>
<p>Masa adresi, garson çağrısı ve sipariş uçları kötüye kullanıma karşı sınırlandırılmış mı? Personel için WordPress yönetici hesabı dışında rol var mı?</p>
<h3 id="onbellek">8. Önbellekle birlikte çalışma</h3>
<p>Önbellek eklentisi menü sayfasını sakladığında fiyat değişikliği hemen görünüyor mu? Oturum içeren masa sayfaları önbellekten çıkarılmalı mı?</p>
<h3 id="destek">9. Destek dili ve süresi</h3>
<p>Cumartesi akşamı menü açılmazsa kime, hangi kanaldan yazacaksınız?</p>

<h2 id="kurulum">Kurulumdan önce ve sonra</h2>
<ol>
  <li>Sitenin tam yedeğini alın.</li>
  <li>Önce deneme sitesinde kurun, canlıda değil.</li>
  <li>Menüyü 20 ürünle deneyin, sonra hepsini aktarın.</li>
  <li>Önbelleği ve görsel sıkıştırmayı açık halde yeniden ölçün.</li>
  <li>Karekodu bastırmadan önce menü adresinin kesinleştiğinden emin olun; adres değişirse bütün kodlar değişir.</li>
</ol>

<h2 id="qr-menu-suite">QR Menu Suite bu listede nerede?</h2>
<p>QR Menu Official'ın WordPress eklentisi QR Menu Suite, WordPress 6.0 ve PHP 7.4 üzerinde çalışır. Menü sayfaya kısa kodla ya da Elementor bileşeniyle eklenir, WooCommerce gerektirmez, ürünler CSV ile aktarılır ve güncellemeler WordPress güncelleme ekranından imza doğrulamasıyla gelir. Modüller pakete göre açılır: menü ve QR masa Temel'de, sipariş ve servis paneli Pro'da, analitik ve menü mühendisliği Plus'tadır.</p>
<p>Uygun olmadığı durumlar da var: online ödeme almaz, yazar kasa ya da e-Adisyon düzenlemez. Bunlara ihtiyacınız varsa kasa programınızla birlikte kullanılacağını hesaba katın.</p>

<div class="qb-cta-inline">
  <p><strong>Modülleri tek tek inceleyin.</strong> Hangi özelliğin hangi pakette olduğunu görün.</p>
  <a class="qb-btn" href="@/moduller/">Modülleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "WordPress'te ücretsiz QR menü yapılabilir mi?", a: "Basit bir menü sayfası hazırlayıp adresini karekoda çevirerek evet. Masa bazlı kod, garson çağrısı, çoklu dil ve filtre için özel eklenti ya da geliştirme gerekir." },
      { q: "QR menü eklentisi sitemi yavaşlatır mı?", a: "İyi yazılmış bir eklenti dosyalarını yalnızca kullanıldığı sayfada yükler. Kurulumdan önce ve sonra ana sayfanızı ve menü sayfanızı ölçerek karşılaştırın." },
      { q: "WooCommerce ürünlerimi menüde kullanabilir miyim?", a: "Eklentiye göre değişir. QR Menu Suite kendi menü verisini kullanır; ürünler elle ya da CSV ile eklenir ve WooCommerce gerektirmez." },
      { q: "Elementor Pro şart mı?", a: "QR Menu Suite için hayır. Menü kısa kodla da eklenebilir; Elementor kullananlar için bileşen vardır." },
      { q: "Lisans biterse karekodlar çalışır mı?", a: "Kod sitenizin adresini gösterdiği için adres açılır. Menünün görünmeye devam edip etmeyeceği eklentinin lisans koşuluna bağlıdır; satın almadan önce yazılı olarak sorun." }
    ],
    sources: [
      { label: "WordPress.org — Eklentileri yönetme (İngilizce)", url: "https://wordpress.org/documentation/article/manage-plugins/" },
      { label: "Google — PageSpeed Insights", url: "https://pagespeed.web.dev/" }
    ],
    related: ["qr-menu-programi-secimi", "qr-menu-ornekleri", "ucretsiz-qr-menu"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  }
];

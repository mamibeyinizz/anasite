/* =========================================================
   BLOG — 4. PAKET (2/4): kârlılık hesapları. posts.mjs bu diziyi POSTS'a ekler.
   Bütün rakamlar hesap örneğidir; sektör ortalaması iddiası yazılmaz.
========================================================= */

export const POSTS_4B = [
  /* ------------------------------------------------------------------ 31 */
  {
    slug: "paket-servis-komisyon-hesaplama",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 8,
    title: "Yemek Platformu Komisyonu Nasıl Hesaplanır? Paket Serviste Gerçek Kâr",
    seoTitle: "Yemek Platformu Komisyonu ve Paket Servis Kâr Hesabı",
    description:
      "Paket siparişten elinizde ne kalıyor? Platform komisyonu, kurye, ambalaj ve kampanya payıyla kâr hesabı, 2026/1 sayılı genelgenin getirdiği haklar ve örnekler.",
    excerpt:
      "Panelde görünen komisyon oranı, siparişten kesilen toplamın yalnızca bir parçası. Bir paket siparişten elinizde kalanı kalem kalem hesaplayın.",
    cover: "paket-servis-komisyon-hesaplama",
    coverAlt: "Paket çantasından ayrılan dilimleri komisyon, kurye ve ambalaj olarak gösteren illüstrasyon",
    answer:
      "Paket siparişte elinizde kalan tutar; sipariş bedelinden komisyon, taşıma, ambalaj, kampanya payı ve malzeme maliyeti düşülerek bulunur. Komisyon, kampanya yoksa ürün bedeli üzerinden hesaplanır. İndirimi yalnızca restoran yapıyorsa müşterinin ödediği tutar, platformla birlikte yapılıyorsa buna platformun karşıladığı kısım eklenerek bulunan tutar esas alınır.",
    body: `
<h2 id="kalemler">Bir siparişten hangi kalemler kesilir?</h2>
<p>"Komisyon yüzde kaç?" sorusu eksik bir sorudur. Doğru soru: "500 TL'lik siparişten banka hesabıma ne geçiyor ve bunun ne kadarı bana kalıyor?" Kalemler şunlar:</p>
<ul>
  <li>Aracılık komisyonu</li>
  <li>Taşıma ya da kurye bedeli</li>
  <li>Görünürlük ve reklam harcaması</li>
  <li>Kampanyada sizin karşıladığınız indirim</li>
  <li>Ambalaj, çatal-peçete, sos kutusu</li>
  <li>Malzeme maliyeti</li>
</ul>

<h2 id="ornek">Örnek hesap: aynı sipariş, iki kanal</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kalem</th><th>Platform</th><th>Kendi kanalınız</th></tr></thead>
  <tbody>
    <tr><td>Sipariş tutarı</td><td>500 TL</td><td>500 TL</td></tr>
    <tr><td>Komisyon (örnek: %20)</td><td>−100 TL</td><td>0 TL</td></tr>
    <tr><td>Taşıma</td><td>−45 TL</td><td>−70 TL</td></tr>
    <tr><td>Kampanya payı</td><td>−25 TL</td><td>0 TL</td></tr>
    <tr><td>Ambalaj</td><td>−15 TL</td><td>−15 TL</td></tr>
    <tr><td>Malzeme</td><td>−150 TL</td><td>−150 TL</td></tr>
    <tr><td><strong>Kalan</strong></td><td><strong>165 TL</strong></td><td><strong>265 TL</strong></td></tr>
  </tbody>
</table></div>
<p class="qb-note">Rakamlar yöntemi göstermek içindir; KDV etkisi sadelik için dışarıda bırakılmıştır. Kendi sözleşmenizdeki oranları ve mali müşavirinizin vergi hesabını kullanın.</p>
<p>Tablodan "platformu bırakın" sonucu çıkmaz. Platform size hiç tanımadığınız müşteriyi getirir, kendi kanalınız ise tanıdığınız müşteriyi. Hata, ikisini aynı fiyat ve aynı menüyle yönetmektir.</p>

<h2 id="genelge">2026/1 sayılı genelge restorana ne sağlıyor?</h2>
<p>Ticaret Bakanlığı'nın Mart 2026 tarihli "Hizmet Bedellerinin Şeffaflığının Sağlanması Hakkında Genelge"si komisyona üst sınır getirmiyor, ama hesabı görünür kılıyor:</p>
<ul>
  <li><strong>Kalem kalem gösterim.</strong> Siparişten kesilen bütün bedeller satıcı panelinizde ayrıntılı gösterilmelidir. Bu madde için uyum süresi 1 Nisan 2026'da doldu.</li>
  <li><strong>Asli hizmete ek ücret yok.</strong> Siparişin alınması, iletilmesi ve ödeme altyapısı gibi hizmetler için ayrıca bedel tahsil edilemez.</li>
  <li><strong>Zorla kampanya yok.</strong> Ek hizmet, kampanya ve reklama katılmaya zorlanamazsınız; reddettiğiniz için yaptırım uygulanamaz, verdiğiniz onayı geri alabilirsiniz.</li>
</ul>

<h3 id="kampanyali">Kampanyalı siparişte komisyon hangi tutardan alınır?</h3>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Durum (500 TL ürün, %20 örnek oran)</th><th>Müşteri öder</th><th>Komisyon matrahı</th><th>Komisyon</th></tr></thead>
  <tbody>
    <tr><td>Kampanya yok</td><td>500 TL</td><td>500 TL</td><td>100 TL</td></tr>
    <tr><td>100 TL indirimi yalnız restoran yapıyor</td><td>400 TL</td><td>400 TL</td><td>80 TL</td></tr>
    <tr><td>60 TL restoran, 40 TL platform</td><td>400 TL</td><td>440 TL</td><td>88 TL</td></tr>
  </tbody>
</table></div>
<p>Panelinizdeki bir kampanyalı siparişi açıp matrahı bu tabloyla karşılaştırın. Fark varsa panel ekran görüntüsüyle itiraz edin.</p>

<h2 id="fiyat">Platform fiyatını nasıl belirlersiniz?</h2>
<p>Hedeflediğiniz kalan tutardan geriye doğru gidin:</p>
<p><strong>Fiyat = (Malzeme + Ambalaj + Taşıma + Hedef kalan) ÷ (1 − Komisyon oranı)</strong></p>
<p>Malzeme 150, ambalaj 15, taşıma 45 ve hedef kalan 200 TL ise: 410 ÷ 0,80 = 512,50 TL. Sözleşmenizde fiyat eşitliği şartı olup olmadığını kontrol etmeden iki kanalda farklı fiyat uygulamayın.</p>

<h2 id="hangi-urun">Pakete uygun olmayan ürünü çıkarın</h2>
<p>Yolda bozulan ya da kalan tutarı ekside olan ürünü platform menüsünden çıkarmak, indirim yapmaktan daha hızlı sonuç verir. Kısa ve kârlı bir paket menüsü hazırlayın; sepeti büyütmek için <a href="@/blog/kombo-menu/">kombo menü</a> kullanın.</p>

<h2 id="kendi-kanal">Kendi kanalınızı kurmak</h2>
<ol>
  <li>Paketin içine menünüze giden karekodlu bir kart koyun.</li>
  <li>Instagram profilinize ve Google İşletme Profili'nize menü bağlantısını ekleyin.</li>
  <li>Sipariş formunu kısaltın: ad, telefon, adres, ödeme tercihi.</li>
  <li>Teslimat bölgesini ve en az tutarı baştan yazın.</li>
</ol>
<p>Ayrıntılı kurulum <a href="@/blog/whatsapp-paket-siparis/">WhatsApp ile paket sipariş rehberinde</a>.</p>

<div class="qb-cta-inline">
  <p><strong>Aynı menüden hem masaya hem pakete satış yapın.</strong> Pro paketinin içeriğine bakın.</p>
  <a class="qb-btn" href="@/paketler/">Paketleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Yemek platformlarının komisyon oranı ne kadar?", a: "Oran platforma, sözleşmeye, taşıma modeline ve seçtiğiniz ek hizmetlere göre değişir. Haberlerdeki oranlar yerine kendi satıcı panelinizdeki kalem dökümünü esas alın." },
      { q: "Komisyona yasal üst sınır var mı?", a: "2026/1 sayılı genelge üst sınır getirmez. Bedellerin kalem kalem gösterilmesini, asli hizmet için ek ücret alınmamasını ve kampanyaya katılımın gönüllü olmasını düzenler." },
      { q: "Kampanyaya katılmazsam ceza alır mıyım?", a: "Genelgeye göre ek hizmet, kampanya, indirim ve reklam taleplerini reddeden satıcılara yaptırım uygulanamaz." },
      { q: "Paket serviste ambalaj maliyeti nasıl hesaba katılır?", a: "Her sipariş için kap, poşet, peçete ve çatal-bıçak maliyetini toplayıp sipariş başına bir tutar belirleyin ve ürün reçetesine ayrı kalem olarak ekleyin." },
      { q: "Kendi kanalımdan sipariş almak platformdan kârlı mı?", a: "Komisyon ödemezsiniz ama kurye, müşteri kazanma ve sipariş takibi size kalır. Sipariş başına taşıma maliyetinizi hesaplamadan karar vermeyin." }
    ],
    sources: [
      { label: "Ticaret Bakanlığı 2026/1 sayılı Genelge (tam metin, Alomaliye)", url: "https://www.alomaliye.com/2026/03/13/ticaret-bakanligindan-yemek-siparis-platformlarina-seffaflik-genelgesi/" },
      { label: "Mevzuat Bilgi Sistemi — 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun", url: "https://www.mevzuat.gov.tr/" }
    ],
    related: ["whatsapp-paket-siparis", "food-cost-orani-kac-olmali", "kombo-menu"],
    products: [
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "masa-devir-hizi-hesaplama",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 7,
    title: "Masa Devir Hızı Nasıl Hesaplanır, Misafiri Acele Ettirmeden Nasıl Artırılır?",
    seoTitle: "Masa Devir Hızı Hesaplama ve Artırma Yolları",
    description:
      "Masa devir hızı formülü, koltuk başına saatlik ciro ve oturma süresini kısaltan servis adımları. Misafiri kaldırmadan boşa geçen dakikaları bulma yöntemi.",
    excerpt:
      "Masa devrini artırmanın yolu misafiri kaldırmak değil, misafirin beklediği dakikaları silmektir. Önce o dakikaları ölçün.",
    cover: "masa-devir-hizi-hesaplama",
    coverAlt: "Masa çevresinde dönen ok ve kronometre gösteren illüstrasyon",
    answer:
      "Masa devir hızı, bir dönemde kapatılan adisyon sayısının masa sayısına bölünmesidir: 20 masada 48 adisyon kapandıysa devir hızı 2,4'tür. Hızı artırmak için misafirin oturma süresini değil, sipariş vermek, hesap istemek ve ödemek için beklediği süreyi kısaltın.",
    body: `
<h2 id="formul">Formül ve örnek</h2>
<p><strong>Masa devir hızı = Kapatılan adisyon sayısı ÷ Masa sayısı</strong></p>
<p>Cumartesi akşamı 20 masada 48 adisyon kapandıysa devir hızınız 48 ÷ 20 = 2,4'tür. Bütün gün için tek sayı hesaplamak sizi yanıltır; öğle, ikindi ve akşamı ayrı ayrı ölçün. Boş geçen saat 15.00–17.00 arası, dolu geçen 20.00'deki kuyruğu gizler.</p>

<h2 id="koltuk">Tek başına devir hızı yeterli değil</h2>
<p>İki kişilik masada dört kişinin yemek yemesi ile dört kişilik masada tek kişinin kahve içmesi aynı devir sayılır. Bu yüzden ikinci bir ölçü kullanın:</p>
<p><strong>Koltuk başına saatlik ciro = Ciro ÷ (Koltuk sayısı × Açık saat)</strong></p>
<p>70 koltuklu, 10 saat açık bir mekân 60.000 TL ciro yaptıysa: 60.000 ÷ 700 ≈ 86 TL. Devir artarken bu sayı artmıyorsa masaları daha hızlı ama daha düşük hesapla dolduruyorsunuz demektir.</p>

<h2 id="nerede">Süre nerede kayboluyor?</h2>
<p>Bir akşam, beş masayı seçip şu altı anı saatle not edin. Ekipte bir kişinin işi yalnızca bu olsun.</p>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Aralık</th><th>Kim bekletiyor?</th><th>Kısaltma yolu</th></tr></thead>
  <tbody>
    <tr><td>Oturma → menüyü görme</td><td>Salon</td><td>Masada karekod, hazır basılı menü</td></tr>
    <tr><td>Menüyü görme → sipariş</td><td>Menü</td><td>Daha kısa kategori, net açıklama, önerilen ürün</td></tr>
    <tr><td>Sipariş → ilk servis</td><td>Mutfak</td><td>Önce hazır çıkan ürünleri göndermek</td></tr>
    <tr><td>Son lokma → tabağın kalkması</td><td>Salon</td><td>Bölge sorumlusu</td></tr>
    <tr><td>Hesap isteği → hesabın gelmesi</td><td>Salon</td><td>Hesap çağrısının ekrana düşmesi</td></tr>
    <tr><td>Hesap → masanın temizlenmesi</td><td>Salon</td><td>Temizlik tepsisi hazır, masa sırası belli</td></tr>
  </tbody>
</table></div>
<p>Misafirin yemek yediği ve sohbet ettiği süre bu listede yok. O süreye dokunmayın; yorumlarda "bizi kaldırdılar" cümlesinin karşılığı bir masa devrinden pahalıdır.</p>

<h2 id="hesap">10 dakikanın değeri</h2>
<p>Öğle servisiniz 12.00–15.00 arasıysa 180 dakikanız var. Ortalama oturma 60 dakika ise bir masa en fazla 180 ÷ 60 = 3 kez döner. Bekleme kaynaklı 10 dakikayı silerseniz 180 ÷ 50 = 3,6 olur. Bu teorik tavandır; kapıda bekleyen misafir yoksa kısalan süre ciroya dönüşmez, yalnızca masa boş kalır. Devir hızı, <strong>talebin kapasiteyi aştığı saatlerde</strong> anlamlıdır.</p>

<h2 id="yontemler">Misafiri acele ettirmeden artırmanın yolları</h2>
<ol>
  <li><strong>Hesabı istetmeyin, kolay istetin.</strong> Misafirin garsonla göz göze gelmeye çalıştığı dakikalar tamamen kayıptır. Hesap isteğini masadan iletmek bu süreyi görünür yapar.</li>
  <li><strong>Menüyü kısaltın.</strong> Kararsız masa, geç sipariş veren masadır. Satmayan ürünleri çıkarmak hem mutfağı hem kararı hızlandırır.</li>
  <li><strong>Masa karmasını düzeltin.</strong> Çift gelen misafir çoksa dörtlü masaları ikiye bölünebilir kullanın.</li>
  <li><strong>Rezervasyon aralığını yazın.</strong> "Masanız 19.00–21.00 arası sizin" cümlesi baştan söylendiğinde sorun olmaz.</li>
  <li><strong>Tatlı ve kahveyi bekleme alanına taşıyın.</strong> Yeriniz varsa kısa bir koltuk alanı ana masayı boşaltır.</li>
</ol>

<h2 id="dijital">Dijital araç hangi dakikayı kısaltır?</h2>
<p>QR Menu Official'ın Pro paketindeki <a href="@/moduller/servis-paneli/">Servis Paneli</a>, masadan gelen garson çağrısı, hesap talebi ve siparişi masa numarasıyla tek ekranda gösterir. Yani tablodaki menü, sipariş ve hesap aralıklarına dokunur; mutfağın pişirme süresini kısaltmaz. Az personelli vardiyada görev dağılımı için <a href="@/blog/garson-eksikligi-az-personelle-servis/">az personelle servis rehberine</a> bakın.</p>

<div class="qb-cta-inline">
  <p><strong>Hesap isteği ekibin ekranına nasıl düşüyor?</strong> Servis panelini inceleyin.</p>
  <a class="qb-btn" href="@/moduller/servis-paneli/">Servis Panelini İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Masa devir hızı kaç olmalı?", a: "Tek bir doğru sayı yoktur; hızlı servis, kafe ve fine dining için çok farklıdır. Kendi mekânınızın aynı gün ve saat dilimindeki geçmiş değerleriyle karşılaştırın." },
      { q: "Masa devir hızı ile doluluk oranı aynı şey mi?", a: "Hayır. Doluluk, belirli bir andaki dolu koltuk oranıdır. Devir hızı, bir dönemde masanın kaç kez yeni misafir aldığını gösterir." },
      { q: "Misafiri kaldırmadan devir nasıl artar?", a: "Bekleme sürelerini kısaltarak: menüye hızlı ulaşma, net ve kısa menü, hesabın gecikmeden gelmesi ve masanın hızlı temizlenmesi." },
      { q: "Kafede laptopla uzun oturanlar için ne yapılabilir?", a: "Yoğun saatler için ayrı masa bölgesi belirlemek ve kuralı kapıda ya da menüde önceden yazmak, masada uyarmaktan daha az sorun çıkarır." },
      { q: "QR sipariş masa devrini artırır mı?", a: "Sipariş ve hesap isteme bekleyişini kısaltabilir. Mutfak süresi ya da talep azlığı darboğazsa etkisi sınırlı kalır; önce süreleri ölçün." }
    ],
    sources: [
      { label: "QR Menu Official — Servis Paneli modül sayfası", url: "https://qrmenuofficial.com/moduller/servis-paneli/" }
    ],
    related: ["garson-eksikligi-az-personelle-servis", "restoran-cirosu-artirma", "garson-cagirma-sistemi"],
    products: [
      { label: "Servis Paneli modülü", path: "moduller/servis-paneli/" },
      { label: "QR Masa modülü", path: "moduller/qr-masa/" }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "food-cost-orani-kac-olmali",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 8,
    title: "Food Cost Oranı Kaç Olmalı? Teorik ve Gerçek Maliyet Farkını Bulmak",
    seoTitle: "Food Cost Oranı Kaç Olmalı? Teorik ve Gerçek Fark",
    description:
      "Restoranda food cost oranı neden tek bir sayı değildir? Teorik ve gerçek yiyecek maliyetini hesaplama, aradaki farkın nedenleri ve örnek aylık tablo.",
    excerpt:
      "Reçeteniz yüzde 28 diyor, ay sonu yüzde 31 çıkıyor. O üç puan nereye gitti? Farkı bulmanın yöntemi, ideal oranı aramaktan daha çok para kazandırır.",
    cover: "food-cost-orani-kac-olmali",
    coverAlt: "İki yüzde göstergesi ve aralarındaki farkı gösteren illüstrasyon",
    answer:
      "Food cost için herkese uyan tek bir oran yoktur; doğru oran kira, personel ve servis modelinize bağlıdır. Asıl izlenmesi gereken, reçeteye göre çıkması gereken teorik oran ile stok sayımından bulunan gerçek oran arasındaki farktır. Fark büyüyorsa fire, porsiyon taşması, kayıtsız tüketim ya da hatalı giriş vardır.",
    body: `
<h2 id="tek-oran">Neden "ideal oran" sorusu yanıltır?</h2>
<p>Yüzde 25 ile övünen bir işletme zarar edebilir, yüzde 38 ile çalışan bir et lokantası iyi kazanabilir. Oran, tabağın fiyatına da bağlıdır: 100 TL'lik üründe 25 TL maliyet yüzde 25'tir ve 75 TL bırakır; 400 TL'lik üründe 140 TL maliyet yüzde 35'tir ama 260 TL bırakır. Kirayı yüzdeyle değil, kalan TL ile ödersiniz.</p>
<p>Bu yüzden oranı iki yerde kullanın: aynı kategorideki ürünleri birbiriyle kıyaslarken ve işletmenizin kendi geçmişiyle kıyaslarken.</p>

<h2 id="iki-oran">Teorik ve gerçek food cost</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th></th><th>Teorik</th><th>Gerçek</th></tr></thead>
  <tbody>
    <tr><td>Kaynak</td><td>Reçeteler ve satış adetleri</td><td>Stok sayımı ve alış faturaları</td></tr>
    <tr><td>Formül</td><td>Σ (satılan adet × reçete maliyeti) ÷ net satış</td><td>(Açılış stoku + alışlar − kapanış stoku) ÷ net satış</td></tr>
    <tr><td>Ne söyler?</td><td>Her şey reçeteye uygun gitseydi</td><td>Gerçekte ne oldu</td></tr>
  </tbody>
</table></div>
<p>Reçete maliyetini henüz çıkarmadıysanız önce <a href="@/blog/recete-maliyeti-hesaplama/">reçete maliyeti hesaplama rehberinden</a> başlayın; teorik oran o olmadan hesaplanamaz.</p>

<h2 id="ornek">Örnek ay</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Kalem</th><th>Tutar</th></tr></thead>
  <tbody>
    <tr><td>Net satış (KDV hariç)</td><td>700.000 TL</td></tr>
    <tr><td>Açılış stoku</td><td>80.000 TL</td></tr>
    <tr><td>Ay içindeki alışlar</td><td>210.000 TL</td></tr>
    <tr><td>Kapanış stoku</td><td>70.000 TL</td></tr>
    <tr><td>Gerçek tüketim (80 + 210 − 70)</td><td>220.000 TL → %31,4</td></tr>
    <tr><td>Reçeteye göre tüketim</td><td>196.000 TL → %28,0</td></tr>
    <tr><td><strong>Açıklanamayan fark</strong></td><td><strong>24.000 TL → 3,4 puan</strong></td></tr>
  </tbody>
</table></div>
<p class="qb-note">Rakamlar yöntemi göstermek içindir, sektör ortalaması değildir.</p>
<p>24.000 TL, yeni müşteri bulmadan geri kazanılabilecek paradır. Fiyat artırmadan önce bu farkı kapatmaya çalışın.</p>

<h2 id="nedenler">Farkın altı olağan şüphelisi</h2>
<ol>
  <li><strong>Porsiyon taşması.</strong> Reçete 150 g, tabak 180 g. Tartı kullanılmayan her istasyonda olur.</li>
  <li><strong>Kaydedilmeyen fire.</strong> Bozulan, yanan, iade gelen ürün yazılmıyor.</li>
  <li><strong>Personel yemeği ve ikram.</strong> Normaldir ama ayrı satırda durmalıdır.</li>
  <li><strong>Eski alış fiyatı.</strong> Reçetedeki fiyat üç ay önceki faturadan kalmıştır; teorik oran olduğundan düşük görünür.</li>
  <li><strong>Sayım hatası.</strong> Kapanış stoku eksik sayıldıysa gerçek oran şişer.</li>
  <li><strong>Kasaya girmeyen satış.</strong> En rahatsız edici olasılık; diğer beşini elemeden kimseyi suçlamayın.</li>
</ol>

<h2 id="daraltma">Farkı hızla daraltma yöntemi</h2>
<p>Bütün depoyu saymak yerine en pahalı on malzemeyi haftalık sayın. Genellikle et, tavuk, peynir, kahve ve yağ toplam maliyetin büyük kısmını oluşturur. Her biri için şu üç sayıyı yan yana yazın: reçeteye göre harcanması gereken, gerçekten harcanan, fark. Farkı en yüksek malzemeyi kullanan üç ürünün porsiyonunu bir gün boyunca tartın. Sorun çoğunlukla o üç üründen birinde çıkar.</p>

<h2 id="karar">Oran yükseldiğinde ne yapmalı?</h2>
<ul>
  <li>Teorik ve gerçek <strong>birlikte</strong> yükseldiyse: alış fiyatları artmıştır. Çözüm fiyat, porsiyon ya da tedarikçi.</li>
  <li>Yalnızca gerçek yükseldiyse: operasyon sorunu vardır. Fiyat artırmak sorunu gizler.</li>
  <li>Oran sabit ama kâr düştüyse: satış karması ucuz ürünlere kaymıştır. <a href="@/blog/menu-muhendisligi-nedir/">Menü mühendisliği</a> burada işe yarar.</li>
</ul>

<h2 id="qr-menu-official">QR Menu Official neyi hesaplar?</h2>
<p>Plus paketindeki <a href="@/moduller/menu-muhendisligi/">Maliyet ve Reçete</a> ekranı, girdiğiniz malzeme fiyatı ve reçetelerden ürün maliyetini, yani teorik tarafı hesaplar. Depo sayımı ve fatura takibi yapmaz; gerçek tüketimi kendi sayımınızdan bulursunuz.</p>

<div class="qb-cta-inline">
  <p><strong>Ürünlerinizin maliyetini ve satışını aynı tabloda görün.</strong> Menü Mühendisliği modülünü inceleyin.</p>
  <a class="qb-btn" href="@/moduller/menu-muhendisligi/">Modülü İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "İdeal food cost oranı yüzde kaçtır?", a: "Tek bir doğru oran yoktur. Kira, personel, servis modeli ve ürün tipine göre değişir. Kendi teorik oranınızı hesaplayıp gerçek oranla aradaki farkı izlemek daha yararlıdır." },
      { q: "Teorik ve gerçek food cost farkı ne kadar olabilir?", a: "Sıfır olması beklenmez, çünkü hazırlık kaybı ve ikram her mutfakta vardır. Önemli olan farkın aydan aya büyüyüp büyümediği ve nedenini açıklayabilmenizdir." },
      { q: "Food cost KDV dahil fiyattan mı hesaplanır?", a: "Hayır. Hem maliyette hem satışta vergisiz tutar kullanın; aksi halde oran olduğundan düşük görünür." },
      { q: "Stok sayımı ne sıklıkla yapılmalı?", a: "Tam sayım için aylık düzen yaygındır. En pahalı malzemeleri haftalık saymak, sorunu ay sonunu beklemeden görmenizi sağlar." },
      { q: "İçecek maliyeti yiyecekle birlikte mi hesaplanmalı?", a: "Ayrı tutmak daha açıklayıcıdır. İçecek ve yiyecek oranları çok farklı olduğu için birleştirilen tek oran, satış karması değişince yanıltır." }
    ],
    sources: [
      { label: "QR Menu Official — Menü Mühendisliği modül sayfası", url: "https://qrmenuofficial.com/moduller/menu-muhendisligi/" }
    ],
    related: ["recete-maliyeti-hesaplama", "restoranda-fire-azaltma", "restoran-basabas-noktasi-hesaplama"],
    products: [
      { label: "Menü Mühendisliği (maliyet ve reçete)", path: "moduller/menu-muhendisligi/" },
      { label: "Paketler ve fiyatlar", path: "paketler/" }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "restoran-basabas-noktasi-hesaplama",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 7,
    title: "Restoran Başabaş Noktası Hesaplama: Günde Kaç Misafir Gerekir?",
    seoTitle: "Restoran Başabaş Noktası Hesaplama: Formül ve Örnek",
    description:
      "Restoran ve kafede başabaş noktası nasıl hesaplanır? Sabit ve değişken gider ayrımı, katkı payı formülü ve günlük misafir hedefi için adım adım örnek.",
    excerpt:
      "'Bu ay iyiydi' bir his, başabaş noktası bir sayıdır. Kapıyı açmanın günlük bedelini misafir sayısına çevirin.",
    cover: "restoran-basabas-noktasi-hesaplama",
    coverAlt: "Gider ve ciro çizgilerinin kesiştiği noktayı gösteren grafik illüstrasyonu",
    answer:
      "Başabaş noktası, cironun bütün giderleri tam olarak karşıladığı seviyedir. Formülü: aylık sabit gider ÷ katkı payı oranı. Sabit gider 300.000 TL ve değişken gider oranı %45 ise katkı payı %55, başabaş cirosu yaklaşık 545.000 TL olur. Bu tutarı kişi başı ortalama hesaba ve açık gün sayısına bölünce günlük misafir hedefiniz çıkar.",
    body: `
<h2 id="ayrim">Önce giderleri ikiye ayırın</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Sabit gider</th><th>Değişken gider</th></tr></thead>
  <tbody>
    <tr><td>Kira ve aidat</td><td>Yiyecek ve içecek malzemesi</td></tr>
    <tr><td>Kadrolu personel ve SGK</td><td>Paket ambalajı</td></tr>
    <tr><td>Muhasebe, yazılım, internet</td><td>Platform komisyonu, kurye</td></tr>
    <tr><td>Sigorta, amortisman, kredi faizi</td><td>Kart ve yemek kartı komisyonu</td></tr>
    <tr><td>Elektriğin açık olmakla gelen kısmı</td><td>Yoğunluğa göre çağrılan ekstra personel</td></tr>
  </tbody>
</table></div>
<p>Ölçüt basit: o gün hiç misafir gelmese de ödeyecek misiniz? Cevap evetse sabittir. Kendi emeğinize de bir maaş yazın; yazmazsanız hesap işletmenin değil sizin zararınızı gizler.</p>

<h2 id="formul">Formül</h2>
<p><strong>Katkı payı oranı = 1 − (Değişken gider ÷ Net ciro)</strong></p>
<p><strong>Başabaş cirosu = Aylık sabit gider ÷ Katkı payı oranı</strong></p>

<h2 id="ornek">Adım adım örnek</h2>
<ol>
  <li>Aylık sabit gider: 300.000 TL</li>
  <li>Geçen ay net ciro 600.000 TL, değişken gider 270.000 TL. Değişken oran: 270.000 ÷ 600.000 = %45. Katkı payı: %55.</li>
  <li>Başabaş cirosu: 300.000 ÷ 0,55 ≈ 545.455 TL.</li>
  <li>Kişi başı ortalama hesap (KDV hariç) 300 TL ise: 545.455 ÷ 300 ≈ 1.819 misafir.</li>
  <li>Ayda 26 gün açıksanız: 1.819 ÷ 26 ≈ günde 70 misafir.</li>
</ol>
<p class="qb-note">Rakamlar hesap örneğidir. Kendi giderlerinizi ve KDV hariç cironuzu kullanın.</p>
<p>Şimdi "bugün 55 misafir geldi" cümlesi bir anlam taşıyor: işletme o gün kapıyı açtığı için para kaybetti.</p>

<h2 id="hedef-kar">Hedef kâr eklemek</h2>
<p>Yalnızca başabaşı değil, istediğiniz kârı da ekleyebilirsiniz. Ayda 100.000 TL kâr için: (300.000 + 100.000) ÷ 0,55 ≈ 727.273 TL ciro. Günlük karşılığı yaklaşık 94 misafirdir. Kişi başı hesabı 300 TL'den 330 TL'ye çıkarabilirseniz aynı hedef 85 misafire iner.</p>

<h2 id="duyarlilik">Hangi kolu çekmek daha etkili?</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Değişiklik</th><th>Yeni başabaş</th><th>Günlük misafir</th></tr></thead>
  <tbody>
    <tr><td>Başlangıç</td><td>545.455 TL</td><td>70</td></tr>
    <tr><td>Sabit gider 30.000 TL azalır</td><td>490.909 TL</td><td>63</td></tr>
    <tr><td>Değişken oran %45'ten %42'ye iner</td><td>517.241 TL</td><td>67</td></tr>
    <tr><td>Kişi başı hesap 300'den 330 TL'ye çıkar</td><td>545.455 TL</td><td>64</td></tr>
  </tbody>
</table></div>
<p>Kira pazarlığı kadar etkili bir kol genellikle göz ardı edilir: kişi başı hesap. Misafir sayısı aynı kalırken bir içecek ya da tatlı eklenmesi hedefi düşürür. Zorlamadan yapma yolları için <a href="@/blog/restoranda-ek-satis/">ek satış rehberine</a> bakın.</p>

<h2 id="gunluk">Hesabı günlük kullanıma çevirin</h2>
<ul>
  <li>Başabaş misafir sayısını vardiya panosuna yazın.</li>
  <li>Haftanın günlerini ayrı hedefleyin; pazartesi ile cumartesi aynı olamaz.</li>
  <li>Sabit giderde değişiklik olduğunda (kira artışı, yeni personel) aynı gün yeniden hesaplayın.</li>
  <li>Yeni bir harcamayı misafire çevirin: ayda 5.500 TL'lik bir gider, %55 katkı payıyla 10.000 TL ek ciro, yani 300 TL'den ayda 34 misafir demektir. Kendi yazılım giderinizi de böyle sorgulayın.</li>
</ul>

<h2 id="hatalar">Sık yapılan hatalar</h2>
<ul>
  <li>KDV dahil ciroyla hesap yapmak.</li>
  <li>Kart ve yemek kartı komisyonunu unutmak.</li>
  <li>Yıllık ödemeleri (sigorta, bakım, tabela vergisi) aya bölmemek.</li>
  <li>Sezonluk işletmede yaz ayının sonucunu bütün yıla yaymak.</li>
</ul>

<div class="qb-cta-inline">
  <p><strong>Menü programının bedelini de hesaba katın.</strong> Paket fiyatlarını açıkça görün.</p>
  <a class="qb-btn" href="@/paketler/">Paketleri İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Başabaş noktası nedir?", a: "Cironun sabit ve değişken giderleri tam karşıladığı, kârın ve zararın sıfır olduğu seviyedir. Aylık sabit giderin katkı payı oranına bölünmesiyle bulunur." },
      { q: "Personel gideri sabit mi değişken mi?", a: "Kadrolu personel genellikle sabit sayılır. Yoğun güne göre çağrılan ekstra personel ve saatlik çalışanlar değişken gider olarak yazılabilir." },
      { q: "Yeni açılacak kafe için nasıl hesaplanır?", a: "Gerçek satış olmadığı için değişken oranı reçetelerden, kişi başı hesabı menü fiyatlarından tahmin edin. İlk iki ayın sonunda gerçek rakamlarla yeniden hesaplayın." },
      { q: "Başabaş noktası ne sıklıkla güncellenmeli?", a: "Kira, personel ya da malzeme maliyeti değiştiğinde. Değişiklik olmasa da üç ayda bir kontrol etmek yararlıdır." },
      { q: "Paket sipariş başabaş hesabına nasıl girer?", a: "Komisyon, kurye ve ambalaj nedeniyle katkı payı salondan farklıdır. Paket cirosunu ayrı katkı payıyla hesaplayıp iki sonucu birleştirin." }
    ],
    sources: [
      { label: "QR Menu Official — Paketler ve fiyatlar", url: "https://qrmenuofficial.com/paketler/" }
    ],
    related: ["food-cost-orani-kac-olmali", "restoran-cirosu-artirma", "kafe-acmak-icin-gerekli-belgeler"],
    products: [
      { label: "Paketler ve fiyatlar", path: "paketler/" },
      { label: "Menü Mühendisliği (maliyet ve reçete)", path: "moduller/menu-muhendisligi/" }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "restoranda-fire-azaltma",
    category: "karlilik",
    date: "2026-12-24",
    readMin: 7,
    title: "Restoranda Fire Nasıl Azaltılır? Stok, Porsiyon ve Menüyle 9 Adım",
    seoTitle: "Restoranda Fire Azaltma: Stok ve Porsiyon Rehberi",
    description:
      "Mutfakta fire ve israf nasıl azalır? Fire defteri, sipariş seviyesi formülü, ilk giren ilk çıkar düzeni, porsiyon kontrolü ve menüyle eritme yöntemleri.",
    excerpt:
      "Çöpe giden ürünün parasını bir kez değil üç kez ödersiniz: alırken, hazırlarken ve yerine yenisini alırken. Dokuz adımla azaltın.",
    cover: "restoranda-fire-azaltma",
    coverAlt: "Raf düzeni, etiketli kaplar ve azalan çubuk grafiği gösteren illüstrasyon",
    answer:
      "Restoranda fireyi azaltmanın ilk adımı onu ölçmektir: iki hafta boyunca atılan her ürünü nedeniyle birlikte yazın. Ardından en pahalı on malzeme için sipariş seviyesi belirleyin, ilk giren ilk çıkar düzenini etiketle uygulayın, porsiyonu tartıyla sabitleyin ve elde kalan malzemeyi günün menüsünde değerlendirin.",
    body: `
<h2 id="uc-tur">Üç farklı fire, üç farklı çözüm</h2>
<div class="qb-table-wrap"><table>
  <thead><tr><th>Tür</th><th>Örnek</th><th>Çözüm nerede?</th></tr></thead>
  <tbody>
    <tr><td>Hazırlık firesi</td><td>Kabuk, sap, sinir, kemik</td><td>Bıçak tekniği, ürün seçimi, yan kullanım</td></tr>
    <tr><td>Bozulma</td><td>Tarihi geçen, solan, çürüyen ürün</td><td>Sipariş miktarı, depo düzeni</td></tr>
    <tr><td>Tabak artığı</td><td>Misafirin bıraktığı garnitür, ekmek</td><td>Porsiyon ve menü</td></tr>
  </tbody>
</table></div>
<p>"Fireyi azaltalım" cümlesi hangi türden bahsettiğinizi söylemediği için sonuç vermez. Önce ölçün.</p>

<h2 id="defter">1. İki haftalık fire defteri tutun</h2>
<p>Mutfağa bir kâğıt asın: tarih, ürün, miktar, neden, isim. İsim ceza için değil, soru sorabilmek içindir. İki hafta sonunda listeyi TL'ye çevirip büyükten küçüğe sıralayın; toplamın büyük kısmı birkaç üründen gelir.</p>

<h2 id="siparis">2. Sipariş seviyesini formülle belirleyin</h2>
<p><strong>Sipariş seviyesi = Günlük kullanım × Tedarik süresi + Güvenlik stoku</strong></p>
<p>Günde 8 kg domates kullanıyorsanız, tedarikçi iki günde getiriyorsa ve 4 kg güvenlik payı istiyorsanız: 8 × 2 + 4 = 20 kg. Stok 20 kg'a indiğinde sipariş verirsiniz. Hafta sonu ve tatil öncesi için ayrı kullanım değeri yazın.</p>

<h2 id="fifo">3. İlk giren ilk çıksın</h2>
<p>Yeni gelen ürün rafın önüne değil arkasına konur. Açılan ve hazırlanan her kaba iki bilgi yazılır: hazırlandığı gün ve son kullanım günü. Etiketsiz kap kullanılmaz; bu kural bir hafta içinde alışkanlığa dönüşür.</p>

<h2 id="porsiyon">4. Porsiyonu tartıyla sabitleyin</h2>
<p>150 g yerine 170 g konan köfte, 100 porsiyonda 2 kg fark demektir. Tartı, ölçülü kepçe ve fotoğraflı tabak kartı kullanın. Tabak artığını azaltmak için garnitürü küçültüp isteyene ek vermek çoğu zaman şikâyet yaratmaz.</p>

<h2 id="ortak">5. Malzemeyi ortaklaştırın</h2>
<p>Yalnızca bir üründe kullanılan malzemeler bozulmaya en yakın olanlardır. Menüdeki her malzemenin yanına kaç üründe kullanıldığını yazın. Tek üründe geçen ve az satan malzeme varsa ya ürünü çıkarın ya da malzemeyi ikinci bir üründe kullanın.</p>

<h2 id="menu">6. Menüyle eritin</h2>
<p>Elinizde fazla kalan malzemeyi personel yemeğine değil, vitrine taşıyın: günün çorbası, günün tatlısı, öğle menüsü. Yöntem için <a href="@/blog/gunun-menusu-hazirlama/">günün menüsü hazırlama rehberine</a> bakın. Dijital menüde önerilen ürünü değiştirmek yeni baskı gerektirmediği için bu karar aynı sabah verilebilir.</p>

<h2 id="hazirlik">7. Hazırlık miktarını güne bağlayın</h2>
<p>"Her sabah 40 porsiyon" yerine geçen dört haftanın aynı günündeki satış ortalamasını kullanın. Salı 22, cuma 45 satan bir ürün için tek hazırlık miktarı ya bozulma ya da erken bitme demektir.</p>

<h2 id="biten">8. Biten ürünü menüden kaldırın</h2>
<p>Biten ürünün siparişini almak, mutfağı aceleyle hazırlık yapmaya iter; fazla hazırlanan kısım ertesi güne kalır. Biten ürünü menüde kapatmak hem bu baskıyı hem de misafirin hayal kırıklığını önler.</p>

<h2 id="degerlendir">9. Aylık tek sayıyla izleyin</h2>
<p><strong>Fire oranı = Atılan ürünün maliyeti ÷ Toplam malzeme alışı</strong></p>
<p>Oranı başka işletmelerle değil kendi geçen ayınızla karşılaştırın. Fire düştüğü halde maliyet düşmüyorsa sorun porsiyon ya da kayıttadır; ayrımı <a href="@/blog/food-cost-orani-kac-olmali/">teorik ve gerçek food cost farkı</a> yazısında anlattık.</p>

<h2 id="veri">Hangi veri işe yarar?</h2>
<p>Hangi ürünün gerçekten satıldığını bilmek, neyi az hazırlayacağınızı söyler. QR Menu Official'ın Plus paketindeki <a href="@/moduller/qr-analytics/">menü analitiği</a>, ürünlerin menüde ne kadar görüntülendiğini ve QR siparişlerdeki payını gösterir. Depo takibi ya da otomatik stok düşümü yapmaz; fire defterinin yerini almaz, onu yorumlamanıza yardım eder.</p>

<div class="qb-cta-inline">
  <p><strong>Çok bakılan ama az sipariş edilen ürünleri görün.</strong> Menü analitiğini inceleyin.</p>
  <a class="qb-btn" href="@/moduller/qr-analytics/">Modülü İnceleyin <span aria-hidden="true">→</span></a>
</div>
`,
    faq: [
      { q: "Restoranda fire oranı nasıl hesaplanır?", a: "Atılan ürünlerin maliyetini aynı dönemdeki toplam malzeme alışına bölün. İki haftalık fire defteri, ilk hesabı yapmak için yeterlidir." },
      { q: "Fire ile zayiat aynı şey mi?", a: "Günlük dilde aynı anlamda kullanılır. Muhasebe ve vergi açısından farklı sonuçları olabilir; kayıt ve belge için mali müşavirinize danışın." },
      { q: "En çok fire hangi üründen çıkar?", a: "İşletmeye göre değişir; taze sebze, ekmek, süt ürünleri ve önceden hazırlanan soslar sık karşılaşılanlardır. Kendi fire defteriniz genel listelerden daha doğrudur." },
      { q: "Artan malzemeyi ertesi gün kullanmak güvenli mi?", a: "Yalnızca doğru sıcaklıkta saklandıysa, etiketliyse ve süresi geçmediyse. Şüphe varsa atın; gıda güvenliği tasarruftan önce gelir." },
      { q: "Menüyü küçültmek fireyi azaltır mı?", a: "Tek üründe kullanılan malzemeler azaldığı için çoğunlukla evet. Kararı satış verisine göre verin, misafirin geliş nedeni olan ürünü çıkarmayın." }
    ],
    sources: [
      { label: "T.C. Tarım ve Orman Bakanlığı", url: "https://www.tarimorman.gov.tr/" },
      { label: "QR Menu Official — Menü Analitiği modül sayfası", url: "https://qrmenuofficial.com/moduller/qr-analytics/" }
    ],
    related: ["gunun-menusu-hazirlama", "food-cost-orani-kac-olmali", "recete-maliyeti-hesaplama"],
    products: [
      { label: "Menü Analitiği modülü", path: "moduller/qr-analytics/" },
      { label: "Restoran Menü modülü", path: "moduller/restoran-menu/" }
    ]
  }
];

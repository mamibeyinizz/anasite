/* Ticari niyetli SEO açılış sayfaları (blog şablonu + global header/footer).
   Çalıştır: node seo/landing-build.mjs
   Çıktı: <slug>/index.html + sitemap-landing.xml
   İçerik kuralı: CONTENT_STRATEGY.md §1 (ödeme yok, otomatik çeviri yok, paket sınırları). */
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { applyGlobal } from "../global/inject.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://qrmenuofficial.com";
const { lastmod } = createRequire(import.meta.url)("./lastmod.js"); // tarih yalnız içerik değişince ilerler
const CSSV = createHash("sha1").update(fs.readFileSync(path.join(root, "blog/blog.css"))).digest("hex").slice(0, 8);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const PAGES = [
  {
    slug: "qr-menu-olustur",
    title: "QR Menü Oluştur: 5 Adımda Kendi Menünüzü Yayınlayın",
    desc: "QR menü nasıl oluşturulur? Kategori ve ürünleri girin, tasarımı seçin, karekodu masalara koyun. Panelden yönetilen QR menü, Temel pakette aylık 749 TL.",
    h1: "QR menü oluşturma: menüden karekoda 5 adım",
    lead: "QR menü oluşturmak için kod bilmeniz gerekmez. Ürünleri panele girer, menünün görünümünü seçer ve size özel karekodu masalara yerleştirirsiniz. Fiyat değiştiğinde karekod aynı kalır.",
    answer: "QR menü oluşturmak için: 1) kategori ve ürünleri panele girin veya CSV ile aktarın, 2) fiyat, açıklama ve görselleri ekleyin, 3) menünün görünümünü seçin, 4) size özel karekodu indirin, 5) karekodu masa, kapı veya peçeteliğe yerleştirin. Menü misafirin telefonunda uygulama indirmeden açılır.",
    sections: [
      ["adimlar", "QR menü oluşturma adımları", `<ol>
<li><strong>Kategorileri açın.</strong> Çorbalar, ana yemekler, içecekler gibi misafirin aradığı sırayla kategori oluşturun.</li>
<li><strong>Ürünleri girin.</strong> Ad, fiyat ve kısa açıklama yeterlidir. Çok ürününüz varsa CSV ile toplu aktarabilirsiniz.</li>
<li><strong>Zenginleştirin.</strong> Fotoğraf, porsiyon ve ekstra seçenekleri, ürün rozetleri ve alerjen bilgisini ekleyin. Filtreler yalnızca girdiğiniz bilgiye dayanır; sistem içeriği kendiliğinden tahmin etmez.</li>
<li><strong>Karekodu alın.</strong> Menünüze özel adres karekoda dönüşür. Tek menü karekodu ya da her masa için ayrı karekod kullanabilirsiniz.</li>
<li><strong>Yayınlayın ve güncel tutun.</strong> Fiyat veya ürün değiştiğinde panelden düzeltirsiniz; basılı karekod değişmez.</li>
</ol>`],
      ["ne-gerekir", "Başlamak için neye ihtiyacınız var?", `<p>Mevcut menünüzün metni (Word, Excel veya basılı), ürün fotoğrafları ve karekodu yerleştireceğiniz yüzeyler. Fotoğraf zorunlu değildir; önce yalnızca metinle yayına çıkıp görselleri sonra ekleyebilirsiniz.</p>
<p>Menünün dosya olarak PDF yüklenmesi ile panelden yönetilen QR menü aynı şey değildir. PDF'te her değişiklikte dosyayı yeniden yüklersiniz ve misafir telefonda yakınlaştırarak okur. Farkın ayrıntısı için <a href="../blog/pdf-menu-mu-dijital-menu-mu/">PDF menü mü, dijital menü mü?</a> yazısına bakın.</p>`],
      ["maliyet", "QR menü oluşturmanın maliyeti nedir?", `<p>QR Menu Official'da paketler abonelik olarak sunulur: <strong>Temel aylık 749 TL</strong> (yıllık 7.490 TL), <strong>Pro aylık 1.490 TL</strong> (yıllık 14.900 TL), <strong>Plus aylık 2.990 TL</strong> (yıllık 29.900 TL). Hangi pakette neyin olduğunu <a href="../paketler/">paketler sayfasında</a> görebilirsiniz; güncel fiyat orada geçerlidir.</p>
<p>Ücretsiz araçların sınırları için <a href="../blog/ucretsiz-qr-menu/">ücretsiz QR menü</a> yazısını okuyun.</p>`],
    ],
    faq: [
      ["QR menü oluşturmak ne kadar sürer?", "Süre ürün sayısına bağlıdır. Ürünleri CSV ile aktarırsanız menü iskeleti hızlı kurulur; fotoğraf ve açıklamaları sonradan ekleyebilirsiniz."],
      ["Misafirin uygulama indirmesi gerekir mi?", "Hayır. Karekod telefon kamerasıyla okutulur ve menü tarayıcıda açılır."],
      ["Menüyü sonradan değiştirebilir miyim?", "Evet. Fiyat, ürün ve kategori değişikliklerini panelden yaparsınız; karekodu yeniden basmanız gerekmez."],
      ["Menü birden fazla dilde sunulabilir mi?", "Evet. Dil içerikleri elle ya da CSV ile girilir; sistem kendiliğinden otomatik çeviri yapmaz."],
      ["QR menü ödeme alır mı?", "Hayır. Sistem online ödeme almaz. Pro paketten itibaren sipariş ve hesap talebi servis paneline düşer; ödemeyi işletmeniz kendi yöntemiyle alır."],
    ],
  },
  {
    slug: "restoran-icin-qr-menu",
    title: "Restoran İçin QR Menü Sistemi | QR Menu Official",
    desc: "Restoranınız için QR menü: panelden fiyat güncelleme, masa bazlı karekod, garson çağrısı, hesap talebi ve servis paneli. Temel paket aylık 749 TL.",
    h1: "Restoran için QR menü sistemi",
    lead: "Restoranda menü yalnızca bir liste değildir: fiyat sık değişir, misafir soru sorar, garson çağrısı ve hesap talebi kaçabilir. QR menü bu akışı tek panelde toplar.",
    answer: "Restoran için QR menü; misafirin masadaki karekodu okutup menüyü telefonunda açtığı, işletmenin ise fiyat ve ürünleri panelden anında güncellediği sistemdir. Pro paketten itibaren masadan sipariş, garson çağrısı ve hesap talebi servis paneline düşer.",
    sections: [
      ["neden", "Restoranda QR menü neden işe yarar?", `<ul>
<li><strong>Fiyat güncellemesi baskı beklemez.</strong> Zam ya da kampanya panelden birkaç dakikada menüye yansır.</li>
<li><strong>Misafir aradığını bulur.</strong> Kategori, arama ve filtrelerle menüde gezinmek kolaylaşır; alerjen ve diyet filtreleri girdiğiniz ürün bilgisine dayanır.</li>
<li><strong>Servis akışı düzenlenir.</strong> Pro pakette garson çağrısı ve hesap talebi servis paneline sesli uyarıyla düşer; talebin gözden kaçma ihtimali azalır.</li>
<li><strong>Yabancı misafir de okur.</strong> Çok dilli menü ile ürünler misafirin dilinde gösterilir (içerik elle veya CSV ile girilir).</li>
</ul>`],
      ["ozellikler", "Restoranlar için öne çıkan özellikler", `<p>Panelden ürün ve fiyat yönetimi, porsiyon ve ekstra seçenekleri, ürün rozetleri, kampanya ve kombo tanımı, masa bazlı karekod, garson çağrısı, hesap talebi, QR ile sipariş ve servis paneli. Ayrıntılar için <a href="../moduller/">çözümler</a> sayfasına bakın.</p>
<p>Plus pakette menü analitiği, yorum ve geri bildirim, maliyet ve reçete ile menü mühendisliği de yer alır. Menü mühendisliğinin ne olduğunu <a href="../blog/menu-muhendisligi-nedir/">bu rehberde</a> anlattık.</p>`],
      ["paket", "Hangi paket restoranım için uygun?", `<p>Yalnızca dijital menü istiyorsanız <strong>Temel</strong> (aylık 749 TL). Masadan sipariş, garson çağrısı ve servis paneli için <strong>Pro</strong> (aylık 1.490 TL). Veriye dayalı menü kararları için <strong>Plus</strong> (aylık 2.990 TL). Karşılaştırma <a href="../paketler/">paketler sayfasında</a>.</p>
<p>Sipariş akışını merak ediyorsanız <a href="../blog/qr-ile-masadan-siparis/">QR ile masadan sipariş</a> yazısını okuyun. Yasal tarafı için <a href="../blog/karekod-fiyat-listesi-yonetmeligi/">karekod fiyat listesi yönetmeliği</a> rehberine bakın.</p>`],
    ],
    faq: [
      ["Restoranım için QR menü zorunlu mu?", "Fiyat Etiketi Yönetmeliği'ndeki 2025 değişikliği masada fiyat listesinin karekodla gösterilmesine izin verir; tüketici isterse fiziksel olarak da gösterilmelidir. Güncel metni Resmî Gazete'den kontrol edin."],
      ["Masa bazlı karekod gerekli mi?", "Yalnızca menü için gerekli değil. Garson çağrısı, hesap talebi ve masadan sipariş gibi işlemler için her masaya ayrı karekod kullanılır."],
      ["Sistem ödeme alıyor mu?", "Hayır. Sipariş ve hesap talebi servis paneline iletilir; ödemeyi işletmeniz kendi yöntemiyle alır."],
      ["Garson çağrısı hangi pakette?", "Pro ve Plus paketlerde. Temel pakette dijital menü ve panelden ürün yönetimi bulunur."],
      ["Birden fazla dil ekleyebilir miyim?", "Evet. Dil içerikleri elle ya da CSV ile girilir; otomatik çeviri yapılmaz."],
    ],
  },
  {
    slug: "kafe-icin-qr-menu",
    title: "Kafe İçin QR Menü: Hızlı, Güncel, Çok Dilli | QR Menu Official",
    desc: "Kafenize özel QR menü: ürün ve fiyatı panelden güncelleyin, porsiyon ve ekstra seçenekleri gösterin, misafir menüyü uygulama indirmeden açsın. Aylık 749 TL'den.",
    h1: "Kafe için QR menü",
    lead: "Kafede menü sık değişir: sezonluk içecekler, günün tatlısı, ekstra şurup ve süt seçenekleri. QR menü, bu değişiklikleri baskı beklemeden masaya taşır.",
    answer: "Kafe için QR menü, içecek ve tatlı listesinin karekodla telefonda açıldığı, fiyat ve ürünlerin panelden anında güncellendiği dijital menüdür. Porsiyon, ekstra ve rozet seçenekleriyle kafeye özgü seçimler (boy, süt türü, şurup) menüde gösterilir.",
    sections: [
      ["kafe-ozel", "Kafeye özgü ihtiyaçlar", `<ul>
<li><strong>Porsiyon ve ekstra.</strong> Küçük, orta, büyük boy veya ekstra shot, süt seçeneği gibi eklentileri ürün altında gösterin.</li>
<li><strong>Hızlı güncelleme.</strong> Günün tatlısı bitince ya da sezonluk içecek gelince menüyü anında düzenleyin.</li>
<li><strong>Rozetler.</strong> Yeni, çok satan, vegan gibi rozetlerle misafirin gözünü yönlendirin; rozet ve etiketleri siz belirlersiniz.</li>
<li><strong>Turist ve yabancı misafir.</strong> Menüyü birden fazla dilde sunun; içerik elle veya CSV ile girilir.</li>
</ul>`],
      ["kampanya", "Kampanya ve kombo", `<p>Kahve + tatlı gibi kombo tanımlayabilir, kampanyaları menüde gösterebilirsiniz. Kampanya saat ya da gün bazında kendiliğinden devreye girmez; açma-kapama sizin kontrolünüzdedir. Fikirler için <a href="../blog/kombo-menu/">kombo menü</a> rehberine bakın.</p>`],
      ["baslangic", "Kafe için nereden başlamalı?", `<p>Menünüzü <a href="../qr-menu-olustur/">5 adımda oluşturun</a>: kategoriler, ürünler, fotoğraflar, karekod. Önce <a href="../canli-menu/">canlı menü demosunu</a> telefonunuzda açıp deneyin, sonra <a href="../paketler/">paketleri</a> karşılaştırın. Kafeler için Temel paket (aylık 749 TL) çoğu zaman yeterlidir; masaya servis yapıyorsanız Pro paketi (aylık 1.490 TL) değerlendirin.</p>
<p>Menü tasarımında dikkat edilecekler için <a href="../blog/restoran-menu-tasarimi/">menü tasarımı</a> yazısını okuyun.</p>`],
    ],
    faq: [
      ["Kafe için hangi paket yeterli?", "Yalnızca dijital menü ve panelden güncelleme için Temel paket yeterlidir. Masaya servis, garson çağrısı veya masadan sipariş istiyorsanız Pro paketi seçin."],
      ["Süt türü veya boy seçeneklerini gösterebilir miyim?", "Evet. Porsiyon ve ekstra seçenekleriyle ürüne boy, süt türü veya şurup eklentisi tanımlanır."],
      ["Misafir uygulama indirmeli mi?", "Hayır. Menü tarayıcıda açılır."],
      ["Fiyat değişince karekodu yeniden basmam gerekir mi?", "Hayır. Karekod menü adresini taşır; fiyatı panelden değiştirirsiniz."],
      ["Menüyü kendim güncelleyebilir miyim?", "Evet. Ürün, fiyat, kategori ve kampanyalar panelden yönetilir."],
    ],
  },
  {
    slug: "pastane-icin-qr-menu",
    title: "Pastane ve Fırın İçin QR Menü | QR Menu Official",
    desc: "Pastane ve fırın için QR menü: dilim, porsiyon ve bütün pasta fiyatını aynı ürünün altında gösterin, alerjen bilgisini ekleyin, tükeneni kapatın. Aylık 749 TL.",
    h1: "Pastane ve fırın için QR menü",
    lead: "Pastanede vitrin öğleden sonra sabahkine benzemez. Dilim, kutu ve bütün pasta fiyatı ayrıdır, alerjen sorusu her gün gelir. QR menü bu üç konuyu vitrin etiketine sığmayan ayrıntıyla çözer.",
    answer: "Pastane için QR menü; ürünlerin dilim, porsiyon ve bütün fiyatlarının, alerjen ve içerik bilgisinin karekodla telefonda açıldığı, tükenen ürünün panelden kapatıldığı dijital menüdür. Vitrindeki fiyat etiketinin yerini almaz, onu tamamlar.",
    sections: [
      ["pastane-ozel", "Pastanede menüyü zorlayan dört konu", `<ul>
<li><strong>Aynı ürünün birkaç fiyatı.</strong> Cheesecake dilim ve bütün, kurabiye 250 gram ve 1 kilogram satılır. Bunları porsiyon seçeneği olarak tek ürünün altında gösterirsiniz.</li>
<li><strong>Gün içinde tükenen ürün.</strong> Biten ürünü panelden tükendi olarak işaretleyin; misafir masada sipariş verdikten sonra "kalmadı" cevabı almasın.</li>
<li><strong>Alerjen sorusu.</strong> Un, süt, yumurta, fındık ve fıstık pastanede neredeyse her üründe vardır. Girdiğiniz bilgiyle misafir menüyü alerjene göre süzebilir.</li>
<li><strong>Kişiye özel pasta.</strong> Kişi sayısına göre fiyat aralığını ve kaç gün önceden sipariş gerektiğini ürün açıklamasına yazın; telefonla tekrar edilen konuşma kısalır.</li>
</ul>`],
      ["ornek", "Örnek kategori düzeni", `<div class="qb-table-wrap"><table>
<thead><tr><th>Kategori</th><th>Ürün sayısı</th><th>Porsiyon seçeneği</th></tr></thead>
<tbody>
<tr><td>Kahvaltılık ve börek</td><td>8–10</td><td>Porsiyon, tepsi</td></tr>
<tr><td>Dilim pasta ve sütlü tatlı</td><td>8–12</td><td>Dilim, bütün</td></tr>
<tr><td>Kuru pasta ve kurabiye</td><td>10–14</td><td>250 g, 500 g, 1 kg</td></tr>
<tr><td>Yaş pasta</td><td>5–8</td><td>4–6, 8–10, 12–15 kişilik</td></tr>
<tr><td>Sıcak ve soğuk içecek</td><td>10–12</td><td>Küçük, büyük</td></tr>
</tbody></table></div>
<p>Masaya servis yapmıyorsanız içecekleri en sona alın; tezgâhtan alışveriş eden misafir önce ürünü arar. Farklı işletme tipleri için hazır iskeletler <a href="../blog/kafe-menusu-ornekleri/">kafe menüsü örnekleri</a> yazısında.</p>`],
      ["mevzuat", "Etiket ve içerik bilgisi yükümlülüğü", `<p>Pastaneler de Fiyat Etiketi Yönetmeliği'ndeki tarife ve fiyat listesi kuralına tabidir. Masada karekodlu menü kullanılabilir; misafir isterse listeyi basılı da göstermeniz gerekir. Servis, masa ya da kuver ücreti alınamaz. Ayrıntı: <a href="../blog/karekod-fiyat-listesi-yonetmeligi/">karekodla fiyat listesi</a>.</p>
<p>İçerik ve kalori bilgisi için kademeli takvim başladı. Tek şubeli işletmelerde içerik bilgisinin son tarihi 31 Aralık 2026'dır. Pastane ürünleri çok bileşenli olduğu için hazırlığa reçete listesinden başlayın: <a href="../blog/menude-kalori-icerik-bilgisi-zorunlulugu/">içerik ve kalori zorunluluğu rehberi</a>.</p>`],
      ["paket", "Hangi paket yeterli?", `<p>Vitrin ağırlıklı çalışan pastane için <strong>Temel</strong> paket (aylık 749 TL) menü, porsiyon, alerjen filtresi ve çoklu dili içerir. Masaya servis ya da WhatsApp'tan paket sipariş alıyorsanız <strong>Pro</strong> (aylık 1.490 TL) gerekir. Karşılaştırma <a href="../paketler/">paketler sayfasında</a>.</p>`],
    ],
    faq: [
      ["Pastanede vitrin etiketi yerine QR kod kullanabilir miyim?", "Karekod masadaki fiyat listesi için kullanılabilir. Vitrindeki ürünün etiketi ayrı bir yükümlülüktür; QR menü onu tamamlar, yerine geçmez."],
      ["Kilogramla satılan ürünü nasıl gösteririm?", "Porsiyon seçeneği olarak 250 gram, 500 gram ve 1 kilogram tanımlayıp her birinin fiyatını yazabilirsiniz."],
      ["Alerjen bilgisi kendiliğinden gelir mi?", "Hayır. Alerjenleri ürün bazında siz işaretlersiniz; filtre yalnızca girdiğiniz bilgiye dayanır."],
      ["Yaş pasta siparişini menüden alabilir miyim?", "Pro paketteki WhatsApp Paket Sipariş ile müşteri ürünü seçip notunu yazarak size mesaj gönderebilir. Kişiye özel pastalarda tarih ve tasarımı aynı sohbette netleştirirsiniz."],
    ],
  },
  {
    slug: "fast-food-icin-qr-menu",
    title: "Fast Food, Dönerci ve Burgerci İçin QR Menü",
    desc: "Dönerci, burgerci ve pizzacı için QR menü: ekstra ve porsiyon seçimi, kombo, masadan sipariş ve WhatsApp paket sipariş. Pro paket aylık 1.490 TL.",
    h1: "Fast food, dönerci ve burgerci için QR menü",
    lead: "Hızlı serviste sorun menüyü göstermek değil, kasadaki kuyruktur. Misafir seçimini sıraya girmeden yaparsa kasadaki konuşma kısalır, ekstra unutulmaz.",
    answer: "Fast food için QR menü; misafirin ürünü, boyu ve ekstraları telefonunda seçtiği, siparişin yazılı olarak ekrana düştüğü dijital menüdür. Masada oturan masadan, dışarıdaki müşteri ise WhatsApp paket siparişle aynı menüyü kullanır.",
    sections: [
      ["kuyruk", "Kasadaki süre nereye gidiyor?", `<p>Bir siparişte ödeme genellikle en kısa adımdır. Süreyi uzatan "yanında ne var, soğansız olur mu, büyük boy ne kadar" sorularıdır. Bir öğle servisinde yirmi siparişi izleyip üç süreyi yazın: karar, sipariş, ödeme. Karar süresi toplamın yarısını geçiyorsa menü sıradan önce okunabilir olmalıdır.</p>
<ul>
<li>Karekodu kasanın üstüne değil, <strong>sıranın başladığı yere</strong> koyun.</li>
<li>Masalara ayrı kod verin; sipariş masa numarasıyla gelsin.</li>
<li>Paket bekleyenler için kapıya "sıraya girmeden seçin" yazılı bir kod asın.</li>
</ul>`],
      ["menu-duzeni", "Menü düzeni: az ürün, net seçenek", `<ul>
<li><strong>Porsiyon:</strong> Yarım, tam, bir buçuk ya da küçük, orta, büyük; fiyat farkı seçimin yanında görünür.</li>
<li><strong>Ekstra listesi:</strong> Cheddar, turşu, ekstra köfte gibi eklentileri bir kez tanımlayıp bütün burgerlerde kullanırsınız.</li>
<li><strong>Kombo:</strong> İçecek ve patatesi ayrı satmak yerine birlikte gösterin. İndirimin kâr bıraktığını kontrol etmek için <a href="../blog/kombo-menu/">kombo menü hesabına</a> bakın.</li>
<li><strong>Çıkarılacak malzeme:</strong> "Soğansız" gibi istekler sipariş notunda yazılı gelir, bağırarak iletilmez.</li>
</ul>`],
      ["paket-servis", "Paket siparişi kendi menünüzden almak", `<p>Pro paketteki <a href="../moduller/whatsapp-paket-siparis/">WhatsApp Paket Sipariş</a> ile müşteri menüden sepet yapar; ürün, adres ve toplam hazır mesaj olarak numaranıza gelir. Pazaryeri uygulamalarının yerini tamamen almaz, ama sizi zaten tanıyan müşteriyi komisyonsuz kanala taşır. Kanal başına kalan tutarı <a href="../blog/paket-servis-komisyon-hesaplama/">komisyon hesabıyla</a> karşılaştırın.</p>
<p>Ödeme sistemden alınmaz; nakit, kart ya da yemek kartı tercihi teslimatta tahsil edilir.</p>`],
      ["paket", "Hangi paket uygun?", `<p>Yalnızca menüyü göstermek için <strong>Temel</strong> (aylık 749 TL) yeterlidir. Masadan sipariş, servis paneli ve paket sipariş için <strong>Pro</strong> (aylık 1.490 TL). Hangi ürünün kazandırdığını izlemek isterseniz <strong>Plus</strong> (aylık 2.990 TL). Güncel içerik <a href="../paketler/">paketler sayfasında</a>.</p>`],
    ],
    faq: [
      ["QR menü kasadaki ödemeyi alır mı?", "Hayır. Sistem çevrimiçi ödeme almaz; ödeme kasada ya da teslimatta işletmenin kendi yöntemiyle alınır."],
      ["Ekstra malzemeyi her ürüne tek tek mi gireceğim?", "Hayır. Ekstra listesini bir kez tanımlayıp birden çok üründe kullanabilirsiniz."],
      ["Self servis çalışıyorum, masadan sipariş işime yarar mı?", "Masaya servis yapmıyorsanız menüyü sıradan önce okutmak yeterlidir. Masadan sipariş, siparişi masaya götürdüğünüz düzende anlamlıdır."],
      ["Paket sipariş hangi pakette?", "WhatsApp Paket Sipariş Pro paketten itibaren vardır."],
    ],
  },
];

const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const LINKS = PAGES.map((p) => [p.slug, p.h1]);

function render(p, date) {
  const url = `${ORIGIN}/${p.slug}/`;
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const crumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${ORIGIN}/` }, { "@type": "ListItem", position: 2, name: p.h1, item: url }] };
  const pageLd = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#page`, url, name: p.title, description: p.desc, inLanguage: "tr-TR", isPartOf: { "@id": `${ORIGIN}/#website` }, about: { "@id": `${ORIGIN}/#software` }, dateModified: date };
  const others = LINKS.filter(([s]) => s !== p.slug).map(([s, t]) => `<li><a href="../${s}/">${esc(t)}</a></li>`).join("");
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0D2B22">
<meta name="color-scheme" content="light">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="QR Menu Official">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORIGIN}/assets/brand/og-default.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${ORIGIN}/assets/brand/og-default.jpg">
<link rel="stylesheet" href="../blog/blog.css?v=${CSSV}">
${jsonld(crumbLd)}
${jsonld(pageLd)}
${jsonld(faqLd)}
</head>
<body class="qb-page qb-page--post">
<main id="icerik" class="qb">
  <article class="qb-article">
    <header class="qb-article__head qb-wrap">
      <nav class="qb-crumbs" aria-label="Sayfa yolu"><ol><li><a href="../">Ana Sayfa</a></li><li aria-current="page">${esc(p.h1)}</li></ol></nav>
      <div class="qb-article__intro">
        <h1>${esc(p.h1)}</h1>
        <p class="qb-article__lead">${esc(p.lead)}</p>
      </div>
    </header>
    <div class="qb-wrap qb-article__layout">
      <aside class="qb-toc" aria-labelledby="qb-toc-title">
        <details open data-qb-toc>
          <summary id="qb-toc-title">İçindekiler</summary>
          <ol>${p.sections.map(([id, h]) => `<li><a href="#${id}">${esc(h)}</a></li>`).join("")}<li><a href="#sss">Sık sorulan sorular</a></li></ol>
        </details>
      </aside>
      <div class="qb-prose">
        <section class="qb-answer" aria-label="Kısa cevap"><p class="qb-answer__label">Kısa cevap</p><p>${esc(p.answer)}</p></section>
${p.sections.map(([id, h, body]) => `        <h2 id="${id}">${esc(h)}</h2>\n${body}`).join("\n\n")}

        <section class="qb-faq" aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
${p.faq.map(([q, a]) => `          <details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("\n")}
        </section>

        <h2 id="diger">Diğer rehberler</h2>
        <ul>${others}<li><a href="../blog/qr-menu-nedir/">QR menü nedir?</a></li><li><a href="../blog/qr-menu-fiyatlari/">QR menü fiyatları</a></li></ul>
      </div>
    </div>
  </article>
  <section class="qb-wrap qb-cta-wrap" aria-labelledby="qb-cta-title">
  <div class="qb-cta">
    <p class="qb-eyebrow">Demo</p>
    <h2 id="qb-cta-title">Menünüzü telefonunuzda deneyin.</h2>
    <p>Canlı demo menüyü açın; sorularınız için bize ulaşın.</p>
    <div class="qb-cta__actions"><a class="qb-btn qb-btn--gold" href="../canli-menu/">Canlı Menüyü Gör <span aria-hidden="true">→</span></a><a class="qb-btn qb-btn--ghost" href="../iletisim/">İletişime Geçin</a></div>
  </div>
</section>
</main>
</body>
</html>
`;
}

const write = (p, date) => {
  const f = path.join(root, p.slug, "index.html");
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, applyGlobal(render(p, date), { rel: "../", current: "", skip: "icerik" }));
};
/* İlk yazım <main> içeriğini belirler; tarih ondan hesaplanıp JSON-LD'ye ikinci yazımda konur. */
for (const p of PAGES) write(p, "");
const dates = lastmod(PAGES.map((p) => `${p.slug}/`));
for (const p of PAGES) { write(p, dates[`${p.slug}/`]); console.log("yazıldı", p.slug, dates[`${p.slug}/`]); }
fs.writeFileSync(
  path.join(root, "sitemap-landing.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((p) => `  <url><loc>${ORIGIN}/${p.slug}/</loc><lastmod>${dates[`${p.slug}/`]}</lastmod></url>`).join("\n")}\n</urlset>\n`
);
console.log("sitemap-landing.xml yazıldı");

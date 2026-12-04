Claude Code promptu — Menü Analitiği Reels (ses analizine göre, 50 sn) — tek seferde, nizami

Dal: yalnız `claude/qr-menu-instagram-strategy-rs76jf` (`/home/user/anasite`). PR AÇMA. `qr-menu-suite` kodunu DEĞİŞTİRME (yalnız oku). Commit sonuna `Co-Authored-By: Claude <noreply@anthropic.com>` ve oturum satırı. Şifre/anahtar gerekmiyor; panel ekranları ÇİZİLİR, canlı panele girme.

## 0. GİRDİLER
- Ses (FİNAL, kullanıcının ElevenLabs sesi): `analiz/menu-analitigi/video/ses/anlatim-analitik.mp3` (mono, 44,1 kHz, 49,79 sn). Sesi sen üretme/değiştirme (yalnız aşağıdaki duraklama kısaltması).
- Kurgu: `analiz/menu-analitigi/video/kurgu-final-F.md` (sahne planı, ekran yazıları, açıklama, kapak).
- Şablon: `analiz/yorum-feedback/video/yf/render/` (`yf.html`, `render-yf.mjs`, `serve.mjs`, `ses-uret-yf.py`, `encode-yf.sh`, `kapak.html`, `kapak.mjs`) → kopyala, `analiz/menu-analitigi/video/render/` altında yeni dosyalar yaz; mevcutları EZME.
- Gerçek panel adları/aşama adları: `/home/user/qr-menu-suite/modules/qr-analiz/` (`urunler-sayfasi.php`, `masalar-sayfasi.php`, `sepet-sayfasi.php`, `genel-sayfasi.php`, `class-qrms-analitik.php`, `filtre-cubugu.php`). Çizdiğin her panel başlığı/sütun/aşama adı oradan birebir alınır; bulamazsan UYDURMA, raporda listele.
- Logo: `assets/brand/` altındaki gerçek logo (açık zeminde koyu sürüm).

## 1. ÇIKTILAR
`out/menu-analitigi-reels.mp4` (+ `-sfx.mp4` müziksiz), `ses/anlatim-analitik-duzeltilmis.wav`, `ses/cue.json`, `kapak/kapak-analitik.png|jpg`, `kapak/onizleme.jpg`, `out/layout.json`, `video-rapor.md`, `aciklama-analitik-reels.md`. Commit + push.

## 2. TEKNİK
1080×1920, 30 fps, H.264 6 Mbps CBR, bt709, AAC 192k 48 kHz stereo; −14 LUFS (±1), tepe ≤ −1 dBTP. Render: Playwright (`NODE_PATH=$(npm root -g)`), `window.setT(t)` kare üretimi, 4 işçi; encode: `encode-yf.sh` mantığı (loudnorm 2 geçiş + alimiter 0,70). Müzik yatağı: `ses-uret-yf.py` numpy sentezi (telifsiz), konuşma altında ≈ −26 dB, ducking; SFX hafif, konuşmayı bastırmaz.

## 3. SES ANALİZİ (ölçülmüş) VE DÜZELTME
Ölçüm (`silencedetect −38 dB, 0,12 sn`): konuşma 0,89 sn'de başlıyor; sondaki konuşma ≈ 49,58 sn'de bitiyor.
SORUN: "QR" 0,00–0,49 sn, ardından 0,49–0,89 sn arası ≈ 0,40 sn boşluk, sonra "menünüzü…". Bu, "QR menü" sözcük öbeğini kopuk gösteriyor.
DÜZELTME (zorunlu):
1. Orijinal dosyayı koru. Kopyada 0,49–0,89 sn boşluğunu ≈ 0,10 sn bırakacak şekilde kısalt (≈ 0,30 sn kes): `ffmpeg` ile iki parçayı (0–0,49+0,10 sn dolgu sessizlik / ya da 0,59'a kadar al; 0,89'dan sonrasını al) 15 ms eşit-güç çapraz geçişle birleştir; tık/patlama olmasın. Kesim noktasını `astats`/dalga biçiminde sıfır geçişine hizala. Kontrol: birleşimde ≥ 0,06 sn sessizlik kalmalı, "QR" ile "menünüzü" arasında nefes hissi kalmalı ama sarkma olmamalı.
2. Sesin başında 0,00 sn'de konuşma "QR" ile başlıyor: videoda ilk kare 0,00'da başlığı GÖSTER (siyah/boş kare yok); sesin başına 0,12 sn sessizlik ekle (kare 0'da ilk kelime kesilmesin).
3. Diğer boşluklar (0,23–0,49 sn) doğal; sıkıştırma YOK. Konuşmayı hızlandırma/yavaşlatma yok.
4. Düzeltilmiş sesin süresini `ffprobe` ile ölç; video süresi = düzeltilmiş konuşma bitişi + 0,8 sn (≈ 50,1 sn; 52'yi geçme).

Konuşma parçaları (orijinal zaman → düzeltme sonrası ≈ −0,30 sn kayma, QR boşluğu sonrası) — `ses/cue.json`'a yaz, kendi `silencedetect` çıktınla DOĞRULA:
| # | İfade (ses metni sırasına göre) | Orijinal | Düzeltilmiş |
|---|---|---|---|
| 1 | QR menünüzü gerçekten kaç masa kullanıyor? | 0,00–3,20 | 0,00–2,90 |
| 2 | Müşteri menüde bir şey arıyor, bulamıyor. | 3,69–5,86 | 3,39–5,56 |
| 3 | Çok özel bir ürün fark edilmeden geçiliyor. | 6,19–8,57 | 5,89–8,27 |
| 4 | Bir masa menüyü hiç açmıyor. | 8,93–10,57 | 8,63–10,27 |
| 5 | Siz bunların hiçbirini görmüyorsunuz. | 10,92–12,85 | 10,62–12,55 |
| 6 | Menü Analitiği, bunların hepsini görünür yapar. | 13,23–15,83 | 12,93–15,53 |
| 7 | Menünün kaç kez, kaç kişi tarafından, hangi saatte açıldığını görürsünüz. | 16,19–20,50 | 15,89–20,20 |
| 8 | En çok tıklanan ürünleri, hiç tıklanmayanları ve detayı açılma oranını görürsünüz. | 20,82–25,87 | 20,52–25,58 |
| 9 | Hangi masadan kaç hareket geldiğini, hiç okutulmayan masaları da. | 26,18–29,97 | 25,88–29,67 |
| 10 | Müşterinin menüde aradığı ama bulamadığı ürünleri ve hangi ihtiyaçla geldiğini görürsünüz. | 30,33–35,57 | 30,03–35,27 |
| 11 | Sipariş alıyorsanız, sepete konup gönderilmeyen ürünleri ve hangi aşamada kaybettiğinizi de. | 35,86–41,42 | 35,56–41,12 |
| 12 | Tarihe ve masaya göre filtreleyin, raporu indirin. | 41,77–45,60 (son sınır belirsiz) | 41,47–45,30 |
| 13 | Düzeltin, yeniden ölçün. Menü Analitiği. Tahmin değil, veri. | 45,86–49,58 | 45,56–49,28 |
UYARI: 12 ve 13'ün sınırları sondaki beş kısa parçadan (44,95–45,60 / 45,85–46,65 / 47,02–47,90 / 48,27–49,02 / 49,26–49,58) çıkarıldı; "Tahmin değil, veri" yalnız ≈ 0,3 sn'lik son parçaya sığmıyor görünüyor, yani ya sondaki ifade kısa okunmuş ya da kesilmiş olabilir. Doğrulama: `pip install faster-whisper` (ağ yoksa `vosk`/başka yerel ASR) ile Türkçe kelime zamanlaması çıkar; çıkaramazsan son 5 sn'yi bu tahmini sınırlarla eşle ve `video-rapor.md`'de "DOĞRULANMADI: kapanış cümlesi sınırları" olarak işaretle. Ses metninde olup sesde OLMAYAN bir ifade varsa DUR, hangi ifadenin eksik olduğunu bildir.

## 4. ZAMANLAMA KURALLARI
- Sahne süreleri yukarıdaki düzeltilmiş cue'lara göre (`timeline-analitik.js`). Ekran yazısı, ilgili ifadenin başlangıcından 0,08 sn önce girer, bitişten 0,12 sn sonra söner. Kurgu F'deki saniyeler yalnız hedeftir.
- Bir ekran yazısının sabit kalma süresi ≥ 1,6 sn (≥ 6 sözcükte ≥ 2,2 sn). İfade 4 (1,64 sn) ve 5 (1,93 sn) bu eşikte: yazıları 1,6 sn'den kısa tutma; gerekirse 4. ifadeden sonra 0,2–0,3 sn boşluk ekle (ses sıfır dolgu ile bölünür, `gaps` yöntemi) ve kaymayı `cue.json`'a yaz.
- Panel sahnelerinde (ifade 7–12) satırlar 0,25 sn arayla sırayla belirir; en önemli satır 1–2 sn sabit.

## 5. TASARIM SİSTEMİ (sapma yok)
Renkler: zemin krem `#F4F1E8`; koyu yeşil `#0D2B22` (başlık metni, koyu kartlar); altın `#C9A84C` (yalnız dolgu/çizgi/ikon; açık zeminde altın METİN YASAK, metin için `#7F6419`); panel mockup paleti: yüzey beyaz, kenar `#D5DAE3`, metin `#1F2937`, soluk metin `#6B7280`, pozitif `#14724B`/`#2FA36B`, uyarı `#B3321F` + zemin `#FDE8E4`, bilgi `#2B52A8` + zemin `#E4ECFB`. Siyah (`#000`) etiket/çip YASAK. Neon/doygun renk yok.
Font: yalnız Manrope (`/assets/fonts/manrope-var-latin*.woff2`, latin + latin-ext). Ağırlık 400/500/700/800. Ana başlık 800 ≥ 92 px; ikincil başlık 800 64–72 px; kart başlığı 700 ≥ 40 px; gövde/etiket ≥ 34 px; panel mockup içi en az 30 px. Satır yük. başlık 1.12, gövde 1.35. `text-wrap: balance` başlıklarda. Sayılarda `font-variant-numeric: tabular-nums`. Altı çizili metin/sahte alt çizgi YOK.
Yerleşim: SOL EKSEN x = 120; tüm başlık/kart/etiket bu eksene hizalı; sağ kenar 960. Dikey ritim 72 px eşit boşluk. Güvenli bölge: üst 270, alt 672, yan 65. Köşe yarıçapı kart ≥ 28 px, hap ≥ 999 px (keskin kutu YOK). Gölge yumuşak (blur ≥ 40, opaklık ≤ .12). Her sahnede tek odak.
Panel çizimi gerçek panelin yapısına benzer ama ÇİZİLMİŞTİR; gerçek işletme adı/verisi YOK. Her panel sahnesinde kart alt başlığında "· örnek veri"; köşe damgası YOK, sağ üst köşede "örnek" yazısı YOK.

## 6. SAHNELER (ifade numaralarına bağlı)
S1 (ifade 1, 0,00–2,90): telefonda menü açılır; başlık "QR menünüzü kaç masa kullanıyor?" tek başlık, 2 satır, y≈520. İlk kare 0,00'da dolu; "QR" sözcüğü sesle birlikte vurgulanır (altın dolgu zemin), sonra "menünüzü…" gelir.
S2 (ifade 2–5, 3,39–12,55): sola hizalı üç kesit + vurgu: (a) arama kutusuna "vegan burger" yazılır, "Sonuç bulunamadı" (menünün gerçek boş durum metnini qr-menu-suite'ten oku, yoksa temsili); (b) kaydırılan listede soluk görselli özel ürün kartı geçilir (görsel yerine gri-bej placeholder, stok foto YOK); (c) masa planı: bir masa boş/gri; vurgu: "Siz bunların hiçbirini görmüyorsunuz." koyu yeşil, vurgu kelimesi altın dolgu zeminde. Ekran yazıları: "Aradığını bulamıyor." / "Güzel ürün geçiliyor." / "Bir masa hiç açmıyor." (ifade 2/3/4 ile aynı anda).
S3 (ifade 6, 12,93–15,53): panel kabuğu (başlık şeridi + filtre çubuğu) yumuşakça gelir; "Menü Analitiği görünür yapar."
S4 (ifade 7): Genel bakış — gösterge kartları (gerçek adlar), "aktif masa" için "seçili aralıkta" notu, saatlik çubuk grafik, önceki dönem karşılaştırma rozeti.
S5 (ifade 8): Ürünler — "En Çok Tıklanan Ürünler", "En Az Tıklanan Ürünler" (0 tıklama satırları; "Tükendi" etiketli satır ayrı), "Detay modalı açılma oranı".
S6 (ifade 9): Masalar — hareket sayıları, "hiç okutulmayan" masalar işaretli, masasız (doğrudan) erişim ayrı satır.
S7 (ifade 10): "Menüde Bulunamayan Aramalar" listesi + "Filtre Kullanımı" çubukları.
S8 (ifade 11): "Dönüşüm hunisi" (gerçek aşama adları sepet-sayfasi.php'den), "En çok sepete eklenip gönderilmeyen ürünler"; küçük "sipariş alıyorsanız" ibaresi.
S9 (ifade 12): filtre çubuğu (tarih aralığı + masa) + "Raporu indir" butonu vurgulanır.
S10 (ifade 13, 45,56–49,28): panel söner, krem zemin; "Düzeltin. Yeniden ölçün." + "Tahmin değil, veri." + modül adı + logo (y≈1385, genişlik 420; logo ile içerik arası ≥ 72 px).
Sonuç/ciro/yüzde vaadi yok. Modülün bilmediği çıkarım ("müşteri neden terk etti", "görsel kötü olduğu için") ekrana yazılmaz.

## 7. UX / HAREKET
- Önceki sahneyi okuyamadan geçme; sahne geçişi ilgili ifade bitmeden olmaz.
- Çapraz karışma YOK: eski sahne 0,2 sn söner, yenisi 0,3 sn girer (ease-out cubic); hareketler ≥ 0,35 sn, ani kesme yok.
- Vurgu: kart kenarında 2 px altın çerçeve + ölçek 1.02 (halka/parıltı yok).
- İlk 3 sn: tek başlık + hareket; logo/etiket yok.
- Yalnız renkle anlam verme (ikon/etiket de); kontrast ≥ 4,5:1 (büyük metin ≥ 3:1).
- Ses ile ekran yazısı aynı mesajı taşır; yeni iddia eklenmez.

## 8. KAPAK
`kapak.html` desenini kullan: 1080×1920; kritik içerik 3:4 (y 240–1680) ve 1:1 (y 420–1500) kırpımlarında kesilmez. Başlık "QR menünüzü / kaç masa kullanıyor?" ≥ 104 px 800 (satır 1 koyu yeşil; satır 2 altın DOLGU üzerinde koyu yeşil metin; açık zeminde altın metin yok). Tüm elemanlar x=120 ekseninde, eşit 72 px boşluk. Alt: logo. Dekoratif hap/figür yok.

## 9. DOĞRULAMA (raporsuz bitirme)
1. Düzeltilmiş sesi `ebur128`/`astats` ile kontrol et (QR birleşiminde tık yok, −14 LUFS, tepe ≤ −1 dBTP); QR boşluğunun öncesi/sonrası süresini rapora yaz (hedef boşluk ≈ 0,10 sn).
2. Her sahnenin başı/ortası/sonundan kare al, contact sheet yap, TEK TEK incele: taşma, üst üste metin, kırpık metin, hizasızlık.
3. Piksel ölçümü: sol kenar x=120 ±2; içerik güvenli bölgede; kartlar arası 72 ±2; `layout.json`a yaz.
4. Kontrast ve en küçük font (≥ 30 px) taraması DOM'dan otomatik.
5. `ffprobe`: 1080×1920, 30 fps, süre, codec.
6. Ses–ekran: her ekran yazısının giriş zamanı ilgili ifade başlangıcı −0,08 sn ±0,1 sn; tablo `video-rapor.md`'de.
7. Rapor sonunda doğrulanamayanları (panel adı eşleşmeyenler, kapanış cümlesi sınırları) açıkça listele. "Tüm kontroller geçti" yalnız hepsi geçtiyse yazılır.

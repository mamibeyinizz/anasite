# Claude Code promptu — Menü Analitiği Reels (kurgu F, 50 sn) — tek seferde, nizami

Dal: yalnız `claude/qr-menu-instagram-strategy-rs76jf` (`/home/user/anasite`). PR AÇMA. `qr-menu-suite` kodunu DEĞİŞTİRME (yalnız oku). Commit sonuna şu satırlar: `Co-Authored-By: Claude <noreply@anthropic.com>` ve oturum satırı. Şifre/anahtar gerekmiyor; panel ekranları ÇİZİLİR, canlı panele girme.

## 0. GİRDİLER
- Ses: `analiz/menu-analitigi/video/ses/anlatim-analitik.mp3` (kullanıcının FİNAL ElevenLabs sesi). Yoksa DUR ve bildir; sesi sen üretme.
- Kurgu: `analiz/menu-analitigi/video/kurgu-final-F.md` (sahne planı, ekran yazıları, açıklama, kapak yazısı). Ses metni `ses-metni-analitik.md` (yoksa kurgu-final-F.md ses sütunundan çıkar).
- Şablon/kaynak: `analiz/yorum-feedback/video/yf/render/` (`yf.html`, `render-yf.mjs`, `serve.mjs`, `ses-uret-yf.py`, `encode-yf.sh`, `kapak.html`, `kapak.mjs`) — kopyalayıp `analiz/menu-analitigi/video/render/` altında yeni dosyalar yaz; mevcutları EZME.
- Gerçek panel adları/etiketleri/aşama adları: `/home/user/qr-menu-suite/modules/qr-analiz/` (`urunler-sayfasi.php`, `masalar-sayfasi.php`, `sepet-sayfasi.php`, `genel-sayfasi.php`, `class-qrms-analitik.php`, `filtre-cubugu.php`). Çizdiğin her panel başlığı/sütun/aşama adı oradan birebir alınır; bulamazsan UYDURMA, listele ve en yakın doğrulanmış adı kullan.
- Logo: `assets/brand/` altındaki gerçek logo dosyası (açık zeminde koyu sürüm). Yeni logo çizme.

## 1. ÇIKTILAR
`out/menu-analitigi-reels.mp4` (+ `-sfx.mp4` müziksiz), `kapak/kapak-analitik.png|jpg`, `kapak/onizleme.jpg`, `out/layout.json`, `video-rapor.md`, `aciklama-analitik-reels.md`. Hepsini commit + push.

## 2. TEKNİK
1080×1920, 30 fps, H.264 6 Mbps CBR, bt709, AAC 192k 48 kHz stereo; ses −14 LUFS (±1), tepe ≤ −1 dBTP. Render: Playwright (`NODE_PATH=$(npm root -g)`), `window.setT(t)` kare üretimi, 4 paralel işçi; encode: `encode-yf.sh` mantığı (loudnorm 2 geçiş + alimiter 0,70). Müzik yatağı: `ses-uret-yf.py`'nin numpy sentezi (telifsiz), konuşma altında ≈ −26 dB, konuşmada ducking; SFX hafif (geçişlerde tık/yumuşak swoosh), konuşmayı bastırmaz. DUR = konuşma bitişi + 0,8 sn (hedef ≈ 50 sn; 52'yi geçme).

## 3. SES ANALİZİ VE ZAMANLAMA
1. `ffprobe` + `silencedetect` (−38 dB, 0,18 sn) ile parçaları çıkar → `ses/cue.json`. Ses metnindeki 10 ifade (kurgu F satırları) ile eşle. Eşleşmezse DUR, parça sayısını ve zamanlarını raporla.
2. Sahne süreleri sese göre hesaplanır (`timeline-analitik.js`); kurgu F'deki saniyeler yalnız hedeftir. Ekran yazısı, ilgili cümlenin başlangıcından 0,08 sn önce girer, bitişten 0,12 sn sonra söner. Konuşmayı hızlandırma/yavaşlatma yok. 0,45 sn'den uzun boşlukları 0,25 sn'ye sıkıştırma YAPMA; panel okuma payı için gerekirse cümle aralarına 0,4–0,9 sn boşluk EKLE (ses sıfır dolgu ile bölünür; yorum Reels'teki `gaps` yöntemi).
3. Altyazıda yalnız ses metni düz metni görünür; telaffuz için yazılmış okunuşlar girmez.

## 4. TASARIM SİSTEMİ (sapma yok)
Renkler: zemin krem `#F4F1E8`; koyu yeşil `#0D2B22` (başlık metni, koyu kartlar); altın `#C9A84C` (vurgu, çerçeve; açık zeminde ALTIN METİN YASAK → altın yalnız dolgu/çizgi/ikon, metin için `#7F6419`); panel mockup'ında yorum Reels'teki palet: yüzey beyaz, kenar `#D5DAE3`, metin `#1F2937`, soluk metin `#6B7280`, pozitif `#14724B`/`#2FA36B`, uyarı `#B3321F` + zemin `#FDE8E4`, bilgi `#2B52A8` + zemin `#E4ECFB`. Siyah (`#000`) etiket/çip YASAK. Neon/doygun renk yok.
Font: yalnız Manrope (`/assets/fonts/manrope-var-latin*.woff2`, latin + latin-ext). Ağırlık 400/500/700/800. Video ölçeği: ana başlık 800 ≥ 92 px; ikincil başlık 800 64–72 px; kart başlığı 700 ≥ 40 px; gövde/etiket ≥ 34 px; panel mockup içi en küçük metin ≥ 30 px (telefonda okunur). Satır yük. başlık 1.12, gövde 1.35. Başlıklarda `text-wrap: balance`. Sayılarda `font-variant-numeric: tabular-nums`. Altı çizili metin/sahte alt çizgi YOK.
Yerleşim: SOL EKSEN x = 120; tüm başlıklar, kartlar, etiketler bu eksene hizalı; sağ kenar 960. Dikey ritim 72 px eşit boşluk (başlık→kart→kart). Güvenli bölge: üst 270, alt 672, yan 65 — kritik metin/kart bu alanın dışına taşmaz. Köşe yarıçapı: kart ≥ 28 px, buton/hap ≥ 999 px (keskin kutu YOK). Gölge yumuşak (blur ≥ 40, opaklık ≤ .12). Her sahnede tek odak: tek ana başlık + en çok bir kart grubu.
Panel çizimi: gerçek panelin yapısına benzer (başlık şeridi, filtre çubuğu, kart/tablo), ama ÇİZİLMİŞTİR; ekran görüntüsü uydurma, gerçek işletme adı/verisi YOK. Her panel sahnesinde kartın alt başlığında "· örnek veri" (köşe damgası YOK; sağ üst köşede "örnek" yazısı kullanma).

## 5. SAHNELER (kurgu F; süreler sese göre kayar)
S1 hook (0–3): telefonda menü açılır, ekran yazısı "QR menünüzü kaç masa kullanıyor?" tek başlık, 2 satır, başlık y≈520.
S2 acı (3–11): üç kesit, her biri ≈2,5 sn, aynı yerleşim, sola hizalı: (a) menü arama kutusuna "vegan burger" yazılır, "Sonuç bulunamadı" (menünün gerçek boş durum metnini qr-menu-suite'ten oku; yoksa temsili); (b) kaydırılan listede soluk fotoğraflı özel ürün kartı geçilir (fotoğraf yerine yumuşak gri-bej placeholder; yapay stok foto YOK); (c) masa planı: bir masa boş/gri. Ekran yazısı sırayla: "Aradığını bulamıyor." / "Güzel ürün geçiliyor." / "Bir masa hiç açmıyor." Sonunda "Siz bunların hiçbirini görmüyorsunuz." koyu yeşil, vurgu kelimesi altın dolgu zeminde.
S3 geçiş (11–15): panel kabuğu (başlık şeridi + filtre çubuğu) yumuşakça gelir, "Menü Analitiği görünür yapar." 
S4 Genel bakış (15–20): 4 gösterge kartı (gerçek adlar: Menü görüntüleme, Ürün tıklama, Tekil ziyaretçi, Aktif masa — "aktif masa" seçili aralıkta hareket eden masa sayısıdır, anlık değil; kartta "seçili aralıkta" yaz), altında saatlik çubuk grafik, önceki dönemle karşılaştırma rozeti.
S5 Ürünler (20–27): "En Çok Tıklanan Ürünler" tablo, "En Az Tıklanan Ürünler" (0 tıklama satırları, bir "Tükendi" etiketli satır ayrı işaretli), "Detay modalı açılma oranı" kartı (yüzde).
S6 Masalar (27–32): masa listesi (hareket sayıları), "hiç okutulmayan" masalar işaretli, "masasız (doğrudan) erişim" ayrı satır.
S7 Arama + filtre (32–38): "Menüde Bulunamayan Aramalar" listesi (arama kelimesi + sayı), altında "Filtre Kullanımı" çubukları (diyet/alerjen/fiyat).
S8 Sepet (38–43): "Dönüşüm hunisi" (gerçek aşama adlarını sepet-sayfasi.php'den al), "En çok sepete eklenip gönderilmeyen ürünler"; ekranda küçük "sipariş alıyorsanız" ibaresi.
S9 Rapor (43–46): filtre çubuğu (tarih aralığı + masa seçici) + "Raporu indir" butonu vurgulanır.
S10 kapanış (46–50): panel söner, krem zemin, "Düzeltin. Yeniden ölçün." + "Tahmin değil, veri." + modül adı + logo (y≈1385, genişlik 420; logo ile içerik arası ≥ 72 px).
Sonuç/ciro/yüzde vaadi, "X kat artış" YOK. "Müşteri neden terk etti" gibi modülün bilmediği çıkarımı ekrana ve sese koyma.

## 6. UX / HAREKET KURALLARI (geçmiş geri bildirimden)
- Okuma süresi: her ekran yazısı ≥ 1,6 sn sabit kalır; ≥ 6 sözcüklük yazı ≥ 2,2 sn. Sahne geçişi yazı/ses cümlesi bitmeden olmaz. Önceki sahneyi okuyamadan geçme.
- Ses ile ekran yazısı birebir aynı mesajı taşır; yazı sesin kısa karşılığıdır, yeni iddia eklemez.
- Geçiş: çapraz karışma YOK; eski sahne 0,2 sn söner, yenisi 0,3 sn girer (ease-out cubic). Hareketler yumuşak (≥ 0,35 sn); ani/sert kesme yok. Vurgu: halka/parıltı yerine kart kenarında 2 px altın çerçeve + hafif ölçek 1.02. Büyüteç/yakınlaştırma yalnız içerik kırpılmadan yapılır.
- İlk 3 saniye: ekranda tek başlık + hareket; logo/etiket yok. Kapanışta tek vurgu.
- Panel sahnelerinde veri satırları 0,25 sn arayla sırayla belirir (hepsi aynı anda patlamaz); en önemli satır 1–2 sn sabit kalır.
- Renk körlüğü: yalnız renkle anlam verme; etiket/ikon da kullan. Kontrast ≥ 4,5:1 (büyük metin ≥ 3:1).

## 7. KAPAK
`kapak.html` desenini kullan: 1080×1920; tüm kritik içerik 3:4 grid kırpımında (y 240–1680) ve 1:1 profil kırpımında (y 420–1500) kesilmeden. Başlık "QR menünüzü / kaç masa kullanıyor?" (satır 1 koyu yeşil, satır 2 altın DOLGU zemin üzerinde koyu metin ya da koyu yeşil; açık zeminde altın metin yasak), ≥ 104 px 800. Tüm elemanlar x=120 ekseninde, eşit 72 px boşluk. Alt: logo. Dekoratif hap/figür ekleme.

## 8. DOĞRULAMA (raporsuz bitirme)
1. Her sahnenin başı/ortası/sonundan kare al, contact sheet yap, TEK TEK İNCELE: taşma, üst üste metin, kırpık metin, hizasızlık.
2. Piksel ölçümü: başlık/kart sol kenarı x=120 ±2; içerik güvenli bölgede; kartlar arası boşluk 72 ±2; `layout.json`a yaz.
3. Kontrast ve minimum font (≥ 30 px) taraması; DOM'dan otomatik.
4. `ffprobe`: 1080×1920, 30 fps, süre, codec; `ebur128` ile −14 LUFS (±1) ve tepe.
5. Ses–ekran: her ekran yazısının giriş zamanı ilgili cümle başlangıcı −0,08 sn ±0,1 sn; tablo olarak `video-rapor.md`.
6. Rapor sonunda: doğrulanamayan her şeyi (panel adı eşleşmeyenler, tahmin edilen zamanlar) açıkça listele. "Tüm kontroller geçti" yalnız hepsi geçtiyse yaz.

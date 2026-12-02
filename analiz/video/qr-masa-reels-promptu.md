# Claude Code promptu — QR Masa Reels (25 sn) + Reels kapağı

Dal: `claude/qr-menu-instagram-strategy-rs76jf` (PR yok, ana dala push yok). Mevcut Çoklu Dil hattı DEĞİŞMEZ; yeni dosyalar `-qm` sonekli ve `analiz/video/qr-masa/` altında. Yeniden kullan: `render/` (three.js yerel kopya `vendor/three`, `render-v9.mjs`, `layout_check-v5.mjs` mantığı, `layout_kontrast.py`), `render/ses-uret.py`, `encode-v9.sh`, `tools/panel-video/giris-env.js` + `lib.js`, `tools/ig-split/qr-servis-b2.html` (bildirim balonu CSS'i `.qf-*`), `assets/brand`. `qr-menu-suite` kodunu DEĞİŞTİRME; demo site verisini DEĞİŞTİRME (panel ekranları salt okunur).

## 1) Brif
Instagram @qrmenuofficial, 1080×1920, 30 fps, ≈25 sn, 9:16. Hedef: restoran/kafe işletmecisi. Ana mesaj: Her masanın kendine ait QR kodu olsun; işletmedeki hareketi masa masa takip edin. Dil: premium, sade, kurumsal. Zemin `#F4F1E8`, ana `#0D2B22`, ikincil `#1E3D2F`, vurgu `#C9A84C` (yalnız çizgi/halka/ikon/dolgu; krem zeminde ALTIN YAZI YOK, gerekirse `#7F6419`). Font yalnız Manrope (`assets/fonts`). Altı çizili metin yok. Anlatım sesi YOK: ses efekti + ambient bed.

## 2) Bölgeler (v9 ile aynı)
- A y 270–330: etiket "QR MASA MODÜLÜ" 36 px.
- B y 330–1020: ana görsel (kroki, panel kırpması, bildirimler).
- C y 1040–1236: ekran yazısı plakası (x 65–1015, ≤2 satır, 64 px, kontrast ≥7:1).
- D y 1248–1920: yalnız dekor. METİN ve bilgi YOK (Instagram alt örtüsü). Sağ ray x>940, y 1000–1700 boş. Güvenli bölge x 65–1015.
- Hiçbir karede iki metin bloğu üst üste binmez; çıkan metin 160 ms'de söner. Geçişte her zaman bir öğe görünür (boş çukur <%15 yok).

## 3) Sahne planı (süreler `timeline-qm.js` içinde sabit; toplam 25,0 sn)
1. **Kanca 0–2,5:** Krem zemin. Metin 1. karede TAM görünür (kapak karesi olacak): "Her QR kod için ayrı ücret mi ödüyorsunuz?" (iki satır, ≥96 px, "ücret" `#0D2B22` kalın, yanında küçük QR grafiği). Giriş animasyonu 0,3 sn'yi geçmez.
2. **Problem 2,5–7,5:** B: yukarıdan sade restoran krokisi, 6 masa, hepsinde AYNI QR. C sırayla: "Tüm masalarda aynı QR kodu mu var?" → "Hangi masanın ne istediğini nasıl bileceksiniz?". 3 masada "?" balonu; sipariş/hesap/garson ikonları kısa belirir ama hangi masaya ait olduğu belli değil.
3. **Çözüm 7,5–12:** Zemin zümrüte geçer (perde, 0,3 sn). B: `qrms-module-qr-masa` panelinin GERÇEK "Toplu QR Oluştur" formu kırpması (ön ek "Masa", başlangıç 1, bitiş 30; formu DOLDUR ama GÖNDERME, hiçbir masa oluşturma). Ardından B'de bizim çizdiğimiz 5×6 QR ızgarası (30 FARKLI kod, her kartta "Masa n"; kodlar gerçek `https://plus.qrmenuofficial.com/?masa=masa-N` adreslerinden Python `qrcode` ile üretilir) 1,2 sn'de dolar. Sonra kroki geri gelir: her masada KENDİNE AİT farklı kod. C: "Masa sayınız kadar QR kod." + ikinci satır "QR başına ücret yok." (sabit `UCRET_CUMLESI=true`; kullanıcının yayınlanmış gönderilerine dayanıyor, kodda kanıtı yok; bayrağı raporda göster).
4. **Takip 12–19:** Kroki B'de; masalar sırayla altın halkayla vurgulanır, her biri için tek bildirim balonu gelir (QR Servis split 3. görseldeki stil: sol/sağ dönüşümlü, zümrüt/altın daireli ikon; zil, çanta, fiş): "Masa 7 hesap istiyor." → "Masa 3 sipariş gönderdi: sandviç." → "Masa 11 garson çağırıyor." Balon ile masa arasında ince altın bağlantı çizgisi. C: "Hangi masadan geldiği, her zaman belli."
5. **Rapor 19–22,5:** B: panelin GERÇEK `qrms-an-masalar` ("Masalar") ekranı kırpması (tüm kartlar bütün, kesik yok; üstte sabit başlık şeridi). Çubuklar sırayla dolar. Masa 5 çubuğu boş kalır ve altınla vurgulanır, yanında "0 hareket". DİĞER masalarda SAYI GÖSTERME (kaynaksız sayaç yasak; çubuk uzunluğu yalnız oransal). Rakamlar kayıt anında tarayıcıda değiştirilebilir ama videoda yalnız "0" okunur. C: "Hiç okutulmayan masalar da görünür."
6. **Kapanış 22,5–25:** Krem zemin, logo (`assets/brand`, gerçek dosya, ≥260 px, B bölgesinde), altında sade kroki ve her masada ayrı kod. C: "Restoranınızı masa masa yönetin." Etiket "QR MASA MODÜLÜ". CTA/URL/telefon YOK. Son kare ilk kareye 0,3 sn çapraz geçişle döner (döngü).

Görsel devamlılık: kroki 3. ve 6. sahnede aynı konum/ölçekte kalır; aynı altın halka dili.

## 4) Ses (yalnız efekt; `render/ses-uret-qm.py`, numpy ile sentez, telifsiz)
- Ambient bed: sahne 2'de hafif gerilim (düşük, hafif kararsız), sahne 3'te ritmi yükselir, sahne 5'te sakinleşir (kontrol hissi), sahne 6'da temiz biter.
- Efektler: kanca için kısa nötr "vuruş", QR ızgarasında hafif dijital tık dizisi (30 tık, 1,2 sn), üç bildirim için birbirinden FARKLI perde/tını, çubuk dolarken yumuşak yükselen ton, sıfır çubukta kısa alçak uyarı. Hiçbiri sert/abartılı olmasın.
- İki çıktı: `qr-masa-reels.mp4` (bed + efekt) ve `qr-masa-reels-sfx.mp4` (yalnız efekt; kullanıcı lisanslı müziği Instagram'da/düzenleyicide ekler). Toplam −14 LUFS ±1, tepe ≤ −1,5 dBTP (loudnorm 2 geçiş + alimiter), 48 kHz stereo AAC. SES TELAFFUZ yok; ses kalitesini SEN dinleyemezsin, raporda "ses kontrolü kullanıcıda" yaz.

## 5) Reels KAPAĞI (`qr-masa/kapak/`)
Çıktı: `qr-masa-kapak-A.png|jpg`, `qr-masa-kapak-B.png|jpg` (1080×1920 sRGB; jpg kalite 92, ≤2 MB), `onizleme.jpg`.
Kurallar (`kapak-promptu-v2.md` ile aynı): kritik içerik 3:4 grid kırpımında (y 240–1680) ve 1:1 profil kırpımında (y 420–1500) KESİLMEDEN; Reels güvenli bölgesi üst 270 / alt 672 / yan 65; sağ üst 160×160 boş. Kanca ≤5 kelime, 2 satır, Manrope 800, ≥170 px, satır aralığı sıkı; tek anahtar kelime altın `#C9A84C`, kalanı krem `#F4F1E8`; metin nesnenin ÜSTÜNE binmez. Üstte küçük hap (altın çerçeve, büyük harf, ≥44 px): "RESTORAN SAHİBİ İÇİN". Logo ≥260 px alt orta. CTA/URL/telefon/ekran görüntüsü YOK. Zemin zümrüt gradyan, hafif radyal parlama (kontrast), dither (banding yok); halka dokusu yok.
- A: "Hangi masa\nne istiyor?" — "masa" altın.
- B (birincil, videonun ilk karesindeki onaylı kanca ile aynı fikir): "QR başına\nücret mi?" — "ücret" altın.
Görsel (iki varyantta aynı): yakın kadraj, üç boyutlu kroki (three.js, v9 sahne kaynağı): 6 masa, her birinde FARKLI QR kodu, bir masa altın halkalı; grup genişliği ≥900 px, y 860–1420. Mevcut grid karolarından (krem/zümrüt tipografi, beyaz şerit) ayrışsın.
Doğrulama: A/B 9:16 · 3:4 · 1:1 · 330 px genişlik küçültmesi (330 px'te kanca satır yüksekliği ≥30 px), kontrast ≥4,5:1, kırpım kenarına ≥40 px; mevcut grid ekran görüntüsünün (`ekran/grid-1.jpg`) yanına kompozit montaj (`onizleme-grid.jpg`).

## 6) YASAK
Kaynaksız sayaç/süre/yüzde ve "0" dışında masa sayısı; "sınırsız", "ücretsiz" (ücret cümlesi yalnız yukarıdaki tek satır), "anında", "devrim", "AI"; rakip adı/logosu; Google/Instagram marka işaretleri; demo menüde gerçekte olmayan özellik (para birimi çevirisi vb.); QR Masa'nın hesap/garson/sipariş bildirimini kendisinin ürettiği izlenimi (bildirimler "QR Servis ile gelir": altyazıda söyleme, ama kapanışta yalnız QR Masa anlatılsın); kimlik bilgisini argv/log/ekran görüntüsü/dosyaya yazma.

## 7) Kimlik bilgisi ve panel
`PANEL_HOST=plus.qrmenuofficial.com`, `PANEL_USER`, `PANEL_PASS` yalnız ortam değişkeninden (`tools/panel-video/giris-env.js`). Yoksa DUR ve bildir. Oturum çerezleri `tools/panel-video/w/` (gitignore'da), iş bitince sil. Panelde YAZAN hiçbir eylem yapma (form doldurmak serbest, gönder/sil/kaydet YASAK).

## 8) Test ve doğrulama (hepsi geçmeden "bitti" deme)
- ffprobe: 1080×1920, 30 fps, süre 25,0 ±0,2, H.264 high, bt709, ≥5 Mbps, ses kanalı sessiz değil (silencedetect), −14 LUFS ±1, tepe ≤ −1,5 dBTP.
- `layout_check-qm.mjs`: ihlal 0 (D bölgesinde metin yok, çakışma yok, en küçük ekran yazısı ≥40 px, plaka ≥64 px, kontrast ≥4,5:1), boş çukur yok, kesik panel kartı yok.
- İlk kare = kanca metni TAM görünür (kapak karesi). 1 fps sheet + sahne sınırlarında 0,1 sn kareler (2,4–2,6 / 7,4–7,6 / 11,9–12,1 / 18,9–19,1 / 22,4–22,6).
- Doğruluk tablosu: her ekran yazısı ve sahne için kaynak (kod satırı ya da gerçek ekran kırpması) — "sınırsız" ve "ücret" cümlesi için ne dediğini açıkça yaz.
- Çıktılar: `qr-masa/out/qr-masa-reels.mp4`, `qr-masa-reels-sfx.mp4`, kapaklar, sheet'ler, `qr-masa-rapor.md` (madde madde "yapıldı/yapılamadı + kanıt"), `caption-qr-masa-reels.md` (Reels açıklaması: kısa giriş, 3 madde fayda, kapanış, 5–6 Türkçe etiket; "QR başına ücret yok" cümlesi bayrağa bağlı; hesap/garson bildirimleri için "QR Servis ile" notu).
- Commit: mp4 (≤30 MB), kapaklar, kaynak, sheet'ler, rapor; dala push (gerekirse fetch+merge), PR açma. Kimlik bilgisi/ara dosya commit etme.

DEĞİŞMEYENLER: Çoklu Dil Reels dosyaları, marka renkleri/Manrope, gerçek ekran kuralı, altı çizili yok, kimlik bilgisi yok.

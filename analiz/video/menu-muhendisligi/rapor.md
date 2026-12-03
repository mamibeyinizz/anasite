# Menü Mühendisliği Reels (40,5 sn) — rapor

- Ses: `ses/anlatim-gozde.mp3` (ElevenLabs, 39,47 sn). Sahne ve plaka süreleri sessizlik analizine göre (`timeline-mm.js`). Telaffuz ve senkron kullanıcı tarafından dinlenip onaylanmalı.
- Seçenek B uygulandı: panel ekranları gerçek değil, çizim (Köfte/Sütlaç/Dana kıyma örnek; sahne 2'de "ÖRNEK" etiketi). Gerçek panel: demoda malzeme yok, 10/69 ürünün maliyeti girilmiş (`ekran/`).
- Grup adları düz dilde (Kazandıran, Az kârlı, Fırsat, Zayıf); panelde gerçek adlar Yıldız / Çok Satan / Gizli Fırsat / Zayıf Performans.
- CTA yok. Sayı/yüzde yok. layout_check-mm: 1215 karede ihlal 0 (en küçük ekran yazısı 36 px etiket, plaka 64 px, ≤2 satır).
- Çıktı: out/menu-muhendisligi-reels.mp4 (zeminli, −14,4 LUFS, tepe −3,0), -reels-sfx.mp4 (−14,6 LUFS); 1080×1920, 30 fps, 40,5 sn.
- Kapak: kapak/kapak-altin-A (Menünüz hâlâ kazandırıyor mu?), -B (Çok satan kazandırır mı?).
- Yeniden üretim: `cd render && python3 ses-uret-mm.py /tmp/mma && for i in 0 1 2 3; do node render-mm.mjs /tmp/mmf $i 4 & done; wait; ./encode-mm.sh /tmp/mmf /tmp/mma ../out`

## v2 (canlı panel verisi, sarı zemin)
Sahne 3–6 gerçek panel kesitleriyle yeniden yapıldı (demo hub, Menü Performansı Raporu kutuları, gerçek tavsiye cümleleri, filtre). Zemin yeşil yerine altın sarı. Sahne 2 (Köfte/Sütlaç) örnek; demoda bu hikâyeyi destekleyen veri yok. Demoda malzeme yok, 10/69 ürünün maliyeti girilmiş, sipariş verisi yetersiz: gerçek kutularda Yıldız 1, Çok Satan 0, Gizli Fırsat 7, Zayıf 2. Panel adları düz dil etiketleriyle eşleştirildi (Yıldız=Kazandıran, Çok Satan=Az kârlı, Gizli Fırsat=Fırsat, Zayıf Performans=Zayıf). layout_check-mm: ihlal 0.

## v3 (mobil ekran görüntüleri)
Panel kesitleri mobil görünümden (390 px, okunur): modül kartları, istatistik kartları, tavsiye kartları, filtre. Dört grup genel görünümü masaüstü kesiti (mobilde tek sütun). Sarı zemin. layout_check-mm: ihlal 0.

## v4 (ayrı kart nesneleri, büyük başlık)
Panel kartları mobil görünümden şeffaf arka planlı ayrı nesneler olarak kesildi (render/kes/). Altyazı plakası kalktı; ses cümleleri 100 px başlık (y 300–640), nesneler y 660–1560 bölgesinde ortalı. Dört grup kartları yalnız başlık+açıklama (ürün listesi ve tavsiye çıkarıldı; tavsiyeler ayrı sahnede). Vurgu çerçevesi altın üstünde görünsün diye koyu yeşil. layout_check-mm: 1215 karede ihlal 0 (en küçük başlık 100 px).

## v5 (sözcük sözcük başlık, dikey alan)
Başlık ses sözcük zamanlarına göre tek tek (TL.W; sessizlik mikro-boşluklarına yaslı tahmin; ≤3 harfli ve <0,2 sn sözcükler bir sonrakiyle birleşir). Kanca sahnesi dolduruldu (yükselen fiyat çubukları). Nesne bölgesi y 590–1640, başlık y 262–532. layout_check-mm: ihlal 0, en küçük başlık 118 px. Sözcük zamanları tahmindir; dinleyip doğrulanmalı.

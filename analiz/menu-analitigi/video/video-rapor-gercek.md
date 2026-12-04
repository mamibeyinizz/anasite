# Menü Analitiği Reels — gerçek ekran kaydı sürümü

Dosya: out/menu-analitigi-reels-gercek.mp4 (1080×1920, 30 fps, 50,18 sn, −14,6 LUFS). Eski çizim sürüm: out/menu-analitigi-reels.mp4.

## Görüntü kaynağı
- Panel ve müşteri menüsü: plus.qrmenuofficial.com demo sitesi, gerçek ekran kaydı (CDP, 1,75x piksel, 840×900). İmleç halkası kayda enjekte edildi, gerçek sayfa üzerinde tıklanıyor.
- Hiçbir panel ekranı çizim değil. Sunulan sayılar demo sitenin gerçek paneli.

## Veri üretimi (şeffaf kayıt)
Demo sitede ürün tıklaması 0, sepet 0 idi. Boş panel çekilemeyeceği için masa 1, 2, 3, 4, 5 üzerinden gerçek menüde arama, ürün tıklama ve sepete ekleme yapıldı. SİPARİŞ GÖNDERİLMEDİ. Masa 7 ve 9'a dokunulmadı. Betikler: gercek/veri-uret.cjs, veri-uret2.cjs.
- Bu veri demo trafiğidir. Videoda "gerçek müşteri verisi" diye sunulamaz.
- Sonuç: bulunamayan aramalar (vegan burger 4–5, glütensiz makarna 2), ürün tıklamaları (Serpme Kahvaltı), 3 sepete ekleme, 3 terk edilen sepet, ₺680 sepette bekleyen tutar.
- "Mercimek çorbası" aramasındaki kayıt, betiğimin bulamadığı bir ürün adı denemesinden gelir.

## Gerçek görüntüde yapılan müdahale
- Kayıtta WhatsApp yüzen düğmesi gizlendi (arama kutusunu kapatıyordu). Sitenin kendisi değiştirilmedi.
- Tıklama sonrası odak çerçevesi kaldırıldı (blur).
- Başlıklar 2 satıra indirildi (kart y=610–1510).

## Doğrulanmayanlar
- SFX/müzik yatağı kulakla dinlenmedi; mix_n.wav kullanıldı.
- Kare kare UX kontrolü yeniden yapılmadı (yalnız örnek kareler görsel incelendi).
- Panelde kalan mavi odak çerçevesi bazı karelerde görünebilir (CSV düğmesi, Bu ay).
- Demo sitede ürün adları (Serpme Kahvaltı, Fırın Sütlaç vb.) önceki çizim sürümdeki adlardan farklı; anlatımda ürün adı geçmiyor.
- Alt güvenli alan yorumu önceki gibi (alt boşluk ≥360 px).

## Edit v3 (out/menu-analitigi-reels-edit.mp4)
- Canlı kayıt yerine 3x çözünürlükte gerçek ekran durum kareleri (gercek/yakala.cjs → gercek/kes/), kamera, yakınlaştırma, odak alanı ve dokunma göstergesi kare kare animasyonla (render/edit.html).
- Altyazı sesle kelime kelime eşlenir; anahtar kelime altın vurgu. Ses kapalı izlenmeye uygun.
- Sahne sırası: kanca → arama (yalnız arama alanı, "menüde bulunamadı") → fotoğrafsız ürün (Hünkar Beğendi) listede geçiliyor → masa ızgarası (grafik) → karartma "görmüyorsunuz" → "görünür yapar" → panel: genel, ürünler, detay oranı, masalar, bulunamayan aramalar, sepet hunisi ve ₺680 bekleyen tutar, rapor/CSV → kapanış.
- Masa ızgarası (8,6–10,6 sn) gerçek ekran değil, hareketli grafiktir.
- Her yakalama turu panele bir demo arama daha yazdı: "vegan burger" sayısı 9.
- Ses: mevcut mix_n.wav (yeni geçişlere özel efekt sesi eklenmedi).

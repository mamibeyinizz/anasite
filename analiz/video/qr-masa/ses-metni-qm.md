# QR Masa Reels — ses metni (25 sn, tek konuşmacı, sakin ve net)

Altyazı plakasındaki metin ile aynıdır (sahne 4 hariç, aşağıya bak). Sağ sütun yalnız TTS içindir; ekranda GÖRÜNMEZ.

| Sahne | Hedef süre | Görünen metin | TTS yazımı (ElevenLabs'e verilecek) |
|---|---|---|---|
| 1 Kanca | 0,1–2,4 | Her QR kod için ayrı ücret mi ödüyorsunuz? | Her kü ar kod için ayrı **ücret** mi ödüyorsunuz? |
| 2a Problem | 2,7–5,0 | Tüm masalarda aynı QR kodu mu var? | Tüm masalarda aynı kü ar kodu mu var? |
| 2b Problem | 5,1–7,3 | Hangi masanın ne istediğini nasıl bileceksiniz? | Hangi masanın ne istediğini nasıl bileceksiniz? |
| 3 Çözüm | 8,0–11,6 | Masa sayınız kadar QR kod. QR başına ücret yok. | Masa sayınız kadar kü ar kod. Kü ar başına ücret yok. |
| 4 Takip | 12,3–18,4 | Hangi masadan geldiği, her zaman belli. | Hangi masadan geldiği, her zaman belli. Hesap, sipariş, garson çağrısı: her biri kendi masasıyla gelir. |
| 5 Rapor | 19,3–21,6 | Hiç okutulmayan masalar da görünür. | Hiç okutulmayan masalar da görünür. |
| 6 Kapanış | 22,8–24,6 | Restoranınızı masa masa yönetin. | Restoranınızı masa masa yönetin. |

Toplam yaklaşık 53 kelime, konuşma ≈ 19 sn; sahneler arası boşluk 0,2–0,6 sn.

## Notlar
- **Sahne 4:** Ekranda yalnız ilk cümle yazılı (plaka). İkinci cümle (hesap, sipariş, garson çağrısı) yalnız seslendirilir, çünkü bildirim balonlarında zaten yazılı. Aynı mesajı ekranda iki kez göstermiyoruz.
- **"QR" okunuşu:** TTS'te "kü ar" yazılır (altyazıya girmez). "sandviç" bu metinde geçmiyor; bildirim balonunda yazılı.
- **Vurgu:** Sahne 1'de "ücret" hafif vurgulu. Konuşma hızı DEĞİŞTİRİLMEZ; sığmazsa cümle kısaltılır, ses hızlandırılmaz.
- **Dürüstlük:** "QR başına ücret yok" cümlesi yalnız yayıncının beyanına dayanıyor (kodda kanıt yok). `UCRET_CUMLESI=false` yapılırsa sahne 3 sesi: "Masa sayınız kadar kü ar kod." (ikinci cümle çıkar).
- **Sahne 4 ifadesi:** "Hesap, sipariş, garson çağrısı" QR Servis özellikleridir; cümle QR Masa'nın bunları ürettiğini söylemez, masanın tanındığını söyler. Bu ifadeyi değiştirme.
- **Telaffuz kontrolü kullanıcıdadır** (üretilen sesi dinleyip onaylaman gerekir).
- **Entegrasyon:** Ses gelince `encode-qm.sh` konuşmayı SFX ve zemin üstüne karıştırmalı (konuşmanın altında zemin ≈ −20 dB, ducking). Plaka ve balon süreleri konuşma başlangıçlarına göre (`timeline-qm.js`) yeniden ayarlanır; altyazı cümle başı sapması ≤0,05 sn.

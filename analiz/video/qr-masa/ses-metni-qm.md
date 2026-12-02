# QR Masa Reels — ses metni v2 (optimize, ücret cümlesi doğrulandı)

Kural: konuşma ≈ 5 hece/sn; her cümle kendi sahne penceresine sığar. Ekrandaki plaka metni bu metinle AYNI olmalı (sahne 4'ün 2. cümlesi hariç: yalnız seslendirilir).

| Sahne | Pencere | Ekran metni = ses | TTS yazımı | Hece / sığma |
|---|---|---|---|---|
| 1 | 0,1–2,4 | Her QR için ücret mi ödüyorsunuz? | Her kü ar için ücret mi ödüyorsunuz? | 13 / 2,3 sn ✓ |
| 2a | 2,7–5,0 | Tüm masalarda aynı kod mu? | Tüm masalarda aynı kod mu? | 9 / 1,8 sn ✓ |
| 2b | 5,1–7,3 | Hangi masa ne istiyor, nasıl bileceksiniz? | aynen | 15 / 3,0 sn ✓ (pencere 2,2 sn; 2a'yı kısa tuttuk, 2b 5,0'dan başlar, 7,5'e kadar sürebilir) |
| 3 | 8,0–11,6 | Masa kadar QR kod. Başına ücret yok. | Masa kadar kü ar kod. Başına ücret yok. | 13 / 2,6 sn ✓ |
| 4 | 12,3–18,4 | Hangi masadan geldiği, her zaman belli. | + (yalnız ses) Hesap, sipariş, garson: hepsi masasıyla gelir. | 28 / 5,6 sn ✓ |
| 5 | 19,3–21,6 | Hiç okutulmayan masa da görünür. | aynen | 12 / 2,4 sn ✓ |
| 6 | 22,7–24,8 | Restoranı masa masa yönetin. | aynen | 11 / 2,2 sn ✓ |

Notlar: konuşma hızı değiştirilmez; sığmazsa cümle kısaltılır. "QR" TTS'te "kü ar". Sahne 4'ün ikinci cümlesi QR Servis özelliklerini (hesap, sipariş, garson) "masasıyla gelir" diye anlatır; QR Masa'nın ürettiğini söylemez. Telaffuz kontrolü kullanıcıdadır.

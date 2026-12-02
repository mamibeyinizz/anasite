// QR Masa Reels — sahne süreleri tek yerde (toplam 25,0 sn). Tarayıcı + Node.
(function (g) {
  const TL = {
    W: 1080, H: 1920, FPS: 30, DUR: 19.5, // ses bitişi 18,65 + 0,85
    UCRET_CUMLESI: true, // kullanıcı doğruladı
    scenes: [
      { id: 1, ad: 'kanca', t0: 0, t1: 2.5 },
      { id: 2, ad: 'problem', t0: 2.5, t1: 5.6 },
      { id: 3, ad: 'cozum', t0: 5.6, t1: 9.7 },
      { id: 4, ad: 'takip', t0: 9.7, t1: 16.8 },
      { id: 6, ad: 'kapanis', t0: 16.8, t1: 19.5 },
    ],
    curtainDur: 0.3, curtains: [{ at: 5.6, to: 1 }, { at: 16.8, to: 0 }],
    loopFade: 0.3,
    krokiWin: [[2.34, 5.9, 0.16], [9.0, 19.9, 0.26]],
    panelWin: [[5.6, 7.5, 0.3, 0.3], [0, 0, 0.01, 0.01]],
    gridWin: [7.2, 9.5], gridFill: [7.2, 8.9],
    uniqueFrom: 9.0,
    // C plakaları = ses cümleleri (cansu.mp3 sessizlik analizi)
    C: [
      { a: 2.75, b: 5.5, lines: ['Her masada aynı QR kodu', 'mu kullanıyorsunuz?'] },
      { a: 5.85, b: 7.7, lines: ['Masa kadar QR kod', 'oluşturun.'] },
      { a: 7.9, b: 9.55, lines: ['QR başına ücret yok.'], ucret: true },
      { a: 9.7, b: 12.0, lines: ['Hangi masadan', 'ne istendiği belli olsun.'] },
      { a: 12.3, b: 14.05, lines: ['Masalar sipariş', 'verebilir,'] },
      { a: 14.1, b: 16.6, lines: ['garson çağırabilir,', 'hesap isteyebilir.'] },
      { a: 16.95, b: 18.7, lines: ['Restoranı masa masa', 'yönetin.'] },
    ],
    tableNums: [1, 3, 5, 7, 9, 11],
    qmarks: { tables: [1, 4, 5], a: 2.9, b: 5.5 },
    icons: [{ k: 'zil', a: 3.2, b: 4.4, x: 230 }, { k: 'canta', a: 3.7, b: 4.9, x: 540 }, { k: 'fis', a: 4.2, b: 5.4, x: 850 }],
    bubbles: [
      { a: 12.3, b: 13.9, side: 'L', masa: 7, icon: 'fis', text: 'Masa 7 hesap istiyor.' },
      { a: 13.95, b: 15.4, side: 'R', masa: 3, icon: 'canta', text: 'Masa 3 sipariş gönderdi: sandviç.' },
      { a: 15.45, b: 16.7, side: 'L', masa: 11, icon: 'zil', text: 'Masa 11 garson çağırıyor.' },
    ],
    hookOut: [2.34, 2.5],
  };
  if (typeof module !== 'undefined') module.exports = TL; else g.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);

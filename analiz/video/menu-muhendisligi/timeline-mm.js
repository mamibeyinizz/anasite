// Menü Mühendisliği Reels — sahne/ses zamanlaması (ses: ses/anlatim-gozde.mp3, sessizlik analizi). Tarayıcı + Node.
(function (g) {
  const TL = {
    W: 1080, H: 1920, FPS: 30, DUR: 40.5,
    scenes: [
      { id: 1, ad: 'kanca', t0: 0, t1: 3.7 },
      { id: 2, ad: 'neden', t0: 3.7, t1: 8.0 },
      { id: 3, ad: 'zam-maliyet', t0: 8.0, t1: 15.8 },
      { id: 4, ad: 'dort-grup', t0: 15.8, t1: 30.4 },
      { id: 6, ad: 'aralik', t0: 30.4, t1: 34.4 },
      { id: 7, ad: 'kapanis', t0: 34.4, t1: 40.5 },
    ],
    curtains: [{ at: 8.0, to: 1 }, { at: 34.4, to: 0 }], curtainDur: 0.3, loopFade: 0.3,
    // plakalar = ses cümleleri/parçaları
    C: [
      { a: 3.95, b: 5.7, lines: ['Çok sattığınız ürün…'] },
      { a: 5.75, b: 7.75, lines: ['…düşündüğünüz kadar', 'kazandırmıyor olabilir.'] },
      { a: 8.05, b: 9.4, lines: ["Menü Performansı'nda…"] },
      { a: 9.45, b: 11.1, lines: ['…malzemenin yeni', 'fiyatını girin.'] },
      { a: 11.5, b: 12.65, lines: ['O malzemeyi kullanan…'] },
      { a: 12.7, b: 13.8, lines: ['…reçeteli ürünlerin…'] },
      { a: 13.85, b: 15.5, lines: ['…maliyeti yeniden', 'hesaplanır.'] },
      { a: 16.0, b: 17.8, lines: ['Maliyet ve satış', 'verileriyle…'] },
      { a: 17.85, b: 19.7, lines: ['…ürünlerinizi dört', 'grupta görün:'] },
      { a: 20.0, b: 23.5, lines: ['Kazandıran, az kârlı,', 'fırsat, zayıf.'] },
      { a: 23.9, b: 25.9, lines: ['Her gruba hazır bir', 'tavsiye gelir:'] },
      { a: 26.25, b: 30.1, lines: ['koru, maliyeti düşür,', 'öne çıkar, gözden geçir.'] },
      { a: 30.5, b: 32.9, lines: ['Yedi, otuz veya', 'doksan günlük…'] },
      { a: 32.95, b: 34.3, lines: ['…raporları inceleyin.'] },
      { a: 34.45, b: 36.9, lines: ['Restoranı ya da kafesi', 'olan herkes için.'] },
      { a: 37.2, b: 39.4, lines: ['Kazandıranı menünüzde', 'öne çıkarın.'] },
    ],
    hookOut: [3.45, 3.7],
    // dört kutu aydınlanma zamanları (ses: Kazandıran, az kârlı, fırsat, zayıf)
    boxes: [{ k: 'kazandiran', a: 20.08 }, { k: 'azkarli', a: 21.12 }, { k: 'firsat', a: 22.15 }, { k: 'zayif', a: 22.92 }],
    tips: [{ k: 'kazandiran', t: 'Koru', a: 26.28 }, { k: 'azkarli', t: 'Maliyeti düşür', a: 26.97 }, { k: 'firsat', t: 'Öne çıkar', a: 28.24 }, { k: 'zayif', t: 'Gözden geçir', a: 29.14 }],
    seg: [{ t: '7 gün', a: 30.55 }, { t: '30 gün', a: 31.5 }, { t: '90 gün', a: 32.55 }],
  };
  if (typeof module !== 'undefined') module.exports = TL; else g.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);

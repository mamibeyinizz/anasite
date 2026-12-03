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
    W: [["Malzeme", 0.07, 0.643], ["zamlandı.", 0.643, 1.337], ["Menünüz", 1.61, 2.126], ["hâlâ", 2.126, 2.529], ["kazandırıyor mu?", 2.529, 3.466], ["Çok sattığınız", 3.978, 4.76], ["ürün,", 4.76, 5.259], ["düşündüğünüz", 5.259, 5.944], ["kadar", 5.944, 6.27], ["kazandırmıyor", 6.27, 6.948], ["olabilir.", 6.948, 7.693], ["Menü", 8.052, 8.274], ["Performansı'nda", 8.274, 9.117], ["malzemenin", 9.117, 9.726], ["yeni", 9.726, 10.03], ["fiyatını", 10.03, 10.68], ["girin.", 10.68, 11.063], ["O malzemeyi", 11.513, 12.194], ["kullanan", 12.194, 12.642], ["reçeteli", 12.642, 13.206], ["ürünlerin", 13.206, 13.771], ["maliyeti", 13.771, 14.524], ["yeniden", 14.524, 14.774], ["hesaplanır.", 14.774, 15.443], ["Maliyet", 16.048, 16.544], ["ve satış", 16.544, 17.054], ["verileriyle", 17.054, 17.844], ["ürünlerinizi", 17.844, 18.849], ["dört grupta", 18.849, 19.144], ["görün:", 19.144, 19.65], ["Kazandıran,", 20.12, 20.85], ["az kârlı,", 21.118, 21.97], ["fırsat,", 22.211, 22.677], ["zayıf.", 22.934, 23.315], ["Her gruba", 23.902, 24.429], ["hazır", 24.429, 24.94], ["bir tavsiye", 24.94, 25.468], ["gelir:", 25.468, 25.954], ["koru,", 26.329, 26.781], ["maliyeti", 26.968, 27.625], ["düşür,", 27.625, 28.074], ["öne çıkar,", 28.241, 29.027], ["gözden", 29.14, 29.69], ["geçir.", 29.69, 30.017], ["Yedi,", 30.564, 31.009], ["otuz", 31.443, 31.771], ["veya", 31.771, 32.1], ["doksan", 32.1, 32.428], ["günlük", 32.428, 32.95], ["raporları", 32.95, 33.413], ["inceleyin.", 33.413, 34.19], ["Restoranı", 34.481, 35.071], ["ya da kafesi", 35.071, 35.809], ["olan", 35.809, 36.03], ["herkes", 36.03, 36.336], ["için.", 36.336, 36.815], ["Kazandıranı", 37.235, 37.965], ["menünüzde", 37.965, 38.479], ["öne çıkarın.", 38.479, 39.29]],
    hookOut: [3.45, 3.7],
    // dört kutu aydınlanma zamanları (ses: Kazandıran, az kârlı, fırsat, zayıf)
    boxes: [{ k: 'kazandiran', a: 20.08 }, { k: 'azkarli', a: 21.12 }, { k: 'firsat', a: 22.15 }, { k: 'zayif', a: 22.92 }],
    tips: [{ k: 'kazandiran', t: 'Koru', a: 26.28 }, { k: 'azkarli', t: 'Maliyeti düşür', a: 26.97 }, { k: 'firsat', t: 'Öne çıkar', a: 28.24 }, { k: 'zayif', t: 'Gözden geçir', a: 29.14 }],
    seg: [{ t: '7 gün', a: 30.55 }, { t: '30 gün', a: 31.5 }, { t: '90 gün', a: 32.55 }],
  };
  if (typeof module !== 'undefined') module.exports = TL; else g.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);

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
    P: [{"w": [["Malzeme", 0.07], ["zamlandı.", 0.643]], "a": 0.07, "b": 1.3170000000000002}, {"w": [["Menünüz", 1.61], ["hâlâ", 2.126], ["kazandırıyor", 2.529], ["mu?", 3.188]], "a": 1.61, "b": 3.446}, {"w": [["Çok", 3.978], ["sattığınız", 4.114], ["ürün,", 4.76]], "a": 3.978, "b": 5.359}, {"w": [["düşündüğünüz", 5.259], ["kadar", 5.944]], "a": 5.259, "b": 6.319999999999999}, {"w": [["kazandırmıyor", 6.27], ["olabilir.", 6.948]], "a": 6.27, "b": 7.673}, {"w": [["Menü", 8.052], ["Performansı'nda", 8.274]], "a": 8.052, "b": 9.217}, {"w": [["malzemenin", 9.117], ["yeni", 9.726]], "a": 9.117, "b": 10.08}, {"w": [["fiyatını", 10.03], ["girin.", 10.68]], "a": 10.03, "b": 11.043}, {"w": [["O", 11.513], ["malzemeyi", 11.654], ["kullanan", 12.194]], "a": 11.513, "b": 12.741999999999999}, {"w": [["reçeteli", 12.642], ["ürünlerin", 13.206]], "a": 12.642, "b": 13.871}, {"w": [["maliyeti", 13.771], ["yeniden", 14.524], ["hesaplanır.", 14.774]], "a": 13.771, "b": 15.423}, {"w": [["Maliyet", 16.048], ["ve", 16.544], ["satış", 16.644], ["verileriyle", 17.054]], "a": 16.048, "b": 17.944000000000003}, {"w": [["ürünlerinizi", 17.844], ["dört", 18.849]], "a": 17.844, "b": 18.98}, {"w": [["grupta", 18.93], ["görün:", 19.144]], "a": 18.93, "b": 19.630000000000003}, {"w": [["Kazandıran,", 20.12], ["az", 21.118], ["kârlı,", 21.354]], "a": 20.12, "b": 22.261}, {"w": [["fırsat,", 22.211], ["zayıf.", 22.934]], "a": 22.211, "b": 23.295}, {"w": [["Her", 23.902], ["gruba", 24.078], ["hazır", 24.429]], "a": 23.902, "b": 24.990000000000002}, {"w": [["bir", 24.94], ["tavsiye", 25.04], ["gelir:", 25.468]], "a": 24.94, "b": 25.934}, {"w": [["koru,", 26.329], ["maliyeti", 26.968], ["düşür,", 27.625]], "a": 26.329, "b": 28.291}, {"w": [["öne", 28.241], ["çıkar,", 28.609], ["gözden", 29.14], ["geçir.", 29.69]], "a": 28.241, "b": 29.997}, {"w": [["Yedi,", 30.564], ["otuz", 31.443], ["veya", 31.771], ["doksan", 32.1]], "a": 30.564, "b": 32.477999999999994}, {"w": [["günlük", 32.428], ["raporları", 32.95], ["inceleyin.", 33.413]], "a": 32.428, "b": 34.17}, {"w": [["Restoranı", 34.481], ["ya", 35.071], ["da", 35.373], ["kafesi", 35.473]], "a": 34.481, "b": 35.858999999999995}, {"w": [["olan", 35.809], ["herkes", 36.03], ["için.", 36.336]], "a": 35.809, "b": 36.795}, {"w": [["Kazandıranı", 37.235], ["menünüzde", 37.965]], "a": 37.235, "b": 38.528999999999996}, {"w": [["öne", 38.479], ["çıkarın.", 38.755]], "a": 38.479, "b": 39.27}],
    hookOut: [3.45, 3.7],
    // dört kutu aydınlanma zamanları (ses: Kazandıran, az kârlı, fırsat, zayıf)
    boxes: [{ k: 'kazandiran', a: 20.08 }, { k: 'azkarli', a: 21.12 }, { k: 'firsat', a: 22.15 }, { k: 'zayif', a: 22.92 }],
    tips: [{ k: 'kazandiran', t: 'Koru', a: 26.28 }, { k: 'azkarli', t: 'Maliyeti düşür', a: 26.97 }, { k: 'firsat', t: 'Öne çıkar', a: 28.24 }, { k: 'zayif', t: 'Gözden geçir', a: 29.14 }],
    seg: [{ t: '7 gün', a: 30.55 }, { t: '30 gün', a: 31.5 }, { t: '90 gün', a: 32.55 }],
  };
  if (typeof module !== 'undefined') module.exports = TL; else g.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);

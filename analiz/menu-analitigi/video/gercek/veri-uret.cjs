// Demo sitede gerçek kullanım üretir: arama, ürün tıklama, sepete ekleme. SİPARİŞ GÖNDERMEZ.
const { chromium, devices } = require('playwright');
const BASE = 'https://plus.qrmenuofficial.com/';
// masa, aramalar, tıklanacak ürünler, sepete eklenecekler (alt küme)
const PLAN = [
  { masa: 'masa-1', ara: ['vegan burger'], tikla: ['Serpme Kahvaltı 1 Kişilik', 'Izgara Köfte', 'Sütlaç'], sepet: ['Izgara Köfte'] },
  { masa: 'masa-2', ara: ['vegan burger', 'glütensiz makarna'], tikla: ['Serpme Kahvaltı 1 Kişilik', 'Izgara Köfte'], sepet: ['Izgara Köfte', 'Sütlaç'] },
  { masa: 'masa-3', ara: ['vegan burger', 'sütsüz tatlı'], tikla: ['Serpme Kahvaltı 1 Kişilik', 'Mercimek Çorbası'], sepet: ['Serpme Kahvaltı 1 Kişilik'] },
  { masa: 'masa-5', ara: ['glütensiz makarna'], tikla: ['Serpme Kahvaltı 1 Kişilik', 'Sütlaç'], sepet: ['Sütlaç'] },
];
async function acik(p) {
  const bt = p.getByText('Menüye Git').first();
  if (await bt.isVisible().catch(() => false)) { await bt.click(); await p.waitForTimeout(2500); }
}
(async () => {
  const b = await chromium.launch();
  for (const s of PLAN) {
    const c = await b.newContext({ ...devices['iPhone 13'] });
    const p = await c.newPage();
    await p.goto(BASE + '?masa=' + s.masa, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForTimeout(2500); await acik(p);
    for (const q of s.ara) {
      const inp = p.locator('.rma-search-input');
      await inp.fill(''); await inp.type(q, { delay: 90 }); await p.waitForTimeout(2200);
      await inp.fill(''); await p.waitForTimeout(800);
    }
    for (const u of s.tikla) {
      const card = p.locator('.rma-card', { hasText: u }).first();
      if (!(await card.count())) { console.log(s.masa, 'ürün yok:', u); continue; }
      await card.scrollIntoViewIfNeeded(); await card.click(); await p.waitForTimeout(1500);
      if (s.sepet.includes(u)) { await p.locator('.qmo-add').first().click().catch(() => console.log('sepet yok', u)); await p.waitForTimeout(1200); }
      await p.locator('.rma-modal-close').first().click().catch(() => {}); await p.waitForTimeout(800);
    }
    console.log(s.masa, 'tamam');
    await c.close();
  }
  await b.close();
})();

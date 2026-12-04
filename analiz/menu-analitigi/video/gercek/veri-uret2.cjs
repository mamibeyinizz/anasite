// 2. tur: sepete ekleme (3 sn debounce için bekleyerek) ve arama üzerinden ürün bulma. SİPARİŞ GÖNDERMEZ.
const { chromium, devices } = require('playwright');
const BASE = 'https://plus.qrmenuofficial.com/';
const PLAN = [
  { masa: 'masa-1', ara: ['sütsüz tatlı'], urun: [['Izgara Köfte', true], ['Serpme Kahvaltı 1 Kişilik', false]] },
  { masa: 'masa-2', ara: [], urun: [['Izgara Köfte', true], ['Fırın Sütlaç', true]] },
  { masa: 'masa-3', ara: ['sütsüz tatlı'], urun: [['Serpme Kahvaltı 1 Kişilik', true], ['Mercimek Çorbası', false]] },
  { masa: 'masa-5', ara: [], urun: [['Fırın Sütlaç', true], ['Serpme Kahvaltı 1 Kişilik', false]] },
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
    const inp = p.locator('.rma-search-input');
    for (const q of s.ara) { await inp.fill(''); await inp.type(q, { delay: 90 }); await p.waitForTimeout(2500); await inp.fill(''); await p.waitForTimeout(800); }
    for (const [u, sepet] of s.urun) {
      await inp.fill(''); await inp.type(u, { delay: 60 }); await p.waitForTimeout(1500);
      const card = p.locator('.rma-card', { hasText: u }).first();
      if (!(await card.count())) { console.log(s.masa, 'ürün yok:', u); continue; }
      await card.click(); await p.waitForTimeout(1500);
      if (sepet) { await p.locator('.qmo-add').first().click(); await p.waitForTimeout(4500); }
      await p.locator('.rma-modal-close').first().click().catch(() => {}); await p.waitForTimeout(800);
    }
    await p.waitForTimeout(4500);
    console.log(s.masa, 'tamam');
    await c.close();
  }
  await b.close();
})();

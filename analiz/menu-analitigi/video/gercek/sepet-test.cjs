const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'] });
  const p = await c.newPage();
  await p.goto('https://plus.qrmenuofficial.com/?masa=masa-2', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(2500);
  const bt = p.getByText('Menüye Git').first();
  if (await bt.isVisible().catch(() => false)) { await bt.click(); await p.waitForTimeout(2500); }
  await p.locator('.rma-card').first().click();
  await p.waitForTimeout(1500);
  await p.locator('.qmo-add').first().scrollIntoViewIfNeeded();
  await p.screenshot({ path: 'sp1.png' });
  const info = await p.evaluate(() => [...document.querySelectorAll('.qmo-add')].map(e => ({ vis: !!e.offsetParent, txt: e.innerText, dis: e.disabled, r: JSON.stringify(e.getBoundingClientRect()) })));
  console.log(JSON.stringify(info));
  await p.locator('.qmo-add').first().click({ timeout: 5000 }).catch(e => console.log('click hata', e.message.slice(0, 120)));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: 'sp2.png' });
  await b.close();
})();

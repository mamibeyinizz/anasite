const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'] });
  const p = await c.newPage();
  await p.goto('https://plus.qrmenuofficial.com/?masa=masa-1', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(2500);
  const bt = p.getByText('Menüye Git').first();
  if (await bt.isVisible().catch(() => false)) { await bt.click(); await p.waitForTimeout(3000); }
  await p.locator('.rma-card').first().click();
  await p.waitForTimeout(2000);
  await p.screenshot({ path: 'k1.png' });
  console.log(await p.evaluate(() => [...document.querySelectorAll('button,a')].filter(e => e.offsetParent).map(e => (e.innerText || '').trim().slice(0, 30) + '|' + e.className.toString().slice(0, 40)).filter(x => x.length > 3).slice(0, 40).join('\n')));
  await b.close();
})();

const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'] });
  const p = await c.newPage();
  await p.goto('https://plus.qrmenuofficial.com/?masa=masa-1', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(2500);
  const bt = p.getByText('Menüye Git').first();
  if (await bt.isVisible().catch(() => false)) { await bt.click(); await p.waitForTimeout(3000); }
  await p.screenshot({ path: 'k0.png' });
  console.log(await p.evaluate(() => document.body.innerText.slice(-200)));
  console.log(await p.evaluate(() => [...new Set([...document.querySelectorAll('[class*=rma-]')].map(e => e.className.toString().split(' ').find(c => c.startsWith('rma-'))))].slice(0, 60).join(' ')));
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 900, height: 1200 }, storageState: '/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json' });
  const p = await c.newPage();
  for (const [pg, n] of [['urunler', 'u'], ['sepet', 's'], ['masalar', 'm']]) {
    await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-an-' + pg, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2500);
    await p.getByText('Bu ay', { exact: true }).first().click();
    await p.waitForTimeout(3500);
    await p.screenshot({ path: 'v_' + n + '.png', fullPage: true });
  }
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({
    viewport: { width: 420, height: 450 }, deviceScaleFactor: 2,
    storageState: '/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json',
    recordVideo: { dir: 'klip-test', size: { width: 840, height: 900 } },
  });
  const p = await c.newPage();
  await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-an-genel', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  await p.getByText('Bu ay', { exact: true }).first().click();
  await p.waitForTimeout(2000);
  await p.mouse.wheel(0, 400); await p.waitForTimeout(1500);
  await c.close(); await b.close();
})();

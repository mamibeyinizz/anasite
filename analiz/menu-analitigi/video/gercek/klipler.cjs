// Gerçek siteden ekran kaydı: CDP screencast (2x piksel, 840x900), imleç halkası enjekte edilir.
// Kullanım: NODE_PATH=$(npm root -g) node klipler.cjs [A B C ...]   (boşsa hepsi)
const { chromium } = require('playwright');
const fs = require('fs'); const cp = require('child_process');
const STATE = '/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json';
const PANEL = 'https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-an-';
const SITE = 'https://plus.qrmenuofficial.com/';
const W = 480, H = 514, DSF = 1.75;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const IMLEC = `(()=>{if(window.__im)return;const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #C9A84C;background:rgba(201,168,76,.28);z-index:2147483647;pointer-events:none;transition:transform .08s linear;display:none';document.documentElement.appendChild(d);window.__im=d;
addEventListener('mousemove',e=>{d.style.display='block';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px'},true);
addEventListener('mousedown',()=>{d.style.transform='scale(.6)';d.style.background='rgba(201,168,76,.7)'},true);
addEventListener('mouseup',()=>{d.style.transform='scale(1)';d.style.background='rgba(201,168,76,.28)'},true);})();`;

async function kayit(ad, sure, { panel = true, mobil = false }, adimlar) {
  const b = await chromium.launch();
  const c = await b.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: DSF,
    ...(mobil ? { isMobile: true, hasTouch: false, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Version/16.0 Mobile/15E148 Safari/604.1' } : {}),
    ...(panel ? { storageState: STATE } : {}),
  });
  await c.addInitScript(IMLEC);
  const p = await c.newPage();
  const dir = `kare-${ad}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await c.newCDPSession(p);
  const frames = [];
  cdp.on('Page.screencastFrame', async (f) => {
    frames.push({ t: f.metadata.timestamp, d: Buffer.from(f.data, 'base64') });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  const ctx = {
    p,
    async git(url) {
      for (let i = 0; i < 4; i++) {
        await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); await sleep(2200);
        const bot = await p.evaluate(() => /Just a moment|Checking your browser/i.test(document.body.innerText)).catch(() => false);
        if (!bot) break; console.log('doğrulama sayfası, tekrar', i + 1); await sleep(6000);
      }
      await p.addStyleTag({ content: '*:focus,*:focus-visible{outline:none!important}[class*=whatsapp],[class*=wa-float],[id*=whatsapp],[class*=ctc]{display:none!important}' }).catch(() => {});
    },
    async tik(loc, bekle = 700) {
      const e = typeof loc === 'string' ? p.locator(loc).first() : loc.first();
      await e.scrollIntoViewIfNeeded().catch(() => {});
      const bb = await e.boundingBox(); if (!bb) throw new Error('yok: ' + loc);
      await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 14 });
      await sleep(250); await p.mouse.down(); await sleep(90); await p.mouse.up(); await p.evaluate(() => document.activeElement && document.activeElement.blur()).catch(() => {}); await sleep(bekle);
    },
    async kaydir(px, ms = 900) { const n = 18; for (let i = 0; i < n; i++) { await p.mouse.wheel(0, px / n); await sleep(ms / n); } },
    async yaz(sel, txt, gec = 120) { await p.locator(sel).first().click(); await p.keyboard.type(txt, { delay: gec }); },
    sleep,
  };
  let t0 = 0;
  ctx.basla = async () => { await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 840, maxHeight: 900, everyNthFrame: 1 }); await sleep(150); t0 = Date.now(); };
  await adimlar(ctx);
  const kalan = sure * 1000 - (Date.now() - t0); if (kalan > 0) await sleep(kalan);
  await cdp.send('Page.stopScreencast');
  await c.close(); await b.close();
  // ilk kareden itibaren zaman çizelgesi -> concat
  const bas = frames[0].t; const lines = [];
  frames.forEach((f, i) => {
    const fn = `${dir}/f${String(i).padStart(5, '0')}.jpg`; fs.writeFileSync(fn, f.d);
    const dur = i < frames.length - 1 ? frames[i + 1].t - f.t : 0.04;
    lines.push(`file 'f${String(i).padStart(5, '0')}.jpg'`, `duration ${Math.max(dur, 0.001).toFixed(4)}`);
  });
  lines.push(`file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'`);
  fs.writeFileSync(`${dir}/liste.txt`, lines.join('\n'));
  fs.mkdirSync('klip', { recursive: true });
  cp.execSync(`ffmpeg -v error -y -f concat -safe 0 -i ${dir}/liste.txt -vf "fps=30,tpad=stop_mode=clone:stop_duration=12,scale=840:900:flags=lanczos,format=yuv420p" -t ${sure} -c:v libx264 -crf 14 -preset medium klip/${ad}.mp4`);
  const son = ((frames[frames.length - 1].t - bas)).toFixed(1);
  console.log(ad, 'kare', frames.length, 'yakalanan sn', son, 'hedef', sure);
}

const SAHNE = {
  // Müşteri telefonu: masa-4 (Masa 7 ve 9'a dokunulmaz)
  async A() {
    await kayit('A', 12.9, { panel: false, mobil: true }, async (x) => {
      await x.git(SITE + '?masa=masa-4');
      const bt = x.p.getByText('Menüye Git').first(); if (await bt.isVisible().catch(() => false)) await x.tik(bt, 1500);
      await x.p.evaluate(() => { document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"],a[href*="api.whatsapp"]').forEach((a) => { let e = a; for (let i = 0; i < 4 && e; i++, e = e.parentElement) { if (getComputedStyle(e).position === 'fixed') { e.style.display = 'none'; break; } } a.style.display = 'none'; }); });
      await x.basla();
      await x.kaydir(180, 1100); await x.sleep(500);                                   // 0–1.8: menü
      await x.tik('.rma-search-input', 500);                                           // ~2.9: arama kutusu
      await x.yaz('.rma-search-input', 'vegan burger', 100); await x.sleep(1400);       // yazım ~3.6–4.9, sonuç yok ~5.9'a kadar
      await x.p.locator('.rma-search-input').fill(''); await x.sleep(500);
      await x.kaydir(420, 2200); await x.sleep(500); await x.kaydir(-260, 1500);        // 6.4–10: ürünler arasında gezinme
    });
  },
  async B() { await kayit('B', 7.4, {}, async (x) => { await x.git(PANEL + 'genel'); await x.basla(); await x.tik(x.p.getByText('Bu ay', { exact: true }), 1500); await x.kaydir(520, 1600); await x.sleep(900); await x.kaydir(300, 1200); }); },
  async C() { await kayit('C', 5.3, {}, async (x) => { await x.git(PANEL + 'urunler'); await x.basla(); await x.tik(x.p.getByText('Bu ay', { exact: true }), 900); await x.kaydir(330, 1100); }); },
  async D() { await kayit('D', 4.0, {}, async (x) => { await x.git(PANEL + 'masalar'); await x.basla(); await x.tik(x.p.getByText('Bu ay', { exact: true }), 1200); await x.kaydir(500, 1500); }); },
  async E() { await kayit('E', 5.6, {}, async (x) => { await x.git(PANEL + 'urunler'); await x.tik(x.p.getByText('Bu ay', { exact: true }), 2800); const d = await x.p.evaluate(() => { const e = [...document.querySelectorAll('*')].find((n) => n.children.length < 3 && /^\s*Menüde Bulunamayan Aramalar\s*$/.test(n.textContent)); return e ? e.getBoundingClientRect().top - 100 : 0; }); await x.basla(); await x.sleep(500); await x.kaydir(d, 1800); await x.sleep(1500); await x.kaydir(150, 900); }); },
  async F() { await kayit('F', 5.8, {}, async (x) => { await x.git(PANEL + 'sepet'); await x.basla(); await x.tik(x.p.getByText('Bu ay', { exact: true }), 1200); await x.kaydir(560, 1500); await x.sleep(900); await x.kaydir(700, 1400); }); },
  async G() { await kayit('G', 3.4, {}, async (x) => { await x.git(PANEL + 'masalar'); await x.basla(); await x.tik(x.p.getByText('Bu ay', { exact: true }), 900); await x.tik(x.p.getByText('Bu sayfayı CSV indir'), 400).catch(() => {}); }); },
};
(async () => {
  const istek = process.argv.slice(2); const ad = istek.length ? istek : Object.keys(SAHNE);
  for (const k of ad) await SAHNE[k]();
})();

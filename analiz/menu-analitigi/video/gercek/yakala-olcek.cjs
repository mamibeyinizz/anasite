// Panel sayfalarını demo rakamları ölçeklenmiş olarak yeniden yakalar (yalnız DOM metni değişir, sitede hiçbir veri değişmez).
// Çıktı: kes/{gfull,ua,ub,kk,pp}.jpg (aynı kesit ofsetleri)
const { chromium } = require('playwright');
const fs = require('fs'); const cp = require('child_process');
const STATE = '/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json';
const PANEL = 'https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-an-';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const GIZLE = '*:focus,*:focus-visible{outline:none!important}[class*=whatsapp],[id*=whatsapp],[class*=wa-float],[class*=ctc]{display:none!important}';
// [kapsam metni (regex), kapsamda olması gereken ek metin, {eski: yeni}]
const DEG = {
  genel: [['^\\s*Men. g.r.nt.leme\\s*$', '', { '#': '312' }], ['^\\s*Tekil ziyaret', '', { '#': '87' }], ['^\\s*.r.n T.klama\\s*$', '', { '#': '118' }]],
  urunler: [['En Çok Tıklanan Ürünler', '', { '9': '64', '8': '51', '4': '12' }], ['Detay modalı açılma oranı', '', { '13': '96', '13 olay': '96 olay' }],
    ['^\\s*vegan burger\\s*$', 'ARAMA SAYISI', { '9': '38' }], ['^\\s*glütensiz makarna\\s*$', 'ARAMA SAYISI', { '2': '11' }]],
  masalar: [['^\\s*Masa 1\\s*$', 'SON HAREKET', { '47': '268', '4': '41', '11': '74' }]],
  sepet: [['^\\s*Sepete eklenen\\s*$', '', { '3': '24', '3 olay · 2 tekil ürün': '24 olay · 9 tekil ürün' }], ['^\\s*Terk edilen sepet\\s*$', '', { '3': '24', 'Terk oranı: %100 (3 sepet oturumu)': 'Terk oranı: %100 (24 sepet oturumu)' }],
    ['^\\s*Sepette bekleyen tutar\\s*$', '', { '₺680,00': '₺4.360,00' }]],
};
async function degistir(p, liste) {
  return p.evaluate((liste) => {
    const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
    const log = [];
    for (const [src, ek, map] of liste) {
      const re = new RegExp(src, 'i');
      const leaf = [...document.querySelectorAll('body *')].find((e) => re.test(own(e)) && e.getBoundingClientRect().height > 2);
      if (!leaf) { log.push('YOK ' + src); continue; }
      let e = leaf; // en küçük kart: border-radius ≥6 ve (ek metin varsa) onu içeren
      for (let k = 0; k < 10 && e.parentElement; k++, e = e.parentElement) {
        const rad = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0;
        if (rad >= 6 && e.getBoundingClientRect().height >= 80 && (!ek || e.innerText.includes(ek))) break;
      }
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, say = 0;
      while ((n = w.nextNode())) { const t = n.textContent.replace(/\s+/g, ' ').trim(); const key = (t in map) ? t : ('#' in map && /^\d+$/.test(t) ? '#' : null); if (key) { n.textContent = n.textContent.replace(n.textContent.trim(), map[key]); say++; } }
      log.push(src + ' -> ' + say);
    }
    return log;
  }, liste);
}
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 480, height: 900 }, deviceScaleFactor: 3, storageState: STATE });
  const p = await c.newPage();
  const sayfa = { genel: ['gfull', 0, 1200], urunler: null, masalar: ['kk', 0, 2600], sepet: ['pp', 0, 2200] };
  for (const pg of Object.keys(sayfa)) {
    for (let i = 0; i < 4; i++) { await p.goto(PANEL + pg, { waitUntil: 'domcontentloaded', timeout: 60000 }); await sleep(2500); if (!(await p.evaluate(() => /Just a moment/i.test(document.body.innerText)))) break; await sleep(7000); }
    await p.addStyleTag({ content: GIZLE });
    await p.getByText('Bu ay', { exact: true }).first().click(); await sleep(3500);
    await p.evaluate(() => { document.activeElement && document.activeElement.blur(); scrollTo(0, 0); });
    await p.evaluate(() => document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach((a) => { let e = a; for (let i = 0; i < 5 && e; i++, e = e.parentElement) { if (getComputedStyle(e).position === 'fixed') { e.style.display = 'none'; break; } } a.style.display = 'none'; }));
    console.log(pg, await degistir(p, DEG[pg])); await sleep(400);
    const f = `/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/${pg}.png`;
    await p.screenshot({ path: f, fullPage: true });
    const kes = pg === 'urunler' ? [['ua', 0, 1900], ['ub', 14200, 15724]] : [sayfa[pg]];
    for (const [ad, y0, y1] of kes) cp.execSync(`ffmpeg -v error -y -i ${f} -vf crop=1440:${(y1 - y0) * 3}:0:${y0 * 3} -q:v 2 kes/${ad}.jpg`);
  }
  await b.close();
})();

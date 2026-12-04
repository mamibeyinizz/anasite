import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import fs from 'node:fs'; import { serve } from './serve.mjs';
const { server, base } = await serve(); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(base + '/analiz/menu-analitigi/video/render/analitik.html'); await p.waitForFunction('window.__ready');
const res = []; const lumN = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }); return .2126 * r + .7152 * g + .0722 * b };
for (let t = 0.2; t < 50.1; t += 0.6) {
  await p.evaluate((t) => window.setT(t), t);
  const r = await p.evaluate(() => {
    const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }); return .2126 * r + .7152 * g + .0722 * b };
    const out = { minFont: 99, minFontEl: '', over: [], outside: [], lowContrast: [], axis: [] };
    const bgOf = (e) => { while (e) { const c = getComputedStyle(e).backgroundColor; const m = c.match(/[\d.]+/g); if (m && (m.length === 3 || +m[3] > 0.9)) return m.slice(0, 3).map(Number); e = e.parentElement } return [244, 241, 232] };
    for (const e of document.querySelectorAll('#root *')) {
      let op = 1, x = e; while (x && x.id !== 'root') { op *= +getComputedStyle(x).opacity; x = x.parentElement } if (op < 0.5) continue;
      const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!own) continue;
      const cs = getComputedStyle(e); const fs = parseFloat(cs.fontSize); const rc = e.getBoundingClientRect(); const tx = e.textContent.trim().slice(0, 24);
      if (fs < out.minFont) { out.minFont = fs; out.minFontEl = tx }
      if (e.scrollWidth > e.clientWidth + 1 && cs.overflow !== 'visible') out.over.push(tx);
      if (rc.right > 960.5 + 4 || rc.left < 119) { if (!e.closest('.card') || rc.right > 1015) out.outside.push([tx, Math.round(rc.left), Math.round(rc.right)]) }
      const col = cs.color.match(/[\d.]+/g).slice(0, 3).map(Number); const bg = bgOf(e);
      const L1 = lum(col), L2 = lum(bg), cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05); const need = (fs >= 24 && +cs.fontWeight >= 700) || fs >= 36 ? 3 : 4.5;
      if (cr < need) out.lowContrast.push([tx, cr.toFixed(2)]);
    }
    for (const e of document.querySelectorAll('.h,.card,#lab,#logo')) { let op = 1, x = e; while (x && x.id !== 'root') { op *= +getComputedStyle(x).opacity; x = x.parentElement } if (op < .5) continue; const rc = e.getBoundingClientRect(); out.axis.push([e.className || e.id, Math.round(rc.left), Math.round(rc.top), Math.round(rc.right), Math.round(rc.bottom)]) }
    return out;
  }); res.push({ t: +t.toFixed(1), ...r });
}
const bad = res.filter((r) => r.minFont < 30 || r.over.length || r.outside.length || r.lowContrast.length);
const axis = new Set(); res.forEach((r) => r.axis.forEach((a) => axis.add(a[0] + ':' + a[1])));
console.log('örnek sayısı', res.length, '| en küçük font', Math.min(...res.map((r) => r.minFont)), '| sorunlu kare', bad.length);
bad.slice(0, 8).forEach((r) => console.log(JSON.stringify({ t: r.t, minFont: r.minFont, minFontEl: r.minFontEl, over: r.over, outside: r.outside, low: r.lowContrast })));
console.log('sol kenarlar', [...axis].join(' '));
const maxBottom = Math.max(...res.flatMap((r) => r.axis.map((a) => a[4]))); const minTop = Math.min(...res.flatMap((r) => r.axis.map((a) => a[2])));
console.log('en üst', minTop, 'en alt', maxBottom);
fs.writeFileSync('../out/layout.json', JSON.stringify({ samples: res.length, minFont: Math.min(...res.map((r) => r.minFont)), problems: bad.length, minTop, maxBottom, axis: [...axis] }, null, 1));
await b.close(); server.close();

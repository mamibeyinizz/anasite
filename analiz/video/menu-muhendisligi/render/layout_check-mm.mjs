import { createRequire } from 'node:module'; const R = createRequire(import.meta.url); const { chromium } = R(process.env.PW_PATH || 'playwright');
import { serve } from './serve.mjs'; import fs from 'node:fs';
const TL = R('../timeline-mm.js'); const { server, base } = await serve();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(base + '/analiz/video/menu-muhendisligi/render/mm.html'); await p.waitForFunction('window.__ready');
const N = Math.round(TL.DUR * TL.FPS), viol = new Set(); let minHead = 999;
for (let f = 0; f < N; f += 2) { const t = f / TL.FPS;
  const r = await p.evaluate((t) => { window.setT(t); const vis = (e) => { let o = 1, x = e; while (x && x !== document.body) { o *= parseFloat(getComputedStyle(x).opacity); x = x.parentElement; } return o; };
    const heads = [], objs = [];
    document.querySelectorAll('.hd,#hook').forEach((e) => { if (vis(e) < 0.5) return; const rc = e.getBoundingClientRect(), cs = getComputedStyle(e); const tr = document.createRange(); tr.selectNodeContents(e); const rr = tr.getBoundingClientRect(); heads.push({ id: e.id || 'hd', x0: rr.left, x1: rr.right, y0: rr.top, y1: rr.bottom, fs: parseFloat(cs.fontSize), lines: Math.round(rr.height / (parseFloat(cs.fontSize) * 1.07)), text: e.textContent.slice(0, 28) }); });
    document.querySelectorAll('.ob,.pc,#seg,#ic div,#lst,#logo,.ch,#zam').forEach((e) => { if (vis(e) < 0.4) return; const rc = e.getBoundingClientRect(); objs.push({ id: e.id || e.className, x0: rc.left, x1: rc.right, y0: rc.top, y1: rc.bottom }); });
    return { heads, objs }; }, t);
  if (r.heads.length > 1 && !(r.heads.length === 2 && r.heads.some(h => h.id === 'hook') === false)) viol.add(`t=${t.toFixed(2)} birden çok başlık: ${r.heads.map(h=>h.text).join(' | ')}`);
  for (const h of r.heads) { minHead = Math.min(minHead, h.fs); if (h.fs < 100 && h.id !== 'hook') viol.add(`t=${t.toFixed(2)} başlık <100px`); if (h.lines > 3 && h.id !== 'hook') viol.add(`t=${t.toFixed(2)} başlık ${h.lines} satır "${h.text}"`); if (h.x1 > 1016) viol.add(`t=${t.toFixed(2)} başlık sağ taşma ${h.x1.toFixed(0)}`); if (h.y1 > 660 && h.id !== 'hook') viol.add(`t=${t.toFixed(2)} başlık alta taşıyor y${h.y1.toFixed(0)}`); }
  for (const o of r.objs) { if (o.x0 < 64 || o.x1 > 1016) viol.add(`t=${t.toFixed(2)} nesne güvenli bölge dışı ${o.id} x${o.x0.toFixed(0)}–${o.x1.toFixed(0)}`); if (o.y1 > 1580 && o.id !== 'logo') viol.add(`t=${t.toFixed(2)} nesne y>1580 ${o.id}`); for (const h of r.heads) if (h.id !== 'hook' && o.y0 < h.y1 - 2 && o.id !== 'ch' && !String(o.id).includes('ring')) viol.add(`t=${t.toFixed(2)} nesne başlıkla çakışıyor ${o.id}`); }
}
const out = { kare: N, ihlal: viol.size, enKucukBaslik: minHead, ihlaller: [...viol].slice(0, 25) };
fs.mkdirSync('../sheets', { recursive: true }); fs.writeFileSync('../sheets/layout_check-mm.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); await b.close(); server.close();

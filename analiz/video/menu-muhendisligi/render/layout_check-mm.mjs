import { createRequire } from 'node:module'; const R = createRequire(import.meta.url); const { chromium } = R(process.env.PW_PATH || 'playwright');
import { serve } from './serve.mjs'; import fs from 'node:fs';
const TL = R('../timeline-mm.js'); const { server, base } = await serve();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(base + '/analiz/video/menu-muhendisligi/render/mm.html'); await p.waitForFunction('window.__ready');
const N = Math.round(TL.DUR * TL.FPS), viol = new Set(); let minFont = 999, minPlate = 999;
for (let f = 0; f < N; f += 2) { const t = f / TL.FPS;
  const r = await p.evaluate((t) => { window.setT(t); const out = [];
    const vis = (e) => { let o = 1, x = e; while (x && x !== document.body) { o *= parseFloat(getComputedStyle(x).opacity); x = x.parentElement; } return o; };
    document.querySelectorAll('[data-role]').forEach((e) => { const o = vis(e); if (o < 0.5) return; const rc = e.getBoundingClientRect(), cs = getComputedStyle(e);
      let lines = 1; if (e.dataset.role === 'plate') lines = [...e.children].reduce((a, c) => a + Math.round(c.getBoundingClientRect().height / (parseFloat(cs.fontSize) * 1.15)), 0);
      out.push({ role: e.dataset.role, x0: rc.left, y0: rc.top, x1: rc.right, y1: rc.bottom, fs: parseFloat(cs.fontSize), text: e.textContent.slice(0, 30), lines, h: e.scrollHeight, ch: e.clientHeight, w: e.scrollWidth, cw: e.clientWidth, ln: lines }); });
    document.querySelectorAll('.pc,.pn,.bx,.li,#seg,#ic,#zam,.br,.rc').forEach((e) => { const o = vis(e); if (o < 0.5) return; const rc = e.getBoundingClientRect(); out.push({ role: 'blk', x0: rc.left, y0: rc.top, x1: rc.right, y1: rc.bottom, fs: 99, text: e.id || e.className, lines: 1, w: e.scrollWidth, cw: e.clientWidth }); });
    return out; }, t);
  for (const e of r) { const tag = `t=${t.toFixed(2)} [${e.role}] "${e.text}"`;
    if (e.role === 'plate') { minPlate = Math.min(minPlate, e.fs); if (e.fs < 64) viol.add(`${tag} plaka <64`); if (e.ln > 2) viol.add(`${tag} plaka ${e.ln} satır`); if (e.y0 < 1039 || e.y1 > 1237) viol.add(`${tag} plaka C dışı`); if (e.h > e.ch + 1) viol.add(`${tag} plaka taşıyor`); }
    if (e.role === 'hook' && (e.y0 < 270 || e.y1 > 1020)) viol.add(`${tag} kanca B dışı`);
    if (e.role === 'note' && e.y1 > 1030) viol.add(`${tag} not B dışı`);
    if (e.role !== 'plate' && e.role !== 'blk') minFont = Math.min(minFont, e.fs);
    if (e.role !== 'blk' && e.x1 > 1015 + 1) viol.add(`${tag} sağ güvenli bölge`); if (e.role === 'blk' && e.y1 > 1030 && e.text !== 'ic') viol.add(`${tag} blok B dışı y${e.y1.toFixed(0)}`); }
  const pls = r.filter((e) => e.role === 'plate'); if (pls.length > 1) viol.add(`t=${t.toFixed(2)} iki plaka aynı anda`);
}
const out = { kare: N, ihlal: viol.size, enKucukEkranYazisi: minFont, enKucukPlaka: minPlate, ihlaller: [...viol].slice(0, 25) };
fs.mkdirSync('../sheets', { recursive: true }); fs.writeFileSync('../sheets/layout_check-mm.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); await b.close(); server.close();

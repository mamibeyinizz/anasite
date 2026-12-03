import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import fs from 'node:fs'; import { serve } from './serve.mjs'; import { createRequire as cr } from 'node:module';
const TL = cr(import.meta.url)('../timeline-yf.js');
const [out, wi = 0, wn = 1, tlist] = [process.argv[2], +process.argv[3] || 0, +process.argv[4] || 1, process.argv[5]]; fs.mkdirSync(out, { recursive: true });
const { server, base } = await serve();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(base + '/analiz/yorum-feedback/video/yf/render/yf.html'); await p.waitForFunction('window.__ready', null, { timeout: 30000 });
if (tlist) { for (const t of tlist.split(',').map(Number)) { await p.evaluate((t) => window.setT(t), t); await p.screenshot({ path: `${out}/t_${t}.png` }); } }
else { const N = Math.round(TL.DUR * TL.FPS); for (let f = wi; f < N; f += wn) { await p.evaluate((t) => window.setT(t), f / TL.FPS); await p.screenshot({ path: `${out}/f_${String(f).padStart(4, '0')}.png` }); } }
await b.close(); server.close(); console.log('bitti', wi);

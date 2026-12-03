import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import { serve } from './serve.mjs'; import fs from 'node:fs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const { server, base } = await serve();
const b = await chromium.launch(); for (const s of [1, 2, 3, 4, 5]) { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(base + `/analiz/video/menu-muhendisligi/render/still-mm.html?s=${s}`); await p.waitForFunction('document.body.dataset.ready'); await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}/still-${s}.png` }); await p.close(); }
await b.close(); server.close();

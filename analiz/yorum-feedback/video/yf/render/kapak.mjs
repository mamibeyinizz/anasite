import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import { serve } from './serve.mjs'; import fs from 'node:fs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const { server, base } = await serve();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto(base + '/analiz/yorum-feedback/video/yf/render/kapak.html'); await p.waitForFunction('document.body.dataset.ready'); await p.waitForTimeout(300);
await p.screenshot({ path: `${out}/kapak-yorum.png` }); await b.close(); server.close();

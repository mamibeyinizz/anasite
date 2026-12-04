import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import { serve } from '../yorum-feedback/video/yf/render/serve.mjs'; import fs from 'node:fs';
const [out, qs = ''] = [process.argv[2], process.argv[3] || '']; fs.mkdirSync(out, { recursive: true }); const { server, base } = await serve();
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
await p.goto(base + '/analiz/profil/logo.html' + (qs ? '?' + qs : '')); await p.waitForFunction('document.body.dataset.ready'); await p.waitForTimeout(300);
await p.screenshot({ path: `${out}/${qs ? 'logo-v2' : 'taslak'}.png` }); await b.close(); server.close();

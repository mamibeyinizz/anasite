import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
import fs from 'node:fs'; import { serve } from './serve.mjs';
const { server, base } = await serve(); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto(base + '/analiz/menu-analitigi/video/render/kapak-analitik-ux.html'); await p.waitForSelector('body[data-ready]');
fs.mkdirSync('../kapak', { recursive: true });
await p.screenshot({ path: '../kapak/kapak-analitik-ux.png' });
const m = await p.evaluate(() => { const r = (id) => { const b = document.getElementById(id).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)] }; return { lab: r('lab'), h: r('h'), r: r('r'), s: r('s'), logo: r('logo') } });
console.log(JSON.stringify(m)); await b.close(); server.close();

const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:900,height:1200},storageState:'/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json'});const p=await c.newPage();
await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-module-qr-analiz',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
const hs=await p.evaluate(()=>[...document.querySelectorAll('.wrap a')].filter(a=>/Genel Bak|Ürünler|Masalar|Sepet/.test(a.innerText)).map(a=>[a.innerText.split('\n')[0],a.href]));console.log(JSON.stringify(hs));
let i=1;for(const [n,h] of hs){await p.goto(h,{waitUntil:'networkidle'});await p.waitForTimeout(2500);await p.screenshot({path:`s${i}.png`,fullPage:true});console.log(i,n,p.url());i++}
await b.close()})();

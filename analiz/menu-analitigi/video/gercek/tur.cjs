const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:900,height:1200},storageState:'/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json'});const p=await c.newPage();
await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-module-qr-analiz',{waitUntil:'networkidle'});await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.wrap a,.wrap button,.wrap select')].slice(0,60).map(e=>e.tagName+'|'+(e.innerText||e.value||'').trim().slice(0,30)+'|'+(e.getAttribute('href')||e.id||e.className).slice(0,60)).join('\n')));
await p.screenshot({path:'a0.png',fullPage:true});await b.close()})();

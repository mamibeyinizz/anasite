const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1000,height:1400},storageState:'/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json'});const p=await c.newPage();
await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-module-qr-masa',{waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);
const t=await p.evaluate(()=>{const o=[];document.querySelectorAll('input,a,code,td,[data-url],[data-link]').forEach(e=>{const v=e.value||e.href||e.getAttribute('data-url')||e.getAttribute('data-link')||'';if(/plus\.qrmenuofficial\.com\/[^ ]*(masa|table|qr|m=|t=)/i.test(v)&&!/wp-admin/.test(v))o.push(v)});return [...new Set(o)].slice(0,25)});
console.log(t.join('\n'));await p.screenshot({path:'qr0.png'});await b.close()})();

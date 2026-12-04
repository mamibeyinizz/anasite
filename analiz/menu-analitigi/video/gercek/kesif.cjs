const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
await p.goto('https://plus.qrmenuofficial.com/qrm',{waitUntil:'networkidle',timeout:60000});
console.log(p.url(), await p.title());
console.log(await p.evaluate(()=>[...document.querySelectorAll('input,button,a')].slice(0,40).map(e=>e.tagName+'|'+(e.name||e.id||'')+'|'+(e.type||'')+'|'+(e.innerText||e.href||'').slice(0,40)).join('\n')));
await p.screenshot({path:'kesif.png'});await b.close()})();

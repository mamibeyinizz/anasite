const { chromium, devices } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
await p.goto('https://plus.qrmenuofficial.com/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(2500);
console.log(p.url(),await p.title());
console.log(await p.evaluate(()=>[...document.querySelectorAll('a,button,input')].slice(0,50).map(e=>e.tagName+'|'+(e.innerText||e.placeholder||'').trim().slice(0,30)+'|'+(e.getAttribute('href')||e.className).slice(0,70)).join('\n')));
await p.screenshot({path:'m0.png'});await b.close()})();

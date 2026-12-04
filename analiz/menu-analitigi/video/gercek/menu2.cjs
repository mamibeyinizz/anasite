const { chromium, devices } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
await p.goto('https://plus.qrmenuofficial.com/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(2000);
await p.getByText('Menüye Git').first().click();await p.waitForTimeout(3500);
console.log(p.url());
console.log(await p.evaluate(()=>[...document.querySelectorAll('input,button,a,[class*=product],[class*=item]')].filter(e=>e.offsetParent).slice(0,45).map(e=>e.tagName+'|'+(e.innerText||e.placeholder||'').trim().replace(/\n/g,' ').slice(0,40)+'|'+(e.getAttribute('href')||e.className).toString().slice(0,60)).join('\n')));
await p.screenshot({path:'m1.png'});await b.close()})();

const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:900,height:1200},storageState:'/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json'});const p=await c.newPage();
for(const [pg,n] of [['genel','g'],['urunler','u'],['masalar','m'],['sepet','s']]){
await p.goto('https://plus.qrmenuofficial.com/wp-admin/admin.php?page=qrms-an-'+pg,{waitUntil:'networkidle'});
await p.getByText('Bu ay',{exact:true}).first().click();await p.waitForTimeout(3000);
const t=await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ').slice(0,900));console.log(pg,t.slice(200,900));
await p.screenshot({path:`ay_${n}.png`,fullPage:false});}
await b.close()})();

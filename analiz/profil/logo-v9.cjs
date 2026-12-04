const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
await p.goto('file://'+process.cwd()+'/logo-v9.html');await p.waitForFunction(()=>document.title==='ok');
await p.screenshot({path:'logo-v9/qr-menu-official-avatar-1080.png',omitBackground:true});await b.close()})();

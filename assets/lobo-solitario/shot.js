const {chromium}=require('playwright');const [,,f,out]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+require('path').resolve(f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.locator('#st').screenshot({path:out});await b.close()})();

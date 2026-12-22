const {chromium}=require('playwright');const path=require('path');const [,,dir,out,...names]=process.argv;
(async()=>{const b=await chromium.launch();
for(const n of names){const tr=n.startsWith('cortina');const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:tr?1:2});
await p.goto('file://'+path.resolve(dir,n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
await p.locator('#st').screenshot({path:path.join(out,n+'.png'),omitBackground:tr});await p.close();console.log(n)}
await b.close()})();

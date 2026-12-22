// node shot2.js arquivo.html saida.png [escala] [transparente]
const {chromium}=require('playwright');const [,,f,out,sc,tr]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+(sc||1)});
await p.goto('file://'+require('path').resolve(f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.locator('#st').screenshot({path:out,omitBackground:!!tr});await b.close()})();

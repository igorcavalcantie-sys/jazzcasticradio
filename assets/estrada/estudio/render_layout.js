// uso: node render_layout.js "<NO AR>" "<titulo>" "<rotulo estudio>" saida.png
const {chromium}=require('playwright');const [,,a,t,l,out]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/layout.html');await p.evaluate(()=>document.fonts.ready);
await p.evaluate(([a,t,l])=>L(a,t,l),[a,t,l]);await p.waitForTimeout(200);
await p.locator('#st').screenshot({path:out,omitBackground:true});await b.close()})();

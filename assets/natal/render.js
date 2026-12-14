// usage: node render.js page.html outdir scenes.json duration fps
const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const [,,page,out,sj,dur,fps]=process.argv;fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:960}});
await p.goto('file://'+page);await p.waitForTimeout(400);
await p.evaluate(s=>setScenes(s),JSON.parse(fs.readFileSync(sj)));
const n=Math.round(dur*fps);const el=await p.$('#st');
for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);await el.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();

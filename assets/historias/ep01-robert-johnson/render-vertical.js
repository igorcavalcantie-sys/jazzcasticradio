const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const [,,page,out,sj,cj,t0,t1,fps]=process.argv;fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+page);await p.waitForTimeout(500);
await p.evaluate(([s,c])=>setScenes(s,c),[JSON.parse(fs.readFileSync(sj)),JSON.parse(fs.readFileSync(cj))]);
const el=await p.$('#st');const a=Math.round(t0*fps),z=Math.round(t1*fps);
for(let i=a;i<z;i++){await p.evaluate(t=>render(t),i/fps);await el.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:90});}
await b.close();})();

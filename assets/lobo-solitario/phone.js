const fs=require('fs');const {chromium}=require('playwright');
const CSS=`@font-face{font-family:Osw;src:url(oswald.ttf)}@font-face{font-family:Pf;src:url(playfairi.ttf)}
html,body{margin:0;background:transparent}#st{width:1080px;height:1920px;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 20% 25%,rgba(255,176,74,.35),transparent 18%),radial-gradient(circle at 85% 15%,rgba(255,176,74,.25),transparent 14%),radial-gradient(circle at 75% 80%,rgba(255,176,74,.22),transparent 16%),radial-gradient(circle at 15% 85%,rgba(255,176,74,.18),transparent 15%),linear-gradient(#1a120c,#0c0807);filter:blur(4px)}
.ph{position:absolute;left:150px;top:250px;width:780px;height:1440px;border-radius:84px;background:#070708;box-shadow:0 0 0 3px #3a2a1c,0 40px 120px rgba(0,0,0,.8),0 0 140px rgba(255,176,74,.15)}
.sc{position:absolute;inset:22px;border-radius:64px;overflow:hidden;background:#14100d;background-image:radial-gradient(rgba(255,210,150,.04) 2px,transparent 2px);background-size:36px 36px}
.hd{height:170px;background:#1e1712;display:flex;align-items:flex-end;padding:0 36px 26px;gap:22px;border-bottom:2px solid #2c2118}
.av{width:84px;height:84px;border-radius:50%;background:#3a2a1c;position:relative;overflow:hidden}.av:after{content:"";position:absolute;left:22px;top:14px;width:40px;height:40px;border-radius:50%;background:#0b0807;box-shadow:0 46px 0 12px #0b0807}
.nm{font:500 46px Osw;color:#f3e6c8;line-height:1}.on{font:300 28px Osw;color:#c9a45c;margin-top:6px;letter-spacing:1px}
.ms{padding:40px 34px;display:flex;flex-direction:column;gap:26px}
.b{max-width:560px;padding:22px 30px 34px;border-radius:30px;font:400 42px/1.22 Osw;position:relative;letter-spacing:.3px}
.b small{position:absolute;right:20px;bottom:8px;font:300 20px Osw;opacity:.6}
.j{align-self:flex-start;background:#efe3c8;color:#2a2118;border-bottom-left-radius:8px}
.t{align-self:flex-end;background:#c9a45c;color:#1a1208;border-bottom-right-radius:8px}
.big{font-size:56px;max-width:620px}
.st{position:absolute;left:90px;width:900px;display:flex;align-items:center;gap:24px;padding:26px 34px;border-radius:40px;background:rgba(20,14,10,.88);border:2px solid rgba(201,164,92,.6);box-shadow:0 20px 60px rgba(0,0,0,.6)}
.st .av{width:76px;height:76px;flex:none}.st .k{font:300 26px Osw;color:#c9a45c;letter-spacing:1px}.st .x{font:400 46px Osw;color:#f3e6c8;line-height:1.15}`;
const conv=[['j','Mas é presencial, né? Por esse valor.','21:14'],['t','É online, mas ao vivo. Quer fazer uma aula experimental?','21:16'],['j','Não me adapto. Não seria melhor pra VOCÊ dar aula presencial?','21:17'],['t','Online é a única opção.','21:19'],['j','Nossa. Então é do seu jeito e pronto?','21:19'],['j','A Bia disse que você era legal. Acho que ela se enganou.','21:20'],['t','?????','21:24']];
const phone=(msgs,big)=>`<div class="bg"></div><div class="ph"><div class="sc"><div class="hd"><div class="av"></div><div><div class="nm">Joana</div><div class="on">online</div></div></div><div class="ms">${msgs.map(([w,x,h])=>`<div class="b ${w}${big?' big':''}">${x}<small>${h}</small></div>`).join('')}</div></div></div>`;
const story=(arr)=>arr.map((x,i)=>`<div class="st" style="top:${330+i*190}px"><div class="av"></div><div><div class="k">JOANA RESPONDEU AO SEU STORY</div><div class="x">${x}</div></div></div>`).join('');
const jobs={'tela-p1c1-gancho':phone([['j','Tá caro demais pra não ser presencial!','21:17']],true)};
for(let n=1;n<=7;n++) jobs[`tela-p1c4-conversa-${n}`]=phone(conv.slice(Math.max(0,n-5),n));
const SR=['Nem chama, né?','Tá com raiva de mim?','Vamos tomar uma. Eu pago. E peço desculpas.'];
for(let n=1;n<=3;n++) jobs[`overlay-p2c2-stories-${n}`]=story(SR.slice(0,n));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [k,v] of Object.entries(jobs)){fs.writeFileSync(k+'.html',`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div id="st">${v}</div></body></html>`);
 await p.goto('file://'+__dirname+'/'+k+'.html');await p.evaluate(()=>document.fonts.ready);await p.locator('#st').screenshot({path:k+'.png',omitBackground:true});}
await b.close();console.log(Object.keys(jobs).join(' '))})();

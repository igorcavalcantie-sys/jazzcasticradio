const fs=require('fs');const {place,STAND,SIT,page}=require('./lib');
const GL='#e8c27a',BLUE='#8fb0ff';
const dog=(x,y,s)=>{const d=`<ellipse cx="0" cy="0" rx="72" ry="30"/><circle cx="66" cy="-6" r="25"/><path d="M80 -2 q30 4 34 14 q-14 10 -40 4z"/><path d="M52 -24 q-6 -26 14 -22 q4 18 -2 30z"/><path d="M-70 -4 q-30 -10 -20 -30" stroke="currentColor" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M40 20 h70 q8 0 8 8 h-80z"/>`;
 return `<g color="${BLUE}" opacity=".45" transform="translate(${x+3} ${y-2}) scale(${s})">${d.replace(/<path d="M-70/,'<path d="M-70')}</g><g color="#07080b" fill="#07080b" transform="translate(${x} ${y}) scale(${s})">${d}</g>`.replace(/<g color="([^"]+)" opacity/,'<g color="$1" fill="$1" opacity');};
const chair=(x,y,s,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})" fill="#0b0a0c"><rect x="-50" y="-110" width="100" height="14" rx="4"/><rect x="38" y="-260" width="14" height="160" rx="4"/><rect x="38" y="-262" width="14" height="10" fill="#3a2a1c"/><rect x="-46" y="-98" width="10" height="98"/><rect x="38" y="-98" width="10" height="98"/></g>`;
// sala base
function sala(o={}){const dark=o.dark;let s=`
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0c12"/><stop offset="1" stop-color="#16131a"/></linearGradient>
<radialGradient id="tvl" cx="960" cy="860" r="950" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7fa2ff" stop-opacity=".35"/><stop offset=".6" stop-color="#3a5aa8" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="lamp" cx="330" cy="1000" r="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb04a" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<rect width="1080" height="1920" fill="url(#wall)"/>
<!-- janela com céu (Journey to the Stars) --><g transform="translate(250 0)">
<rect x="70" y="330" width="360" height="470" fill="#0a1430"/>${Array.from({length:22},(_,i)=>`<circle cx="${90+(i*97)%330}" cy="${350+(i*61)%300}" r="${1.5+(i%3)}" fill="#fff4d6" opacity="${.4+(i%4)*.15}"/>`).join('')}
<g fill="#060810"><rect x="70" y="660" width="80" height="140"/><rect x="150" y="610" width="60" height="190"/><rect x="250" y="690" width="110" height="110"/><rect x="360" y="640" width="70" height="160"/></g><g fill="#d99a47" opacity=".6"><rect x="168" y="640" width="10" height="14"/><rect x="380" y="670" width="10" height="14"/><rect x="280" y="720" width="10" height="14"/></g>
<rect x="64" y="324" width="372" height="482" fill="none" stroke="#1d1a22" stroke-width="12"/><line x1="250" y1="330" x2="250" y2="800" stroke="#1d1a22" stroke-width="8"/>
${o.breeze?`<path d="M30 300 Q120 420 60 560 Q200 650 150 840 L40 840 L20 300Z" fill="#2a1c22"/><path d="M470 300 Q600 420 560 560 Q700 640 650 820 L480 840 L460 300Z" fill="#2a1c22"/>`:`<rect x="30" y="300" width="60" height="540" fill="#22181c"/><rect x="410" y="300" width="60" height="540" fill="#22181c"/>`}
<rect x="10" y="290" width="480" height="14" fill="#141016"/></g>
<!-- porta da cozinha -->
<rect x="50" y="640" width="190" height="660" fill="${o.doorLight?'#3a2412':'#050506'}"/><rect x="42" y="632" width="206" height="676" fill="none" stroke="#1d1a22" stroke-width="10"/>
${o.doorLight?'<rect x="50" y="640" width="190" height="660" fill="#ffb04a" opacity=".25" filter="url(#b14)"/>':''}
<!-- aparador: TV, toca-discos, minibar (Dez anos) -->
<rect x="840" y="760" width="220" height="140" rx="6" fill="#050507"/><rect x="850" y="770" width="200" height="120" fill="${dark?'#5d79c4':'#6e8fe0'}" opacity=".9"/>
<g fill="#1a2440" opacity=".9"><rect x="915" y="795" width="60" height="95"/><path d="M935 815 q10-12 20 0 v70 h-20z" fill="#0b1020"/></g>
<rect x="840" y="1060" width="240" height="22" fill="#2a1d14"/><rect x="850" y="1082" width="220" height="200" fill="#1a120c"/><line x1="960" y1="1090" x2="960" y2="1275" stroke="#2a1d14" stroke-width="4"/>
<rect x="850" y="1030" width="100" height="30" rx="3" fill="#120d0a"/><circle cx="892" cy="1040" r="18" fill="#050404"/><line x1="925" y1="1036" x2="905" y2="1044" stroke="#c9a45c" stroke-width="3"/>
${[975,1000,1025,1050].map((x,i)=>`<rect x="${x}" y="${1000-(i%2)*12}" width="20" height="${60+(i%2)*12}" rx="5" fill="${['#6b3a12','#3a4a2a','#5c2e14','#2a1d14'][i]}"/><rect x="${x+6}" y="${986-(i%2)*12}" width="8" height="16" fill="#1a120c"/>`).join('')}
<!-- piso -->
<rect y="1300" width="1080" height="620" fill="#0b0a0c"/><rect y="1300" width="1080" height="3" fill="#7fa2ff" opacity=".15"/>
${dark?'':'<rect width="1080" height="1920" fill="url(#lamp)"/>'}
<!-- sofá -->
<rect x="250" y="1060" width="80" height="380" rx="30" fill="#1f1a1e"/><rect x="250" y="1220" width="540" height="160" rx="24" fill="#1b1619"/><rect x="760" y="1170" width="70" height="270" rx="28" fill="#211b1f"/><rect x="270" y="1380" width="20" height="40" fill="#0b0a0c"/><rect x="760" y="1380" width="20" height="40" fill="#0b0a0c"/>
${o.nodog?'':dog(410,1196,1.45)}
${o.ele!==false?place(SIT('m','short',o.eleP||{arms:[[[0,-246],[30,-182],[82,-172]],[[24,-246],[52,-180],[96,-176]]],legs:[[[0,-106],[90,-102],[150,-96],[170,-90]],[[0,-106],[84,-98],[140,-92],[160,-86]]]}),560,1340,1.9,false,{rim:BLUE,rimOp:.6}):''}
${o.vis==='door'?place(STAND('m','short',{heavy:1,glasses:GL}),150,1300,1.65,false,{rim:'#ffb04a',rimOp:.7}):''}
${o.vis==='chair'?chair(900,1660,1.45,false)+place(SIT('m','short',{heavy:1,glasses:GL,arms:[[[0,-246],[34,-180],[70,-190]],[[24,-246],[56,-180],[88,-196]]]}),930,1660,2.1,true,{rim:'#ffb04a',rimOp:.75,dx:-4}):''}
${o.vis==='leave'?place(STAND('m','short',{heavy:1,glasses:GL,headFace:-1}),150,1300,1.65,true,{rim:'#ffb04a',rimOp:.7}):''}
${o.vis==='ghost'?`<g opacity=".35">${place(STAND('m','short',{heavy:1,glasses:GL}),150,1300,1.65,false,{rim:'#ffd59a',rimOp:.9})}</g>`:''}
${o.vis!=='chair'?chair(930,1600,1.3,true):''}
<rect width="1080" height="1920" fill="url(#tvl)"/>
${o.breeze?'<rect width="1080" height="1920" fill="#ffb04a" opacity=".14"/><g stroke="#ffd59a" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"><path d="M480 700 q120 -30 220 10"/><path d="M420 820 q160 -40 300 0"/><path d="M500 940 q120 -30 240 0"/></g>':''}
${dark?'<rect width="1080" height="1920" fill="#000" opacity=".45"/><rect width="1080" height="1920" fill="url(#tvl)"/>':''}`;
return s;}
// closes
const close=(who,o={})=>{const ele=who==='ele';let s=`<rect width="1080" height="1920" fill="${ele?'#0d0f18':'#140d09'}"/>`;
 s+= ele? `<circle cx="1000" cy="900" r="600" fill="#7fa2ff" opacity=".18" filter="url(#b60)"/><rect x="0" y="1150" width="1080" height="770" fill="#16121a"/><rect x="-40" y="900" width="560" height="420" rx="60" fill="#1b1619"/>`
 : `<rect x="300" y="300" width="460" height="1100" fill="#3a2412"/><rect x="300" y="300" width="460" height="1100" fill="#ffb04a" opacity=".22" filter="url(#b30)"/><circle cx="80" cy="900" r="600" fill="#7fa2ff" opacity=".12" filter="url(#b60)"/>`;
 const pose=ele?SIT('m','short',o.lean?{S:[34,-244],head:[48,-284],tilt:10,arms:[[[20,-240],[60,-190],[90,-200]],[[40,-240],[76,-186],[104,-196]]]}:{}):SIT('m','short',{heavy:1,glasses:GL,tilt:o.tilt||0});
 s+=place(pose,ele?300:780,ele?2350:2350,4.6,!ele,{rim:ele?BLUE:'#ffb04a',rimOp:.75,dx:ele?5:-5});
 return s;};
const S={'v01-frente-a-frente':sala({vis:'chair',dark:1}),'v02-sala':sala({}),'v03-porta':sala({}),'v04-visitante-porta':sala({vis:'door',doorLight:1}),
 'v05-cadeira':sala({vis:'chair'}),'v06-close-ele':close('ele'),'v06-close-visitante':close('vis'),'v07-close-ele-inclinado':close('ele',{lean:1}),
 'v08-despedida':sala({vis:'leave',doorLight:1}),'v09-brisa':sala({vis:'ghost',breeze:1,doorLight:1}),'v10-sala-vazia':sala({})};
for(const [k,v] of Object.entries(S)) fs.writeFileSync(`cena-${k}.html`,page(v));console.log(Object.keys(S).join(' '));

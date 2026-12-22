// A arte de não fazer nada — cenas (estilo cartaz retrô colorido)
const fs=require('fs');
const C={teal:'#0f4c5c',teal2:'#0b3945',coral:'#e4572e',coral2:'#b83f1e',mus:'#f3a712',cream:'#f6eedd',ink:'#1b1b2a',grey:'#8d8f99',grey2:'#6c6e78',skin:'#e8b48a',skin2:'#c98f66',wood:'#a0522d',plum:'#5b2a4a',red:'#e2231a'};
const head=`@font-face{font-family:Osw;src:url(oswald.ttf)}@font-face{font-family:Pf;src:url(playfairi.ttf)}body{margin:0;background:transparent}#st{width:1080px;height:1920px;position:relative;overflow:hidden}`;
const defs=`<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter><filter id="glow"><feGaussianBlur stdDeviation="10"/></filter><filter id="b30"><feGaussianBlur stdDeviation="30"/></filter>
<pattern id="str" width="90" height="10" patternUnits="userSpaceOnUse"><rect width="90" height="10" fill="${C.teal}"/><rect width="45" height="10" fill="${C.teal2}"/></pattern>
<pattern id="cur" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="${C.coral}"/><rect x="40" width="20" height="10" fill="${C.coral2}"/></pattern>
<radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>`;
const GR=`<rect width="1080" height="1920" filter="url(#gr)"/>`;
// ---------- personagens ----------
function joaoFace(mood){const k=C.ink;
 if(mood==='laugh') return `<path d="M-36 -258 q14-14 28 0 M8 -258 q14-14 28 0" stroke="${k}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M-40 -226 q40 70 80 0z" fill="#7a1f1f" stroke="${k}" stroke-width="5" stroke-linejoin="round"/><path d="M-34 -224 h68 l-4 12 h-60z" fill="${C.cream}"/><path d="M-36 -282 q14-14 28-4 M8 -286 q14-10 28 4" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(mood==='talk') return `<circle cx="-22" cy="-252" r="6" fill="${k}"/><circle cx="22" cy="-252" r="6" fill="${k}"/><path d="M-24 -222 q24 34 48 0z" fill="#7a1f1f" stroke="${k}" stroke-width="5" stroke-linejoin="round"/><path d="M-20 -221 h40 l-3 7 h-34z" fill="${C.cream}"/><path d="M-34 -272 q12-12 24-2 M10 -274 q12-10 24 2" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(mood==='worried') return `<circle cx="-22" cy="-250" r="6" fill="${k}"/><circle cx="22" cy="-250" r="6" fill="${k}"/><ellipse cx="0" cy="-214" rx="10" ry="13" fill="#7a1f1f" stroke="${k}" stroke-width="5"/><path d="M-36 -270 q12-14 26 -12 M10 -282 q12 -2 26 12" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 return `<circle cx="-22" cy="-250" r="6" fill="${k}"/><circle cx="22" cy="-250" r="6" fill="${k}"/><path d="M-32 -222 q32 40 64 0 q-32 12 -64 0z" fill="${C.cream}" stroke="${k}" stroke-width="5" stroke-linejoin="round"/><path d="M-34 -268 q12-10 24 0 M10 -268 q12-10 24 0" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;}
const joao=(x,y,mood='smile')=>`<g transform="translate(${x} ${y})">
 <path d="M-95 0 q0-150 95-150 q95 0 95 150z" fill="${C.grey}"/><path d="M-20 -150 l20 70 l20-70z" fill="${C.cream}"/><path d="M-8 -140 l8 60 l8-60z" fill="${C.coral}"/>
 <path d="M-40 -150 l40 85 l-55 -40z M40 -150 l-40 85 l55 -40z" fill="${C.grey2}"/>
 <rect x="-18" y="-185" width="36" height="40" fill="${C.skin2}"/>
 <g transform="rotate(${mood==='laugh'?-8:0} 0 -190)"><ellipse cx="0" cy="-245" rx="62" ry="72" fill="${C.skin}"/><ellipse cx="-62" cy="-240" rx="10" ry="16" fill="${C.skin2}"/><ellipse cx="62" cy="-240" rx="10" ry="16" fill="${C.skin2}"/>
 <path d="M-64 -260 q4-70 66-70 q60 0 62 62 q-30-40-70-38 q-40 2-58 46z" fill="${C.ink}"/>${joaoFace(mood)}</g></g>`;
function liamFace(mood){const k=C.ink;let eyes=`<circle cx="60" cy="-310" r="5" fill="${k}"/><circle cx="18" cy="-310" r="5" fill="${k}"/>`,mouth,brow='';
 if(mood==='talk') mouth=`<ellipse cx="42" cy="-270" rx="12" ry="8" fill="#7a1f1f" stroke="${k}" stroke-width="4"/>`;
 else if(mood==='polite'){mouth=`<path d="M22 -274 q20 18 40 0" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;brow=`<path d="M2 -344 q14-8 26 0 M46 -344 q14-8 26 0" stroke="${k}" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
 else if(mood==='serious'){mouth=`<path d="M26 -270 h32" stroke="${k}" stroke-width="6" stroke-linecap="round"/>`;brow=`<path d="M2 -340 l26 4 M46 -336 l26 -4" stroke="${k}" stroke-width="5" stroke-linecap="round"/>`;}
 else mouth=`<path d="M24 -270 q18 10 36 0" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 return eyes+mouth+brow;}
const liamHead=(mood)=>`<rect x="8" y="-262" width="34" height="44" fill="${C.skin2}"/>
 <ellipse cx="30" cy="-312" rx="56" ry="66" fill="${C.skin}"/><ellipse cx="-24" cy="-306" rx="9" ry="15" fill="${C.skin2}"/>
 <path d="M-26 -300 q-10-90 70-88 q46 4 40 40 q-30-26-60-14 q-30 14-50 62z" fill="#9a8f86"/><path d="M-20 -318 q20-50 60-58" stroke="#c9c2bb" stroke-width="7" fill="none"/>
 <circle cx="58" cy="-312" r="20" fill="${C.cream}" fill-opacity=".25" stroke="${C.ink}" stroke-width="6"/><circle cx="16" cy="-312" r="20" fill="${C.cream}" fill-opacity=".25" stroke="${C.ink}" stroke-width="6"/><line x1="36" y1="-314" x2="38" y2="-314" stroke="${C.ink}" stroke-width="6"/>${liamFace(mood)}`;
const liam=(x,y,mood='neutral')=>`<g transform="translate(${x} ${y})">
 <path d="M-30 -10 h150 q22 0 26 22 l18 190 h-44 l-14-150 h-136z" fill="${C.ink}"/>
 <rect x="128" y="196" width="78" height="30" rx="14" fill="${C.cream}"/><rect x="128" y="218" width="78" height="8" fill="#d8d0bf"/>
 <path d="M-60 -10 q-10-190 60-215 q70-10 90 30 q20 60 10 185z" fill="${C.mus}"/>
 <path d="M60 -170 q70 40 80 110 l-26 10 q-20-50-70-70z" fill="${C.mus}"/><circle cx="118" cy="-52" r="17" fill="${C.skin}"/>${liamHead(mood)}</g>`;
const liamStand=(x,y,mood='neutral')=>`<g transform="translate(${x} ${y})">
 <path d="M-40 0 l-6 330 h40 l14-250 l14 250 h40 l-6-330z" fill="${C.ink}"/>
 <rect x="-56" y="326" width="58" height="26" rx="12" fill="${C.cream}"/><rect x="18" y="326" width="58" height="26" rx="12" fill="${C.cream}"/>
 <path d="M-62 10 q-12-200 62-225 q74 10 76 225z" fill="${C.mus}"/><path d="M-60 -170 q-26 90 -16 170 l22 0 q-4-80 14-150z M74 -170 q26 90 16 170 l-22 0 q4-80 -14-150z" fill="#dc9410"/>
 <circle cx="-62" cy="8" r="16" fill="${C.skin}"/><circle cx="84" cy="8" r="16" fill="${C.skin}"/>
 <g transform="translate(-28 0)">${liamHead(mood)}</g></g>`;
// ---------- placa ----------
function placa(x,y,s,state){const on=state!=='off';const txt=state==='off'?'RISOS':state;
 return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-240" y="-75" width="480" height="150" rx="18" fill="${C.ink}"/><rect x="-224" y="-59" width="448" height="118" rx="10" fill="${on?C.red:'#4a1512'}"/>
 ${Array.from({length:14},(_,i)=>`<circle cx="${-210+i*32.3}" cy="-67" r="5" fill="${on?'#ffe9a8':'#3a2a20'}"/><circle cx="${-210+i*32.3}" cy="67" r="5" fill="${on?'#ffe9a8':'#3a2a20'}"/>`).join('')}
 ${on?`<text x="0" y="34" text-anchor="middle" font-family="Osw" font-size="96" fill="#fff" filter="url(#glow)" opacity=".85" letter-spacing="10">${txt}</text>`:''}
 <text x="0" y="34" text-anchor="middle" font-family="Osw" font-size="96" fill="${on?'#fff':'#6a2a24'}" letter-spacing="10">${txt}</text></g>`;}
// ---------- palco ----------
function stage(o={}){const sign=o.sign||'off';return `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs>
<rect width="1080" height="1920" fill="url(#str)"/>
${o.noCurtain?'':`<path d="M0 0 h300 q-40 500 40 1200 h-340z" fill="url(#cur)"/><path d="M1080 0 h-300 q40 500 -40 1200 h340z" fill="url(#cur)"/>`}
<rect width="1080" height="110" fill="${C.coral2}"/><path d="M0 110 ${Array.from({length:18},()=>`q30 50 60 0`).join(' ')} V0 H0z" fill="${C.coral}"/>
${placa(540,275,1,sign)}
<ellipse cx="540" cy="1230" rx="560" ry="150" fill="${C.coral2}"/><ellipse cx="540" cy="1205" rx="560" ry="150" fill="${C.mus}"/><ellipse cx="540" cy="1205" rx="470" ry="112" fill="#f7bf3e"/>
<ellipse cx="540" cy="900" rx="420" ry="520" fill="url(#spot)"/>
<g><rect x="120" y="900" width="420" height="200" rx="40" fill="${C.teal2}"/><rect x="100" y="1020" width="470" height="120" rx="36" fill="#14687c"/><rect x="90" y="960" width="70" height="180" rx="30" fill="${C.teal2}"/><rect x="510" y="960" width="70" height="180" rx="30" fill="${C.teal2}"/><rect x="130" y="1140" width="18" height="40" fill="${C.ink}"/><rect x="520" y="1140" width="18" height="40" fill="${C.ink}"/></g>
${o.liam?liam(290,1020,o.liam):''}
${joao(830,960,o.joao||'smile')}
<g><path d="M640 960 h380 l-20 230 h-340z" fill="${C.wood}"/><rect x="630" y="945" width="400" height="26" rx="6" fill="#7a3b1e"/><path d="M700 1010 h260" stroke="${C.mus}" stroke-width="10"/><path d="M700 1040 h260" stroke="${C.mus}" stroke-width="4"/>
<rect x="700" y="905" width="44" height="44" rx="6" fill="${C.cream}"/><rect x="712" y="895" width="20" height="14" fill="${C.ink}"/>
<rect x="900" y="925" width="70" height="24" fill="${C.cream}" transform="rotate(-6 935 937)"/></g>
${Array.from({length:8},(_,i)=>{const x=100+i*125+(i%2)*10,y=1420+(i%2)*25,up=o.bob?((i%3)-1)*14:0;return `<g transform="translate(${x} ${y+up})" opacity=".85"><path d="M-60 360 q0-160 60-160 q60 0 60 160z" fill="${C.plum}"/><circle cx="0" cy="130" r="55" fill="${C.plum}"/></g>`}).join('')}
${Array.from({length:9},(_,i)=>{const x=40+i*125+(i%2)*20,y=1560+(i%2)*30,up=o.bob?(((i+1)%3)-1)*16:0;return `<g transform="translate(${x} ${y+up})"><path d="M-70 360 q0-170 70-170 q70 0 70 170z" fill="${C.ink}"/><circle cx="0" cy="120" r="62" fill="${C.ink}"/>${o.hands?`<path d="M-58 230 l-30-120 l22-6 l26 110z M58 230 l30-120 l-22-6 l-26 110z" fill="${C.ink}"/>`:''}</g>`}).join('')}
${GR}</svg>`;}
// cortinas (camadas transparentes)
const curtain=(side)=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs>
<g ${side==='R'?'transform="translate(1080 0) scale(-1 1)"':''}><rect x="0" y="0" width="560" height="1920" fill="url(#cur)"/><path d="M560 0 q-30 900 10 1920 h-20 q-40-1000-10-1920z" fill="${C.coral2}"/>
<rect x="0" y="1860" width="560" height="60" fill="${C.coral2}"/><path d="M0 1860 ${Array.from({length:9},()=>`q31 30 62 0`).join(' ')}" fill="none" stroke="${C.mus}" stroke-width="8"/></g></svg>`;
// placa em close
const signClose=(state)=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs><rect width="1080" height="1920" fill="url(#str)"/>
${state!=='off'?`<ellipse cx="540" cy="900" rx="600" ry="420" fill="${C.red}" opacity=".35" filter="url(#b30)"/>`:''}${placa(540,900,2,state)}
<rect x="300" y="640" width="12" height="120" fill="${C.ink}"/><rect x="768" y="640" width="12" height="120" fill="${C.ink}"/><rect x="260" y="0" width="12" height="650" fill="${C.ink}" opacity=".0"/>${GR}</svg>`;
// plateia em close (rostos)
function audFaces(choke){const cols=['#e8b48a','#c98f66','#a8714d','#f0c9a0','#8a5a3c'];const shirts=[C.coral,C.mus,'#14687c',C.plum,C.cream,'#3f7d4a'];
 let s='';const rows=[[1050,0.95],[1330,1.1],[1640,1.25]];
 rows.forEach(([y,sc],r)=>{const n=r===2?4:5;for(let i=0;i<n;i++){const x=(r===2?135:110)+i*(r===2?270:215)+(r===1?50:0);const idx=r*5+i;const isC=choke&&r===1&&i===2;
  const skin=isC?'#e0604a':cols[(idx*3)%5];const sh=shirts[(idx*7)%6];const tilt=choke&&!isC?(i<2?14:-14):((idx%3)-1)*8;
  s+=`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-80 300 q0-170 80-170 q80 0 80 170z" fill="${sh}"/><g transform="rotate(${tilt} 0 60)"><ellipse cx="0" cy="40" rx="58" ry="66" fill="${skin}"/>
  <path d="M-58 30 q0-80 58-80 q58 0 58 80 q-20-50-58-50 q-38 0-58 50z" fill="${['#2a1d14','#5a3a1a','#1b1b2a','#8a6a3a','#c9c2bb'][(idx*2)%5]}"/>
  ${isC?`<path d="M-30 30 l16 10 M-14 30 l-16 10 M14 30 l16 10 M30 30 l-16 10" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="78" rx="18" ry="14" fill="#5a1010"/><path d="M40 -10 q10 10 4 22" stroke="#9fd3ff" stroke-width="6" fill="none" stroke-linecap="round"/>`
   : choke?`<circle cx="-20" cy="34" r="6" fill="${C.ink}"/><circle cx="20" cy="34" r="6" fill="${C.ink}"/><ellipse cx="0" cy="76" rx="9" ry="11" fill="#5a1010"/>`
   :`<path d="M-30 32 q10-12 20 0 M10 32 q10-12 20 0" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-26 62 q26 46 52 0z" fill="#7a1f1f" stroke="${C.ink}" stroke-width="4"/>`}</g>
  ${isC?`<path d="M-30 190 q30-60 60-50 l10 22 q-30 0-50 40z" fill="${skin}"/>`:''}</g>`;}});
 return `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs><rect width="1080" height="1920" fill="${C.teal2}"/><rect width="1080" height="1920" fill="url(#str)" opacity=".5"/>
 <ellipse cx="540" cy="200" rx="700" ry="500" fill="url(#spot)"/>${s}${GR}</svg>`;}
// Liam de pé na plateia, com spot
const audStand=()=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".05"/><stop offset="1" stop-color="#fff6d8" stop-opacity=".4"/></linearGradient></defs>
<rect width="1080" height="1920" fill="#0d2f38"/><path d="M470 0 h140 l260 1700 h-660z" fill="url(#cone)"/><ellipse cx="540" cy="1700" rx="330" ry="70" fill="#fff6d8" opacity=".25"/>
${Array.from({length:7},(_,i)=>`<g transform="translate(${-20+i*190} 1180)"><path d="M-80 560 q0-200 80-200 q80 0 80 200z" fill="${C.plum}"/><circle cx="0" cy="290" r="66" fill="${C.plum}"/></g>`).join('')}
${liamStand(560,1360,'neutral')}
${Array.from({length:6},(_,i)=>`<g transform="translate(${70+i*190+(i>=3?60:0)} 1400)"><path d="M-90 560 q0-210 90-210 q90 0 90 210z" fill="${C.ink}"/><circle cx="0" cy="270" r="72" fill="${C.ink}"/></g>`).filter((_,i)=>i!==2&&i!==3).join('')}
${GR}</svg>`;
// Liam sentado de volta na plateia (vista do palco)
const audSeat=()=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs><rect width="1080" height="1920" fill="#0d2f38"/>
<ellipse cx="540" cy="1100" rx="520" ry="600" fill="url(#spot)" opacity=".6"/>
${Array.from({length:6},(_,i)=>`<g transform="translate(${30+i*205} 640)"><path d="M-80 560 q0-200 80-200 q80 0 80 200z" fill="${C.plum}"/><circle cx="0" cy="290" r="66" fill="${C.plum}"/></g>`).join('')}
<g transform="translate(160 920)"><path d="M-90 560 q0-210 90-210 q90 0 90 210z" fill="${C.ink}"/><circle cx="0" cy="270" r="72" fill="${C.ink}"/></g>
<g transform="translate(930 920)"><path d="M-90 560 q0-210 90-210 q90 0 90 210z" fill="${C.ink}"/><circle cx="0" cy="270" r="72" fill="${C.ink}"/></g>
<g transform="translate(540 1240)"><path d="M-130 380 q-10-230 130-250 q140 20 130 250z" fill="${C.mus}"/><rect x="-130" y="370" width="260" height="400" fill="${C.mus}"/><g transform="translate(-40 420) scale(1.35)">${liamHead('serious')}</g></g>
<rect y="1800" width="1080" height="120" fill="#2a1418"/>${GR}</svg>`;
// casa
function casa(){const mini=stage({sign:'RISOS',liam:'polite',joao:'laugh'}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(GR,'');
return `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}
<radialGradient id="tvg" cx="760" cy="980" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e4572e" stop-opacity=".32"/><stop offset=".5" stop-color="#f3a712" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<clipPath id="scr"><rect x="560" y="820" width="400" height="300" rx="14"/></clipPath></defs>
<rect width="1080" height="1920" fill="#0c0c14"/>
<rect x="120" y="280" width="420" height="560" fill="#0a1430"/>${Array.from({length:26},(_,i)=>`<circle cx="${140+(i*97)%380}" cy="${300+(i*61)%420}" r="${1.5+(i%3)}" fill="#fff4d6" opacity="${.4+(i%4)*.15}"/>`).join('')}
<g fill="#060810"><rect x="120" y="700" width="90" height="140"/><rect x="210" y="650" width="70" height="190"/><rect x="320" y="720" width="120" height="120"/><rect x="440" y="680" width="100" height="160"/></g>
<g fill="#d99a47" opacity=".55"><rect x="236" y="680" width="10" height="14"/><rect x="470" y="710" width="10" height="14"/><rect x="350" y="750" width="10" height="14"/></g>
<rect x="114" y="274" width="432" height="572" fill="none" stroke="#1d1a22" stroke-width="14"/><line x1="330" y1="280" x2="330" y2="840" stroke="#1d1a22" stroke-width="9"/>
<rect x="540" y="800" width="440" height="340" rx="24" fill="#050507"/>
<g clip-path="url(#scr)"><rect x="560" y="820" width="400" height="300" fill="${C.teal}"/><g transform="translate(598 760) scale(.3)">${mini}</g></g>
<rect x="560" y="820" width="400" height="300" rx="14" fill="#000" opacity=".18"/>
<rect x="700" y="1140" width="120" height="30" fill="#050507"/><rect x="520" y="1170" width="480" height="24" fill="#2a1d14"/><rect x="540" y="1194" width="440" height="200" fill="#1a120c"/>
<rect width="1080" height="1920" fill="url(#tvg)"/>
<rect y="1394" width="1080" height="526" fill="#0b0a0c"/>
${(()=>{const g=`<rect x="-20" y="1300" width="560" height="210" rx="40"/><rect x="-20" y="1220" width="80" height="290" rx="30"/><path d="M60 1290 q0-60 60-62 l340 -10 q40 0 44 40 l0 40z"/><circle cx="96" cy="1200" r="52"/><path d="M40 1180 q30-40 90-20 l-10 40z"/><path d="M150 1215 q-60 -10 -80 -40" stroke-width="30" fill="none" stroke-linecap="round"/><ellipse cx="240" cy="1266" rx="70" ry="34"/><circle cx="296" cy="1256" r="24"/><path d="M290 1236 q-4-22 12-20 q4 14 -2 26z"/><path d="M400 1236 l60-24 l8 16 l-60 22z"/>`;
 return `<g fill="#f0a060" stroke="#f0a060" opacity=".9" transform="translate(9 -6)">${g}</g><g fill="#07080b" stroke="#07080b">${g}</g>`})()}
${GR}</svg>`;}
const title=()=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs><rect width="1080" height="1920" fill="${C.coral}"/>
${Array.from({length:24},(_,i)=>`<path d="M540 960 L${540+1600*Math.cos(i*Math.PI/12)} ${960+1600*Math.sin(i*Math.PI/12)} L${540+1600*Math.cos((i+.5)*Math.PI/12)} ${960+1600*Math.sin((i+.5)*Math.PI/12)}z" fill="${C.coral2}" opacity=".5"/>`).join('')}
<circle cx="540" cy="960" r="400" fill="${C.cream}"/><circle cx="540" cy="960" r="380" fill="none" stroke="${C.ink}" stroke-width="6"/>
<text x="540" y="860" text-anchor="middle" font-family="Osw" font-size="84" fill="${C.ink}" letter-spacing="14">A ARTE DE</text>
<text x="540" y="1010" text-anchor="middle" font-family="Osw" font-size="150" fill="${C.coral2}">NÃO FAZER</text>
<text x="540" y="1150" text-anchor="middle" font-family="Osw" font-size="150" fill="${C.coral2}">NADA</text>
<text x="540" y="1460" text-anchor="middle" font-family="Pf" font-size="56" fill="${C.cream}">uma crônica da Jazzcastic</text>${GR}</svg>`;
const endCard=()=>`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defs}</defs><rect width="1080" height="1920" fill="#0c0c14"/>
<text x="540" y="930" text-anchor="middle" font-family="Osw" font-size="96" fill="${C.mus}" letter-spacing="6">JAZZCASTIC FM 88.2</text>
<text x="540" y="1010" text-anchor="middle" font-family="Pf" font-size="52" fill="${C.cream}">Música, cultura e história</text>${GR}</svg>`;
const out={
 'w-off':stage({sign:'off',liam:'neutral'}),
 'w-off-serio':stage({sign:'off',liam:'serious',joao:'smile'}),
 'w-talk':stage({sign:'off',liam:'talk',joao:'smile'}),
 'w-joao-talk':stage({sign:'off',liam:'neutral',joao:'talk'}),
 'w-joao-worried':stage({sign:'off',liam:'talk',joao:'worried'}),
 'w-apl':stage({sign:'APLAUSOS',liam:'polite',joao:'smile',hands:1}),
 'w-apl-joao':stage({sign:'APLAUSOS',liam:'polite',joao:'talk',hands:1}),
 'w-apl-vazio':stage({sign:'APLAUSOS',joao:'talk',hands:1}),
 'w-off-vazio':stage({sign:'off',joao:'smile'}),
 'w-ris':stage({sign:'RISOS',liam:'polite',joao:'laugh',bob:1}),
 'w-ris-serio':stage({sign:'RISOS',liam:'serious',joao:'laugh',bob:1}),
 'placa-off':signClose('off'),'placa-risos':signClose('RISOS'),'placa-aplausos':signClose('APLAUSOS'),
 'plateia-risos':audFaces(false),'plateia-engasgo':audFaces(true),
 'plateia-liam-pe':audStand(),'plateia-liam-sentado':audSeat(),
 'casa':casa(),'titulo':title(),'fim':endCard(),
 'cortina-L':curtain('L'),'cortina-R':curtain('R')};
for(const [n,svg] of Object.entries(out)) fs.writeFileSync('html/'+n+'.html',`<!doctype html><meta charset="utf-8"><style>${head}</style><div id="st">${svg}</div>`);
console.log(Object.keys(out).join(' '));

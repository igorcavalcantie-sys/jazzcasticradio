const fs=require('fs');const {place,STAND,WALK,SIT,RIDE,bike,page,L}=require('./lib');
const S={};
const lights=(y0,y1,sag,n,op=1)=>{let s=`<path d="M-20 ${y0} Q540 ${(y0+y1)/2+sag} 1100 ${y1}" stroke="#1a100a" stroke-width="3" fill="none"/>`;
 for(let i=1;i<n;i++){const t=i/n,x=-20+1120*t,y=(1-t)*(1-t)*y0+2*t*(1-t)*((y0+y1)/2+sag)+t*t*y1;
  s+=`<circle cx="${x}" cy="${y+10}" r="22" fill="#ffd890" opacity="${.35*op}" filter="url(#b6)"/><circle cx="${x}" cy="${y+10}" r="7" fill="#fff1c8" opacity="${op}"/>`;}return s;};
const sunset=(sunY=1000)=>`<linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1310"/><stop offset=".45" stop-color="#6e3a1e"/><stop offset=".62" stop-color="#d98a3e"/><stop offset=".7" stop-color="#f2b25e"/><stop offset="1" stop-color="#2a170e"/></linearGradient>
<rect width="1080" height="1920" fill="url(#ss)"/><circle cx="740" cy="${sunY}" r="260" fill="#ffd48a" opacity=".35" filter="url(#b60)"/><circle cx="740" cy="${sunY}" r="110" fill="#ffe2a6"/>`;
const city=(base,col)=>`<g fill="${col}"><rect x="-10" y="${base-260}" width="170" height="300"/><rect x="150" y="${base-180}" width="140" height="220"/><rect x="280" y="${base-320}" width="120" height="360"/><rect x="400" y="${base-150}" width="200" height="190"/><rect x="600" y="${base-230}" width="110" height="270"/><rect x="700" y="${base-120}" width="160" height="160"/><rect x="850" y="${base-280}" width="240" height="320"/></g>`;
const glass=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-13" y="-58" width="26" height="58" rx="4" fill="#e8a03a" opacity=".9"/><rect x="-13" y="-66" width="26" height="12" rx="4" fill="#fff0d0" opacity=".9"/><rect x="-11" y="-52" width="5" height="44" fill="#ffe3a8" opacity=".6"/></g>`;

// P1C2 bar ao ar livre, fim de tarde, a turma
S['p1c2-turma']=sunset(1010)+city(1160,'#4a2a1a')+lights(620,700,90,12)+lights(760,820,70,10,.8)+
`<rect y="1150" width="1080" height="770" fill="#1c110b"/><rect y="1150" width="1080" height="6" fill="#f2b25e" opacity=".35"/>
<g fill="#120a06"><ellipse cx="180" cy="1330" rx="120" ry="20"/><rect x="172" y="1330" width="16" height="200"/><ellipse cx="930" cy="1300" rx="110" ry="18"/><rect x="922" y="1300" width="16" height="190"/></g>`+
place(SIT('f','pony'),110,1520,1,false,{dark:'#140c08'})+place(SIT('m','short'),1000,1480,.95,true,{dark:'#140c08'})+glass(200,1325,.8)+glass(905,1295,.8)+
place(STAND('m','short',{arms:[[[-38,-306],[-48,-234],[-46,-162]],[[38,-306],[56,-240],[62,-200]]],extra:glass(66,-196,.9)}),270,1780,1.75,false,{dark:'#0d0806'})+
place(STAND('f','pony',{arms:[[[-34,-306],[-44,-234],[-40,-162]],[[34,-306],[110,-300],[170,-318]]]}),560,1790,1.75,false,{dark:'#0d0806'})+
place(STAND('f','long',{tilt:-4,arms:[[[-34,-306],[-46,-240],[-20,-200]],[[34,-306],[42,-234],[40,-164]]]}),850,1790,1.75,true,{dark:'#0d0806'});

// P1C3 Joana falando, Téo atento
S['p1c3-conversa']=sunset(880)+`<g filter="url(#b14)" opacity=".8">${city(1080,'#4a2a1a')}${lights(560,640,90,10)}</g>`+
`<rect y="1080" width="1080" height="840" fill="#1c110b"/>`+
place(SIT('f','long',{tilt:-6,arms:[[[0,-246],[50,-214],[70,-286]],[[24,-246],[52,-180],[96,-176]]]}),210,1780,2.1,false,{dark:'#0d0806'})+
place(SIT('m','short',{S:[22,-246],head:[34,-286],tilt:6,arms:[[[10,-242],[40,-180],[96,-176]],[[30,-242],[60,-182],[100,-180]]]}),870,1780,2.1,true,{dark:'#0d0806'})+
`<rect x="300" y="1395" width="480" height="26" rx="6" fill="#0d0806"/><rect x="300" y="1395" width="480" height="4" fill="#f2b25e" opacity=".6"/><rect x="528" y="1421" width="24" height="420" fill="#0d0806"/>`+glass(430,1395,1.1)+glass(650,1395,1.1);

// P1C5 Téo no sofá, encarando o celular
S['p1c5-interrogacao']=`<rect width="1080" height="1920" fill="#100e14"/>
<rect x="80" y="420" width="420" height="620" fill="#0b1426"/><g fill="#d99a47" opacity=".7"><rect x="120" y="820" width="14" height="20"/><rect x="180" y="760" width="14" height="20"/><rect x="250" y="880" width="14" height="20"/><rect x="330" y="800" width="14" height="20"/><rect x="420" y="860" width="14" height="20"/></g>
<g fill="#070a12"><rect x="80" y="840" width="90" height="200"/><rect x="170" y="780" width="70" height="260"/><rect x="300" y="860" width="120" height="180"/><rect x="420" y="800" width="80" height="240"/></g>
<rect x="74" y="414" width="432" height="632" fill="none" stroke="#1d1a22" stroke-width="14"/><line x1="290" y1="420" x2="290" y2="1040" stroke="#1d1a22" stroke-width="10"/>
<circle cx="900" cy="700" r="300" fill="#ffb04a" opacity=".22" filter="url(#b60)"/><path d="M850 640 h100 l-20 -80 h-60z" fill="#e8b268"/><rect x="896" y="640" width="8" height="700" fill="#0b0a0d"/>
<rect x="120" y="1210" width="880" height="260" rx="40" fill="#1b1512"/><rect x="90" y="1180" width="100" height="300" rx="40" fill="#221a15"/><rect x="930" y="1180" width="100" height="300" rx="40" fill="#221a15"/>
<rect y="1470" width="1080" height="450" fill="#0a0809"/>`+
place(SIT('m','short',{tilt:20,arms:[[[0,-246],[40,-176],[92,-208]],[[24,-246],[62,-182],[96,-212]]],extra:`<rect x="86" y="-236" width="22" height="38" rx="4" fill="#dfe8ff" transform="rotate(-20 97 -217)"/>`}),470,1440,2.2,false,{rim:'#9fb6ff',rimOp:.35})+
`<circle cx="690" cy="940" r="110" fill="#bcd0ff" opacity=".22" filter="url(#b30)"/>
<g font-family="Pf" fill="#f2c46d" text-anchor="middle"><text x="620" y="560" font-size="150" opacity=".9">?</text><text x="790" y="470" font-size="96" opacity=".7">?</text><text x="470" y="470" font-size="80" opacity=".55">?</text><text x="880" y="640" font-size="64" opacity=".5">?</text><text x="380" y="640" font-size="56" opacity=".4">?</text></g>`;

// bar à noite (interior com palco)
const barInt=(couple=true)=>`<rect width="1080" height="1920" fill="#120c09"/>
<g stroke="#1d1410" stroke-width="3">${Array.from({length:24},(_,i)=>`<line x1="0" y1="${300+i*40}" x2="1080" y2="${300+i*40}"/>`).join('')}</g>
<polygon points="470,0 610,0 860,1130 220,1130" fill="#ffcf8a" opacity=".10"/>
<ellipse cx="540" cy="1120" rx="380" ry="40" fill="#ffb04a" opacity=".25" filter="url(#b30)"/>
<rect x="160" y="1110" width="760" height="40" fill="#24170f"/><rect x="160" y="1110" width="760" height="5" fill="#ffb04a" opacity=".5"/>
<g fill="#ffc97a" opacity=".9">${[[200,170],[540,120],[880,170]].map(([x,y])=>`<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#2a1d14" stroke-width="3"/><path d="M${x-40} ${y+30} Q${x} ${y-14} ${x+40} ${y+30}Z" fill="#2a1d14"/><circle cx="${x}" cy="${y+40}" r="60" fill="#ffc97a" opacity=".35" filter="url(#b14)"/>`).join('')}</g>`+
// trio: baixo, sax, piano
`<g color="#0a0706">`+place(STAND('m','short',{arms:[[[-38,-306],[-20,-250],[10,-230]],[[38,-306],[60,-260],[30,-190]]]}),330,1110,.75,false,{rimOp:.7})+
`<path d="M375 905 q20 40 6 80 q30 40 10 90 q-12 32-44 32 q-38 0-44-34 q-8-50 26-86 q-10-44 30-82z" fill="#0a0706"/><rect x="370" y="840" width="6" height="70" fill="#0a0706"/>`+
place(STAND('m','short',{tilt:-14,arms:[[[-38,-306],[10,-280],[30,-320]],[[38,-306],[40,-250],[30,-230]]],extra:`<path d="M30 -330 q26 40 14 130 q-6 34 -34 28 q-20-4-10-30" stroke="#0a0706" stroke-width="16" fill="none" stroke-linecap="round"/>`}),540,1110,.78,false,{rimOp:.7})+
`<path d="M650 980 h200 q30 0 30 30 v100 h-230z" fill="#0a0706"/><rect x="650" y="972" width="230" height="10" fill="#ffb04a" opacity=".4"/>`+
place(SIT('m','short',{arms:[[[0,-246],[30,-200],[70,-210]],[[24,-246],[52,-196],[90,-212]]]}),690,1110,.75,true,{rimOp:.6})+`</g>`+
// mezanino
`<rect y="1150" width="1080" height="770" fill="#0d0907"/><rect y="1180" width="1080" height="12" fill="#3a2717"/><rect y="1180" width="1080" height="3" fill="#ffb04a" opacity=".45"/>
${Array.from({length:14},(_,i)=>`<rect x="${20+i*80}" y="1192" width="10" height="120" fill="#2a1c12"/>`).join('')}<rect y="1312" width="1080" height="10" fill="#2a1c12"/>`+
(couple?place(SIT('f','long',{arms:[[[0,-246],[40,-184],[86,-178]],[[24,-246],[52,-180],[96,-176]]]}),180,1900,1.9,false)+place(SIT('m','short'),900,1900,1.9,true)+
`<rect x="330" y="1560" width="420" height="22" rx="6" fill="#050404"/><rect x="330" y="1560" width="420" height="4" fill="#ffb04a" opacity=".6"/><rect x="528" y="1582" width="24" height="340" fill="#050404"/>`+glass(440,1560)+glass(640,1560)+
`<rect x="532" y="1528" width="16" height="32" fill="#efe3c8"/><circle cx="540" cy="1518" r="7" fill="#ffd27a"/><circle cx="540" cy="1520" r="70" fill="#ffb04a" opacity=".3" filter="url(#b14)"/>`:'');
S['p2c1-bar-jazz']=barInt(true);

// mesa de perto (P2C5) e com relógio (P2C6)
const mesa=(clock)=>`<rect width="1080" height="1920" fill="#120c09"/>
<g filter="url(#b14)">${[[150,500,70],[330,620,50],[880,540,80],[700,420,40],[960,780,50],[90,800,40]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb04a" opacity=".35"/>`).join('')}</g>
<g filter="url(#b6)" opacity=".5">`+place(STAND('m','short'),540,1000,.5,false,{rimOp:.8})+`</g>`+
(clock?`<circle cx="540" cy="520" r="120" fill="#efe3c8"/><circle cx="540" cy="520" r="120" fill="none" stroke="#2a1c12" stroke-width="16"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${540+Math.sin(a)*92}" y1="${520-Math.cos(a)*92}" x2="${540+Math.sin(a)*104}" y2="${520-Math.cos(a)*104}" stroke="#2a1c12" stroke-width="6"/>`}).join('')}
<line x1="540" y1="520" x2="${540+Math.sin(-.35)*60}" y2="${520-Math.cos(-.35)*60}" stroke="#1a120c" stroke-width="10" stroke-linecap="round"/><line x1="540" y1="520" x2="${540+Math.sin(4.2)*90}" y2="${520-Math.cos(4.2)*90}" stroke="#1a120c" stroke-width="6" stroke-linecap="round"/><circle cx="540" cy="520" r="160" fill="#ffd9a0" opacity=".12" filter="url(#b30)"/>`:'')+
place(SIT('f','long',{tilt:clock?-2:-8,arms:clock?[[[0,-246],[40,-184],[86,-178]],[[24,-246],[52,-180],[96,-176]]]:[[[0,-246],[46,-210],[66,-268]],[[24,-246],[52,-180],[96,-176]]]}),90,2000,2.6)+
place(SIT('m','short',clock?{arms:[[[0,-246],[40,-176],[70,-260]],[[24,-246],[52,-180],[96,-176]]],tilt:8}:{}),990,2000,2.6,true)+
`<rect x="250" y="1640" width="580" height="30" rx="8" fill="#050404"/><rect x="250" y="1640" width="580" height="5" fill="#ffb04a" opacity=".6"/>`+glass(400,1640,1.3)+glass(690,1640,1.3)+
`<rect x="530" y="1600" width="20" height="40" fill="#efe3c8"/><circle cx="540" cy="1588" r="9" fill="#ffd27a"/><circle cx="540" cy="1590" r="90" fill="#ffb04a" opacity=".3" filter="url(#b14)"/>`;
S['p2c5-mesa']=mesa(false);S['p2c6-relogio']=mesa(true);

// P2C2 pedalando no fim de tarde
S['p2c2-pedal']=sunset(900)+city(1180,'#5a321e')+
`<g fill="#1a0f0a">${[120,330,880,1010].map((x,i)=>`<rect x="${x-8}" y="1000" width="16" height="250"/><circle cx="${x}" cy="${960-(i%2)*40}" r="${90+(i%2)*30}"/><circle cx="${x-60}" cy="${1010}" r="70"/><circle cx="${x+60}" cy="${1000}" r="70"/>`).join('')}</g>
<rect y="1240" width="1080" height="680" fill="#1c110b"/><rect y="1240" width="1080" height="6" fill="#f2b25e" opacity=".4"/>
<g stroke="#f2b25e" stroke-opacity=".25" stroke-width="6" stroke-dasharray="60 50"><line x1="0" y1="1420" x2="1080" y2="1420"/></g>`+
bike(560,1420,1.6,{stroke:'#0d0806'})+place(RIDE(),560,1420,1.6,false,{dark:'#0d0806'})+
`<g stroke="#2a170e" stroke-width="5" fill="none"><path d="M200 500 q14 -12 28 0 q14 -12 28 0"/><path d="M290 440 q10 -9 20 0 q10 -9 20 0"/></g>`;

// P2C3 as três regras: capacete, carteira, chave
S['p2c3-regras']=`<rect width="1080" height="1920" fill="#15100c"/>
<polygon points="300,0 520,0 980,1280 -60,1280" fill="#ffcf8a" opacity=".09"/><circle cx="420" cy="80" r="200" fill="#ffc97a" opacity=".25" filter="url(#b60)"/>
<line x1="420" y1="0" x2="420" y2="60" stroke="#2a1d14" stroke-width="4"/><path d="M370 100 Q420 40 470 100Z" fill="#2a1d14"/><circle cx="420" cy="104" r="12" fill="#fff1c8"/>
<rect y="1280" width="1080" height="70" fill="#2c1d13"/><rect y="1280" width="1080" height="5" fill="#ffb04a" opacity=".55"/><rect y="1350" width="1080" height="570" fill="#0c0807"/>
<path d="M160 1280 Q160 1080 330 1070 Q480 1070 500 1240 L500 1280Z" fill="#0b0a0b"/><path d="M200 1180 Q300 1110 420 1130" stroke="#ffb04a" stroke-opacity=".5" stroke-width="10" fill="none"/>
<path d="M180 1260 Q330 1230 500 1262" stroke="#ffb04a" stroke-opacity=".35" stroke-width="6" fill="none"/>${[240,310,380].map(x=>`<rect x="${x}" y="1110" width="26" height="70" rx="12" fill="#2a2420"/>`).join('')}
<rect x="590" y="1180" width="210" height="100" rx="12" fill="#4a2c18"/><rect x="590" y="1180" width="210" height="48" rx="12" fill="#5c381f"/><rect x="602" y="1192" width="186" height="76" rx="8" fill="none" stroke="#d8a64a" stroke-opacity=".6" stroke-width="3" stroke-dasharray="8 6"/>
<g fill="#c9a45c"><circle cx="890" cy="1250" r="22" fill="none" stroke="#c9a45c" stroke-width="8"/><rect x="908" y="1244" width="80" height="14" rx="4"/><rect x="960" y="1258" width="10" height="16"/><rect x="976" y="1258" width="8" height="12"/></g>
<rect x="30" y="200" width="16" height="16" rx="8" fill="#2a1d14"/>
<g fill="#0e0b09">${place(STAND('m','short'),-200,1300,0,false)}</g>`;

// P3C2 caixa do bar
S['p3c2-caixa']=`<rect width="1080" height="1920" fill="#120c09"/>
${[640,820,1000].map(y=>`<rect x="40" y="${y}" width="1000" height="10" fill="#2a1c12"/>`).join('')}
<g>${Array.from({length:30},(_,i)=>{const x=70+(i%10)*96,y=[640,820,1000][Math.floor(i/10)],h=90+(i*37%50);return `<rect x="${x}" y="${y-h}" width="38" height="${h}" rx="10" fill="${['#5c2e14','#3a4a2a','#6b3a12','#2a1d14'][i%4]}" opacity=".9"/><rect x="${x+12}" y="${y-h-26}" width="14" height="30" fill="#1a120c"/><rect x="${x+6}" y="${y-h+10}" width="6" height="${h-20}" fill="#ffd28a" opacity=".35"/>`}).join('')}</g>
<circle cx="540" cy="760" r="420" fill="#ffb04a" opacity=".12" filter="url(#b60)"/>
<rect y="1230" width="1080" height="40" fill="#3a2717"/><rect y="1230" width="1080" height="4" fill="#ffb04a" opacity=".6"/><rect y="1270" width="1080" height="650" fill="#1a110b"/>
${Array.from({length:6},(_,i)=>`<rect x="${20+i*180}" y="1300" width="150" height="600" fill="none" stroke="#24170f" stroke-width="6"/>`).join('')}
<g transform="translate(700 1230)"><path d="M0 0 L20 -150 h200 l30 150z" fill="#2c2420"/><rect x="40" y="-200" width="150" height="60" rx="6" fill="#3a302a"/><rect x="60" y="-190" width="110" height="36" fill="#ffd28a" opacity=".85"/><text x="115" y="-162" font-family="Osw" font-size="28" text-anchor="middle" fill="#3a2717">R$</text>
${Array.from({length:9},(_,i)=>`<circle cx="${70+(i%3)*46}" cy="${-110+Math.floor(i/3)*30}" r="11" fill="#d8c6a0"/>`).join('')}</g>
<path d="M760 1030 q-10 120 30 200 q30 60 -10 120 q-30 50 10 120" stroke="#efe3c8" stroke-width="40" fill="none" opacity=".9"/>`+
place(STAND('m','back',{headFace:0,arms:[[[-38,-306],[-48,-234],[-46,-162]],[[38,-306],[60,-250],[90,-270]]]}),320,1920,2.2,false,{rimOp:.4})+
place(STAND('f','backlong',{headFace:0}),560,1920,2.1,false,{rimOp:.4});

// rua (base) — variações da parte 3
const rua=(o)=>`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070c"/><stop offset=".55" stop-color="#121219"/><stop offset="1" stop-color="#1d1712"/></linearGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121216"/><stop offset="1" stop-color="#060709"/></linearGradient>
<radialGradient id="glow" cx="908" cy="372" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset=".12" stop-color="#ffb04a" stop-opacity=".35"/><stop offset=".5" stop-color="#c77a2a" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc163" stop-opacity=".30"/><stop offset="1" stop-color="#ffb04a" stop-opacity=".03"/></linearGradient>
<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a54a"/><stop offset="1" stop-color="#8a4c1c"/></linearGradient>
<linearGradient id="car" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a0c0e"/><stop offset=".7" stop-color="#8e1a18"/><stop offset="1" stop-color="#c2412a"/></linearGradient>
<rect width="1080" height="1920" fill="url(#sky)"/>
<g fill="#0d1017"><rect x="-10" y="430" width="230" height="760"/><rect x="200" y="560" width="190" height="630"/><rect x="380" y="380" width="260" height="810"/><rect x="620" y="610" width="200" height="580"/><rect x="800" y="470" width="300" height="720"/></g>
<g fill="#d99a47" opacity=".55"><rect x="40" y="500" width="26" height="36"/><rect x="120" y="580" width="26" height="36"/><rect x="430" y="450" width="26" height="36"/><rect x="560" y="530" width="26" height="36"/><rect x="470" y="610" width="26" height="36"/><rect x="660" y="680" width="22" height="30"/><rect x="980" y="560" width="26" height="36"/><rect x="860" y="640" width="26" height="36"/><rect x="250" y="630" width="22" height="30"/></g>
<rect x="30" y="800" width="470" height="390" fill="#17110c"/><rect x="70" y="930" width="300" height="220" fill="url(#win)"/><rect x="70" y="930" width="300" height="220" fill="#ffcf8a" opacity=".25" filter="url(#b14)"/>
<g fill="#2a160a" opacity=".9"><ellipse cx="160" cy="1012" rx="15" ry="18"/><path d="M140 1032 q20-8 40 0 l6 118 h-52z"/><path d="M196 990 q14 30 4 60 q22 30 6 70 q-10 30-36 30 q-30 0-34-30 q-6-40 22-66 q-6-34 26-64z"/><rect x="194" y="960" width="5" height="40"/><ellipse cx="300" cy="1030" rx="14" ry="17"/><path d="M282 1048 q18-6 36 0 l4 60 h-44z"/><rect x="240" y="1080" width="120" height="70"/></g>
<rect x="400" y="980" width="70" height="210" fill="#0b0806"/><rect x="400" y="980" width="70" height="210" fill="#e9a54a" opacity=".18"/>
<g filter="url(#neon)" font-family="Osw" text-anchor="middle"><text x="265" y="880" font-size="62" font-weight="600" fill="#ffd28a" letter-spacing="10">MEIA-LUZ</text><text x="265" y="912" font-size="22" fill="#ff9a3c" letter-spacing="9">JAZZ AO VIVO</text></g>
<rect x="0" y="1185" width="1080" height="22" fill="#1b1814"/><rect x="0" y="1207" width="1080" height="500" fill="url(#road)"/>
<g filter="url(#b14)"><rect x="80" y="1215" width="280" height="300" fill="#e9a54a" opacity=".22"/><rect x="170" y="1215" width="190" height="170" fill="#ffc36b" opacity=".18"/><rect x="878" y="1215" width="60" height="460" fill="#ffc163" opacity=".40"/>${o.car!==false?'<rect x="575" y="1215" width="26" height="210" fill="#ff2a1a" opacity=".55"/>':''}</g>
<g stroke="#ffd59a" stroke-opacity=".10" stroke-width="2"><line x1="0" y1="1300" x2="1080" y2="1300"/><line x1="0" y1="1450" x2="1080" y2="1450"/></g>
${o.car!==false?`<path d="M572 1182 L572 1138 Q577 1120 612 1116 L690 1112 L738 1074 Q748 1066 764 1066 L872 1066 Q888 1066 898 1075 L944 1112 L994 1118 Q1012 1122 1012 1142 L1012 1182 Z" fill="url(#car)"/><path d="M752 1078 L746 1110 L818 1110 L818 1078 Z M830 1078 L830 1110 L926 1110 L890 1078 Z" fill="#1a1d24"/><line x1="600" y1="1132" x2="1000" y2="1132" stroke="#ff7a50" stroke-opacity=".35" stroke-width="2"/><rect x="572" y="1132" width="12" height="20" fill="#ff3020"/><rect x="560" y="1124" width="36" height="36" fill="#ff2a1a" opacity=".6" filter="url(#b6)"/><circle cx="650" cy="1184" r="27" fill="#07080a"/><circle cx="930" cy="1184" r="27" fill="#07080a"/>`:''}
${o.mid||''}
<polygon points="884,400 932,400 1080,1760 640,1760" fill="url(#cone)"/>
<g stroke="#ffd59a" stroke-opacity=".22" stroke-width="2"><line x1="760" y1="700" x2="745" y2="760"/><line x1="820" y1="900" x2="805" y2="960"/><line x1="960" y1="820" x2="945" y2="880"/><line x1="880" y1="1100" x2="865" y2="1160"/><line x1="1010" y1="1250" x2="995" y2="1310"/><line x1="740" y1="1280" x2="725" y2="1340"/><line x1="900" y1="620" x2="885" y2="680"/><line x1="1000" y1="1000" x2="985" y2="1060"/></g>
<rect width="1080" height="1920" fill="url(#glow)"/>
<rect x="0" y="1700" width="1080" height="220" fill="#0b0b0d"/><rect x="0" y="1700" width="1080" height="5" fill="#d8a64a" opacity=".5"/><ellipse cx="860" cy="1780" rx="260" ry="40" fill="#ffb04a" opacity=".12" filter="url(#b30)"/>
<rect x="900" y="410" width="16" height="1370" fill="#08090b"/><rect x="912" y="410" width="4" height="1370" fill="#ffc163" opacity=".35"/><rect x="888" y="1740" width="40" height="40" fill="#08090b"/>
<path d="M880 400 h56 l-8-62 h-40z" fill="#ffe2a8"/><path d="M876 336 h64 l-14-22 h-36z" fill="#08090b"/><rect x="876" y="398" width="64" height="8" fill="#08090b"/>
${o.bike!==false?bike(723,1742,1)+'<path d="M846 1600 q50 -10 62 20 q4 34 -40 36" stroke="#2b2b2b" stroke-width="8" fill="none"/>':''}
${o.front||''}`;
const swoosh=(x,y)=>`<g fill="none" stroke="#f2c46d" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M${x+70} ${y-90} q60 40 30 120"/><path d="M${x+100} ${y-130} q90 60 50 180"/><path d="M${x-150} ${y-60} q-30 30 -10 70"/></g>`;
const abraco=rua({bike:true,front:
 place(STAND('m','short',{headFace:-1,head:[-14,-354],tilt:-14,arms:[[[-38,-306],[-100,-296],[-150,-318]],[[38,-306],[96,-296],[140,-316]]]}),340,1690,2.4)+
 place(STAND('f','long',{S:[16,-312],H:[0,-172],head:[34,-350],tilt:-18,arms:[[[-20,-306],[40,-286],[84,-306]],[[30,-306],[76,-290],[112,-312]]]}),760,1700,2.25,true)+swoosh(330,820)});
S['p3c1-fuga']=abraco;S['p3c3-rua']=rua({mid:place(WALK('m','short'),440,1190,.62)+place(WALK('f','long'),525,1190,.6)});
S['p3c5-pedalando']=rua({bike:false,mid:place(STAND('f','long'),540,1190,.62)+bike(250,1480,.55,{flip:true})+place(RIDE(),250,1480,.55,true)});
S['p3c6-rua-vazia']=rua({bike:false,car:false});
for(const [k,v] of Object.entries(S)) fs.writeFileSync(`cena-${k}.html`,page(v));
console.log(Object.keys(S).join(' '));

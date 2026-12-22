// Teste de estilo: A arte de não fazer nada (retrô colorido, cartaz anos 60)
const fs=require('fs');
const C={teal:'#0f4c5c',teal2:'#0b3945',coral:'#e4572e',coral2:'#b83f1e',mus:'#f3a712',cream:'#f6eedd',ink:'#1b1b2a',grey:'#8d8f99',grey2:'#6c6e78',skin:'#e8b48a',skin2:'#c98f66',wood:'#a0522d',plum:'#5b2a4a'};
const head=`@font-face{font-family:Osw;src:url(oswald.ttf)}@font-face{font-family:Pf;src:url(playfairi.ttf)}body{margin:0;background:#000}#st{width:1080px;height:1920px;position:relative;overflow:hidden}`;
const grain=`<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter><filter id="glow"><feGaussianBlur stdDeviation="10"/></filter>`;
// João sentado atrás da mesa (só tronco aparece)
const joao=(x,y)=>`<g transform="translate(${x} ${y})">
 <path d="M-95 0 q0-150 95-150 q95 0 95 150z" fill="${C.grey}"/><path d="M-20 -150 l20 70 l20-70z" fill="${C.cream}"/><path d="M-8 -140 l8 60 l8-60z" fill="${C.coral}"/>
 <path d="M-40 -150 l40 85 l-55 -40z M40 -150 l-40 85 l55 -40z" fill="${C.grey2}"/>
 <rect x="-18" y="-185" width="36" height="40" fill="${C.skin2}"/>
 <ellipse cx="0" cy="-245" rx="62" ry="72" fill="${C.skin}"/>
 <path d="M-64 -260 q4-70 66-70 q60 0 62 62 q-30-40-70-38 q-40 2-58 46z" fill="${C.ink}"/>
 <circle cx="-22" cy="-250" r="6" fill="${C.ink}"/><circle cx="22" cy="-250" r="6" fill="${C.ink}"/>
 <path d="M-32 -222 q32 40 64 0 q-32 12 -64 0z" fill="${C.cream}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M-34 -268 q12-10 24 0 M10 -268 q12-10 24 0" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
</g>`;
// Liam sentado no sofá, de lado (virado para a direita)
const liam=(x,y)=>`<g transform="translate(${x} ${y})">
 <path d="M-30 -10 h150 q22 0 26 22 l18 190 h-44 l-14-150 h-136z" fill="${C.ink}"/>
 <rect x="128" y="196" width="78" height="30" rx="14" fill="${C.cream}"/><rect x="128" y="218" width="78" height="8" fill="#d8d0bf"/>
 <path d="M-60 -10 q-10-190 60-215 q70-10 90 30 q20 60 10 185z" fill="${C.mus}"/>
 <path d="M60 -170 q70 40 80 110 l-26 10 q-20-50-70-70z" fill="${C.mus}"/><circle cx="118" cy="-52" r="17" fill="${C.skin}"/>
 <rect x="8" y="-262" width="34" height="44" fill="${C.skin2}"/>
 <ellipse cx="30" cy="-312" rx="56" ry="66" fill="${C.skin}"/>
 <path d="M-26 -300 q-10-90 70-88 q46 4 40 40 q-30-26-60-14 q-30 14-50 62z" fill="#9a8f86"/><path d="M-20 -318 q20-50 60-58" stroke="#c9c2bb" stroke-width="7" fill="none"/>
 <circle cx="58" cy="-312" r="20" fill="none" stroke="${C.ink}" stroke-width="6"/><circle cx="16" cy="-312" r="20" fill="none" stroke="${C.ink}" stroke-width="6"/><line x1="36" y1="-314" x2="38" y2="-314" stroke="${C.ink}" stroke-width="6"/>
 <circle cx="60" cy="-310" r="5" fill="${C.ink}"/><circle cx="18" cy="-310" r="5" fill="${C.ink}"/>
 <path d="M24 -270 q18 10 36 0" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
</g>`;
function show(){return `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${grain}
<pattern id="str" width="90" height="10" patternUnits="userSpaceOnUse"><rect width="90" height="10" fill="${C.teal}"/><rect width="45" height="10" fill="${C.teal2}"/></pattern>
<pattern id="cur" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="${C.coral}"/><rect x="40" width="20" height="10" fill="${C.coral2}"/></pattern>
<radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#str)"/>
<path d="M0 0 h300 q-40 500 40 1200 h-340z" fill="url(#cur)"/><path d="M1080 0 h-300 q40 500 -40 1200 h340z" fill="url(#cur)"/>
<rect width="1080" height="110" fill="${C.coral2}"/><path d="M0 110 ${Array.from({length:19},(_,i)=>`q${30} 50 60 0`).join(' ')} V0 H0z" fill="${C.coral}"/>
<!-- placa APLAUSOS -->
<rect x="300" y="200" width="480" height="150" rx="18" fill="${C.ink}"/><rect x="316" y="216" width="448" height="118" rx="10" fill="#e2231a"/>
<text x="540" y="310" text-anchor="middle" font-family="Osw" font-size="96" fill="#fff" filter="url(#glow)" opacity=".8" letter-spacing="10">APLAUSOS</text>
<text x="540" y="310" text-anchor="middle" font-family="Osw" font-size="96" fill="#fff" letter-spacing="10">APLAUSOS</text>
<!-- palco redondo -->
<ellipse cx="540" cy="1230" rx="560" ry="150" fill="${C.coral2}"/><ellipse cx="540" cy="1205" rx="560" ry="150" fill="${C.mus}"/><ellipse cx="540" cy="1205" rx="470" ry="112" fill="#f7bf3e"/>
<ellipse cx="540" cy="900" rx="420" ry="520" fill="url(#spot)"/>
<!-- sofá -->
<g><rect x="120" y="900" width="420" height="200" rx="40" fill="${C.teal2}"/><rect x="100" y="1020" width="470" height="120" rx="36" fill="#14687c"/><rect x="90" y="960" width="70" height="180" rx="30" fill="${C.teal2}"/><rect x="510" y="960" width="70" height="180" rx="30" fill="${C.teal2}"/><rect x="130" y="1140" width="18" height="40" fill="${C.ink}"/><rect x="520" y="1140" width="18" height="40" fill="${C.ink}"/></g>
${liam(290,1020)}
<!-- mesa e João -->
${joao(830,960)}
<g><path d="M640 960 h380 l-20 230 h-340z" fill="${C.wood}"/><rect x="630" y="945" width="400" height="26" rx="6" fill="#7a3b1e"/><path d="M700 1010 h260" stroke="${C.mus}" stroke-width="10"/><path d="M700 1040 h260" stroke="${C.mus}" stroke-width="4"/>
<rect x="700" y="905" width="44" height="44" rx="6" fill="${C.cream}"/><rect x="712" y="895" width="20" height="14" fill="${C.ink}"/>
<rect x="900" y="925" width="70" height="24" fill="${C.cream}" transform="rotate(-6 935 937)"/></g>
<!-- plateia rindo -->
${Array.from({length:8},(_,i)=>{const x=100+i*125+(i%2)*10,y=1420+(i%2)*25;return `<g transform="translate(${x} ${y})" opacity=".85"><path d="M-60 360 q0-160 60-160 q60 0 60 160z" fill="${C.plum}"/><circle cx="0" cy="130" r="55" fill="${C.plum}"/></g>`}).join('')}
${Array.from({length:9},(_,i)=>{const x=40+i*125+(i%2)*20,y=1560+(i%2)*30;return `<g transform="translate(${x} ${y})"><path d="M-70 360 q0-170 70-170 q70 0 70 170z" fill="${C.ink}"/><circle cx="0" cy="120" r="62" fill="${C.ink}"/></g>`}).join('')}
<rect width="1080" height="1920" filter="url(#gr)"/>
</svg>`;}
function casa(){return `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${grain}
<radialGradient id="tvg" cx="760" cy="980" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e4572e" stop-opacity=".30"/><stop offset=".5" stop-color="#f3a712" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<clipPath id="scr"><rect x="560" y="820" width="400" height="300" rx="14"/></clipPath></defs>
<rect width="1080" height="1920" fill="#0c0c14"/>
<rect x="120" y="280" width="420" height="560" fill="#0a1430"/>${Array.from({length:26},(_,i)=>`<circle cx="${140+(i*97)%380}" cy="${300+(i*61)%420}" r="${1.5+(i%3)}" fill="#fff4d6" opacity="${.4+(i%4)*.15}"/>`).join('')}
<g fill="#060810"><rect x="120" y="700" width="90" height="140"/><rect x="210" y="650" width="70" height="190"/><rect x="320" y="720" width="120" height="120"/><rect x="440" y="680" width="100" height="160"/></g>
<rect x="114" y="274" width="432" height="572" fill="none" stroke="#1d1a22" stroke-width="14"/><line x1="330" y1="280" x2="330" y2="840" stroke="#1d1a22" stroke-width="9"/>
<!-- TV com o programa colorido -->
<rect x="540" y="800" width="440" height="340" rx="24" fill="#050507"/>
<g clip-path="url(#scr)"><g transform="translate(560 820) scale(.3704 .15625)">${show().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<rect width="1080" height="1920" filter="url\(#gr\)"\/>/,'')}</g></g>
<rect x="560" y="820" width="400" height="300" rx="14" fill="#000" opacity=".25"/>
<rect x="700" y="1140" width="120" height="30" fill="#050507"/><rect x="520" y="1170" width="480" height="24" fill="#2a1d14"/><rect x="540" y="1194" width="440" height="200" fill="#1a120c"/>
<rect width="1080" height="1920" fill="url(#tvg)"/>
<!-- piso e sofá com o homem deitado -->
<rect y="1394" width="1080" height="526" fill="#0b0a0c"/>
<g fill="#e98a4a" opacity=".6" transform="translate(6 -4)"><rect x="-20" y="1300" width="560" height="210" rx="40"/><rect x="-20" y="1220" width="80" height="290" rx="30"/>
<path d="M60 1290 q0-60 60-62 l340 -10 q40 0 44 40 l0 40z"/><circle cx="96" cy="1200" r="52"/><path d="M40 1180 q30-40 90-20 l-10 40z"/>
<path d="M150 1215 q-60 -10 -80 -40" stroke="#e98a4a" stroke-width="30" fill="none" stroke-linecap="round" stroke-opacity="1"/>
<ellipse cx="240" cy="1266" rx="70" ry="34"/><circle cx="296" cy="1256" r="24"/><path d="M290 1236 q-4-22 12-20 q4 14 -2 26z"/></g><g fill="#07080b"><rect x="-20" y="1300" width="560" height="210" rx="40"/><rect x="-20" y="1220" width="80" height="290" rx="30"/>
<path d="M60 1290 q0-60 60-62 l340 -10 q40 0 44 40 l0 40z"/><circle cx="96" cy="1200" r="52"/><path d="M40 1180 q30-40 90-20 l-10 40z"/>
<path d="M150 1215 q-60 -10 -80 -40" stroke="#07080b" stroke-width="30" fill="none" stroke-linecap="round" stroke-opacity="1"/>
<ellipse cx="240" cy="1266" rx="70" ry="34"/><circle cx="296" cy="1256" r="24"/><path d="M290 1236 q-4-22 12-20 q4 14 -2 26z"/></g>
<path d="M44 1150 q60-30 120 10" stroke="#e4572e" stroke-width="3" fill="none" opacity=".5"/><path d="M150 1190 q120-10 300 30" stroke="#e4572e" stroke-width="3" fill="none" opacity=".35"/>
<rect width="1080" height="1920" filter="url(#gr)"/>
</svg>`;}
for(const [n,svg] of [['teste-show',show()],['teste-casa',casa()]]) fs.writeFileSync(n+'.html',`<!doctype html><meta charset="utf-8"><style>${head}</style><div id="st">${svg}</div>`);

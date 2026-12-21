// personagens em silhueta, coords locais virados pra direita, pés em y=0, altura ~400
const L=(pts,w)=>`<path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function fig(p){const f=p.sex==='f';const hv=p.heavy?1:0;const sw=f?33:46+hv*4,ww=f?25:33+hv*11,hw=f?33:35+hv*6,aw=f?14:19,lw=f?22:27;
 const [sx,sy]=p.S,[hx,hy]=p.H,[qx,qy]=p.head;let s='';
 s+=p.legs.map(l=>L(l,lw)).join('');
 let ux=sx-hx,uy=sy-hy;const n=Math.hypot(ux,uy);ux/=n;uy/=n;const nx=-uy,ny=ux; // perpendicular
 const P=(cx,cy,w)=>[cx+nx*w,cy+ny*w];const mx=hx+(sx-hx)*.5,my=hy+(sy-hy)*.5;
 const a1=P(sx,sy,sw),a2=P(sx,sy,-sw),w1=P(mx,my,ww),w2=P(mx,my,-ww),h1=P(hx,hy,hw),h2=P(hx,hy,-hw);
 const sh=(a,k)=>[a[0]-ux*k,a[1]-uy*k];const a1d=sh(a1,16),a2d=sh(a2,16);
 const J=a=>a.map(v=>v.toFixed(1)).join(' ');
 s+=`<path d="M${J(a1d)} Q${J(a1)} ${J(P(sx,sy,sw-14))} L${J(P(sx,sy,-sw+14))} Q${J(a2)} ${J(a2d)} Q${J(w2)} ${J(h2)} L${J(h1)} Q${J(w1)} ${J(a1d)}Z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>`;
 if(p.coat) s+=`<path d="M${hx-hw-2} ${hy-6} L${hx+hw+2} ${hy-6} L${hx+hw+10} ${hy+60} L${hx-hw-10} ${hy+60}Z" fill="currentColor"/>`;
 s+=p.arms.map(a=>L(a,aw)).join('');
 s+=L([[sx,sy],[qx,qy+18]],f?13:19);
 const hf=p.headFace===undefined?1:p.headFace;
 let h=`<ellipse cx="0" cy="0" rx="${f?21:23}" ry="${f?26:28}"/>`;
 if(hf!==0) h+=`<path d="M${f?16:18} -8 L${f?28:31} 5 L${f?16:18} 10Z"/>`;
 if(p.hair==='short') h+=`<path d="M-26 0 Q-31 -38 0 -36 Q27 -35 25 -12 L8 -20 Q-10 -18 -14 0 Z"/>`;
 if(p.hair==='long') h+=`<path d="M18 -14 Q12 -40 -8 -36 Q-31 -33 -30 -4 Q-33 30 -40 60 Q-16 70 6 58 Q-8 36 -6 14 Q4 -4 18 -14Z"/>`;
 if(p.hair==='pony') h+=`<path d="M16 -16 Q8 -36 -8 -32 Q-24 -30 -22 -18 Q-46 -26 -54 0 Q-50 26 -42 40 Q-40 12 -22 -2Z"/>`;
 if(p.hair==='back') h+=`<path d="M-24 -6 Q-28 -36 0 -36 Q28 -36 24 -6Z"/>`;
 if(p.hair==='backlong') h+=`<path d="M-30 -4 Q-30 -38 0 -36 Q30 -38 30 -4 L34 56 Q0 68 -34 56Z"/>`;
 if(p.glasses) h+=`<rect x="9" y="-11" width="15" height="10" rx="3" fill="none" stroke="${p.glasses}" stroke-width="2.6"/><line x1="-14" y1="-7" x2="9" y2="-7" stroke="${p.glasses}" stroke-width="2.2"/>`;
 s+=`<g transform="translate(${qx} ${qy}) rotate(${p.tilt||0}) scale(${hf||1} 1)" fill="currentColor">${h}</g>`;
 return s+(p.extra||'');}
function place(p,x,y,s,flip,o={}){const inner=fig(p);const t=`translate(${x} ${y}) scale(${s*(flip?-1:1)} ${s})`;
 const rim=o.rim||'#ffb04a',dx=o.dx===undefined?3:o.dx,dark=o.dark||'#07080b';
 return `<g opacity="${o.rimOp||.55}" color="${rim}" transform="translate(${dx} -2)"><g transform="${t}">${inner}</g></g><g color="${dark}"><g transform="${t}">${inner}</g></g>`;}
const M=(sex,hair,o)=>Object.assign({sex,hair},o);
// poses
const STAND=(sex,hair,o={})=>M(sex,hair,{S:[0,-318],H:[0,-172],head:[3,-358],
 arms:[[[-38,-306],[-48,-234],[-46,-162]],[[38,-306],[48,-234],[46,-162]]],
 legs:[[[-17,-176],[-19,-92],[-19,-10],[1,-6]],[[17,-176],[19,-92],[19,-10],[39,-6]]],...o});
const WALK=(sex,hair,o={})=>M(sex,hair,{S:[4,-318],H:[0,-172],head:[8,-358],
 arms:[[[-40,-312],[-62,-240],[-70,-170]],[[44,-312],[64,-240],[80,-178]]],
 legs:[[[-14,-176],[-34,-92],[-56,-10],[-38,-4]],[[14,-176],[30,-92],[48,-10],[68,-6]]],...o});
const SIT=(sex,hair,o={})=>M(sex,hair,{S:[12,-250],H:[0,-106],head:[19,-290],
 arms:[[[0,-246],[30,-182],[82,-172]],[[24,-246],[52,-180],[96,-176]]],
 legs:[[[0,-106],[72,-102],[76,-10],[96,-6]],[[0,-106],[66,-98],[64,-10],[84,-6]]],...o});
const RIDE=(o={})=>M('m','short',{S:[40,-370],H:[-22,-238],head:[60,-404],tilt:8,
 arms:[[[30,-366],[78,-312],[110,-262]],[[48,-366],[90,-314],[118,-262]]],
 legs:[[[-22,-238],[42,-172],[14,-96]],[[-22,-238],[28,-176],[-30,-108]]],...o});
function bike(x,y,s,o={}){const st=o.stroke||'#050608',rim=o.rim||'#ffc163';
 const g=`<circle cx="-113" cy="-92" r="90"/><circle cx="113" cy="-92" r="90"/>
 <path d="M-113 -92 L-7 -90 L-31 -214 Z M-31 -214 L83 -222 L-7 -90 M83 -222 L113 -92 M83 -222 L77 -248 L117 -254"/><path d="M-55 -226 h50" stroke-width="16"/>`;
 const t=`translate(${x} ${y}) scale(${s*(o.flip?-1:1)} ${s})`;
 return `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="12">${o.norim?'':`<g stroke="${rim}" stroke-opacity=".5" transform="translate(4 -3)"><g transform="${t}">${g}</g></g>`}<g stroke="${st}"><g transform="${t}">${g}</g></g></g>`;}
const DEFS=`<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b14"><feGaussianBlur stdDeviation="14"/></filter><filter id="b30"><feGaussianBlur stdDeviation="30"/></filter><filter id="b60"><feGaussianBlur stdDeviation="60"/></filter>
<filter id="neon" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0"/></filter>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>`;
const FIN=`<rect width="1080" height="1920" filter="url(#grain)" opacity=".10"/><rect width="1080" height="1920" fill="url(#vig)"/>`;
const page=(svg,extra='')=>`<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Osw;src:url(oswald.ttf)}@font-face{font-family:Pf;src:url(playfairi.ttf)}html,body{margin:0;background:#000}#st{width:1080px;height:1920px;position:relative;overflow:hidden}svg{position:absolute;inset:0}</style></head><body><div id="st"><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${DEFS}</defs>${svg}${FIN}</svg>${extra}</div></body></html>`;
module.exports={fig,place,STAND,WALK,SIT,RIDE,bike,page,L};

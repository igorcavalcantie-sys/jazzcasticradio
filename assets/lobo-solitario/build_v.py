import json,subprocess,numpy as np,re,os,difflib,unicodedata
R=48000;FPS=30;P='v'
def run(c): subprocess.run(c,check=True)
def load(f):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).copy()
x=load('aud/vfix.wav')
U=[l.split('|',1) for l in open('visita_units.txt').read().strip().split('\n')]
W=[w for s in json.load(open('aud/v.json')) for w in s['w']]
norm=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
tok=lambda s:[t for t in re.findall(r"[a-z0-9]+",norm(s).replace('pra','para').replace('pro','para o'))]
sw=[];own=[]
for k,(sp,t) in enumerate(U):
    for tk in tok(t): sw.append(tk);own.append(k)
ww=[];wt=[]
for a,b,w in W:
    for tk in tok(w): ww.append(tk);wt.append((a,b))
sm=difflib.SequenceMatcher(None,sw,ww,autojunk=False);mp={}
for blk in sm.get_matching_blocks():
    for i in range(blk.size): mp[blk.a+i]=blk.b+i
UT=[]
for k in range(len(U)):
    idx=[mp[i] for i in range(len(sw)) if own[i]==k and i in mp]
    UT.append((wt[min(idx)][0],wt[max(idx)][1]) if idx else None)
for k in range(len(UT)):
    if UT[k] is None: UT[k]=(UT[k-1][1]+.1,UT[k-1][1]+.6)
# fala por energia
fr=int(.02*R);n=len(x)//fr
db=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-9);sp_=db>-36
chunks=[];i=0
while i<n:
    if sp_[i]:
        j=i
        while j<n and (sp_[j] or (j+18<n and sp_[j:j+18].any())): j+=1
        chunks.append([max(0,i*.02-.10),j*.02+.14]);i=j
    else: i+=1
chunks=[c for c in chunks if c[1]-c[0]>.2 and any(a<c[1] and b>c[0] for a,b in UT)]
gaps={9.8:1.5}
segs=[];t=.3
for k,(a,b) in enumerate(chunks):
    if k>0:
        og=a-chunks[k-1][1];g=min(og,.5)
        for at,wnt in gaps.items():
            if chunks[k-1][1]-.6<=at<=a+.3: g=wnt
        t+=g
    segs.append((a,b,t));t+=b-a
TAIL=5.4;speech_end=t;total=t+TAIL
def m(o):
    for a,b,nt in segs:
        if o<a: return nt
        if o<=b: return nt+(o-a)
    return segs[-1][2]+segs[-1][1]-segs[-1][0]
y=np.zeros(int(total*R),np.float32);fd=int(.01*R);rp=np.linspace(0,1,fd)
for a,b,nt in segs:
    s=x[int(a*R):int(b*R)].copy();s[:fd]*=rp;s[-fd:]*=rp[::-1];y[int(nt*R):int(nt*R)+len(s)]+=s
y.tofile('v_voz.raw')
def ts(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ev=[]
for k,(sp,tx) in enumerate(U):
    a=m(UT[k][0]);b=m(UT[k][1])+.3
    if k+1<len(U): b=min(b,m(UT[k+1][0])-.02)
    st={'N':'Cap','E':'CapE','V':'CapV'}[sp];pre='' if sp=='N' else '— '
    t2=pre+tx
    if len(t2)>28:
        ws=t2.split(' ');best=min(range(1,len(ws)),key=lambda i:abs(len(' '.join(ws[:i]))-len(t2)/2));t2=' '.join(ws[:best])+'\\N'+' '.join(ws[best:])
    ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},{st},,0,0,0,,{t2}")
def at(txt): # início da unidade que contém txt
    for k,(sp,tx) in enumerate(U):
        if txt in tx: return m(UT[k][0])
    raise Exception(txt)
ce=m(UT[4][1])+.35
ev.append(f"Dialogue: 1,{ts(ce)},{ts(at('Uns minutos')-.05)},Hook,,0,0,0,,{{\\pos(540,900)}}A visita")
ev.append(f"Dialogue: 1,{ts(speech_end+0.8)},{ts(total)},Gag,,0,0,0,,{{\\pos(540,560)\\fad(500,0)}}E o cachorro...")
ev.append(f"Dialogue: 1,{ts(speech_end+2.0)},{ts(total)},Gag,,0,0,0,,{{\\pos(540,660)\\fad(400,0)}}nem acordou.")
ev.append(f"Dialogue: 1,{ts(speech_end+3.2)},{ts(total)},End,,0,0,0,,{{\\pos(540,1500)\\fad(400,0)}}JAZZCASTIC FM 88.2\\N{{\\fs40\\b0}}Música, cultura e história")
ass="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Oswald,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,5,3,2,80,80,520,1
Style: CapE,Oswald,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,5,3,2,80,80,520,1
Style: CapV,Oswald,74,&H006DC4F2,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,5,3,2,80,80,520,1
Style: Hook,Playfair Display,130,&H00C8E6F3,&H00FFFFFF,&H00000000,&H00000000,0,1,0,0,100,100,0,0,1,0,4,5,60,60,0,1
Style: Gag,Playfair Display,84,&H00C8E6F3,&H00FFFFFF,&H00000000,&H00000000,0,1,0,0,100,100,0,0,1,3,4,5,60,60,0,1
Style: End,Oswald,72,&H006DC4F2,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,4,0,1,4,3,5,80,80,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""+'\n'.join(ev)+'\n'
open('v.ass','w').write(ass)
# cenas
first_dlg=[k for k,(sp,tx) in enumerate(U) if 'Deve ter um motivo' in tx][0]
lean_from=[k for k,(sp,tx) in enumerate(U) if 'A gente casou' in tx][0]
sc=[('cena-v01-frente-a-frente',0,[1.25,1.35],[.6,.55]),('preto',ce,None,None),('cena-v02-sala',at('Uns minutos')-.05,[1.0,1.1],[.45,.6]),
    ('cena-v03-porta',at('Aí veio um baque')-.1,[1.0,1.45],[.05,.42]),('cena-v04-visitante-porta',at('O coração parou')-.1,[1.45,1.15],[.05,.42]),
    ('cena-v05-cadeira',at('puxou uma cadeira')-.1,[1.0,1.12],[.6,.6])]
for k in range(first_dlg,len(U)):
    sp,tx=U[k]
    if 'se levantou' in tx: sc.append(('cena-v08-despedida',m(UT[k][0])-.1,[1.0,1.15],[.1,.45]));continue
    if 'Outro baque' in tx: sc.append(('cena-v09-brisa',m(UT[k][0])-.1,[1.0,1.08],[.3,.45]));continue
    if sp=='N': continue
    if k>=[j for j,(s,t) in enumerate(U) if 'Outro baque' in t][0]: continue
    if U[k-1][0]=='N' and k>first_dlg and any('se levantou' in U[j][1] for j in range(first_dlg,k)) and sp=='V' and 'óbvio' in tx: pass
    img='cena-v06-close-visitante' if sp=='V' else ('cena-v07-close-ele-inclinado' if k>=lean_from else 'cena-v06-close-ele')
    if sc[-1][0]!=img: sc.append((img,m(UT[k][0])-.15,[1.0,1.05],[.5,.4]))
sc.append(('cena-v10-sala-vazia',speech_end+.5,[1.0,1.06],[.45,.5]))
run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','color=c=0x0a0706:s=1080x1920','-frames:v','1','preto.png'])
os.makedirs('seg',exist_ok=True);lst=[]
for k,(img,a,z,f) in enumerate(sc):
    b=total if k+1==len(sc) else sc[k+1][1];N=max(1,round((b-a)*FPS));out=f'seg/v_{k:02d}.mp4';lst.append(out)
    vf=f"scale=1080:1920,fps={FPS}" if z is None else f"scale=2160:3840,zoompan=z='{z[0]}+({z[1]-z[0]})*on/{N}':x='(iw-iw/zoom)*{f[0]}':y='(ih-ih/zoom)*{f[1]}':d={N}:s=1080x1920:fps={FPS}"
    run(['ffmpeg','-loglevel','error','-y','-loop','1','-i',img+'.png','-frames:v',str(N),'-vf',vf+',format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast',out])
open('seg/v.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in lst))
run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','seg/v.txt','-c','copy','v_video.mp4'])
json.dump({'total':total,'pops':[]},open('v_meta.json','w'));json.dump({'tail':TAIL},open('cfg_v.json','w'))
print('total',round(total,1),'scenes',len(sc))
for img,a,z,f in sc: print(f'  {a:6.1f} {img}')

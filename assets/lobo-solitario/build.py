import json,subprocess,sys,numpy as np,re,os
R=48000;P=sys.argv[1];FPS=30
def run(c): subprocess.run(c,check=True)
def load(f):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).copy()
x=load(f'aud/{P}fix.wav')
# --- detecção de fala por energia
fr=int(.02*R);n=len(x)//fr
db=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-9)
sp=db>-36
chunks=[];i=0
while i<n:
    if sp[i]:
        j=i
        while j<n and (sp[j] or (j+18<n and sp[j:j+18].any())): j+=1   # junta pausas < 0.36s
        chunks.append([i*.02-.10,j*.02+.14]);i=j
    else: i+=1
chunks=[[max(0,a),min(len(x)/R,b)] for a,b in chunks if b-a>.3]
C=json.load(open(f'cfg_{P}.json'))
WW=[w for sg in json.load(open(f'aud/{P}.json')) for w in sg['w'] if w[1]-w[0]<1.5]
chunks=[c for c in chunks if any(w[0]<c[1]-.05 and w[1]>c[0]+.05 for w in WW)]
# remove trechos (ex.: assinatura escrita)
for a,b in C.get('cut',[]): chunks=[c for c in chunks if not (c[0]>=a-.1 and c[1]<=b+.1)]
# monta linha do tempo nova
lead=C.get('lead',.4);gmax=C.get('gap',.8)
segs=[];t=lead
for k,(a,b) in enumerate(chunks):
    if k>0:
        og=a-chunks[k-1][1];g=min(og,gmax)
        for at,want in C.get('gaps',{}).items():
            if chunks[k-1][1]-.6<=float(at)<=a+.3: g=want
        t+=g
    segs.append((a,b,t));t+=b-a
total=t+C.get('tail',2.5)
def m(o):  # tempo original -> novo
    for a,b,nt in segs:
        if o<a: return nt
        if o<=b: return nt+(o-a)
    return segs[-1][2]+segs[-1][1]-segs[-1][0]
y=np.zeros(int(total*R),np.float32)
fd=int(.01*R);rp=np.linspace(0,1,fd)
for a,b,nt in segs:
    s=x[int(a*R):int(b*R)].copy();s[:fd]*=rp;s[-fd:]*=rp[::-1]
    y[int(nt*R):int(nt*R)+len(s)]+=s
y.astype(np.float32).tofile(f'{P}_voz.raw')
# --- legendas a partir das palavras
W=[w for s in json.load(open(f'aud/{P}.json')) for w in s['w']]
lines=[];cur=[]
for a,b,w in W:
    if not any(a<c[1] and b>c[0] for c in chunks): continue
    w=w.strip()
    if cur and (a-cur[-1][1]>.6 or len(' '.join(c[2] for c in cur+[(0,0,w)]))>54): lines.append(cur);cur=[]
    cur.append((a,b,w));txt=' '.join(c[2] for c in cur)
    if re.search(r'[.?!]$',w) or (w.endswith(',') and len(txt)>24): lines.append(cur);cur=[]
if cur: lines.append(cur)
def fix(s):
    for k,v in C['fix'].items(): s=s.replace(k,v)
    return s
def ts(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ev=[]
for k,l in enumerate(lines):
    a=m(l[0][0]);b=m(l[-1][1])+.25
    if k+1<len(lines): b=min(b,m(lines[k+1][0][0])-.02)
    t=fix(' '.join(w for _,_,w in l));ws=t.split(' ')
    if len(t)>26:
        best=min(range(1,len(ws)),key=lambda i:abs(len(' '.join(ws[:i]))-len(t)/2))
        t=' '.join(ws[:best])+'\\N'+' '.join(ws[best:])
    ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{t}")
for h in C.get('texts',[]):
    a=m(h['at'])+h.get('off',0); b=total if h['to']<0 else m(h['to'])+h.get('toff',0)
    ev.append(f"Dialogue: 1,{ts(a)},{ts(b)},{h['style']},,0,0,0,,{h['t']}")
ass=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Oswald,76,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,5,3,2,80,80,{C.get('capV',520)},1
Style: Lab,Playfair Display,46,&H00C8E6F3,&H00FFFFFF,&H00000000,&H00000000,0,1,0,0,100,100,0,0,1,0,3,8,60,60,150,1
Style: Lab2,Oswald,28,&H004AA6D8,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,6,0,1,0,2,8,60,60,212,1
Style: Hook,Playfair Display,92,&H00F3E6F3,&H00FFFFFF,&H00000000,&H00000000,0,1,0,0,100,100,0,0,1,4,4,5,90,90,0,1
Style: End,Oswald,84,&H006DC4F2,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,4,0,1,4,3,5,80,80,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""+'\n'.join(ev)+'\n'
open(f'{P}.ass','w').write(ass)
# --- vídeo: cada cena com zoom lento
if len(sys.argv)>2: print([(round(a,1),round(b,1)) for a,b in chunks]);sys.exit()
sc=C['scenes'];os.makedirs('seg',exist_ok=True);lst=[]
for k,s in enumerate(sc):
    s['a']=0 if k==0 else m(s['at'])+s.get('off',0)
for k,s in enumerate(sc): s['b']=total if k+1==len(sc) else sc[k+1]['a']
for k,s in enumerate(sc):
    d=s['b']-s['a'];N=max(1,round(d*FPS));z=s.get('z',[1.0,1.07]);fx,fy=s.get('f',[.5,.5])
    out=f'seg/{P}_{k:02d}.mp4';lst.append(out)
    if s.get('static'):
        vf=f"scale=1080:1920,fps={FPS}"
    else:
        vf=(f"scale=2160:3840,zoompan=z='{z[0]}+({z[1]-z[0]})*on/{N}':x='(iw-iw/zoom)*{fx}':y='(ih-ih/zoom)*{fy}':d={N}:s=1080x1920:fps={FPS}")
    run(['ffmpeg','-loglevel','error','-y','-loop','1','-i',s['img']+'.png','-frames:v',str(N),'-vf',vf+',format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast',out])
open(f'seg/{P}.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in lst))
run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',f'seg/{P}.txt','-c','copy',f'{P}_video.mp4'])
json.dump({'total':total,'pops':[s['a'] for s in sc if s.get('pop')]},open(f'{P}_meta.json','w'))
print(P,'total',round(total,1),'chunks',len(chunks))
for s in sc: print(f"  {s['img']:32s} {s['a']:6.1f}-{s['b']:6.1f}")

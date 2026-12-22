# Monta "A arte de não fazer nada" (Reel 9:16). Uso: python3 build.py  (lê/escreve em $W)
import json,subprocess,numpy as np,re,os,difflib,unicodedata,math
W=os.environ.get('W','/tmp/claude-0/s/251169157820/scratchpad/arte');PNG=W+'/png';SFX=W+'/sfx'
R=48000;FPS=30;HERE=os.path.dirname(os.path.abspath(__file__))
def run(c,**k): subprocess.run(c,check=True,**k)
def load(f,ss=0,t=None):
    c=['ffmpeg','-loglevel','error','-ss',str(ss)]+(['-t',str(t)] if t else [])+['-i',f,'-ac','1','-ar',str(R),'-f','f32le','-']
    return np.frombuffer(subprocess.run(c,capture_output=True).stdout,np.float32).copy()
# voz tratada
run(['ffmpeg','-loglevel','error','-y','-i',W+'/raw.m4a','-af','highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=9','-ar',str(R),'-ac','1',W+'/voz.wav'])
x=load(W+'/voz.wav')
U=[l.split('|',1) for l in open(HERE+'/units.txt').read().strip().split('\n')]
WD=[w for s in json.load(open(W+'/tr.json')) for w in s['w']]
norm=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
def tok(s): return re.findall(r"[a-z0-9]+",norm(s).replace('pra ','para ').replace('pro ','para o '))
sw=[];own=[]
for k,(sp,t) in enumerate(U):
    for tk in tok(t): sw.append(tk);own.append(k)
ww=[];wt=[]
for a,b,w in WD:
    for tk in tok(w): ww.append(tk);wt.append((a,b))
sm=difflib.SequenceMatcher(None,sw,ww,autojunk=False);mp={}
for blk in sm.get_matching_blocks():
    for i in range(blk.size): mp[blk.a+i]=blk.b+i
UT=[]
for k in range(len(U)):
    idx=[mp[i] for i in range(len(sw)) if own[i]==k and i in mp]
    UT.append([wt[min(idx)][0]-.06,wt[max(idx)][1]+.16] if idx else None)
assert all(UT),[k for k,u in enumerate(UT) if not u]
for k in range(1,len(UT)): UT[k][0]=max(UT[k][0],UT[k-1][1]-.02)
# energia p/ comprimir pausas internas
fr=int(.02*R);n=len(x)//fr;db=20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-9)
def inner(a,b):
    i0,i1=int(a/.02),int(b/.02);sp=db[i0:i1]>-40;ch=[];i=0
    while i<len(sp):
        if sp[i]:
            j=i
            while j<len(sp) and (sp[j] or sp[j:j+15].any()): j+=1
            ch.append([a+i*.02-.06,a+j*.02+.1]);i=j
        else: i+=1
    if not ch: return [[a,b]]
    ch[0][0]=a;ch[-1][1]=b
    out=[ch[0]]
    for c in ch[1:]:
        if c[0]-out[-1][1]<.55: out[-1][1]=c[1]
        else: out.append(c)
    return out
G={0:2.6,1:.3,2:1.5,3:1.2,4:1.7,5:.4,6:.5,10:1.5,11:2.0,12:.35,13:.45,14:1.4,16:.6,17:.5,18:2.1,19:1.5,20:1.6,21:2.0,24:.45,25:1.5,27:.35,28:1.4,30:1.9,31:1.9,32:.5,33:.55,34:1.5,35:.45,36:.5,37:.55,38:.6,39:.5}
TAIL=4.8
segs=[];t=.25;S=[];E=[]
for k,(a,b) in enumerate(UT):
    S.append(t)
    for j,(c0,c1) in enumerate(inner(a,b)):
        if j: t+=.5
        segs.append((c0,c1,t));t+=c1-c0
    E.append(t);t+=G.get(k,.35 if U[k][0]!='N' else .45)
total=E[-1]+TAIL
def m(o):
    for a,b,nt in segs:
        if o<a: return nt
        if o<=b: return nt+(o-a)
    return E[-1]
print('total',round(total,2))
y=np.zeros(int(total*R)+R,np.float32);fd=int(.008*R);rp=np.linspace(0,1,fd)
for a,b,nt in segs:
    s=x[int(a*R):int(b*R)].copy();s[:fd]*=rp;s[-fd:]*=rp[::-1];i=int(nt*R);y[i:i+len(s)]+=s
voz=y.copy()
# fala ativa (p/ ducking)
act=np.zeros(len(y));
for a,b,nt in segs: act[int(nt*R):int((nt+b-a)*R)]=1
k=int(.25*R);act=np.convolve(act,np.ones(k)/k,'same')
fx=np.zeros(len(y),np.float32)
def put(f,at,g=1.):
    s=load(SFX+'/'+f)*g;i=int(at*R);fx[i:i+len(s)]+=s[:len(fx)-i]
L=lambda d:10**(d/20)
put('risos_grande.wav',E[0]+.05,L(-9));put('aplausos_2.2.wav',E[2]+.05,L(-12));put('aplausos_1.6.wav',E[3],L(-13));put('aplausos_2.2.wav',E[4],L(-12))
put('risos_1.4.wav',E[10],L(-11));put('risos_1.8.wav',E[11],L(-11));put('rimshot.wav',E[11]+.1,L(-9));put('risos_1.4.wav',E[14],L(-11))
put('risos_grande.wav',E[18],L(-9));put('aplausos_1.6.wav',E[19],L(-12));put('risos_1.4.wav',E[21]+.5,L(-10));put('risos_1.4.wav',E[25],L(-11))
put('risos_1.4.wav',E[28],L(-11));put('risos_1.8.wav',E[30],L(-11));put('aplausos_1.6.wav',E[30]+.4,L(-14));put('rimshot.wav',E[30]+.1,L(-9));put('aplausos_3.0.wav',E[31],L(-11))
# TV abafada na casa: risadas ao longe, baixando no "baixou o volume"
tv=np.concatenate([load(SFX+'/risos_2.4.wav'),load(SFX+'/aplausos_2.2.wav')*.6,load(SFX+'/risos_1.8.wav'),load(SFX+'/risos_2.4.wav'),load(SFX+'/aplausos_1.6.wav')*.6,load(SFX+'/risos_1.8.wav')]*2)
tv=np.convolve(tv,np.ones(24)/24,'same')  # abafa (passa-baixa simples)
t0=S[35]-.2;i0=int(t0*R);vol_at=S[39]+1.2;tvv=np.zeros(len(y))
seg=tv[:len(y)-i0];tvv[i0:i0+len(seg)]=seg
tt=np.arange(len(y))/R;gain=np.where(tt<vol_at,L(-25),np.maximum(L(-25)*np.clip(1-(tt-vol_at)/1.0,0,1),L(-46)))
gain=gain*np.clip((tt-t0)/.3,0,1)*np.clip((total-.5-tt)/2,0,1)
fx+=tvv*gain
# música: Bee's Knees (Original Memphis Five, 1922, domínio público)
BK=W+'/beesknees.flac'
mu=np.zeros(len(y),np.float32)
a=load(BK,3.0,E[4]+2.2-S[1]+.3);i=int((S[1]-.2)*R);fade=np.clip(np.arange(len(a))/R/.4,0,1)*np.clip((len(a)/R-np.arange(len(a))/R)/1.5,0,1);mu[i:i+len(a)]+=a*fade*L(-19)
b=load(BK,40.0,4.5);i=int((E[31]+.2)*R);fb=np.clip(np.arange(len(b))/R/.2,0,1)*np.clip((len(b)/R-np.arange(len(b))/R)/1.8,0,1);mu[i:i+len(b)]+=b*fb*L(-16)
mu*=1-0.55*act
mix=voz+fx*(1-0.35*act)+mu
mix=mix[:int(total*R)]
mix.astype(np.float32).tofile(W+'/mix.raw')
run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i',W+'/mix.raw','-af','loudnorm=I=-16:TP=-2:LRA=11,volume=3.4dB,alimiter=limit=0.79:level=false','-ar',str(R),W+'/mix.wav'])
# ---------- legendas ----------
def ts(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ev=[]
tokpos=0
for k,(sp,tx) in enumerate(U):
    pieces=[p.strip() for p in re.split(r'(?<=[.?!])\s+',tx) if p.strip()]
    out=[]
    for p in pieces:
        if len(p)>44 and ',' in p:
            c=[i for i,ch in enumerate(p) if ch==','];ci=min(c,key=lambda i:abs(i-len(p)/2));out+= [p[:ci+1],p[ci+1:].strip()]
        else: out.append(p)
    # junta peças curtas
    j=[]
    for p in out:
        if j and len(j[-1])+len(p)<26: j[-1]+=' '+p
        else: j.append(p)
    idxs=[i for i in range(len(sw)) if own[i]==k]
    pos=0
    for q,p in enumerate(j):
        nt=len(tok(p));ti=idxs[pos:pos+nt];pos+=nt
        ms=[mp[i] for i in ti if i in mp]
        a=m(wt[min(ms)][0]) if ms else S[k];b=m(wt[max(ms)][1])+.25 if ms else E[k]
        if q==0: a=S[k]
        if q==len(j)-1: b=E[k]+.3
        if k+1<len(U): b=min(b,S[k+1]-.03)
        t2=p
        if len(t2)>24:
            ws=t2.split(' ');bi=min(range(1,len(ws)),key=lambda i:abs(len(' '.join(ws[:i]))-len(t2)/2));t2=' '.join(ws[:bi])+'\\N'+' '.join(ws[bi:])
        ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},{ {'N':'Cap','J':'CapJ','L':'CapL'}[sp]},,0,0,0,,{t2}")
pop=r"{\fscx30\fscy30\t(0,140,\fscx115\fscy115)\t(140,240,\fscx100\fscy100)\frz-8}"
for at in (E[11]+.1,E[30]+.1): ev.append(f"Dialogue: 1,{ts(at)},{ts(at+1.3)},Pop,,0,0,0,,{{\\pos(540,560)}}{pop}TU-DUM-TSS!")
ev.append(f"Dialogue: 1,{ts(E[22]-.2)},{ts(E[22]+1.0)},Pop2,,0,0,0,,{{\\pos(760,820)}}{pop}COF! COF!")
ass=open(HERE+'/ass_head.txt').read()+'\n'.join(ev)+'\n'
open(W+'/arte.ass','w').write(ass)
# ---------- cenas ----------
LI=(330,800);JO=(800,790);TWO=(540,900);WI=(540,960)
SH=[(0,'w-talk',2.7,2.9,*LI,0),(E[0],'w-ris',1.0,1.04,*WI,14),(E[0]+.4,'titulo',1.0,1.08,540,960,0),
 (S[1]-.1,'CORTINA'),(E[2],'placa-aplausos',1.0,1.05,540,900,10),(E[2]+.7,'w-apl-vazio',1.0,1.05,*WI,6),
 (S[3]-.05,'w-apl-vazio',2.4,2.5,*JO,0),(E[3],'w-apl-vazio',1.25,1.3,*TWO,5),(S[4]-.05,'w-apl-vazio',2.5,2.7,*JO,0),
 (E[4],'plateia-liam-pe',1.0,1.7,540,1150,0),(S[6]-.05,'w-apl',1.0,1.15,*TWO,0),
 (S[7]-.05,'w-joao-talk',2.5,2.6,*JO,0),(S[8]-.05,'w-talk',2.6,2.7,*LI,0),(S[9]-.05,'w-joao-talk',2.5,2.6,*JO,0),(S[10]-.05,'w-talk',2.7,2.9,*LI,0),
 (E[10],'placa-risos',1.0,1.04,540,900,10),(E[10]+.5,'w-ris',1.0,1.05,*WI,12),(S[11]-.05,'w-talk',2.6,2.8,*LI,0),(E[11],'w-ris',1.1,1.15,*TWO,16),
 (S[12]-.05,'w-ris',2.4,2.8,*LI,0),(S[13]-.05,'w-ris-serio',2.9,3.2,*LI,0),(S[14]-.05,'w-talk',2.5,2.7,*LI,0),(E[14],'plateia-risos',1.0,1.06,540,1100,12),
 (S[15]-.05,'w-joao-talk',2.5,2.6,*JO,0),(S[16]-.05,'w-off-serio',3.0,3.6,330,760,0),(S[18]-.05,'w-talk',2.8,2.9,*LI,0),
 (E[18],'w-ris',1.0,1.06,*WI,18),(E[18]+1.0,'w-ris',2.4,2.5,*JO,8),(E[19],'placa-aplausos',1.0,1.03,540,900,8),(E[19]+.5,'w-apl',1.0,1.04,*WI,8),
 (S[20]-.05,'w-off-serio',2.6,3.0,*LI,0),(E[20],'placa-off',1.0,1.0,540,900,0),(S[21]-.05,'w-off-serio',1.0,1.0,*WI,0),
 (E[21]+.5,'placa-risos',1.0,1.04,540,900,12),(E[21]+1.1,'w-ris',1.0,1.04,*WI,10),(S[22]-.05,'plateia-engasgo',1.0,1.5,540,1330,0),
 (S[23]-.05,'w-joao-worried',2.5,2.6,*JO,0),(S[24]-.05,'w-talk',2.6,2.8,*LI,0),(S[25]-.05,'w-ris',1.2,1.3,*TWO,0),(E[25],'plateia-risos',1.0,1.05,540,1100,12),
 (S[26]-.05,'w-talk',2.6,2.75,*LI,0),(S[28]-.05,'w-talk',1.5,1.6,*TWO,0),(E[28],'w-ris',1.0,1.04,*WI,10),(S[29]-.05,'w-joao-talk',2.5,2.6,*JO,0),
 (S[30]-.05,'w-talk',2.6,2.8,*LI,0),(E[30],'w-ris',1.05,1.1,*TWO,16),(S[31]-.05,'w-apl-joao',2.5,2.6,*JO,0),(E[31],'w-apl',1.0,1.06,*WI,8),
 (S[32]-.05,'plateia-liam-sentado',1.0,1.2,540,1150,0,'dim0'),(S[34]-.05,'plateia-liam-sentado',1.7,1.9,540,1250,0,'dim1'),
 (E[34]+.2,'PRETO'),(S[35]-.15,'casa',1.0,1.06,540,960,0),(S[36]-.05,'casa',3.0,3.2,760,975,0),(S[38]-.05,'casa',2.0,2.1,230,1250,0),
 (S[39]-.05,'casa',3.2,3.4,760,975,0),(S[40]-.05,'casa',2.4,2.7,330,560,0),(E[40]+1.6,'fim',1.0,1.03,540,960,0)]
SH.sort(key=lambda s:s[0])
import hashlib
os.makedirs(W+'/seg',exist_ok=True);lst=[]
for k,sh in enumerate(SH):
    a=sh[0];b=total if k+1==len(SH) else SH[k+1][0];N=max(1,round(b*FPS)-round(a*FPS));key=hashlib.md5((repr(sh)+repr((round(a*FPS),round(b*FPS)))+''.join(str(os.path.getmtime(f'{PNG}/{p}.png')) for p in ([sh[1]] if os.path.exists(f'{PNG}/{sh[1]}.png') else []))).encode()).hexdigest()[:10];out=f'{W}/seg/{k:03d}-{key}.mp4';lst.append(out)
    if os.path.exists(out): continue
    enc=['-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p']
    if sh[1]=='PRETO':
        run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'color=c=0x07070a:s=1080x1920:r={FPS}','-frames:v',str(N)]+enc+[out]);continue
    if sh[1]=='CORTINA':
        e="(1-cos(PI*min(1,max(0,(t-0.35)/1.6))))/2"
        run(['ffmpeg','-loglevel','error','-y','-loop','1','-framerate',str(FPS),'-i',PNG+'/w-off-vazio.png','-loop','1','-framerate',str(FPS),'-i',PNG+'/cortina-L.png','-loop','1','-framerate',str(FPS),'-i',PNG+'/cortina-R.png',
             '-filter_complex',f"[0]scale=1080:1920[b];[b][1]overlay=x='-600*{e}':y=0[c];[c][2]overlay=x='600*{e}':y=0",'-frames:v',str(N)]+enc+[out]);continue
    img,z0,z1,cx,cy,shk=sh[1:7];extra=sh[7] if len(sh)>7 else None
    z=f"({z0}+({z1-z0})*on/{N})"
    shx=f"+{shk}*2*sin(on*2.1)*exp(-on/12)" if shk else ''
    shy=f"+{shk}*2*cos(on*2.7)*exp(-on/12)" if shk else ''
    vf=(f"zoompan=z='{z}':x='max(0,min(iw-iw/zoom,{cx/1080}*iw-iw/zoom/2{shx}))':y='max(0,min(ih-ih/zoom,{cy/1920}*ih-ih/zoom/2{shy}))':d={N}:s=1080x1920:fps={FPS}")
    if extra=='dim0': vf+=f",eq=brightness='-0.22*t/{b-a}':eval=frame"
    if extra=='dim1': vf+=",eq=brightness=-0.24"
    run(['ffmpeg','-loglevel','error','-y','-i',f'{PNG}/{img}.png','-frames:v',str(N),'-vf',vf]+enc+[out])
open(W+'/seg/list.txt','w').write(''.join(f"file '{o}'\n" for o in lst))
run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',W+'/seg/list.txt','-c','copy',W+'/video.mp4'])
run(['ffmpeg','-loglevel','error','-y','-i',W+'/video.mp4','-i',W+'/mix.wav','-vf',f"subtitles={W}/arte.ass:fontsdir={HERE}",'-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',W+'/Reel-A-arte-de-nao-fazer-nada.mp4'],cwd=HERE)
json.dump({'S':S,'E':E,'total':total},open(W+'/meta.json','w'))
print('ok',len(SH),'planos')

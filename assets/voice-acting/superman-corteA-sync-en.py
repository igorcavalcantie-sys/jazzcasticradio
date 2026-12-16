import numpy as np,subprocess
U='/root/.claude/uploads/b9f63018-2f0a-5fa1-8913-f240d4ed535f/'
SRC=[U+'4da51165-video1431524256.mp4',U+'07c0fdef-video3716528037.mp4',U+'8f563556-video3755732649.mp4']
sr=48000;T0=53.0;DUR=84.0
C=[(0,1.6,9.0,59.8,1),(0,9.5,17.9,67.6,1),(0,18.4,22.9,76.2,1),(0,23.5,34.1,80.9,1),
   (1,1.6,9.8,94.9,1),(1,10.3,13.9,103.2,1),(1,14.5,20.2,107.0,1),(1,21.0,22.4,112.9,1),(1,23.5,24.8,115.1,1),(1,25.8,28.4,118.0,1),
   (2,2.0,6.1,120.7,1),(2,7.2,18.8,125.3,1.04)]
V=[np.fromfile(f'en{i}.raw',np.float32) for i in (1,2,3)]
out=np.zeros(int(DUR*sr),np.float32)
for s,a,b,t,tp in C:
  a-=0.08;b+=0.12
  c=V[s][int(a*sr):int(b*sr)].copy()
  if tp!=1:
    c.tofile('c.raw');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','c.raw','-af',f'atempo={tp}','-f','f32le','c2.raw'],check=True);c=np.fromfile('c2.raw',np.float32)
  f=int(0.025*sr);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
  i=int((t-T0-0.08/tp)*sr);out[i:i+len(c)]+=c[:len(out)-i]
t=np.arange(len(out))/sr
def note(f): return sum(np.sin(2*np.pi*f*k*t*(1+0.002*np.sin(2*np.pi*0.3*t+k)))/k**1.6 for k in range(1,7))
Dm=[73.42,146.83,174.61,220.0];Bb=[58.27,116.54,146.83,174.61];F=[87.31,174.61,220.0,261.63];C_=[65.41,130.81,164.81,196.0]
ch=[(0,Dm),(15.8,Bb),(24.3,Dm),(28.5,Bb),(37.3,F),(54.8,Bb),(59.9,C_),(64.8,C_),(71,F)]
pad=np.zeros_like(out)
for j,(s,cc) in enumerate(ch):
  e=ch[j+1][0] if j+1<len(ch) else DUR
  env=np.clip(np.minimum((t-(s-1))/1.5,((e+1)-t)/1.5),0,1)
  pad+=sum(note(x) for x in cc)*env
pad/=np.max(np.abs(pad))
g=np.interp(t,[0,3,6.5,36,37.3,38.5,59,70.5,72,81,84],[0,.22,.10,.10,.22,.12,.12,.28,.16,.14,0])
mix=out+pad*g
b0=int(37.3*sr);n=int(2.5*sr);tb=np.arange(n)/sr
mix[b0:b0+n]+=(np.sin(2*np.pi*45*tb)+0.5*np.random.randn(n)*np.exp(-tb*6))*np.exp(-tb*2.2)*0.35
mix.astype(np.float32).tofile('mixEN.raw')
fc='';k=0
for i,(s,a,b,tt,tp) in enumerate(C):
  st=(tt-T0) if i>0 else 0.0
  nxt=(C[i+1][3]-T0) if i+1<len(C) else DUR+0.2
  if i==0:
    L=nxt;aa=a-(tt-T0)
    fc+=f"[{s}:v]trim=start={max(aa,0):.3f}:duration={L:.3f},setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration={L},trim=duration={L:.3f},setpts=PTS-STARTPTS[p{k}];";k+=1;continue
  cl=(b-a)/tp;gap=nxt-st-cl
  fc+=f"[{s}:v]trim=start={a:.3f}:end={b:.3f},setpts=(PTS-STARTPTS)/{tp},fps=30[p{k}];";k+=1
  if gap>0.03:
    fc+=f"[{s}:v]trim=start={b:.3f}:duration={gap:.3f},setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration={gap},trim=duration={gap:.3f},setpts=PTS-STARTPTS[p{k}];";k+=1
# split each input since used multiple times
uses={0:0,1:0,2:0}
import re
def rep(m):
  s=int(m.group(1));uses[s]+=1;return f"[i{s}_{uses[s]}]"
fc=re.sub(r"\[(\d):v\]",rep,fc)
pre=''.join(f"[{s}:v]split={n}"+''.join(f"[i{s}_{j+1}]" for j in range(n))+";" for s,n in uses.items())
fc=pre+fc+''.join(f'[p{i}]' for i in range(k))+f"concat=n={k}:v=1:a=0,crop=720:720:280:0,scale=300:300,setsar=1[pip]"
cmd=['ffmpeg','-v','error','-y']
for f in SRC: cmd+=['-i',f]
subprocess.run(cmd+['-filter_complex',fc,'-map','[pip]','-c:v','libx264','-crf','18','-preset','veryfast','pip_en.mp4'],check=True)

import numpy as np,subprocess,sys,json
V=sys.argv[1];sr=48000;T0=53.0;DUR=83.0
# (his_a, his_b, film_t, tempo)
C=[(1.82,9.92,59.8,1),(10.54,18.93,68.8,1),(19.96,24.18,77.3,1),(24.67,35.34,81.5,1.06),
   (35.88,43.95,94.9,1),(44.84,49.36,103.2,1),(49.87,54.24,107.8,1),
   (54.52,55.90,112.9,1),(56.08,57.79,115.1,1),(58.08,61.29,117.8,1),
   (61.64,66.32,121.0,1.08),(66.88,77.55,125.6,1.05)]
json.dump(C,open('chunksA.json','w'))
v=np.fromfile('voz.raw',np.float32)
out=np.zeros(int(DUR*sr),np.float32)
for a,b,t,tp in C:
  a-=0.06;b+=0.10
  c=v[int(a*sr):int(b*sr)].copy()
  if tp!=1:
    c.tofile('c.raw');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','c.raw','-af',f'atempo={tp}','-f','f32le','c2.raw'],check=True);c=np.fromfile('c2.raw',np.float32)
  f=int(0.025*sr);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
  i=int((t-T0-0.06/tp)*sr);out[i:i+len(c)]+=c[:len(out)-i]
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
g=np.interp(t,[0,3,6.5,36,37.3,38.5,59,70.5,72,80,83],[0,.22,.10,.10,.22,.12,.12,.28,.16,.14,0])
mix=out+pad*g
b0=int(37.3*sr);n=int(2.5*sr);tb=np.arange(n)/sr
mix[b0:b0+n]+=(np.sin(2*np.pi*45*tb)+0.5*np.random.randn(n)*np.exp(-tb*6))*np.exp(-tb*2.2)*0.35
mix.astype(np.float32).tofile('mixA.raw')
# PiP: chunk sped by tempo + following gap from natural idle
fc='';k=0
for i,(a,b,tt,tp) in enumerate(C):
  st=(tt-T0) if i>0 else 0.0
  aa=a-((tt-T0)) if i==0 else a
  nxt=(C[i+1][2]-T0) if i+1<len(C) else DUR+0.2
  if i==0:
    L=nxt; fc+=f"[0:v]trim=start={max(aa,0):.3f}:duration={L:.3f},setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration={L},trim=duration={L:.3f},setpts=PTS-STARTPTS[p{k}];";k+=1;continue
  cl=(b-a)/tp; gap=nxt-st-cl
  fc+=f"[0:v]trim=start={a:.3f}:end={b:.3f},setpts=(PTS-STARTPTS)/{tp},fps=30[p{k}];";k+=1
  if gap>0.03:
    fc+=f"[0:v]trim=start={b:.3f}:duration={gap:.3f},setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration={gap},trim=duration={gap:.3f},setpts=PTS-STARTPTS[p{k}];";k+=1
fc+=''.join(f'[p{i}]' for i in range(k))+f"concat=n={k}:v=1:a=0,crop=720:720:280:0,scale=300:300,setsar=1[pip]"
subprocess.run(['ffmpeg','-v','error','-y','-i',V,'-filter_complex',fc,'-map','[pip]','-c:v','libx264','-crf','18','-preset','veryfast','pip.mp4'],check=True)

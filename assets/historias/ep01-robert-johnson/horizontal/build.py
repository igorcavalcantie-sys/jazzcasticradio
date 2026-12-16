import subprocess,json,os,sys
U='/root/.claude/uploads/b9f63018-2f0a-5fa1-8913-f240d4ed535f/'
segs=[('s0','97e91e3b-video1354788220.mp4',3.8,59.0,[(40.0,54.0)],'fr0','bg0','caps0'),
('s1','2a69acc3-video2756192388.mp4',4.8,61.3,[(0,7.6),(51.0,57.4)],'fr1','bg1','caps1'),
('s2','e8b6520e-video1997279241.mp4',8.8,61.4,[(0,3.6),(8.6,12.9),(31.4,34.3),(49.3,53.0)],'fr','bg2','caps'),
('s3','9d0b6d67-video1791050704.mp4',3.6,61.9,[(0,5.4),(21.0,26.8),(57.2,61.9)],'fr3','bg3','caps3'),
('s4','a0ed97a5-video3823520643.mp4',3.2,62.0,[(0,2.4),(10.4,14.9),(26.0,28.6),(58.2,62.0)],'fr4','bg4','caps4'),
('s5','817834cf-video2540623315.mp4',2.6,71.4,[(0,2.6),(19.0,24.8),(65.6,71.4)],'fr5','bg5','caps5'),
('s6','8aec7271-video1830184657.mp4',2.4,31.0,[(18.4,23.6),(26.3,31.0)],'fr6','bg6','caps6')]
GR="eq=saturation=0.8:contrast=1.05,colorbalance=rs=.06:gs=.02:bs=-.1:rm=.05:bm=-.06"
def run(c):
  r=subprocess.run(c,shell=True,capture_output=True,text=True)
  if r.returncode: print(r.stderr[-1500:]);sys.exit(1)
only=sys.argv[1:] 
for name,src,off,D,faces,fr,bg,caps in segs:
  if only and name not in only: continue
  en='+'.join(f'between(t,{a},{b})' for a,b in faces)
  fc=(f"[2:v]trim=0:{D},setpts=PTS-STARTPTS,fps=30,split[cs][cf];"
      f"[cs]crop=720:720:300:0,scale=760:760,setsar=1,{GR}[cam];"
      f"[cf]crop=1152:648:100:0,scale=1920:1080,setsar=1,{GR},vignette=PI/4[full];"
      f"[1:v]scale=540:960,setsar=1[pan];"
      f"[0:v][cam]overlay=170:150[a];[a][pan]overlay=1210:60:shortest=1[b];[b][full]overlay=0:0:enable='{en}',format=yuv420p[v];"
      f"[2:a]atrim=0:{D},asetpts=PTS-STARTPTS,highpass=f=80,loudnorm=I=-16:TP=-2:LRA=11,aresample=48000,apad,atrim=0:{D}[aa]")
  cmd=(f"ffmpeg -v error -y -loop 1 -framerate 30 -t {D} -i hz/{bg}.png -framerate 30 -i {fr}/f%05d.jpg -ss {off} -t {D+0.5} -i {U}{src} "
       f"-filter_complex \"{fc}\" -map [v] -map [aa] -t {D} -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a pcm_s16le -ac 2 hz/{name}.mkv")
  run(cmd);print(name,'ok',flush=True)

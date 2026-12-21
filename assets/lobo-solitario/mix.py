import json,subprocess,sys,re
P=sys.argv[1];M=json.load(open(f'{P}_meta.json'));T=M['total'];C=json.load(open(f'cfg_{P}.json'));tail=C.get('tail',2.5)
off={'p1':0,'p2':55,'p3':100,'v':20}[P]
mus='aud/78_whispering_paul-whiteman-and-his-ambassador-orchestra-schonberger_gbia0120433a.mp3' if P=='v' else 'aud/78_tin-root-blues_new-orleans-rhythm-kings_gbia0243728a.mp3'
ts=T-tail
# pop de notificação
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','sine=f=1320:d=0.09','-f','lavfi','-i','sine=f=1980:d=0.09','-filter_complex','[0][1]amix=2,afade=t=out:st=0.01:d=0.08,volume=0.5','-ar','48000','pop.wav'],check=True)
pops=M['pops'];ins=[];fc=[]
fc.append(f"[0]aformat=sample_fmts=fltp:channel_layouts=mono,highpass=f=80,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=150,loudnorm=I=-16:TP=-2:LRA=11,apad=whole_dur={T}[v]")
fc.append(f"[1]atrim={off}:{off+T+1},asetpts=N/SR/TB,aformat=channel_layouts=mono,highpass=f=140,lowpass=f=5500,loudnorm=I=-30,volume='if(lt(t,{ts}),1,min(2.6,1+1.6*(t-{ts})/1.2))':eval=frame,afade=t=out:st={T-1.2}:d=1.2[m]")
mixin='[v][m]'
for k,p in enumerate(pops):
    fc.append(f"[2]adelay={int(p*1000)}|{int(p*1000)},volume=0.35[p{k}]");mixin+=f'[p{k}]'
fc.append(f"{mixin}amix=inputs={2+len(pops)}:normalize=0:duration=longest,atrim=0:{T},pan=stereo|c0=c0|c1=c0[o]")
cmd=['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','1','-i',f'{P}_voz.raw','-i',mus,'-i','pop.wav','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000',f'{P}_mix.wav']
subprocess.run(cmd,check=True)
r=subprocess.run(['ffmpeg','-i',f'{P}_mix.wav','-af','loudnorm=I=-14:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(r[r.rindex('{'):])
af=f"volume={-14.3-float(j['input_i']):.2f}dB,alimiter=limit=0.75:level=false:attack=3:release=60"
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{P}_mix.wav','-af',af,'-c:a','aac','-b:a','256k','-ar','48000',f'{P}_final.m4a'],check=True)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{P}_video.mp4','-i',f'{P}_final.m4a','-vf',f"subtitles={P}.ass:fontsdir=.",'-map','0:v','-map','1:a','-c:v','libx264','-crf','20','-preset','medium','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',f'out_{P}.mp4'],check=True)
print(P,'ok')

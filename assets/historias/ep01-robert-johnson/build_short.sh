#!/bin/bash
# usage: build_short.sh NAME SRCVIDEO OFFSET VOICE_END FRAMESDIR "faceStart:dur:finalStart ..." 
set -e
NAME=$1; SRC=$2; OFF=$3; VEND=$4; FR=$5; FACES=$6; BOR=${7:-61.4}; CO=$(echo "$BOR+4.2"|bc); TOT=$(echo "$BOR+8.2"|bc)
U=/root/.claude/uploads/b9f63018-2f0a-5fa1-8913-f240d4ed535f; FE=$U/8aec7271-video1830184657.mp4
CARD=../out/cartela-final-historias.png
G="crop=720:720:300:0,scale=908:908,setsar=1,eq=saturation=0.8:contrast=1.05,colorbalance=rs=.06:gs=.02:bs=-.1:rm=.05:bm=-.06,vignette=PI/5,fps=30,format=yuva420p"
ffmpeg -v error -y -i $SRC -af "atrim=$OFF:$VEND,asetpts=PTS-STARTPTS,highpass=f=80,loudnorm=I=-16:TP=-2:LRA=11,aresample=48000" -ac 2 ${NAME}_va.wav
ffmpeg -v error -y -i ${NAME}_va.wav -i v2b.wav -i mt.wav -filter_complex "[0:a]apad,atrim=0:$TOT[a];[1:a]adelay=$(echo "($BOR+0.8)*1000/1"|bc):all=1,apad,atrim=0:$TOT[b];[2:a]volume='if(lt(t,$CO),0.22,if(lt(t,$CO+0.6),0.22+(t-$CO)/0.6*0.6,0.82))':eval=frame,afade=t=out:st=$(echo "$CO+1.8"|bc):d=1.2,atrim=0:$TOT[m];[a][b][m]amix=inputs=3:normalize=0[o]" -map "[o]" -c:a pcm_s16le ${NAME}_mix.wav
M=$(ffmpeg -i ${NAME}_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
IN=""; FC=""; k=1; prev="[0:v]"
for f in $FACES; do IFS=: read s d st <<< "$f"
 if [ "$st" = "0" ]; then FD="fade=t=out:st=$(echo "$d-0.35"|bc):d=0.35:alpha=1"; else FD="fade=t=in:st=0:d=0.35:alpha=1,fade=t=out:st=$(echo "$d-0.35"|bc):d=0.35:alpha=1"; fi
 ffmpeg -v error -y -ss $s -t $d -i $SRC -an -vf "$G,$FD" -c:v qtrle ${NAME}_f$k.mov
 IN="$IN -i ${NAME}_f$k.mov"; FC="$FC[$k:v]setpts=PTS-STARTPTS+$st/TB[f$k];${prev}[f$k]overlay=86:358:eof_action=pass[o$k];"; prev="[o$k]"; k=$((k+1)); done
IN="$IN -i face5.mov"; FC="$FC[$k:v]setpts=PTS-STARTPTS+$BOR/TB+0.8/TB[f$k];${prev}[f$k]overlay=86:358:eof_action=pass,fps=30,format=yuv420p,settb=1/30[p];"; k=$((k+1))
ffmpeg -v error -y -framerate 30 -i $FR/f%05d.jpg $IN -loop 1 -t 3.0 -i $CARD -i ${NAME}_mix.wav -filter_complex "$FC[$k:v]scale=1080:1920,fps=30,format=yuv420p,setsar=1,settb=1/30[c];[p][c]xfade=transition=fade:duration=0.5:offset=$CO[v];[$((k+1)):a]loudnorm=I=-14:TP=-1.5:LRA=11:$M:linear=true,aresample=48000[a]" -map "[v]" -map "[a]" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 20 -preset veryfast -c:a aac -b:a 192k -movflags +faststart -shortest $NAME.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 $NAME.mp4; ffmpeg -i $NAME.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2

#!/usr/bin/env python3
"""Jazzcastic na Estrada, formato estúdio (tela dividida vertical 1080x1920).

Em cima: gameplay do GTA 6 (16:9). Embaixo: Igor no microfone (câmera 16:9).
Voz = áudio da câmera. Som do jogo baixinho. Música entra em fade 1,5s antes
do fim da dedicatória e sobe quando a fala para.

Uso:
  python3 build.py --game jogo.mp4 --cam camera.mp4 --music musica.mp3 \
      --music-at 24.0 --title "O sinal verde" --lang pt --out saida.mp4 \
      [--game-start 0] [--cam-start 0] [--dur 38] [--ass legendas.ass]

--music-at : segundo (no tempo da câmera) em que a dedicatória termina.
--game-start / --cam-start : ponto de sincronia de cada arquivo.
Sem --ass, as legendas são geradas com faster-whisper (revisar antes de postar).
"""
import argparse, json, os, re, subprocess, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = ('pan=mono|c0=0.5*c0+0.5*c1,highpass=f=80,'
         'acompressor=threshold=-24dB:ratio=2.5:attack=8:release=150')


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, **kw)


def lufs(path, af=None):
    cmd = ['ffmpeg', '-hide_banner', '-i', path]
    cmd += ['-af', (af + ',' if af else '') + 'ebur128', '-f', 'null', '-']
    out = subprocess.run(cmd, capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', out)[-1])


def ts(t):
    return f"0:{int(t // 60):02d}:{t % 60:05.2f}"


def auto_ass(cam, start, dur, lang, path):
    from faster_whisper import WhisperModel
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(dur), '-i', cam,
                          '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32)
    segs, _ = WhisperModel('small', compute_type='int8').transcribe(x, language=lang, word_timestamps=True)
    words = [w for s in segs for w in s.words]
    lines, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= 5 or w.word.strip()[-1:] in '.,?!:':
            lines.append(cur); cur = []
    if cur: lines.append(cur)
    write_ass([(l[0].start, l[-1].end + 0.25, ''.join(w.word for w in l).strip()) for l in lines], path)


def write_ass(events, path):
    head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: C,Playfair Display,50,&H00AEDFF3,&H00AEDFF3,&H00000000,&H00000000,0,1,0,0,100,100,0,0,1,0,2,5,60,60,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    body = ''.join(f"Dialogue: 0,{ts(a)},{ts(b)},C,,0,0,0,,{{\\pos(540,905)}}{t}\n" for a, b, t in events)
    open(path, 'w').write(head + body)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--game', required=True); ap.add_argument('--cam', required=True)
    ap.add_argument('--music', required=True); ap.add_argument('--music-at', type=float, required=True)
    ap.add_argument('--title', required=True); ap.add_argument('--lang', default='pt', choices=['pt', 'en'])
    ap.add_argument('--out', required=True); ap.add_argument('--ass')
    ap.add_argument('--game-start', type=float, default=0); ap.add_argument('--cam-start', type=float, default=0)
    ap.add_argument('--dur', type=float, help='duração total (padrão: até o fim da câmera)')
    ap.add_argument('--music-vol', type=float, default=0.6); ap.add_argument('--game-vol', type=float, default=0.25)
    a = ap.parse_args()

    tmp = tempfile.mkdtemp()
    dur = a.dur or float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.cam],
                                        capture_output=True, text=True).stdout) - a.cam_start
    onair = 'JAZZCASTIC FM 88.2 · NO AR' if a.lang == 'pt' else 'JAZZCASTIC FM 88.2 · ON AIR'
    lab = 'NO ESTÚDIO' if a.lang == 'pt' else 'IN THE STUDIO'
    lay = os.path.join(tmp, 'layout.png')
    run(['node', os.path.join(HERE, 'render_layout.js'), onair, a.title, lab, lay])
    ass = a.ass or os.path.join(tmp, 'leg.ass')
    if not a.ass:
        auto_ass(a.cam, a.cam_start, a.music_at + 1, a.lang, ass)

    # ganho da voz para ficar ~2 dB acima da música
    vg = -14.5 - lufs_seg(a.cam, a.cam_start, a.music_at)
    PRE, M, V0 = 1.5, a.music_at, a.music_vol
    fc = (
        f"color=c=#070605:s=1080x1920:r=30:d={dur}[bg];"
        f"[0:v]setpts=PTS-STARTPTS,fps=30,scale=1080:608:force_original_aspect_ratio=increase,crop=1080:608,setsar=1[g];"
        f"[1:v]setpts=PTS-STARTPTS,fps=30,scale=-2:1080,crop=1305:1080,scale=1080:894,setsar=1[c];"
        f"[bg][g]overlay=0:250[x1];[x1][c]overlay=0:990[x2];[x2][3:v]overlay=0:0[x3];"
        f"[x3]ass={ass}:fontsdir={HERE}/fonts,fade=t=in:d=0.4,fade=t=out:st={dur-1.2}:d=1.2,format=yuv420p[v];"
        f"[1:a]{VOICE},volume={vg}dB,alimiter=limit=0.8:level=false,aformat=channel_layouts=stereo[vo];"
        f"[0:a]volume={a.game_vol},aformat=channel_layouts=stereo[ga];"
        f"[2:a]atrim=0:{dur},asetpts=PTS-STARTPTS,"
        f"volume='if(lt(t,{PRE}),0.12*t/{PRE},min({V0},0.12+(t-{PRE})/2*({V0}-0.12)))':eval=frame,"
        f"afade=t=out:st={max(0, dur-(M-PRE)-3)}:d=3,adelay={int((M-PRE)*1000)}|{int((M-PRE)*1000)}[mu];"
        f"[vo][ga][mu]amix=inputs=3:normalize=0:duration=first[am]"
    )
    pre = os.path.join(tmp, 'pre.mov')
    run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a.game_start), '-t', str(dur), '-i', a.game,
         '-ss', str(a.cam_start), '-t', str(dur), '-i', a.cam, '-i', a.music, '-loop', '1', '-i', lay,
         '-filter_complex', fc, '-map', '[v]', '-map', '[am]', '-t', str(dur),
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'pcm_s16le', '-ar', '48000', pre])
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:print_format=json', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    j = json.loads(out[out.rfind('{'):out.rfind('}') + 1])
    ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
          f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-c:v', 'copy', '-af', ln + ',alimiter=limit=0.84:level=false',
         '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', a.out])
    print('ok', a.out, f'{dur:.1f}s')


def lufs_seg(path, start, dur):
    tmp = tempfile.mktemp(suffix='.wav')
    run(['ffmpeg', '-v', 'error', '-y', '-ss', str(start), '-t', str(dur), '-i', path, '-af', VOICE, tmp])
    v = lufs(tmp); os.remove(tmp); return v


if __name__ == '__main__':
    main()

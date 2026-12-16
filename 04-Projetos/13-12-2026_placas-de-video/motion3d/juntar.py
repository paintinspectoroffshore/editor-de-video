# Junta o render 3D com a narração, a trilha baixa e os efeitos nas trocas de cena.
import json, pathlib, subprocess, sys
a = pathlib.Path(__file__).resolve().parent; proj = a.parent; raiz = proj.parents[1]
assets = raiz / '00-Sistema/03-Assets'
ini = json.loads((a / 'src/tempos.json').read_text(encoding='utf-8'))['ini']
video = a / 'out/motion3d.mp4'
destino = pathlib.Path(sys.argv[1])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(video)], capture_output=True, text=True).stdout)
ent = ['-i', str(video), '-i', str(proj / 'audio/narracao.wav'), '-stream_loop', '-1', '-i', str(assets / 'musica/synthwave_sun-in-your-eyes.mp3')]
efeitos = [('impacto.mp3', 0.0, 0.35)] + [('whoosh.wav', max(0, t - 0.2), 0.22) for t in ini[1:]] + [('pop.wav', ini[5] + d, 0.25) for d in (1.0, 3.2, 6.0)]
filtro = [f"[2:a]atrim=0:{dur},volume=0.07,afade=t=out:st={dur - 1.2}:d=1.2[m]", "[1:a]aresample=48000[v]"]
nomes = ['[v]', '[m]']
for i, (arq, t, vol) in enumerate(efeitos):
    ent += ['-i', str(assets / 'sfx' / arq)]
    ms = int(t * 1000); filtro.append(f"[{i + 3}:a]aresample=48000,volume={vol},adelay={ms}|{ms}[e{i}]"); nomes.append(f'[e{i}]')
filtro.append(''.join(nomes) + f"amix=inputs={len(nomes)}:duration=longest:normalize=0,atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[a]")
subprocess.run(['ffmpeg', '-y', '-v', 'error', *ent, '-filter_complex', ';'.join(filtro), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', str(destino)], check=True)
print('PRONTO', destino, round(dur, 1), 's')

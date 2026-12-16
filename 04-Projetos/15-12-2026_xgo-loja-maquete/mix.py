import json,subprocess
from pathlib import Path
R=Path(__file__).resolve().parents[2]; S=R/'00-Sistema/03-Assets/09-Sfx'
T=json.load(open('tempos.json',encoding='utf8')); C=T['cenas']; d=T['total']
ev=[('impacto.mp3',.05,.5),('click.wav',C[0]['ini']+1.1,.8)]
ev+=[('whoosh.wav',c['ini']-.2,.45) for c in C[1:]]
ev+=[('notificacao.mp3',C[1]['ini']+.2+n*.45,.35) for n in range(3)]
ev+=[('tick.wav',C[2]['ini']+n*.14,.5) for n in range(8)]+[('moedas.mp3',C[3]['ini']+.1,.45)]
ag=C[4]['ini']
ev+=[('pop.wav',ag+.1,.8),('pop.wav',ag+.8,.8)]+[('tick.wav',ag+1.9+n*.25,.8) for n in range(5)]+[('carimbo.wav',C[5]['ini']+1.0,.5),('moeda-game.mp3',C[6]['ini']-.15,.35)]
inp=['-i','previa/mudo.mp4']; f=[]; nomes=[]; k=1
for i,c in enumerate(C):
    inp+=['-i',f'audio/{i}.wav']; f.append(f'[{k}:a]adelay={int(c["ini"]*1000)}:all=1,volume=1.0[v{i}]'); nomes.append(f'[v{i}]'); k+=1
for i,(a,t,v) in enumerate(ev):
    inp+=['-i',str(S/a)]; f.append(f'[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:2,adelay={int(t*1000)}:all=1,volume={v}[s{i}]'); nomes.append(f'[s{i}]'); k+=1
inp+=['-i',str(R/'00-Sistema/03-Assets/07-Musica/lofi_wallpaper.mp3')]
f.append(f'[{k}:a]atrim=0:{d},aformat=sample_rates=48000:channel_layouts=stereo,volume=0.10,afade=t=out:st={d-1.2}:d=1.2[m]'); nomes.append('[m]')
f.append(''.join(nomes)+f'amix=inputs={len(nomes)}:normalize=0:duration=longest,atrim=0:{d},loudnorm=I=-14:TP=-1.5[a]')
subprocess.run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','final.mp4'],check=True)

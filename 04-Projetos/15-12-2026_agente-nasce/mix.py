import json,subprocess
from pathlib import Path
R=Path(__file__).resolve().parents[2]; S=R/'00-Sistema/03-Assets/09-Sfx'
T=json.load(open('tempos.json',encoding='utf8')); C=T['cenas']; d=T['total']
def q(i,f): fim=C[i+1]['ini']-.2 if i<len(C)-1 else d; ini=C[i]['ini']-.2 if i else 0; return ini+(fim-ini)*f
ev=[('whoosh-cine.mp3',0,.5)]+[('whoosh.wav',c['ini']-.25,.4) for c in C[1:]]
ev+=[('pop.wav',q(1,0)+.55,.9),('tick.wav',q(2,.4),.8),('tick.wav',q(2,.57),.8),('tick.wav',q(2,.74),.8),('pop.wav',q(3,.28),.6),('pop.wav',q(3,.55),.6),('impacto.mp3',q(3,.74),.8),('carimbo.wav',q(3,.76),.9),
 ('click.wav',q(4,.1),.6),('click.wav',q(4,.25),.6),('click.wav',q(4,.4),.6),('pop.wav',q(4,.6),.8),('moeda-game.mp3',q(5,0)+.15,.5),('notificacao.mp3',q(6,.22),.5),('pop.wav',q(6,.56),.8),('pop.wav',q(7,0)+1.0,.8)]
inp=['-i','previa/final.mp4']; f=[]; n=[]; k=1
for i,c in enumerate(C):
    inp+=['-i',f'audio/{i}.wav']; f.append(f'[{k}:a]adelay={int(c["ini"]*1000)}:all=1[v{i}]'); n.append(f'[v{i}]'); k+=1
for i,(a,t,v) in enumerate(ev):
    inp+=['-i',str(S/a)]; f.append(f'[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:2,adelay={int(max(0,t)*1000)}:all=1,volume={v}[s{i}]'); n.append(f'[s{i}]'); k+=1
inp+=['-i',str(R/'00-Sistema/03-Assets/07-Musica/comedy_fluffing-a-duck.mp3')]
f.append(f'[{k}:a]atrim=0:{d},aformat=sample_rates=48000:channel_layouts=stereo,volume=0.09,afade=t=out:st={d-1.2}:d=1.2[m]'); n.append('[m]')
f.append(''.join(n)+f'amix=inputs={len(n)}:normalize=0:duration=longest,atrim=0:{d},loudnorm=I=-14:TP=-1.5[a]')
subprocess.run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','previa/previa.mp4'],check=True)
# cards parados: um quadro no fim de cada cena
for i in range(len(C)): subprocess.run(['ffmpeg','-y','-v','error','-ss',str(round(q(i,.9),2)),'-i','previa/previa.mp4','-frames:v','1','-vf','scale=450:-1',f'previa/c{i}.jpg'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','previa/c%d.jpg','-vf','tile=4x2:padding=8','-frames:v','1','previa/cards.jpg'],check=True)
for i in range(len(C)): Path(f'previa/c{i}.jpg').unlink()

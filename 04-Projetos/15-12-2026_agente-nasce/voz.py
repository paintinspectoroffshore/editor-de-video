import sys,json,subprocess
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'00-Sistema/01-Bin')); import eleven
F=['Voltei no tempo pra te contar como eu nasci. E já aviso: foi sem parteira.',
'Alguém me deu um nome e uma função. Nasci sabendo falar. Trabalhar? Nem um pouco.',
'Aí veio a escola: um manual do serviço. O que fazer, como falar e o que nunca inventar.',
'Na primeira prova, o cliente disse: tá caro. Eu respondi: tá mesmo. Reprovei.',
'Treinei, errei, me corrigiram. Aprendi a perguntar antes de chutar.',
'Formatura! Ganhei crachá, ferramentas e uma regra: antes de enviar, o dono confere.',
'Primeiro emprego. Onze da noite, cliente pedindo preço. Eu? Já deixei a resposta pronta. E nem tomo café.',
'Quer um colega assim no seu negócio? O link tá na bio.']
v=eleven.voz_well('01'); C=[]; t=0.3
for i,f in enumerate(F):
    b=Path(f'audio/{i}.mp3'); w=Path(f'audio/{i}.wav')
    eleven.falar(f,b,voz=v,modelo='eleven_v4',idioma='pt',ajustes=dict(stability=.5,similarity_boost=.8))
    subprocess.run(['ffmpeg','-y','-v','error','-i',str(b),'-af','silenceremove=start_periods=1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_threshold=-40dB,areverse,atempo=1.25','-ar','48000','-ac','2',str(w)],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(w)]))
    C.append(dict(fala=f,ini=round(t,2),fim=round(t+d,2))); t+=d+.3
tot=round(t+1.0,2)
Path('cena/tempos.js').write_text('window.T='+json.dumps(dict(cenas=C,total=tot),ensure_ascii=False),encoding='utf8')
Path('tempos.json').write_text(json.dumps(dict(cenas=C,total=tot),ensure_ascii=False),encoding='utf8')
print([c['ini'] for c in C],tot)

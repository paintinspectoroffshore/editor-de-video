import sys,json,subprocess
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'00-Sistema/01-Bin')); import eleven
F=['Essa loja vendia bem. E ia fechar.',
'No balcão, cliente perguntando e ninguém respondendo.',
'No escritório, orçamento enviado e esquecido.',
'No caixa, dinheiro parado, que era só cobrar.',
'Aí um agente entrou na equipe. Organizou a fila, escreveu as respostas e avisou quem cobrar.',
'O dono só conferiu e enviou. Não foi mágica: foi parar de esquecer.',
'Talvez você passe por isso porque não sabe que, no link da bio, eu tenho a solução pra você.']
v=eleven.voz_well('01'); C=[]; t=0.25; arqs=[]
for i,f in enumerate(F):
    b=Path(f'audio/{i}.mp3'); w=Path(f'audio/{i}.wav')
    eleven.falar(f,b,voz=v,modelo='eleven_v4',idioma='pt',ajustes=dict(stability=.5,similarity_boost=.8))
    subprocess.run(['ffmpeg','-y','-v','error','-i',str(b),'-af','silenceremove=start_periods=1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_threshold=-40dB,areverse,atempo=1.3','-ar','48000','-ac','2',str(w)],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(w)]))
    C.append(dict(fala=f,ini=round(t,2),fim=round(t+d,2))); t+=d+.22
json.dump(dict(cenas=C,total=round(t+1.0,2)),open('tempos.json','w',encoding='utf8'),ensure_ascii=False)
for c in C: print(c['ini'],c['fim'],c['fala'][:30])
print('total',t+1)

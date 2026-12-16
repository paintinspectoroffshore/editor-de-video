# Monta calibracao/video.json: 5 momentos da referência refeitos SÓ com os templates, nos tempos dela (rode 1 vez)
import json; from pathlib import Path
D=Path(__file__).parent
W=lambda s:[dict(word=a.rsplit("@",1)[0],start=float(a.rsplit("@",1)[1]),end=float(a.rsplit("@",1)[1])+.25) for a in s.split()]
pal=W("A@0.08 40-gram@0.24 drone@0.76 is@1.1 hunting@1.3 the@1.52 deadliest@1.72 animal@2.2 on@2.46 Earth.@2.72 killed@7.94 about@8.08 634.000@8.52 people@10.1 last@10.34 year.@10.62 only@47.6 tells@47.85 you@48.6 about@67.8 230@68.3 times@69.6 thirty@100.5 to@101.0 recharge.@101.2")
for p in pal:
    if p["word"]=="634.000": p["end"]=9.9
cenas=[
 dict(id="varredura",template="varredura",ini=0,nota="Illustration",params=dict(objeto="peixe.js",sala="sala.js",extras="extras.js",monta=1.75,rotulo="ECHOES",rotuloPos=[162,655],alvo=[-.45,2.15,.1])),
 dict(id="numero",template="numero",ini=8.0,nota="WHO, 2025 data",transicao="escuro",params=dict(ate=634000,quando=.45,tam=227,y=1058,titulo="Malaria",caixa=dict(x=90,y=650,w=902,h=730))),
 dict(id="nuvem",template="diagrama",ini=46,nota="Illustration",transicao="escuro",params=dict(poeira=.5,camera=dict(alvo=[0,0,0],dist=10,el=0),pecas=[dict(tipo="objeto",modulo="bolha.js"),dict(tipo="onda",x0=307,x1=773,y=1402,amp=34,freq=34,env=True,quando=.2)])),
 dict(id="medidor",template="diagrama",ini=66,nota="Illustration",transicao="escuro",params=dict(poeira=.4,pecas=[dict(tipo="medidor",x=540,y=1268,r=180,ate=230,max=295,cima="about",baixo="beats a second",rodape="Caltech",quando=2.15),dict(tipo="frentes",x0=720,x1=930,y=800,h=480,passo=92,vel=150,lw=6),dict(tipo="frentes",x0=360,x1=150,y=800,h=480,passo=92,vel=150,lw=6)])),
 dict(id="ciclo",template="diagrama",ini=97,nota="Illustration",transicao="escuro",params=dict(poeira=.3,pecas=[dict(tipo="ciclo",x=540,y=981,r=345,n=33,destaque=3,trechos=[[1.2,3],[2.2,33]],dur=1.9),dict(tipo="numero",x=540,y=808,ate=3,un="min",tam=112,quando=1.2),dict(tipo="numero",x=540,y=1225,ate=30,un="min",tam=134,quando=2.3,dur=2.0)])),
]
json.dump(dict(titulo="Calibração",duracao=104,palavras=pal,destaques="40-gram deadliest 634.000 230 thirty".split(),cenas=cenas),open(D/"video.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)

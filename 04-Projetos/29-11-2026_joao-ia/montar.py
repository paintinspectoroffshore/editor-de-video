# Padrão 01 (Quadro), investigativo com humor. Rode da raiz: python 04-Projetos/29-11-2026_joao-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ = "#d9321f", "#1f4fc4", "#33353b"
# 0 João
x, y = q.cel(0, 0)
q.txt("João viu a *IA*?", -2, x, y - 575, tam=120)
q.imp("p_joao.jpg", -1, x - 200, y + 15, 470, rot=-2, leg="João em Patmos, Bosch, c. 1489", tl=28, ima=VM)
q.tag("Patmos, ano ~95", p(0, "patmos", d=-.1), x + 290, y - 340, tam=46, rot=3)
q.foto("cavalo1", p(0, "cavalo", d=-.2), x + 300, y - 80, 400)
q.balao("e-mail, versão 1.0", p(0, "viajar", d=-.5), x + 290, y + 170, tam=48, rabo="60%")
q.car("IMAGEM QUE FALA", p(0, "imagem", d=-.1), x + 20, y + 500, tam=84, rot=-5)
q.cam(0, 0, 0, 1.14, dy=-100, rot=-1); q.cam(.3, 0, 0, 1.0, d=1.8, dy=-10); q.cam(p(0, "aí", d=-.1), 0, 0, 1.0, dy=50, rot=.6)
# 1 por partes
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("uma imagem que...", t + .05, x, y - 560, tam=104, vel=34)
q.imp("p_durer.jpg", t + .35, x - 250, y - 120, 430, rot=-2, leg="Dürer, c. 1496", tl=28)
q.txt("*engana*", p(1, "engana", d=-.1), x + 260, y - 400, tam=120, vel=24)
q.txt("controla a\neconomia", p(1, "controla", d=-.1), x + 260, y - 220, tam=90, vel=30, cor=B)
q.gif("163_interessante_gato_apoiado_na_mesa", p(1, "calma", d=-.1), x + 260, y + 190, 330, rot=2)
q.txt("vamos por *partes*", p(1, "partes", d=-.4), x - 40, y + 440, tam=100, vel=34)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "calma", d=-.1), 0, 1, 1.0, dy=50, rot=-.6)
# 2 besta do mar
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("Apocalipse *13*", t + .05, x, y - 560, tam=120, vel=34)
q.foto("bamberg", p(2, "besta", d=-.3), x - 170, y - 60, 560, rot=-1)
q.tag("Apocalipse de Bamberg, séc. XI", p(2, "mar"), x - 180, y + 290, tam=36)
q.num(7, p(2, "sete", d=-.15), x + 320, y - 400, suf="", tam=170, cor=R, d=.3); q.txt("cabeças", p(2, "cabeças", d=-.1), x + 320, y - 240, tam=80)
q.num(10, p(2, "dez", d=-.15), x + 320, y - 110, tam=170, cor=R, d=.3); q.txt("chifres", p(2, "chifres", d=-.1), x + 320, y + 50, tam=80)
q.car("AUTORIDADE", p(2, "autoridade", d=-.1), x + 170, y + 400, tam=80, rot=-5)
q.txt("povos, línguas e nações", p(2, "povos", d=-.1), x - 20, y + 470, tam=72, vel=34)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "autoridade", d=-.2), 0, 2, 1.0, dy=50, rot=.6)
# 3 cordeiro / dragão
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("a *segunda* besta", t + .05, x, y - 560, tam=112, vel=34)
q.foto("cordeiro1", t + .35, x - 260, y - 120, 470)
q.txt("aparência", p(3, "aparência", d=-.1), x - 260, y - 420, tam=80)
q.foto("dragao1", p(3, "dragão", d=-.3), x + 260, y - 100, 410, esp=True)
q.txt("*voz*", p(3, "voz", d=-.1), x + 270, y - 440, tam=90)
q.balao("bééé", p(3, "cordeiro", d=-.1), x - 120, y + 50, tam=64, rabo="20%")
q.tag("por fora", p(3, "fora", d=-.2), x - 260, y + 200, tam=62, rot=-2, ima="#2f9a3a")
q.tag("por dentro", p(3, "dentro", d=-.2), x + 250, y + 200, tam=62, rot=2, ima=VM)
q.gif("192_rindo_olhar_de_canto", p(3, "outra", d=-.2), x, y + 420, 320)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.6); q.cam(p(3, "repara", d=-.1), 1, 2, 1.0, dy=50, rot=-.5)
# 4 falso profeta
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("o *falso profeta*", t + .05, x, y - 560, tam=116, vel=32)
q.imp("p_falso.jpg", t + .35, x - 130, y - 125, 600, rot=-2, leg="Beatus de Saint-Sever, séc. XI", tl=28, ima=VM)
for k, (w, s) in enumerate((("sinais", "1. faz sinais"), ("engana", "2. engana"), ("imagem", "3. dá voz à imagem"))):
    q.tag(s, p(4, w, d=-.15), x + (-260, 250, -100)[k], y + (190, 230, 340)[k], tam=58, rot=(-1) ** k * 2, ima=(AZ, VM, CZ)[k])
q.txt("Ap 13:13-15 e 19:20", p(4, "profeta"), x + 320, y - 400, tam=34, vel=30)
q.car("ELA FALA", p(4, "falar", d=-.1), x + 180, y + 480, tam=92, rot=-6)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "engana"), 1, 1, 1.0, dy=50, rot=.5)
# 5 CNN
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("agora vem pra *2024*", t + .05, x, y - 560, tam=90, vel=36)
q.imp("p_cnn.jpg", t + .35, x - 10, y - 190, 740, rot=-1.5, leg="CNN Brasil, 04/02/2024", tl=30, ima=VM)
q.num(25, p(5, "25", d=-.2), x - 190, y + 50, pre="US$ ", suf=" mi", tam=140, cor=R, d=.5); q.som(p(5, "25"), "moedas.mp3", .18)
q.foto("chefe", p(5, "recriadas", d=-.2), x + 300, y + 170, 340, bug=p(5, "chefe", d=-.1), bugDur=1.1)
q.tag("o \"chefe\"", p(5, "chefe", d=-.2), x + 300, y + 385, tam=54, rot=3)
q.car("FALSO", p(5, "falso", d=-.05), x + 300, y + 240, tam=90, rot=-9)
q.gif("004_reacao_homem_maos_na_cabeca", p(5, "prejuízo", d=-.2), x - 210, y + 290, 400, rot=-2) if 0 else q.gif("175_surpresa_homem_chocado_maos_na_cabeca", p(5, "prejuízo", d=-.2), x - 230, y + 355, 270, rot=-2)
q.txt("prejuízo: *verdadeiro*", p(5, "prejuízo", d=-.1), x, y + 500, tam=66, vel=34)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "recriadas", d=-.3), 1, 0, 1.0, dy=50, rot=-.6)
# 6 cara ou coroa
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("você *perceberia*?", t + .05, x, y - 560, tam=110, vel=34)
q.imp("p_rosto.jpg", t + .35, x - 230, y - 210, 480, rot=-2, leg="foto livre", tl=24)
q.num(56, p(6, "56", d=-.15), x + 275, y - 420, suf=" estudos", tam=80, d=.4)
q.num(86, p(6, "86", d=-.15), x + 290, y - 280, pre="+", suf=" mil", tam=110, d=.4); q.txt("pessoas", p(6, "pessoas", d=-.1), x + 290, y - 150, tam=72)
q.num(55, p(6, "55%", d=-.2), x - 210, y + 110, suf="%", tam=230, cor=R, d=.6); q.txt("de acerto", p(6, "acerto", d=-.1), x - 210, y + 340, tam=84)
q.foto("moeda", p(6, "cara", d=-.3), x + 280, y + 180, 320, rot=8)
q.txt("cara ou coroa", p(6, "cara", d=-.1), x + 275, y + 385, tam=66, vel=30)
q.tag("Diel e outros, 2024: 55,54% [48,87 a 62,10], perto do acaso", p(6, "deepfake", d=-.2), x, y + 545, tam=28)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "55%", d=-.4), 2, 0, 1.0, dy=50, rot=.5)
# 7 e 8 persuasão
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("IA × *humano*", t + .05, x, y - 560, tam=120, vel=30)
q.imp("p_rtp.jpg", t + .35, x - 150, y - 280, 640, rot=-1.5, leg="RTP / Lusa, 19/05/2025", tl=28)
q.num(900, p(7, "900", d=-.2), x + 360, y - 400, tam=120, d=.5); q.txt("pessoas", p(7, "participantes", d=-.2), x + 360, y - 270, tam=64)
q.num(81.2, p(7, "81,2%", d=-.2), x - 220, y - 130, pre="+", suf="%", casas=1, tam=160, cor=R, d=.7); q.txt("chances de convencer", p(7, "chances", d=-.1), x - 235, y + 45, tam=48, vel=34)
q.imp("p_nature.jpg", p(7, "concordância", d=-.5), x + 310, y + 20, 380, rot=2, leg="Nature Human Behaviour, 2025", tl=26, ima=VM)
q.tag("odds, só com dados pessoais · IC 95%: +26% a +160,7%", p(7, "humano", d=-.3), x - 60, y + 195, tam=29)
t = q.ini[8]
for k, (w, s) in enumerate((("medos", "medos"), ("gostos", "gostos"), ("fé", "fé"))):
    q.tag(s, p(8, w, d=-.15), x - 370 + k * 190, y + 275 + k * 65, tam=62, rot=(-1) ** k * 3, ima=(VM, AZ, CZ)[k])
q.txt("× *milhões*", p(8, "milhões", d=-.1), x - 250, y + 455, tam=100, vel=26)
q.gif("140_medo_streamer_assustado", p(8, "fé", d=-.4), x + 320, y + 425, 270, rot=3)
q.cam(q.ini[7], 2, 1, 1.0, dy=-90, rot=.5); q.cam(p(7, "81,2%", d=-.4), 2, 1, 1.0, dy=0, rot=-.4); q.cam(q.ini[8], 2, 1, 1.0, dy=55, rot=.5)
# 9 e 10 marca
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("a *marca*", t + .05, x - 220, y - 560, tam=130, vel=26)
q.foto("mao", p(9, "mão", d=-.4), x + 290, y - 330, 400)
q.imp("p_biblia.jpg", t + .35, x - 260, y - 95, 385, rot=-2, leg="Ap 13:11-18, ARC", tl=28, ima=VM)
q.add("elipse", p(9, "ninguém", d=-.1), x - 260, y + 40, rx=205, ry=62, cor=R, lw=8, d=.5)
q.tag("\"ninguém possa comprar ou vender\"", p(9, "ninguém", d=-.1), x + 170, y - 60, tam=35, rot=2, ima=VM)
t = q.ini[10]
q.txt("*hoje*", t + .05, x + 260, y + 10, tam=100, vel=20)
q.tag("pagar com o rosto", p(10, "rosto", d=-.15), x + 240, y + 170, tam=50, rot=-2, ima=AZ)
q.tag("pagar com a palma", p(10, "palma", d=-.15), x + 240, y + 270, tam=50, rot=2, ima=AZ)
q.imp("p_cbdc.jpg", p(10, "bancos", d=-.2), x - 270, y + 360, 430, rot=-1.5, leg="Atlantic Council", tl=26)
q.num(98, p(10, "98%", d=-.2), x + 270, y + 345, suf="%", tam=150, cor=R, d=.5); q.txt("da economia estuda\nmoeda digital", p(10, "economia", d=-.2), x + 255, y + 490, tam=44, vel=34)
q.cam(q.ini[9], 2, 2, 1.0, dy=-90, rot=-.5); q.cam(q.ini[10], 2, 2, 1.0, dy=55, rot=.6)
# 11 pão
x, y = q.cel(3, 2); t = q.ini[11]
q.txt("vai um *pãozinho*?", t + .05, x, y - 560, tam=108, vel=34)
q.imp("p_pao.jpg", t + .35, x - 130, y - 180, 600, rot=-2, ima=VM)
q.add("caixa", p(11, "sistema", d=-.2), x - 460, y + 60, w=600, h=230, lw=7, hach=VM, d=.4)
q.tag("COMPRA NEGADA", p(11, "avisa", d=-.1), x - 160, y + 130, tam=56, rot=-1, ima=VM)
q.tag("perfil fora dos critérios", p(11, "perfil", d=-.1), x - 160, y + 230, tam=42, rot=1)
q.gif("121_engracado_gato_chorando_no_computador", p(11, "padeiro", d=-.3), x + 320, y + 160, 320, rot=3)
q.txt("chamado nº *000666*", p(11, "chamado", d=-.4), x, y + 400, tam=100, vel=34)
q.txt("prazo: eternidade", p(11, "chamado", d=.1), x, y + 520, tam=54, vel=40)
q.cam(t, 3, 2, 1.0, dy=-80, rot=.5); q.cam(p(11, "sistema", d=-.2), 3, 2, 1.0, dy=50, rot=-.6)
# 12 e 13 peças
x, y = q.cel(3, 1); t = q.ini[12]
q.txt("junta as *peças*", t + .05, x, y - 560, tam=112, vel=34)
for k, (w, s) in enumerate((("autoridade", "autoridade"), ("profeta", "falso profeta"), ("imagem", "imagem que fala"), ("economia", "economia"))):
    q.tag(s, p(12, w, d=-.2), x + (-265, 280)[k % 2], y - 370 + (k // 2) * 330, tam=50, rot=(-1) ** k * 2, ima=(VM, AZ, CZ, "#2f9a3a")[k])
tt = p(12, "inteligência", d=-.2)
for k in range(4): q.lin(tt + k * .12, [[x + (-200, 200)[k % 2], y - 330 + (k // 2) * 250], [x + (-70, 70)[k % 2], y - 230 + (k // 2) * 40]], lw=8, seta=True, d=.35, cor=R)
q.txt("IA", tt, x, y - 275, tam=150, cor=R, vel=10)
t = q.ini[13]
q.txt("é o anticristo?", t + .1, x, y + 70, tam=100, vel=34)
q.car("NÃO NECESSARIAMENTE", p(13, "necessariamente", d=-.5), x, y + 245, tam=66, rot=-3)
q.imp("p_servidor.jpg", p(13, "máquina", d=-.2), x - 360, y + 440, 170, rot=-3)
q.foto("terno1", p(13, "autoridade", d=-.5), x + 360, y + 420, 170)
q.txt("talvez só precise\nde *uma*", p(13, "só", d=-.1), x + 30, y + 350, tam=58, vel=34)
q.cam(q.ini[12], 3, 1, 1.0, dy=-90, rot=-.5); q.cam(q.ini[13], 3, 1, 1.0, dy=55, rot=.6)
# 14 e 15 adoração, trono
x, y = q.cel(3, 0); t = q.ini[14]
q.txt("marca = *adoração*", t + .05, x, y - 560, tam=104, vel=34)
q.foto("p47", t + .35, x - 330, y - 230, 300, rot=-2); q.tag("Papiro 47, séc. III", p(14, "texto", d=-.1), x - 315, y + 20, tam=34)
q.tag("chip", p(14, "chip", d=-.3), x + 20, y - 370, tam=64, risca=p(14, "chip", d=.2))
q.tag("consciência", p(14, "consciência", d=-.2), x + 20, y - 250, tam=58, rot=-2, ima=VM)
q.foto("nero", p(14, "estudiosos", d=-.2), x + 340, y - 190, 290); q.tag("ou era Nero? (leitura romana)", p(14, "império", d=-.3), x + 210, y + 60, tam=36)
t = q.ini[15]
q.txt("entregar a *um poder*\no que é de Deus", p(15, "entregar", d=-.1), x - 60, y + 130, tam=84, vel=36)
q.tag("ferramenta", p(15, "ferramenta", d=-.2), x - 250, y + 410, tam=70, rot=-3, ima="#2f9a3a")
q.tag("ou trono?", p(15, "trono", d=-.2), x + 240, y + 430, tam=74, rot=3, ima=VM)
q.txt("Ap 14:9-11", p(14, "adoração"), x - 330, y + 60, tam=40)
q.cam(q.ini[14], 3, 0, 1.0, dy=-90, rot=.5); q.cam(q.ini[15], 3, 0, 1.0, dy=55, rot=-.5)
# 16 revelação + CTA
q.revela(q.ini[16] - .1, "*ferramenta* ou *trono*?", tam=250)
q.salvar(cta=round(p(16, "segue", d=-.4), 2))

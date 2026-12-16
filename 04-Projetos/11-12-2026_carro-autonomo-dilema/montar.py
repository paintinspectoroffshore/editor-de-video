# O carro que decide quem atravessa a rua — PADRÃO 01 (doodles finos). Modelo: fabrica-robos-gente.
# 7 células (3 linhas × 3 colunas, H=3950) + revela + CTA.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("o freio *falha*.\nquem decide?", 0, x, y - 560, tam=88, tema=True)
q.traco("carro_autonomo", .25, x - 220, y - 10, 470, lw=3, tema=True)
q.car("ALGUÉM JÁ DECIDIU", p(0, "alguém", d=-.1), x + 210, y - 250, tam=40, rot=-8)
q.gif("021_reacao_olhar_serio_no_carro", p(0, "foi", d=-.1), x + 250, y + 320, 300, tema=True)
seta(p(0, "decidiu", d=.2), [[x + 60, y + 90], [x + 140, y + 190], [x + 200, y + 250]])
q.tag("dilema do bonde · versão computador", p(0, "bonde", d=.1), x - 190, y + 470, tam=26)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 dilema do bonde
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("o dilema\ndo *bonde*", t + .05, x, y - 540, tam=90, tema=True)
q.traco("bonde", t + .4, x - 100, y - 30, 540, lw=3, tema=True)
q.num("5", p(1, "cinco", d=-.1), x + 400, y - 190, tam=170, cor=B)
q.num("1", p(1, "uma", d=-.1), x + 400, y + 120, tam=170, cor=R)
q.add("elipse", p(1, "alavanca", d=.2), x - 53, y + 85, rx=80, ry=55, cor=R, lw=5, d=.7)
q.car("VOCÊ PUXA?", p(1, "puxa", d=-.1), x - 270, y + 330, tam=48, rot=-5)
q.gif("136_medo_homem_encarando_a_camera", p(1, "puxa", d=.3), x + 250, y + 440, 240)
q.tag("Philippa Foot · 1967", p(1, "Philippa", d=.1), x - 80, y + 480, tam=26)
q.car("CLÁSSICO DA FILOSOFIA", t + 6.8, x + 330, y - 330, tam=30, rot=6)
q.cam(t, 0, 1, 1.0, dy=-60); q.cam(p(1, "alavanca", d=-.3), 0, 1, 1.0, dy=70, d=2.4, e="lin")

# 2 Moral Machine
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o jogo\n*Moral Machine*", t + .05, x, y - 540, tam=80, tema=True)
q.traco("globo", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.num("~40 mi", p(2, "quarenta", d=-.1), x + 210, y - 170, tam=140, cor=R)
q.add("elipse", p(2, "milhões", d=.3), x + 210, y - 150, rx=250, ry=90, cor=R, lw=5, d=.8)
q.txt("de decisões,\n*233* países", p(2, "duzentos", d=-.1), x + 200, y + 90, tam=54)
q.tag("MIT · revista Nature · out/2018", p(2, "duzentos", d=.4), x + 200, y + 260, tam=26)
q.car("CADA CULTURA RESPONDE DIFERENTE", p(2, "diferente", d=-.2), x - 20, y + 400, tam=34, rot=-4)
q.car("SEM RESPOSTA ÚNICA", t + 2.8, x - 250, y + 270, tam=40, rot=-6)
q.cam(t, 0, 2, 1.0, dy=-60); q.cam(p(2, "duzentos", d=-.3), 0, 2, 1.0, dy=70, d=2.4, e="lin")

# 3 o carro calcula
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o carro *calcula*,\nnão escolhe", t + .05, x, y - 540, tam=80, tema=True)
q.traco("semaforo", t + .4, x - 270, y - 20, 340, lw=3, tema=True)
q.txt("vê o obstáculo", p(3, "obstáculo", d=-.4), x + 190, y - 270, tam=50)
q.ok(p(3, "obstáculo", d=.2), x + 480, y - 270)
q.txt("mede a distância", p(3, "distância", d=-.4), x + 190, y - 150, tam=50)
q.ok(p(3, "distância", d=.2), x + 480, y - 150)
q.txt("tenta frear", p(3, "frear", d=-.4), x + 190, y - 30, tam=50)
q.ok(p(3, "frear", d=.2), x + 480, y - 30)
q.car("REGRA = ESCRITA POR PESSOAS", p(3, "regras", d=-.1), x + 160, y + 120, tam=34, rot=4)
q.gif("093_robo_real_robo_no_laboratorio", p(3, "pessoas", d=-.1), x + 210, y + 400, 280, tema=True)
q.car("QUEM ESCREVE A REGRA?", t + 2.4, x - 250, y + 290, tam=36, rot=-5)
q.cam(t, 1, 2, 1.0, dy=-60); q.cam(p(3, "frear", d=-.3), 1, 2, 1.0, dy=70, d=2.4, e="lin")

# 4 Uber
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("e quando\n*dá errado*?", t + .05, x, y - 540, tam=84, tema=True)
q.traco("volante", t + .4, x - 270, y - 20, 340, lw=3, tema=True)
q.txt("carro de testes\nda *Uber*, 2018", p(4, "Uber", d=-.1), x + 190, y - 270, tam=50)
q.txt("motorista de segurança:\n*3 anos* de liberdade vigiada", p(4, "condenada", d=-.2), x + 190, y - 50, tam=38)
q.txt("Uber: *sem processo* criminal", p(4, "processada", d=-.3), x + 190, y + 130, tam=38)
q.tag("NPR · Tecnoblog · NTSB (2018–2023)", p(4, "processada", d=.4), x + 190, y + 300, tam=24)
q.car("QUEM RESPONDE?", p(4, "responde", d=-.1), x - 230, y + 370, tam=46, rot=-5)
q.add("elipse", t + 3.0, x + 190, y - 40, rx=310, ry=80, cor=R, lw=5, d=.8)
q.car("NÃO MONITOROU A VIA (NTSB)", t + 8.0, x + 190, y + 420, tam=32, rot=-3)
q.cam(t, 1, 1, 1.0, dy=-60); q.cam(p(4, "motorista", d=-.3), 1, 1, 1.0, dy=70, d=2.4, e="lin")

# 5 Brasil
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("no *Brasil*:\nainda proibido", t + .05, x, y - 540, tam=82, tema=True)
q.traco("balanca_justica", t + .4, x - 290, y - 20, 330, lw=3, tema=True)
q.imp("p_camara.jpg", p(5, "projeto", d=-.1), x + 180, y - 100, 520, rot=2, tema=True)
q.tag("Agência Câmara · PL 1317/2023", p(5, "projeto", d=.3), x + 180, y + 130, tam=24)
q.txt("*fabricante*, *dono*\nou os dois", p(5, "fabricante", d=-.1), x + 20, y + 290, tam=62)
q.car("EM ANÁLISE NA CÂMARA", p(5, "Câmara", d=.1), x - 280, y + 530, tam=30, rot=-5)
q.cam(t, 1, 0, 1.0, dy=-60); q.cam(p(5, "fabricante", d=-.3), 1, 0, 1.0, dy=70, d=2.4, e="lin")

# 6 salva + comenta
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("o que *você*\nfaria?", t + .05, x, y - 540, tam=90, tema=True)
q.traco("microfone", t + .4, x - 270, y - 20, 330, lw=3, tema=True)
q.gif("077_robo_comedia_namoro_2025_com_robo", p(6, "Salva", d=.1), x + 230, y - 40, 300, tema=True)
q.car("SALVA E COMENTA", p(6, "comentários", d=-.2), x + 0, y + 330, tam=52, rot=4)
q.cam(t, 2, 0, 1.0, dy=-60); q.cam(p(6, "comentários", d=-.3), 2, 0, 1.0, dy=60, d=1.8, e="lin")

# 7 pergunta (revela) + CTA
tr = p(7, "decidir", d=-.5)
q.revela(tr, "você deixaria\no carro *decidir*?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(8, "segue", d=-.1))

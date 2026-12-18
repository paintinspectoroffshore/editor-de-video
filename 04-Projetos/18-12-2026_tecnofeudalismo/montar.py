"""Da tecnocracia ao tecnofeudalismo — PAPEL POP (Colagem fundo="cor": cor chapada por cena + folha rasgada com título gigante + confete). python montar.py"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from colagem import Colagem

c = Colagem(__file__, fundo="cor")
p = c.p; I = c.ini
VERM, MOST, MOST2, PETR, ROSA, AZUL, AZUL2, LARA, OLIVA, VINHO = "#E8472B", "#E3A227", "#D98E1F", "#1F5A68", "#E4604B", "#2B59C3", "#234CA8", "#E5662A", "#5C7B3A", "#7A1F2B"
M_DUVIDA, M_CONTA, M_CANSADO, M_PENSA = "202_confuso_filhote_com_duvida", "147_susto_streamer_pulando_da_cadeira", "028_reacao_cantor_cansado", "162_interessante_heroi_pensativo"
PAPEL, CARIMBO, POP = "earshot/papel.wav", "earshot/impact.wav", "earshot/pop.wav"
_n = [0]


def pl(t, cor, z=(1.0, 1.06), som=PAPEL, conf=False, **k):
    """novo plano: corte seco, cor chapada, câmera lenta que alterna o lado"""
    _n[0] += 1; sg = 1 if _n[0] % 2 else -1
    c.plano(t, cor=cor, z=z, x=(0, sg * 36), y=(0, -22), **k)
    c.som(t + .02, som, .13)
    if conf: c.confete(t + .05, n=conf, seed=_n[0])


# 0 — gancho: o mito (vermelho de alerta)
pl(0, VERM, z=(1.04, 1.0), som="earshot/boom_grave.wav", conf=26)
c.folha("AVÔ DE\n*MUSK*", .05, 540, 520, w=900, tam=250, ac="#D9421C")
c.img("musk.png", .55, 330, 1200, 500, rasg=3, mov="flutua", rot=-4)
c.palavra("MITO", p(0, "não", d=-.05), 760, 900, tam=170, cor="#17140F", rot=-9, fonte="pop", som=CARIMBO)
c.gif(M_DUVIDA, p(0, "inventou", d=-.1), 800, 1250, 380, leg="será?")

# 1 — Technocracy Inc. (mostarda de arquivo, 2 planos)
pl(I[1], MOST, conf=14)
c.folha("TECNO\n*CRACIA*", I[1] + .05, 540, 500, w=900, ac="#B5361A")
c.img("monada.png", p(1, "Technocracy", d=-.1), 780, 1040, 330, mov="pulsa", vr=6)
c.img("haldeman.png", p(1, "movimento", d=-.1), 250, 1180, 230, rasg=5, mono=True, rot=3)
c.etq(p(1, "Haldeman", d=.1), 640, 1330, ["Joshua N. Haldeman", "1902–1974 · dirigente"], tam=36)
pl(p(1, "ideia", d=-.2), MOST2)
c.folha("GOVERNO DE\n*ENGENHEIROS*", p(1, "ideia", d=-.15), 540, 520, w=940, tam=128, ac="#B5361A")
c.faixa("CERTIFICADO DE ENERGIA", p(1, "certificados", d=-.1), y=1050, tam=66, w=940)
c.palavra("SEM $", p(1, "dinheiro", d=-.1), 540, 1320, tam=200, cor="#17140F", rot=-4, fonte="pop", som=CARIMBO)

# 2 — proibido em 1940 (azul-petróleo frio)
pl(I[2], PETR, conf=18)
c.folha("PROIBIDO\n*1940*", I[2] + .05, 540, 520, w=900, ac="#D9421C")
c.img("monada.png", I[2] + .45, 290, 1230, 340, rot=-6)
c.xis(p(2, "proibiu", d=-.1), 290, 1230, 300)
c.img("p_canada.jpg", p(2, "Canadá", d=-.15), 790, 1240, 440, rasg=7, rot=4)

# 3 — Varoufakis, 2023 (rosa de descoberta)
pl(I[3], ROSA)
c.folha("TECNO\n*FEUDAL*", I[3] + .05, 540, 520, w=900, ac="#17140F")
c.img("varoufakis.png", p(3, "Yanis", d=-.15), 330, 1230, 520, rasg=9, mono=True, rot=-3)
c.palavra("2023", p(3, "vinte", d=-.2), 790, 1130, tam=210, cor="#17140F", rot=7, fonte="pop", som=CARIMBO)
c.etq(p(3, "economista", d=-.1), 790, 1340, ["Yanis Varoufakis", "economista grego"], tam=38)

# 4 — lucro virou aluguel; nuvem = terra (azul elétrico, 2 planos)
pl(I[4], AZUL, conf=12)
c.folha("LUCRO\n*ALUGUEL*", I[4] + .05, 540, 520, w=900, ac="#FFD23F", cor="#17140F")
c.palavra("→", p(4, "virou", d=-.1), 540, 1130, tam=230, cor="#FFFFFF", rot=0, fonte="pop")
pl(p(4, "donas", d=-.15), AZUL2)
c.folha("TERRA\n*NUVEM*", p(4, "donas", d=-.1), 540, 500, w=900, ac="#D9421C")
c.faixa("CAPITAL DE NUVEM", p(4, "nuvem", d=-.25), y=1030, tam=68, w=940)
c.tag("PEDÁGIO", p(4, "cobram", d=-.2), 540, 1300, sup="portão da nuvem", sub="pague para entrar", w=520, tam=100, fio=110)

# 5 — taxa de 30% (laranja de feira)
pl(I[5], LARA, conf=14)
c.folha("30%\n*DÍZIMO*", I[5] + .05, 540, 520, w=900, ac="#17140F")
c.etq(p(5, "aplicativos", d=-.1), 330, 1080, ["seu app vendeu R$ 100", "loja fica com {0→30}%"], tam=40)
c.barra("venda do app", p(5, "taxa", d=-.1), 330, 1320, n=10, de0=0, ate0=3, dur=1.2, fmt="{0→30}% p/ a loja")
c.gif(M_CONTA, p(5, "senhor", d=-.3), 810, 1260, 360, leg="a taxa")

# 6 — servos de nuvem (verde-oliva de fim de dia)
pl(I[6], OLIVA)
c.folha("SERVOS\nDA *NUVEM*", I[6] + .05, 540, 500, w=900, ac="#FFD23F", cor="#17140F")
c.palavra("DE GRAÇA", p(6, "graça", d=-.3), 400, 1120, tam=140, cor="#17140F", rot=-6, fonte="pop", som=CARIMBO)
c.etq(p(6, "postamos", d=-.1), 390, 1320, ["postar ✔", "avaliar ✔", "treinar o algoritmo ✔"], tam=40)
c.gif(M_CANSADO, p(6, "graça", d=-.4), 810, 1260, 360, leg="de graça")

# 7 — conclusão: nenhuma ligação provada (vinho sério, 2 planos)
pl(I[7], VINHO)
c.folha("NENHUMA\n*LIGAÇÃO*", I[7] + .05, 540, 520, w=900, ac="#FFD23F", cor="#17140F")
c.palavra("PROVADA", p(7, "provada", d=-.1), 540, 1130, tam=150, cor="#FFFFFF", rot=-5, fonte="pop", som=CARIMBO)
pl(p(7, "Uma", d=-.15), VINHO)
c.folha("CAPACETE\n×\n*COROA*", p(7, "Uma", d=-.1), 540, 560, w=900, tam=170, ac="#FFD23F", cor="#17140F")
c.img("haldeman.png", p(7, "engenheiros", d=-.1), 260, 1230, 230, rasg=5, mono=True, rot=3)
c.palavra("COROA", p(7, "dono", d=-.1), 790, 1260, tam=190, cor="#FFD23F", rot=-5, fonte="pop", som=CARIMBO)
c.xis(p(7, "mandando", d=-.4), 545, 1250, 200)

# 8 — pergunta final (vermelho claro) + CTA
pl(I[8], VERM, conf=16)
c.folha("QUEM\n*MANDA?*", I[8] + .05, 540, 520, w=900, ac="#D9421C")
c.palavra("?", I[8] + .5, 300, 1150, tam=420, cor="#FFD23F", rot=-6, fonte="pop")
c.gif(M_PENSA, p(8, "terra", d=-.5), 800, 1260, 360, leg="hmm")
pl(p(8, "Meu", d=-.2), AZUL, conf=14)
c.cta(p(8, "Meu", d=.3), y=900)
c.palavra("SIGA", p(8, "segue", d=-.1), 540, 1300, tam=200, cor="#FFD23F", rot=-4, fonte="pop", som=CARIMBO)
c.salvar()

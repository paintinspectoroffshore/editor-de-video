"""Buraco negro · estilo 104 (pôster suíço, círculo vermelho, recorte P&B). Grava planos/composição no roteiro.json.
BIBLIOTECA: REFERÊNCIAS/CATALOGO/104_poster-suico-circulo-vermelho-recorte/BIBLIOTECA/LEIA.md
texto.frases = [[palavras da linha fina, palavras da linha forte], ...] na ordem da fala do plano."""
import json, os
AQ = os.path.dirname(os.path.abspath(__file__))
R = json.load(open(os.path.join(AQ, "roteiro.json"), encoding="utf8"))
CINZA_G, TINTA = "#4A4A4A", "#111111"
MENU = "bem-vindo ao espaço      gravidade      luz      tempo      horizonte"

def micro(x, y, *l, tam=17): return dict(tipo="micro", x=x, y=y, linhas=list(l), tam=tam)
def fig(src, x, y, w, **k): return dict(tipo="figura", src=src, x=x, y=y, w=w, **k)

P = [
    # 1 · gancho: pôster claro, astronauta sobre o círculo vermelho + pontilhado, QR, barras
    dict(t=0, fundo="claro", cam=dict(z=[1.0, 1.05], x=[0, -40]), texto=dict(y=800, frases=[[3, 3]]), pecas=[
        micro(70, 80, "arquivo cósmico", "nº 01 do espaço", "**BURACO", "**NEGRO", "via láctea · 2026"),
        dict(tipo="numero", x=980, y=120, w=56, txt="1"), micro(880, 200, "lado escuro", tam=15),
        micro(80, 690, "ninguém voltou", "de lá pra contar", tam=15),
        dict(tipo="pontilhado", x=560, y=990, w=840, vel=5), dict(tipo="circulo", x=470, y=880, w=660),
        fig("astronauta.png", 560, 1120, 520, entra="baixo", t=0.05, z=1),
        dict(tipo="qr", x=905, y=1060, w=110, t=0.2), dict(tipo="barras", x=300, y=1690, w=210, t=0.25),
        dict(tipo="bolinha", x=870, y=1530, w=72, t=0.3), micro(70, 1820, "por well machado · no ar", tam=15)]),
    # 2 · empurrão ←: retângulo vermelho + moldura, funil do espaço entra por baixo, card colorido, ESPAÇO gigante borrado
    dict(t=1.60, fundo="claro", entra="empurrao", cam=dict(z=[1.0, 1.04]), texto=dict(y=600, frases=[[2, 3]]), pecas=[
        dict(tipo="arcos", y=1240), dict(tipo="retangulo", x=560, y=760, w=420, h=560),
        dict(tipo="card", src="m87.png", x=150, y=160, w=230, h=190, filtro="none"),
        micro(70, 880, "( relatividade geral )", "( dezembro 2026 )", tam=16),
        dict(tipo="grade", x=540, y=1080, w=820, t=0.12, entra="baixo"),
        micro(150, 1232, MENU, tam=15),
        dict(tipo="gigante", txt="espaço", x=-40, y=1300, tam=430, borrado=7, vel=110, cor=TINTA)]),
    # 3 · corte seco p/ PRETO: Terra no alto, Sol embaixo, ✱; sai com zoom-soco
    dict(t=3.02, fundo="preto", sai="soco", cam=dict(z=[1.0, 1.07], r=[0, 1.5]), texto=dict(y=860, frases=[[4, 3]], tam=110), pecas=[
        fig("terra.png", 980, 40, 760, entra="nada", gira=3), fig("sol.png", 160, 1930, 1000, entra="nada", gira=-2),
        dict(tipo="asterisco", x=60, y=300, w=70)]),
    # 4 · pôster claro: buraco negro pequeno e a Terra na mesma órbita (palavra a palavra)
    dict(t=4.60, fundo="claro", cam=dict(z=[1.0, 1.12]), texto=dict(y=600, frases=[[3, 3]]), pecas=[
        dict(tipo="linhas"), micro(960, 140, "•••", tam=26),
        dict(tipo="disco", x=540, y=1080, w=230), dict(tipo="orbita", x=540, y=1080, w=800, src="terra.png", tam=120, vel=70),
        micro(80, 1240, "ÓRBITA / 1 UA", "massa igual = órbita igual", tam=15),
        dict(tipo="pilula", x=150, y=1770, w=90), dict(tipo="fonte", x=80, y=1690, txt="fonte: NASA")]),
    # 5 · corte: silhueta no pedestal preto olhando o buraco negro
    dict(t=6.40, fundo="claro", cam=dict(z=[1.0, 1.06], y=[0, 20]), texto=dict(y=300, frases=[[2, 3]]), pecas=[
        dict(tipo="linhas"), micro(960, 140, "•••", tam=26), dict(tipo="disco", x=540, y=170, w=90),
        dict(tipo="silhueta", src="silhueta.png", x=540, y=820, w=150, entra="nada"),
        dict(tipo="pedestal", x=540, y=1460, w=360, h=900),
        micro(80, 1240, "ARQ / HORIZONTE", "de eventos", tam=15), micro(800, 1500, "não passe", "deste ponto", tam=15),
        dict(tipo="pilula", x=150, y=1770, w=90)]),
    # 6 · empurrão ←: astronauta esticando (espaguetificação) + espaguete, círculo, X vermelho
    dict(t=7.80, fundo="claro", entra="empurrao", cam=dict(z=[1.0, 1.04], x=[0, -30]), texto=dict(y=480, frases=[[2, 2]]), pecas=[
        dict(tipo="bolinha", x=250, y=520, w=110), dict(tipo="x", x=900, y=470, w=150),
        micro(70, 900, "# física", "maré gravitacional ↓", tam=16), micro(860, 640, "ESP. 07", "espaguetificação", tam=15),
        dict(tipo="circulo", x=430, y=1060, w=720), dict(tipo="bolinha", x=900, y=1300, w=40),
        fig("astronauta.png", 620, 1500, 480, entra="direita", estica=1.9, vel=1.25),
        fig("espaguete.png", 270, 1560, 400, entra="baixo", t=0.45, z=2),
        dict(tipo="fonte", x=70, y=1800, txt="fonte: NASA")]),
    # 7 · PRETO: relógio, TEMPO gigante cinza rolando atrás, HUD e cantoneiras
    dict(t=9.12, fundo="preto", cam=dict(z=[1.0, 1.05]), texto=dict(y=620, frases=[[3, 2]]), pecas=[
        dict(tipo="gigante", linhas=["tempo", "tempo"], x=-60, y=1180, tam=380, cor=CINZA_G, vel=40),
        dict(tipo="hud", x=540, y=200, txt="DESCUBRA", linhas=["O", "INFINITO"]), dict(tipo="cantos"),
        fig("relogio.png", 540, 1300, 640, entra="baixo", gira=-1.5)]),
    # 8 · pôster claro: Einstein no círculo vermelho, selo no topo; 2 frases
    dict(t=10.50, fundo="claro", cam=dict(z=[1.0, 1.05], x=[0, -24]), texto=dict(y=360, frases=[[3, 1], [3, 2]]), pecas=[
        dict(tipo="linhas"), dict(tipo="selo", x=540, y=120, txt="RELATIVIDADE GERAL"),
        dict(tipo="circulo", x=380, y=1180, w=780), micro(860, 980, "VH-1915", "ARCH / 04", tam=15),
        fig("einstein.png", 580, 1440, 880, entra="baixo", t=0.05),
        dict(tipo="fonte", x=70, y=1800, txt="Einstein, relatividade geral (1915)")]),
    # 9 · PRETO: primeira foto (M87*), HUD com a data, cantoneiras
    dict(t=13.58, fundo="preto", cam=dict(z=[1.0, 1.06]), texto=dict(y=560, frases=[[4, 4]], tam=104), pecas=[
        dict(tipo="hud", x=540, y=200, txt="M87*", linhas=["10 · 04", "2019"]), dict(tipo="cantos"),
        fig("m87.png", 540, 1220, 960, entra="fade", blend="screen", filtro="grayscale(1) contrast(1.6) brightness(1.15)"),
        dict(tipo="fonte", x=70, y=1800, txt="fonte: Event Horizon Telescope / ESO")]),
    # 10 · PRETO: capacete de perfil, CORAGEM gigante cinza rolando
    dict(t=15.84, fundo="preto", cam=dict(z=[1.0, 1.05]), texto=dict(y=540, frases=[[3, 4]], tam=92), pecas=[
        dict(tipo="gigante", linhas=["coragem", "coragem"], x=-120, y=1160, tam=400, cor=CINZA_G, vel=90),
        micro(880, 110, "próximo  ●", tam=16), dict(tipo="botao", x=985, y=210, w=56),
        fig("capacete.png", 360, 1300, 860, entra="esquerda")]),
    # 11 · empurrão ←: CTA — avatar P&B no círculo vermelho
    dict(t=17.64, fundo="claro", entra="empurrao", cam=dict(z=[1.0, 1.04]), texto=dict(y=500, frases=[[3, 2]]), pecas=[
        micro(70, 80, "perfil", "**WELL", "**MACHADO", "@well.free"), dict(tipo="numero", x=980, y=120, w=56, txt="2"),
        dict(tipo="pontilhado", x=540, y=1150, w=860, vel=-5), dict(tipo="circulo", x=540, y=1100, w=700),
        dict(tipo="avatar", x=540, y=1150, w=520, entra="baixo", t=0.05),
        dict(tipo="qr", x=905, y=1560, w=110), dict(tipo="barras", x=260, y=1690, w=210)]),
    # 12 · PRETO: evoluir / aprender gigante
    dict(t=18.70, fundo="preto", cam=dict(z=[1.0, 1.05]), texto=dict(y=640, frases=[[5, 3]], tam=100), pecas=[
        dict(tipo="gigante", linhas=["aprender", "evoluir"], x=-40, y=1200, tam=360, cor=CINZA_G, vel=70),
        dict(tipo="asterisco", x=70, y=300, w=70)]),
    # 13 · pôster claro: me segue + @well.free no círculo
    dict(t=20.38, fundo="claro", cam=dict(z=[1.0, 1.06]), texto=dict(y=430, frases=[[0, 2], [3, 5]], tam=100), pecas=[
        dict(tipo="linhas"), dict(tipo="selo", x=540, y=120, txt="TODO DIA ALGO NOVO"),
        dict(tipo="circulo", x=540, y=1180, w=700), dict(tipo="marca", x=540, y=1180, txt="@well.free", tam=96, rot=1, cor="#ffffff"),
        dict(tipo="x", x=880, y=1600, w=120), dict(tipo="bolinha", x=200, y=1650, w=60)]),
    # 14 · PRETO final: assinatura no centro, zoom lento
    dict(t=22.55, fundo="preto", cam=dict(z=[1.0, 1.06]), pecas=[dict(tipo="marca", x=540, y=960, txt="well machado", tam=66, cor="#ffffff")]),
]

R["composicao"] = "Poster104"
R["planos"] = P
R["sons"] = [dict(t=1.60, arq="whoosh.wav", vol=0.35), dict(t=7.80, arq="whoosh.wav", vol=0.35), dict(t=17.64, arq="whoosh.wav", vol=0.35),
             dict(t=4.45, arq="whoosh-cine.mp3", vol=0.3)]
# respiro de 1 s na assinatura final (idempotente: soma a partir da voz)
voz = sum(c["duracao"] for c in R["cenas"][:-1])
R["cenas"][-1]["duracao"] = round(24.6 - voz, 3)
json.dump(R, open(os.path.join(AQ, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"{len(P)} planos · {sum(c['duracao'] for c in R['cenas']):.1f} s")

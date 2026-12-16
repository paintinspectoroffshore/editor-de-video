# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_api-mcp-skills-plugins/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)  # caixa pelo centro

# 0 gancho: reunião
x, y = q.cel(0, 0); t = 0
q.txt("4 nomes,\n1 *COZINHA*", -2, x, y - 560, tam=112)
q.imp("i_reun.jpg", -1, x, y - 25, 740, rot=-2, ima="#d9321f")
for nome, w, dx, dy, r in (("API", "API", -330, -190, -6), ("MCP", "MCP", 320, -200, 5), ("SKILL", "skill", -310, 60, 4), ("PLUGIN", "plugin", 300, 70, -5)):
    q.tag(nome, p(0, w, d=-.1) if w != "API" else .05, x + dx, y + dy, tam=62, rot=r)
q.gif("197_confuso_interrogacoes", p(0, "balançar", d=-.2), x - 205, y + 400, 400)
q.balao("aham, claro, o MCP...", p(0, "cabeça", d=-.1), x + 215, y + 320, tam=52, rabo="20%")
q.car("NINGUÉM PERGUNTOU", p(0, "ninguém", d=-.1), x + 225, y + 480, tam=42, rot=-4)
q.cam(0, 0, 0, 1.12, dy=-100, rot=-1); q.cam(p(0, "reunião", d=-.2), 0, 0, 1.02, d=1.0, dy=130, rot=.6)

# 1 chef na sala vazia
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("IA = chef *genial*", t + .05, x, y - 560, tam=104, vel=34)
q.imp("i_vazia1.jpg", t + .3, x, y - 95, 830, rot=1, leg="a sala vazia", tl=32, ima="#1f4fc4")
q.foto("reuniao2", t + .6, x - 110, y - 75, 480, rot=-2)
q.imp("i_porta.jpg", p(1, "trancado", d=-.1), x + 330, y - 215, 280, rot=6)
q.txt("sabe *tudo*", p(1, "sabe", d=-.1), x - 250, y + 225, tam=84, vel=30)
q.gif("075_robo_comedia_robo_na_cozinha", p(1, "tudo", d=.1), x - 240, y + 440, 400)
q.foto("sal", p(1, "alcança", d=-.1), x + 330, y + 370, 190, rot=6)
q.lin(p(1, "alcança", d=.1), [[x - 10, y + 420], [x + 190, y + 420]], cor=R, lw=12, seta=True, d=.25)
q.add("xis", p(1, "sal", d=-.1), x + 90, y + 420, s=110, lw=14, d=.25)
q.cam(t, 0, 1, 1.02, dy=-130, rot=.6); q.cam(p(1, "sabe", d=-.3), 0, 1, 1.04, dy=150, rot=-.4)

# 2a API = janelinha
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("API = *janelinha*", t + .05, x, y - 560, tam=108, vel=34)
q.imp("i_chefk2.jpg", t + .3, x, y - 110, 740, rot=-1, leg="a cozinha: o outro programa", tl=34, ima="#d9321f")
box(p(2, "janelinha", d=-.1), x + 20, y - 120, 520, 330, lw=14, d=.4, cor=R)
q.foto("sino2", p(2, "programa", d=-.2), x + 270, y + 340, 430, rot=3)
q.tag("seu programa", p(2, "programa"), x - 290, y + 470, tam=44, rot=-3)
q.lin(p(2, "pedido", d=-.2), [[x - 290, y + 400], [x - 290, y + 130]], cor=B, lw=14, seta=True, d=.35)
q.txt("*pedido*", p(2, "pedido"), x - 110, y + 225, tam=80, cor=B, vel=30)
q.cam(t, 0, 2, 1.02, dy=-120, rot=-.5); q.cam(p(2, "pedido", d=-.4), 0, 2, 1.03, dy=140, rot=.5)
# 2b erro 400
x, y = q.cel(1, 2); t1 = p(2, "pediu", d=-.2)
q.num(400, t1 + .35, x + 130, y - 575, pre="erro ", tam=160, cor=R, d=.3)
q.imp("p_mdn.jpg", t1 + .1, x, y - 140, 540, rot=-1.5, leg="MDN Web Docs em português", tl=32, ima="#1f4fc4")
q.txt("em bom português:", p(2, "educado", d=-.2), x, y + 55, tam=70, vel=40)
q.gif("207_confuso_chefe_encarando", p(2, "jeito"), x - 190, y + 365, 520)
q.balao("você tá\nmaluco?", p(2, "você", d=-.05), x + 310, y + 265, tam=70, rabo="20%")
q.foto("panela", p(2, "erro", d=.4), x + 330, y + 475, 190, rot=-5)
q.cam(t1, 1, 2, 1.02, d=.6, dy=-130, rot=-.6); q.cam(p(2, "educado", d=-.25), 1, 2, 1.05, dy=150, rot=.5)

# 3a cada janelinha um formato
x, y = q.cel(1, 1); t = q.ini[3]
q.txt("cada uma de um *jeito*", t + .05, x, y - 560, tam=88, vel=34)
q.imp("i_cabos1.jpg", t + .3, x, y - 125, 820, rot=1.5, leg="suas integrações, antes", tl=34, ima="#d9321f")
q.foto("usb31", p(3, "janelinha"), x - 180, y + 330, 560, rot=-5)
q.foto("pend", p(3, "formato", d=-.2), x + 300, y + 380, 330, rot=6)
q.tag("imagem ilustrativa", t + .8, x, y + 560, tam=30)
q.cam(t, 1, 1, 1.02, d=.6, dy=-90, rot=-.5); q.cam(p(3, "formato", d=-.35), 1, 1, 1.0, d=.6, dy=90, rot=.4)
# 3b MCP
x, y = q.cel(1, 0); t1 = p(3, "2024", d=-.3)
q.txt("MCP = *tomada*\npadrão", t1, x, y - 580, tam=96, vel=36)
q.num(2024, t1 + .2, x - 380, y - 330, tam=100, cor=B, d=.3, de=2014, semSep=True)
q.imp("p_fast.jpg", p(3, "Anthropic", d=-.2), x + 130, y - 30, 600, rot=-1.5, leg="Fast Company Brasil", tl=32, ima="#1f4fc4")
q.foto("usbc", p(3, "tomada", d=-.2), x - 200, y + 390, 520, rot=-3)
q.txt("o *USB-C*\nda IA", p(3, "compara", d=.1), x + 310, y + 300, tam=88, vel=30)
q.tag("comparação da documentação oficial do MCP", p(3, "documentação"), x, y + 535, tam=32)
q.cam(t1, 1, 0, 1.0, d=.6, dy=-110, rot=.5); q.cam(p(3, "documentação", d=-.4), 1, 0, 1.04, dy=140, rot=-.5)

# 4 USB antigo
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("o *USB* antigo", t + .05, x, y - 560, tam=112, vel=34)
for k, (lb, d) in enumerate((("1ª: não", -.1), ("2ª: não", .15), ("3ª: entrou", .4))):
    tk = p(4, "virando", d=d)
    q.foto("pend", tk, x - 340 + k * 340, y - 280, 290, rot=(-8, 172, -8)[k])
    q.txt(lb if k < 2 else "*3ª: entrou*", tk + .05, x - 340 + k * 340, y - 125, tam=62 if k < 2 else 58, vel=30)
q.gif("212_vergonha_capitao_pensativo", p(4, "três", d=-.1), x - 120, y + 205, 600, base="a 1ª estava certa")
q.car("MILAGRE", p(4, "milagre", d=-.1), x + 280, y + 440, tam=70, rot=-6)
q.foto("usb31", p(4, "entende", d=-.1), x + 330, y + 150, 300, rot=8)
q.cam(t, 2, 0, 1.05, d=.6, dy=-170, rot=.5); q.cam(p(4, "três", d=-.1), 2, 0, 1.02, dy=100, rot=-.5)

# 5a skill = receita
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("SKILL = *receita*", t + .05, x, y - 560, tam=108, vel=34)
q.imp("i_receita.jpg", t + .3, x, y - 125, 690, rot=-2, ima="#d9321f")
q.add("cartao", p(5, "pasta", d=-.15), x + 60, y + 330, w=680, pad=30, tam=44, titulo="pasta: bolo-de-cenoura", ct=R, rot=2,
      linhas=["1. leia o pedido", "2. siga os passos", "3. não invente moda"])
q.foto("gavetas", p(5, "pasta", d=.2), x - 340, y + 470, 290, rot=-4)
q.tag("exemplo nosso", p(5, "instruções"), x + 300, y + 535, tam=30)
q.cam(t, 2, 1, 1.03, d=.6, dy=-120, rot=-.5); q.cam(p(5, "pasta", d=-.3), 2, 1, 1.03, dy=130, rot=.5)
# 5b airfryer
x, y = q.cel(2, 2); t1 = p(5, "tipo", d=-.3)
q.txt("manual de *airfryer*", t1, x, y - 560, tam=92, vel=40)
q.imp("i_airfryer.jpg", t1 + .2, x - 60, y - 165, 630, rot=2, leg="o que você já sabe fazer", tl=34, ima="#1f4fc4")
q.imp("i_utensil.jpg", t1 + .45, x - 260, y + 300, 450, rot=-3)
q.car("LIDO", p(5, "lê", d=-.1), x + 290, y + 190, tam=110, rot=-8)
q.txt("(por uma máquina)", p(5, "lê", d=.15), x + 270, y + 330, tam=50, vel=40, lim=560)
q.tag("Skills: padrão aberto doado em outubro de 2026", t1 + .6, x, y + 535, tam=32)
q.cam(t1, 2, 2, 1.03, d=.6, dy=-110, rot=.5); q.cam(p(5, "alguém", d=-.2), 2, 2, 1.04, d=.7, dy=120, rot=-.5)

# 6 plugin = kit
x, y = q.cel(3, 2); t = q.ini[6]
q.txt("PLUGIN = *kit*", t + .05, x, y - 560, tam=112, vel=34)
q.foto("kit3", t + .3, x, y - 200, 720, rot=-1)
for nome, w, dx in (("receita", "receita", -305), ("tomada", "tomada", -25), ("ferramenta", "ferramenta", 290)):
    q.tag(nome, p(6, w, d=-.1), x + dx, y - 400, tam=46, rot=-3 if dx < 0 else 3)
    q.lin(p(6, w, d=.1), [[x + dx, y - 355], [x + dx * .5, y - 250]], cor=B, lw=11, seta=True, d=.2)
q.imp("p_plug.jpg", p(6, "pacote", d=-.2), x, y + 125, 640, rot=1, leg="documentação do Claude Code", tl=30, ima="#d9321f")
q.foto("parafuso", p(6, "kit", 2, d=-.3), x - 210, y + 395, 340, rot=-3)
q.car("SOBROU: 0", p(6, "sobra", d=-.1), x + 240, y + 400, tam=66, rot=-5)
q.tag("vale no Claude Code; em outros produtos, o nome muda", p(6, "instalou"), x, y + 535, tam=30)
q.cam(t, 3, 2, 1.02, d=.6, dy=-150, rot=.5); q.cam(p(6, "instalou", d=-.3), 3, 2, 1.0, dy=150, rot=-.4)

# 7 resumo
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("resumo da *cozinha*", t + .05, x, y - 560, tam=96, vel=34)
for k, (a, w, f, fw) in enumerate((("API", "conecta", "sino2", 170), ("MCP", "padroniza", "usbc", 230), ("SKILL", "ensina", "livro", 220), ("PLUGIN", "empacota", "kit3", 250))):
    yy, tk = y - 320 + k * 245, p(7, a, d=-.1)
    q.foto(f, tk, x - 370, yy, fw, rot=(-4, 4)[k % 2]) if f != "livro" else q.imp("i_receita.jpg", tk, x - 370, yy, fw, rot=3)
    q.txt("*" + a + "*", tk, x - 85, yy - 45, tam=78, vel=30)
    q.txt(w, p(7, w, d=-.1), x + 290, yy - 40, tam=70, cor=B, vel=34)
    if k < 3: q.lin(tk + .2, [[x - 480, yy + 122], [x + 480, yy + 122]], lw=5, d=.3)
q.tag("MCP é da Linux Foundation desde dezembro de 2025", p(7, "padroniza", d=.2), x, y + 535, tam=32)
q.cam(t, 3, 1, 1.0, dy=-60, rot=.4); q.cam(p(7, "skill", d=-.2), 3, 1, 1.03, dy=60, rot=-.4)

# 8 balançar com conhecimento
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("agora *pode*", t + .02, x, y - 560, tam=116, vel=30)
q.imp("i_reun1.jpg", t + .2, x, y - 145, 760, rot=-2, ima="#1f4fc4")
q.gif("189_rindo_bigode_sorriso_de_lado", p(8, "balançar", d=-.1), x - 220, y + 350, 420)
q.balao("depende: é API\nou é MCP?", p(8, "cabeça", d=-.1), x + 250, y + 230, tam=56, rabo="20%")
q.car("COM CAUSA", p(8, "causa", d=-.2), x + 250, y + 450, tam=70, rot=-5)
q.cam(t, 3, 0, 1.03, d=.6, dy=-110, rot=-.6); q.cam(p(8, "cabeça", d=-.4), 3, 0, 1.03, d=.7, dy=130, rot=.5)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "4 nomes, 1 *cozinha*", tam=210)
q.salvar(cta=p(9, "segue", d=-.1))

# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_banco-de-dados-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho: atendente surdo
x, y = q.cel(0, 0); t = 0
q.txt("seu banco de dados\né *SURDO*", -2, x, y - 575, tam=96)
q.imp("i_bib.jpg", -1, x - 140, y - 25, 640, rot=-2, ima="#1f4fc4", leg="o setor de buscas", tl=36)
q.foto("balcao", .3, x + 300, y + 290, 400, rot=3)
q.gif("200_confuso_mulher_desconfiada_de_perto", p(0, "soletrar", d=-.2), x - 260, y + 430, 340)
q.balao("é com S\nou com Z?", p(0, "soletrar", d=-.1), x + 330, y - 150, tam=60, rabo="20%")
q.car("FICHA NÃO ACHADA", p(0, "igualzinho", d=-.2), x + 150, y + 500, tam=54, rot=-5)
q.cam(0, 0, 0, 1.06, dy=-60, rot=-1); q.cam(p(0, "ficha", d=-.2), 0, 0, 1.06, d=1.0, dy=110, rot=.6)

# 1a geladeira x refrigerador
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("você *busca*", t + .05, x, y - 570, tam=100, vel=34)
q.imp("i_gelc.jpg", t + .3, x - 210, y - 185, 520, rot=-2, ima="#d9321f", leg="geladeira", tl=44)
q.add("cartao", p(1, "geladeira", d=-.1), x + 300, y - 260, w=430, pad=28, tam=50, titulo="busca", ct=R, rot=2, linhas=["geladeira pifou"])
q.imp("i_gel2.jpg", p(1, "sistema", d=-.1), x - 300, y + 325, 300, rot=3, leg="refrigerador", tl=36, ima="#1f4fc4")
q.add("cartao", p(1, "refrigerador", d=-.15), x + 210, y + 210, w=560, pad=32, tam=50, titulo="no sistema", ct=R, rot=-1, linhas=["refrigerador", "com defeito"])
q.num(0, p(1, "resultado", d=0), x + 160, y + 365, suf=" resultados", tam=100, cor=R, d=.2)
q.tag("exemplo ilustrativo", p(1, "zero"), x + 190, y + 500, tam=30)
q.cam(t, 0, 1, 1.02, dy=-130, rot=.6); q.cam(p(1, "sistema", d=-.4), 0, 1, 1.03, d=.7, dy=130, rot=-.5)
# 1b iogurte
x, y = q.cel(0, 2); t1 = p(1, "zero", d=.35)
q.txt("sistema: *em paz*", t1, x, y - 560, tam=104, vel=40)
q.imp("i_dorme.jpg", t1 + .2, x - 100, y - 125, 620, rot=-2, ima="#1f4fc4", leg="o sistema", tl=42)
q.imp("i_iogc.jpg", p(1, "iogurte", d=-.5), x + 100, y + 325, 660, rot=2, ima="#d9321f", leg="o seu iogurte", tl=42)
q.car("SEM SONO", p(1, "não", d=-.1), x - 290, y + 260, tam=62, rot=-8)
q.cam(t1, 0, 2, 1.02, d=.6, dy=-120, rot=-.5); q.cam(p(1, "iogurte", d=-.5), 0, 2, 1.04, d=.6, dy=130, rot=.5)

# 2a significado vira números
x, y = q.cel(1, 2); t = q.ini[2]
q.txt("guarda *significado*", t + .05, x, y - 565, tam=92, vel=40)
q.imp("i_fich.jpg", t + .35, x - 200, y - 135, 560, rot=-2, ima="#1f4fc4", leg="sem precisar soletrar", tl=36)
q.txt("geladeira", p(2, "significado", d=-.1), x + 340, y - 330, tam=66, vel=40, lim=420)
q.txt("= *refrigerador*", p(2, "significado", d=.15), x + 335, y - 180, tam=48, vel=40, lim=420)
q.add("cartao", p(2, "lista", d=-.2), x - 20, y + 200, w=920, pad=40, tam=58, titulo="o texto vira números", ct=R, rot=-1,
      linhas=["[0,12 -0,83 0,40 ...]"])
q.foto("contab", p(2, "números", d=-.1), x + 350, y + 440, 230, rot=8)
q.txt("*embedding*", p(2, "embedding", d=-.15), x - 170, y + 410, tam=118, vel=34)
q.tag("números ilustrativos", p(2, "embedding"), x - 200, y + 560, tam=30)
q.cam(t, 1, 2, 1.02, d=.6, dy=-120, rot=.5); q.cam(p(2, "cada", d=-.1), 1, 2, 1.02, d=.7, dy=120, rot=-.4)
# 2b mapa de ideias
x, y = q.cel(1, 1); t1 = p(2, "endereço", d=-.2)
q.txt("um *mapa* de ideias", t1, x, y - 560, tam=102, vel=44)
q.imp("i_mapa.jpg", t1 + .15, x, y - 35, 960, rot=-1)
for k, (w, dx, dy, r) in enumerate([("geladeira", -270, -230, -3), ("refrigerador", -200, -120, 2), ("freezer", -300, -20, -2), ("iogurte", 70, -10, 3), ("boleto", 310, 140, -4)]):
    q.tag(w, t1 + .3 + k * .12, x + dx, y + dy - 20, tam=44, rot=r)
q.add("elipse", t1 + 1.0, x - 240, y - 150, rx=270, ry=190, cor=R, lw=12, d=.4)
q.txt("perto = *parecido*", t1 + .9, x - 60, y + 390, tam=100, vel=44)
q.tag("complementa o banco comum, não substitui", t1 + 1.2, x, y + 540, tam=36)
q.cam(t1, 1, 1, 1.02, d=.5, dy=-60, rot=-.5); q.cam(t1 + 1.1, 1, 1, 1.04, d=.8, dy=80, rot=.4)

# 3 rei - homem + mulher
x, y = q.cel(1, 0); t = q.ini[3]
q.txt("dá até pra *fazer conta*", t + .05, x, y - 560, tam=80, vel=40)
q.imp("i_rei.jpg", p(3, "rei", d=-.15), x - 250, y - 230, 480, rot=-3, ima="#d9321f")
q.txt("rei", p(3, "rei", d=-.1), x + 150, y - 370, tam=110, cor=B, vel=24)
q.txt("− homem", p(3, "homem", d=-.15), x + 270, y - 240, tam=100, vel=34)
q.txt("+ mulher", p(3, "mulher", d=-.15), x + 270, y - 110, tam=100, vel=34)
q.txt("≈ *RAINHA*", p(3, "rainha", d=-.15), x + 200, y + 70, tam=140, vel=34)
q.foto("rainha1", p(3, "pertinho", d=-.1), x - 270, y + 300, 420, rot=-3)
q.gif("209_confuso_coala_fazendo_contas", p(3, "conta", d=.1), x + 270, y + 360, 380)
q.tag("Mikolov, Yih e Zweig · Microsoft Research, 2013", p(3, "artigo", d=-.1), x, y + 560, tam=34)
q.cam(t, 1, 0, 1.02, d=.6, dy=-110, rot=.5); q.cam(p(3, "cai", d=-.2), 1, 0, 1.03, d=.7, dy=130, rot=-.5)

# 4 passo 1: limpa
x, y = q.cel(2, 0); t = q.ini[4]
q.txt("1. *limpa*", t + .05, x, y - 560, tam=120, vel=34)
q.imp("i_esfreg.jpg", t + .3, x - 190, y - 155, 580, rot=-3, ima="#1f4fc4", leg="tratamento de dados", tl=38)
q.gif("130_raiva_boneco_surtando_no_computador", p(4, "planilha", d=.1), x + 345, y - 190, 290)
q.add("cartao", p(4, "final", d=-.3), x, y + 190, w=900, pad=36, tam=60, titulo="arquivo", ct=R, rot=-1,
      linhas=["final_AGORA_VAI_3.xlsx"])
q.imp("i_boia.jpg", p(4, "pedido", d=-.3), x - 290, y + 460, 250, rot=-6)
q.car("SOCORRO", p(4, "socorro", d=-.15), x + 170, y + 400, tam=100, rot=-6)
q.tag("dramatização", p(4, "socorro"), x + 230, y + 510, tam=30)
q.cam(t, 2, 0, 1.03, d=.6, dy=-130, rot=-.5); q.cam(p(4, "final", d=-.4), 2, 0, 1.03, d=.7, dy=130, rot=.5)

# 5a passo 2: corta
x, y = q.cel(2, 1); t = q.ini[5]
q.txt("2. *corta* em trechos", t + .05, x, y - 560, tam=90, vel=40)
q.foto("pao", t + .3, x, y - 190, 900, rot=-2)
for k, (w, r) in enumerate([("preço", -4), ("prazo", 3), ("garantia", -2)]):
    q.tag(w, p(5, "trechos", d=-.1) + k * .15, x - 300 + k * 290, y + 110, tam=56, rot=r)
q.txt("1 trecho = *1 assunto*", p(5, "um", d=-.1), x, y + 280, tam=88, vel=40)
q.tag("exemplo ilustrativo", p(5, "assunto"), x, y + 420, tam=32)
q.cam(t, 2, 1, 1.02, d=.6, dy=-110, rot=-.5); q.cam(p(5, "um", d=-.3), 2, 1, 1.03, d=.6, dy=40, rot=.4)
# 5b passo 3: embedding
x, y = q.cel(2, 2); t1 = p(5, "três", d=-.2)
q.txt("3. modelo de *embedding*", t1, x, y - 560, tam=78, vel=44)
q.imp("i_calc.jpg", t1 + .2, x - 250, y - 155, 430, rot=-3, leg="texto entra, número sai", tl=34, ima="#d9321f")
q.imp("i_mulher.jpg", t1 + .5, x + 290, y - 155, 370, rot=3)
q.add("cartao", p(5, "modelo", d=-.1), x, y + 290, w=920, pad=40, tam=52, titulo="grátis, no seu PC (Ollama)", ct=R, rot=-1,
      linhas=["nomic-embed-text", "embeddinggemma"])
q.car("TEM GRÁTIS", p(5, "grátis", d=-.15), x + 160, y + 470, tam=82, rot=-6)
q.tag("documentação do Ollama", p(5, "grátis", d=-.1), x - 290, y + 550, tam=30)
q.cam(t1, 2, 2, 1.02, d=.5, dy=-110, rot=.5); q.cam(p(5, "passa", d=.1), 2, 2, 1.02, d=.6, dy=120, rot=-.5)

# 6 passo 4: guarda
x, y = q.cel(3, 2); t = q.ini[6]
q.txt("4. *guarda*", t + .05, x, y - 560, tam=120, vel=34)
q.imp("i_elef.jpg", t + .3, x - 220, y - 145, 530, rot=-3, ima="#1f4fc4", leg="o elefante do Postgres", tl=36)
q.txt("Postgres\n+ *pgvector*", p(6, "Postgres", d=-.1), x + 300, y - 330, tam=70, vel=40, lim=420)
q.txt("ou *Chroma*", p(6, "Chroma", d=-.2), x + 310, y - 70, tam=76, vel=34, lim=420)
q.imp("i_fone.jpg", p(6, "Chroma", d=.2), x - 280, y + 325, 390, rot=3, leg="cobrança: ninguém ligou", tl=30, ima="#d9321f")
q.car("R$ 0", p(6, "gratuitos", d=-.15), x + 220, y + 190, tam=130, rot=-6)
q.txt("código *aberto*", p(6, "código", d=-.1), x + 240, y + 390, tam=72, vel=40)
q.tag("licenças no GitHub: PostgreSQL, pgvector e Chroma", p(6, "aberto", d=-.1), x + 20, y + 560, tam=32)
q.cam(t, 3, 2, 1.02, d=.6, dy=-130, rot=.5); q.cam(p(6, "dois", d=-.2), 3, 2, 1.02, d=.7, dy=130, rot=-.4)

# 7 passo 5: anota
x, y = q.cel(3, 1); t = q.ini[7]
q.txt("5. *anota* a origem", t + .02, x, y - 575, tam=96, vel=40)
q.imp("i_cofre.jpg", t + .3, x - 230, y - 165, 510, rot=-3, ima="#1f4fc4", leg="nem tudo é público", tl=36)
for k, w in enumerate(("fonte", "data", "ver")):
    q.txt("*+* " + ("quem vê" if w == "ver" else w), p(7, w, d=-.1), x + 310, y - 370 + k * 130, tam=84, cor=G, vel=34, lim=460)
q.foto("chave", p(7, "ver", d=-.2), x + 300, y + 60, 340, rot=-6)
q.imp("i_chefe.jpg", p(7, "salário", d=-.2), x - 275, y + 325, 430, rot=3, leg="o chefe", tl=38, ima="#d9321f")
q.conversa("Chatbot da firma", [("eu", "Quanto ganha o chefe?", p(7, "salário", d=-.05)), ("ele", "Acesso negado", p(7, "resposta", d=0))], t + 2.2, x + 245, y + 310, 510)
q.tag("dramatização", p(7, "chatbot", d=-.1), x + 250, y + 570, tam=30)
q.cam(t, 3, 1, 1.02, dy=-130, rot=.4); q.cam(p(7, "salário", d=-.3), 3, 1, 1.02, d=.6, dy=130, rot=-.4)

# 8 passo 6: testa
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("6. *testa*", t + .02, x, y - 560, tam=120, vel=40)
q.imp("i_prova.jpg", t + .25, x - 230, y - 160, 510, rot=-3, ima="#1f4fc4", leg="prova oral do sistema", tl=36)
q.num(20, p(8, "vinte", d=-.1), x + 290, y - 320, tam=230, cor=R, d=.3)
q.txt("perguntas *reais*", p(8, "perguntas", d=-.1), x + 300, y - 70, tam=52, vel=40, lim=460)
q.tag("20: sugestão nossa", p(8, "verdade", d=-.2), x + 300, y + 40, tam=34)
q.gif("211_vergonha_mao_na_testa", p(8, "culpar", d=-.2), x - 260, y + 310, 420)
q.add("cartao", p(8, "olha", d=-.3), x + 240, y + 290, w=500, pad=30, tam=44, titulo="a culpada", ct=R, rot=2,
      linhas=["final_AGORA", "_VAI_4.xlsx"])
q.car("REINCIDENTE", p(8, "planilha", d=-.1), x + 210, y + 480, tam=66, rot=-6)
q.cam(t, 3, 0, 1.02, d=.6, dy=-120, rot=-.6); q.cam(p(8, "antes", d=-.2), 3, 0, 1.03, d=.7, dy=120, rot=.5)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "busca pelo *SENTIDO*", tam=200)
q.salvar(cta=p(9, "segue", d=-.1))

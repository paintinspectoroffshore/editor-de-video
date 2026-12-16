# Padrão 01: a escada da IA. Rode: python padrao01.py previa ia-passo-a-passo
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, CZ = "#d9321f", "#33353b"
F_CTA = 11
_k = -1


def cena(f, titulo, tam=110, meio=None):
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36)
    if f: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)


def fonte(txt): q.tag(txt, t + .6, x, y + 500, tam=28)


# 0 gancho: 2 meses -> 70 anos
cena(0, "2 meses → *70 anos*", 110, p(0, "setenta", d=-.3))
q.imp("dartmouth.jpg", -1, x - 240, y - 150, 400, rot=-2, leg="Dartmouth College, EUA", tl=28)
q.car("PRAZO: 2 MESES", p(0, "meses", d=-.15), x - 170, y - 40, tam=62, rot=-8)
q.foto("mccarthy", p(0, "cientistas", d=-.1), x + 300, y - 170, 330, rot=3)
q.tag("John McCarthy batizou a IA", p(0, "artificial"), x + 250, y + 30, tam=32, ima=VM)
q.imp("p_ibm.jpg", p(0, "setenta", d=-.1), x - 150, y + 280, 660, rot=-1, leg="IBM Brasil", tl=28)
q.gif("034_desenho_senhor_de_olhos_fechados", p(0, "obra", d=-.2), x + 340, y + 330, 300, rot=3, topo="ainda em obras")
fonte("proposta de Dartmouth (1955) · IBM Brasil")

# 1 Turing
cena(1, "máquinas *pensam*?", 110, p(1, "maquinas", d=-.2))
q.foto("turing", t + .35, x - 230, y - 120, 420, rot=-2)
q.txt("1950", p(1, "seis", d=-.1), x + 270, y - 360, tam=140, cor=B, vel=24)
q.balao("será?", p(1, "pensar", d=-.15), x + 10, y - 330, tam=60, rabo="20%")
q.tag("Alan Turing", p(1, "turing"), x - 230, y + 220, tam=56, ima=VM)
q.imp("p_exame_turing.jpg", p(1, "perguntado", d=-.2), x + 250, y + 170, 500, rot=2, leg="Exame", tl=28)
fonte("artigo na revista Mind, out/1950 · Exame")

# 2 Perceptron e invernos
cena(2, "1958: *Perceptron*", 110, p(2, "dinheiro", d=-.3))
q.imp("perceptron.jpg", t + .35, x - 190, y - 170, 560, rot=-2, leg="Mark I Perceptron, Marinha dos EUA", tl=26)
q.tag("neurônio de mentira", p(2, "neuronio"), x + 260, y - 340, tam=40, ima=VM)
q.txt("prometeu\n*demais*", p(2, "prometeu"), x + 300, y - 170, tam=80, vel=30)
q.car("2 INVERNOS", p(2, "invernos", d=-.2), x - 170, y + 270, tam=80, rot=-6)
q.txt("1973 e 1987", p(2, "invernos", d=.3), x - 170, y + 400, tam=54, cor=B)
q.gif("013_reacao_moca_decepcionada", p(2, "dinheiro", d=-.1), x + 340, y + 250, 300, rot=2, topo="cadê a verba?")
fonte("relatório Lighthill (1973) e crise de 1987 · Cornell")

# 3 Deep Blue
cena(3, "97: *xeque-mate*", 110, p(3, "xadrez", d=-.3))
q.foto("deepblue", t + .35, x - 300, y - 110, 290, rot=-2)
q.foto("kasparov", p(3, "kasparov", d=-.1), x + 200, y - 200, 380, rot=2)
q.tag("Deep Blue, IBM", p(3, "deep"), x - 300, y + 220, tam=44, ima=VM)
q.txt("3,5 × *2,5*", p(3, "xadrez", d=-.1), x + 200, y + 50, tam=80, vel=24)
q.imp("p_exame_deepblue.jpg", p(3, "xadrez", d=.3), x + 200, y + 340, 380, rot=-1, leg="Exame", tl=28)
fonte("Nova York, 11/05/1997 · Exame + History")

# 4 AlexNet / deep learning
cena(4, "2012: *deep learning*", 110, p(4, "nascia", d=-.3))
q.foto("gpu", t + .35, x - 170, y - 210, 620, rot=-3)
q.tag("AlexNet: Krizhevsky, Sutskever e Hinton", p(4, "alexnet"), x - 60, y + 30, tam=36, ima=VM)
q.txt("2 placas\nde *vídeo*", p(4, "placas", d=-.2), x + 300, y + 190, tam=78, vel=26)
q.foto("hinton", p(4, "nascia", d=-.1), x - 290, y + 230, 280, rot=-2)
q.tag("Hinton: Nobel de Física 2024", p(4, "learning"), x - 260, y + 430, tam=30)
q.txt("aprendeu a\n*enxergar*", p(4, "enxergar"), x + 300, y - 330, tam=64, cor=B)
fonte("ImageNet 2012 · Museu de História do Computador · Tecmundo")

# 5 AlphaGo
cena(5, "2016: *4 a 1*", 120, p(5, "campeao", d=-.2))
q.imp("tabuleiro_go.jpg", t + .35, x - 240, y - 180, 460, rot=-2)
q.imp("leesedol.jpg", p(5, "alphago", d=-.1), x + 290, y - 170, 330, rot=3, leg="Lee Sedol", tl=30)
q.txt("AlphaGo *4 × 1* Lee Sedol", p(5, "quatro", 2, d=-.1), x, y + 80, tam=66, vel=26)
q.imp("p_olhar_alphago.jpg", p(5, "quatro", 2, d=.3), x, y + 350, 520, rot=-1, leg="Olhar Digital, 09/03/2016", tl=28)
fonte("Seul, mar/2016 · Olhar Digital + Jornal da USP")

# 6 Transformer
cena(6, "2017: *Transformer*", 110, p(6, "sim", d=-.2))
q.imp("p_olhar_transformer.jpg", t + .35, x - 80, y - 230, 700, rot=-1, leg="Olhar Digital, 01/07/2024", tl=28)
q.tag("artigo \"Atenção é tudo de que você precisa\"", p(6, "google"), x, y + 20, tam=32, ima=VM)
q.car("o T do GPT", p(6, "sim", d=-.1), x + 130, y + 180, tam=90, rot=-5)
q.txt("G P *T*", p(6, "gpt", d=-.1), x + 160, y + 340, tam=96, vel=20)
q.gif("026_reacao_moca_piscando", p(6, "sim", d=.1), x - 340, y + 320, 260, rot=-3)
fonte("Google, jun/2017 (8 autores) · Olhar Digital + Exame")

# 7 ChatGPT
cena(7, "100 mi em *2 meses*", 110, p(7, "tiktok", d=-.3))
q.imp("p_canaltech_chatgpt.jpg", t + .35, x, y - 320, 740, rot=-1, leg="Canaltech, 03/02/2023", tl=28)
q.num(100, p(7, "cem", d=-.2), x - 230, y - 80, suf=" mi", tam=150, cor=R, d=.4)
q.txt("ChatGPT: *2 meses*", p(7, "meses", d=-.1), x - 230, y + 90, tam=58)
q.txt("TikTok: 9 meses", p(7, "tiktok"), x + 250, y + 90, tam=58, cor=B)
q.gif("016_reacao_homem_encarando_fundo_azul", p(7, "nove", d=-.3), x + 260, y - 90, 300, rot=2, topo="só isso?")
q.tag("usuários por mês, estimativa UBS (Reuters)", p(7, "usuarios"), x, y + 300, tam=36)
fonte("Canaltech + Olhar Digital (Reuters)")

# 8 agentes
cena(8, "hoje: *agentes*", 120, p(8, "computador", d=-.3))
q.imp("p_olhar_operator.jpg", t + .35, x, y - 220, 720, rot=1, leg="Olhar Digital, 24/01/2025", tl=28)
q.txt("mexe no *computador*\npor você", p(8, "computador", d=-.2), x, y + 160, tam=76, vel=28)
q.tag("Operator (jan/25) · Agente do ChatGPT (jul/25)", p(8, "voce"), x, y + 370, tam=34, ima=VM)
fonte("Olhar Digital, jan e jul/2025")

# 9 AGI e superinteligência
cena(9, "próximo degrau: *AGI*", 110, p(9, "altman", d=-.2))
q.car("PREVISÃO", p(9, "agi", d=-.1), x - 40, y - 400, tam=80, rot=-6)
q.txt("Demis Hassabis\nGoogle DeepMind", p(9, "hassabis", d=-.1), x - 260, y - 240, tam=50)
q.txt("*5 a 10* anos", p(9, "cinco", d=-.1), x - 230, y - 80, tam=86, vel=24)
q.foto("altman", p(9, "altman", d=-.2), x + 290, y - 160, 340, rot=2)
q.tag("Sam Altman, OpenAI", p(9, "altman"), x + 260, y + 70, tam=40, ima=VM)
q.txt("superinteligência em\n*alguns milhares de dias*", p(9, "milhares", d=-.3), x, y + 260, tam=62, vel=30)
fonte("Hassabis: NBC, mar/2025 · Altman: ensaio, set/2024")

# 10 humanoides
cena(10, "a IA ganha *corpo*", 110, p(10, "vendas", d=-.2))
q.foto("humanoide", t + .35, x - 260, y - 60, 360, rot=-2)
q.num(480, p(10, "480", d=-.2), x + 250, y - 280, pre="+", suf="%", tam=160, cor=R, d=.5)
q.txt("vendas de humanoides\nem 2025", p(10, "vendas"), x + 250, y - 110, tam=50)
q.gif("067_robo_filme_robos_carregando_caixas", p(10, "subiram", d=-.1), x + 260, y + 150, 330, rot=2)
q.imp("p_tecnoblog_humanoides.jpg", p(10, "cento", d=-.2), x + 120, y + 400, 620, rot=-1, leg="Tecnoblog", tl=28)
fonte("consultoria, via Tecnoblog + Olhar Digital")

# 11 a escada (pergunta final)
_k += 1; r = _k // 3; c = 2 - _k % 3
x, y = q.cel(r, c); t = p(10, "qual", d=-.2)
q.cam(t, r, c, 1.0, dy=-20, rot=-.4)
q.txt("em qual *degrau*\na gente para?", t + .05, x, y - 520, tam=92, vel=34)
degraus = ["1950 Turing", "1956 Dartmouth", "1958 Perceptron", "1997 Deep Blue", "2012 deep learning", "2016 AlphaGo",
           "2017 Transformer", "2022 ChatGPT", "2025 agentes", "AGI?", "superinteligência?"]
for i, s in enumerate(degraus):
    q.tag(s, t + .2 + i * .09, x - 330 + i * 58, y + 470 - i * 76, tam=40, ima=VM if i >= 9 else CZ, rot=(-1) ** i)

# revela + CTA
tr = q.ini[F_CTA] - .1
q.revela(tr, "a escada da *IA*", tam=250)
q.C[-1]["z"] = .32
q.salvar(cta=p(F_CTA, "segue", d=-.1), duracaoMax=60.0)

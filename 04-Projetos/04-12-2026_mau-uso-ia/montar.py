# Padrão 01 + papercraft (01-D) + "Rede neural": cada item nasce ligado por fio ao título da cena; os títulos formam a espinha.
# No fim, os itens esmaecem, a rede se redesenha em vermelho e fecha num cérebro. Rode da raiz:
#   python 04-Projetos/04-12-2026_mau-uso-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950  # só 3 linhas de células: o cérebro fecha em volta da rede inteira
q = Quadro(A, neural=True); p = q.p
R, G, B = "vermelho", "grafite", "azul"
E = "earshot/"

# 0 gancho: ia deixar todo mundo mais inteligente
x, y = q.cel(0, 0); t = 0
q.txt("a IA ia nos deixar\n*mais inteligentes*", -2, x, y - 575, tam=84)
q.foto("pensador", -1, x - 250, y + 20, 400, rot=-2)
q.som(0, E + "boom_grave.wav", .18, dur=.5)
q.txt("os dados\nmostram\n*outra coisa*", p(0, "dados", d=-.2), x + 290, y - 230, tam=58)
q.resgate("MAIS BURROS?", p(0, "outra", d=-.1), x + 40, y + 430, tam=88)
q.som(p(0, "outra"), E + "hit.wav", .14, dur=.6)
q.cam(0, 0, 0, 1.16, dy=-110, rot=-1.2); q.cam(p(0, "dados", d=-.3), 0, 0, 1.0, dy=60, rot=.6)

# 1 Brasil 3º no ChatGPT; 7 em 10 não é trabalho
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("Brasil: *3º* que\nmais usa ChatGPT", t + .05, x, y - 575, tam=84)
q.recorte("p_uso.jpg", t + .35, x, y - 170, 760, rot=-1.5, ret=True)
q.num(7, p(1, "sete", d=-.2), x - 200, y + 200, suf=" em 10", tam=130, cor=R, d=.3)
q.txt("*nem são*\n*trabalho*", p(1, "trabalho", d=-.3), x + 300, y + 190, tam=58)
q.tag("dados da OpenAI · Olhar Digital, set/2025", p(1, "conversas"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "sete", d=-.3), 0, 1, 1.0, dy=60, rot=-.6)

# 2 700 mi de imagens Ghibli
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("em *1 semana*", t + .05, x, y - 560, tam=100)
q.recorte("p_ghibli.jpg", t + .35, x + 220, y - 60, 470, rot=2)
q.num(700, p(2, "700", d=-.2), x - 250, y - 250, suf=" mi", tam=120, cor=R, d=.35)
q.txt("de imagens\nestilo Ghibli", p(2, "imagens"), x - 250, y - 110, tam=52)
q.gif("115_engracado_boneco_estranho_andando", p(2, "desenho", d=-.2), x - 250, y + 270, 340, base="eu em desenho")
q.tag("Olhar Digital, abr/2025", p(2, "ghibli"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "desenho", d=-.4), 0, 2, 1.0, dy=60, rot=.6)

# 3 escola: 17% pior
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("na *escola*", t + .05, x, y - 560, tam=104)
q.recorte("estudante.jpg", t + .35, x, y - 140, 660, rot=-1.5, leg="só copiou a resposta do chatbot", tl=34)
q.num(17, p(3, "17%", d=-.2), x - 230, y + 270, suf="%", tam=150, cor=R, d=.3)
q.txt("*pior*\nna prova", p(3, "pior"), x - 230, y + 420, tam=52)
q.gif("152_dor_desenho_caido_no_chao", p(3, "prova", d=-.1), x + 270, y + 330, 320)
q.tag("estudo preliminar · IZA, Alemanha, 2025", p(3, "prova"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-80, rot=.5); q.cam(p(3, "17%", d=-.3), 1, 2, 1.0, dy=60, rot=-.5)

# 4 empresas: 82% escondido; Samsung
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("nas *empresas*", t + .05, x, y - 560, tam=100)
q.num(82, t + .35, x - 250, y - 290, suf="%", tam=160, cor=R, d=.3)
q.txt("usam IA\n*escondido*", p(4, "escondido", d=-.2), x + 260, y - 290, tam=58)
q.recorte("p_samsung.jpg", p(4, "samsung", d=-.3), x, y + 170, 860, rot=1.5, ret=True)
q.car("VAZOU", p(4, "vazou", d=-.05), x + 330, y + 360, tam=80, rot=-9)
q.tag("SAP/Oxford Economics · Forbes Brasil, set/2026 · Exame, 2023", p(4, "samsung"), x, y + 560, tam=26)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "samsung", d=-.4), 1, 1, 1.0, dy=60, rot=.6)

# 5 golpistas: deepfake 126%, US$ 25 mi
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o *golpista*\naprendeu primeiro", t + .05, x, y - 575, tam=84)
q.recorte("p_deepfake.jpg", t + .35, x - 150, y - 60, 560, rot=-2)
q.num(25, p(5, "25", d=-.2), x + 300, y + 260, pre="US$ ", suf=" mi", tam=96, cor=R, d=.3)
q.txt("numa chamada\nde vídeo *falsa*", p(5, "chamada", d=-.1), x + 300, y + 370, tam=46)
q.gif("063_robo_filme_robo_prata_no_parque", p(5, "primeiro", d=-.1), x + 330, y - 160, 300, base="não fui eu")
q.tag("Sumsub · Canaltech, nov/2025 · caso Arup, 2024", p(5, "milhões"), x, y + 560, tam=26)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "chamada", d=-.3), 1, 0, 1.0, dy=60, rot=-.5)

# 6 resultado: 95% sem lucro (respiro)
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("resultado", t + .05, x, y - 560, tam=104)
q.num(95, t + .3, x - 150, y - 360, suf="%", tam=220, cor=R, d=.4)
q.txt("das empresas\n*sem lucro*", p(6, "empresas"), x - 150, y - 120, tam=58)
q.recorte("p_95.jpg", p(6, "lucro", d=-.2), x + 120, y + 260, 580, rot=-2)
q.gif("151_dor_homem_rezando_sofrendo", p(6, "lucro", d=.1), x + 260, y - 250, 280)
q.tag("MIT, ago/2025 · Exame", p(6, "lucro"), x, y + 560, tam=28)
q.som(t + .3, E + "impact.wav", .14, dur=.8)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.4); q.cam(p(6, "lucro", d=-.4), 2, 0, 1.0, dy=60, rot=.5)

# 7 virada: professora; 56% a mais
x, y = q.cel(2, 1); t = q.ini[7]
q.resgate("PROFESSORA", t + .05, x, y - 470, tam=84)
q.recorte("aula_nigeria.jpg", t + .4, x, y - 120, 660, rot=-1.5, leg="tutor de IA · Nigéria · Banco Mundial", tl=30)
q.txt("*6 semanas* =\n1,5 ano de aula", p(7, "seis", d=-.2), x - 240, y + 300, tam=52)
q.num(56, p(7, "56%", d=-.2), x + 270, y + 250, pre="+", suf="%", tam=140, cor=B, d=.3)
q.txt("de salário", p(7, "domina", d=-.3), x + 270, y + 400, tam=48, cor=B)
q.tag("Banco Mundial, 2025 · PwC, 2025 (média global)", p(7, "domina"), x, y + 560, tam=26)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "56%", d=-.3), 2, 1, 1.0, dy=60, rot=-.5)

# 8 desfecho: a rede vira cérebro
q.revela(q.ini[8] - .1, "figurinha ou *futuro*?", tam=200)
q.som(q.ini[8] - .1, E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(9, "segue", d=-.1))

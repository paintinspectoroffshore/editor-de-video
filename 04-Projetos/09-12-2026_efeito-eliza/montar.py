# Padrão 01 (DNA do vídeo 01) · O efeito Eliza.
# Rode da raiz:  python 04-Projetos/09-12-2026_efeito-eliza/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
q = Quadro(A, continuo=True, temas=True, fio=3, fina=True, chega_seta=False, ponte=.85, calma=1.0, lento=1.0); p = q.p  # 12 células; conclusão = revela
R, B = "vermelho", "azul"
E = "earshot/"
M_OLA, M_GENIO, M_APERTO, M_NAMORO = "040_desenho_robo_ola", "043_desenho_cabeca_3d_olhando", "084_robo_ia_aperto_de_mao_executivo", "081_robo_ia_androide_gesticulando"


def seta(t, pts, cor=R, lw=4, d=.4, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("*1966*: ela não\nentendia nada", 0, x, y - 540, tam=84, tema=True)
q.foto("weizenbaum", .3, x - 120, y + 20, 400, rot=-2, tema=True)
q.som(0, E + "boom_grave.wav", .18, dur=.6)
q.car("ELIZA", .7, x + 250, y + 150, tam=60, rot=8)
q.balao("abri o coração", p(0, "coração", d=-.3), x + 300, y - 110)
seta(p(0, "criador", d=-.3), [[x + 100, y + 260], [x - 50, y + 310], [x - 170, y + 340]])
q.txt("o criador\nficou *assustado*", p(0, "assustado", d=-.2), x + 20, y + 400, tam=50)
q.deslize(0, 0, 0, 3.5)
q.som(p(0, "entendia"), E + "hit.wav", .14, dur=.5)

# 1 ELIZA, psicóloga de mentira
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a psicóloga *de mentira*", t + .05, x, y - 560, tam=76, tema=True)
q.foto("weizenbaum", t + .35, x - 260, y - 170, 340, rot=-3, tema=True)
q.num("1966", p(1, "Massachusetts", d=-.3), x + 260, y - 300, tam=120, cor=R)
q.gif(M_OLA, p(1, "psicóloga", d=-.3), x + 260, y + 20, 300, base="oi, sou a ELIZA", tema=True)
q.add("cartao", p(1, "perguntas", d=-.2), x - 150, y + 250, w=480, pad=26, tam=36, titulo="ELIZA SÓ FAZ", ct=R, rot=-2,
      linhas=["devolver perguntas"])
q.tag("Joseph Weizenbaum · MIT · Communications of the ACM, 1966", p(1, "Weizenbaum"), x, y + 560, tam=24)
q.cam(t - .25, 0, 1, 1.0, dx=-40, dy=-40, d=1.9, liso=True)
q.cam(t + 1.65, 0, 1, 1.0, dx=30, dy=90, d=2.6, e="lin")

# 2 funcionava assim
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("troca *uma palavra*", t + .05, x, y - 560, tam=96, tema=True)
q.conversa("ELIZA", [("eu", "Estou triste.", p(2, "triste", d=-.2)), ("ele", "Por que você está triste?", p(2, "responde", d=-.1))],
           t + .4, x - 140, y - 140, 560, tema=True)
q.gif(M_GENIO, p(2, "amigo", d=-.4), x + 250, y + 260, 300, base="hmm, sábio", tema=True)
q.txt("o amigo que\n*repete* você", p(2, "repete", d=-.1), x - 230, y + 330, tam=50)
seta(p(2, "amigo", d=-.3), [[x - 40, y + 270], [x + 40, y + 300], [x + 110, y + 320]], cor=B, lw=3)
q.car("PARECE SÁBIO", 15.8, x - 240, y + 130, tam=40, rot=-6); q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "sábio", d=-.5), 0, 2, 1.0, dy=90, d=2.2, e="lin")

# 3 só truque
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("só um *truque*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("mainframe", t + .35, x - 150, y - 160, 480, rot=-2, tema=True)
q.traco("engrenagem", p(3, "regras", d=-.3), x + 270, y - 280, 200, lw=3)
q.txt("palavra-chave\n+ *regra*", p(3, "regras", d=-.1), x + 250, y - 40, tam=46)
q.num("0", p(3, "Zero", d=-.2), x - 200, y + 250, tam=150, cor=R)
q.add("elipse", p(3, "Zero", d=.0), x - 200, y + 300, rx=130, ry=110, cor=R, lw=5, d=.4)
q.txt("compreensão", p(3, "compreensão", d=-.1), x + 90, y + 290, tam=48)
q.som(p(3, "Zero", d=-.15), E + "impact.wav", .14, dur=.6)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "Zero", d=-.5), 1, 2, 1.0, dy=90, d=2.2, e="lin")

# 4 secretária
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("a *secretária* pediu", t + .05, x, y - 560, tam=92, tema=True)
q.foto("teletipo", t + .35, x - 100, y - 110, 500, rot=2, tema=True)
q.balao("sai da sala,\npor favor", p(4, "sair", d=-.2), x + 290, y - 250)
q.car("PARTICULAR", p(4, "particular", d=-.1), x + 250, y + 120, tam=44, rot=-6)
seta(p(4, "sala", d=-.3), [[x - 250, y + 200], [x - 150, y + 260], [x - 40, y + 290]])
q.txt("era só um\n*programa*", p(4, "eliza", d=-.1), x - 170, y + 380, tam=46)
q.tag("relato de Weizenbaum · \"Computer Power and Human Reason\", 1976", p(4, "contou"), x, y + 560, tam=22)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "particular", d=-.5), 1, 1, 1.0, dy=90, d=2.2, e="lin")

# 5 efeito Eliza
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("o *efeito Eliza*", t + .05, x, y - 560, tam=100, tema=True)
q.traco("cerebro", t + .35, x - 220, y - 170, 320, lw=3, tema=True)
q.car("EFEITO ELIZA", p(5, "nome", d=.0), x + 250, y - 300, tam=48, rot=6)
q.txt("resposta bem\nencaixada", p(5, "encaixada", d=-.4), x + 240, y - 100, tam=46, cor=B)
seta(p(5, "mente", d=-.3), [[x + 150, y - 20], [x + 20, y + 110], [x - 80, y + 190]])
q.txt("parece ter\numa *mente*", p(5, "mente", d=-.1), x - 100, y + 280, tam=56)
q.tag("termo popularizado por Douglas Hofstadter", p(5, "efeito"), x, y + 560, tam=26)
q.car("SÓ RESPOSTA", 30.8, x + 230, y + 130, tam=40, rot=6); q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "encaixada", d=-.5), 1, 0, 1.0, dy=90, d=2.2, e="lin")

# 6 tomada com cara
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a *tomada* te olha", t + .05, x, y - 560, tam=96, tema=True)
q.foto("tomada", t + .35, x - 150, y - 170, 440, rot=-2, tema=True)
q.txt("vê rosto onde\n*não tem*", p(6, "rosto", d=-.2), x + 270, y - 280, tam=46)
q.add("elipse", p(6, "rostinho", d=.0), x - 150, y - 170, rx=250, ry=220, cor=R, lw=5, d=.4)
seta(p(6, "respondeu", d=-.35), [[x + 230, y - 100], [x + 150, y + 90], [x + 40, y + 200]])
q.txt("respondeu =\n*entendeu*?", p(6, "entendeu", d=-.2), x - 20, y + 320, tam=60)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "respondeu", d=-.5), 2, 0, 1.0, dy=90, d=2.2, e="lin")

# 7 teste de Turing 2024
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("e hoje? *teste* de 2024", t + .05, x, y - 560, tam=80, tema=True)
q.add("cartao", p(7, "GPT-4", d=-.2), x - 100, y - 100, w=560, pad=28, tam=44, titulo="TOMADO POR HUMANO", ct=R, rot=-2,
      linhas=["GPT-4: 54%", "ELIZA: 22%"], tema=True)
q.num("54%", p(7, "cinquenta", d=-.2), x + 280, y + 250, tam=130, cor=R)
q.add("elipse", p(7, "cinquenta", d=.1), x + 280, y + 300, rx=190, ry=100, cor=R, lw=5, d=.4)
q.txt("ELIZA\nainda *22%*", p(7, "vinte", d=-.1), x - 260, y + 280, tam=48, cor=B)
q.tag("Jones & Bergen · Universidade da Califórnia em San Diego, 2024", p(7, "teste"), x, y + 560, tam=24)
q.car("22% VS 54%", 42.8, x + 250, y - 330, tam=40, rot=-6); q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(7, "vinte", d=-.5), 2, 1, 1.0, dy=90, d=2.2, e="lin")

# 8 obrigado
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*obrigado*, IA", t + .05, x, y - 560, tam=104, tema=True)
q.foto("celular", t + .35, x - 200, y - 90, 380, rot=-2, tema=True)
q.balao("por favor e\nobrigado!", p(8, "favor", d=-.2), x + 270, y - 280)
q.gif(M_APERTO, p(8, "obrigado", d=-.4), x + 260, y + 80, 300, base="muito grato", tema=True)
q.num("milhões", p(8, "milhões", d=-.2), x - 160, y + 320, tam=80, cor=R)
q.txt("em energia", p(8, "energia", d=-.1), x + 190, y + 380, tam=46)
q.tag("Sam Altman, abril/2025 · relato dele, não auditado", p(8, "Altman"), x, y + 560, tam=24)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(8, "Altman", d=-.5), 2, 2, 1.0, dy=90, d=2.2, e="lin")

# 9 educação ok, achar que sente não
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("educação *sim*", t + .05, x, y - 560, tam=100, tema=True)
q.gif(M_NAMORO, t + .35, x - 200, y - 150, 340, base="ela sente?", tema=True)
q.add("xis", p(9, "sente", d=-.1), x + 250, y - 200, s=200)
q.txt("achar que\nela *sente*", p(9, "sente", d=-.2), x + 250, y - 20, tam=46)
q.traco("pessoa", p(9, "vive", d=-.3), x - 200, y + 200, 200, lw=3)
q.txt("imita conversa,\n*não vive*", p(9, "imita", d=-.1), x + 120, y + 260, tam=50)
q.car("COMENTA", p(9, "comenta", d=-.1), x + 240, y + 440, tam=44, rot=-6)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(9, "imita", d=-.6), 3, 2, 1.0, dy=90, d=2.2, e="lin")

# 10 conclusão = revela
tr = p(10, "pergunta", d=-.2)
q.revela(tr, "a máquina te *entende*\nou só te escuta?", tam=120)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))

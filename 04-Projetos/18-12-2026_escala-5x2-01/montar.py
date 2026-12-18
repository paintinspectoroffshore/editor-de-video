# ESCALA 5x2 EXPLICADA — PADRÃO 01 (quadro + fio que chega e vira seta + câmera contínua), mais foto/print/meme e quase nenhum desenho.
# Áudio reaproveitado do vídeo 225 (estilo 02). 12 células (4 linhas) + revela. Modelo: 04-Projetos/18-12-2026_darkweb-01/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 5060
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
M1, M3, M5, M4, M6 = "178_surpresa_gata_chocada", "028_reacao_cantor_cansado", "138_medo_ator_desesperado_no_escritorio", "009_reacao_loira_analisando", "084_robo_ia_aperto_de_mao_executivo"


def seta(t, pts, cor=R, lw=3, d=.8, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# f0 gancho: vitrine de Natal + carteira de trabalho
x, y = q.cel(0, 0)
q.txt("o trabalho *trocou*\n*de marcha*", 0, x, y - 520, tam=84, tema=True)
q.foto("loja_natal", .3, x - 150, y - 90, 520, tema=True)
q.tag("carteira assinada, escala nova", p(0, "trabalho", d=-.1), x + 160, y + 250, tam=30, tema=True)
q.car("9 DIAS", p(0, "nove", d=-.15), x + 300, y - 230, tam=54, rot=8)
q.gif(M1, p(0, "ligada", d=-.2), x - 250, y + 340, 300, base="com a máquina ligada", tema=True)
seta(p(0, "Natal", d=-.2), [[x + 150, y - 280], [x + 190, y - 90], [x + 220, y + 40]])
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# f1 6x1 -> 5x2
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*6x1* vira *5x2*", t + .05, x, y - 560, tam=104, tema=True)
q.num("6x1", p(1, "seis", d=-.1), x - 240, y - 190, tam=170, cor=B, circ=p(1, "folga", d=.1))
q.num("5x2", p(1, "cinco", d=-.1), x + 250, y - 190, tam=190, cor=R, circ=p(1, "duas", d=.3))
seta(p(1, "Agora", d=-.1), [[x - 100, y - 190], [x + 30, y - 190], [x + 90, y - 190]])
q.car("SALÁRIO NÃO CAI", p(1, "salário", d=-.1), x, y + 140, tam=48, rot=-5)
q.imp("p_agenciabrasil.jpg", p(1, "pode", d=-.1), x, y + 380, 520, rot=1, tema=True)
q.cam(t, 0, 1, 1.0, dy=-90); q.cam(p(1, "Agora", d=-.2), 0, 1, 1.0, dy=90, d=3.4, e="lin")

# f2 44 -> 42 -> 40
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("a semana *encolhe*", t + .05, x, y - 560, tam=96, tema=True)
q.num(44, p(2, "quarenta", d=-.1), x - 300, y - 150, tam=190, cor=B)
q.num(42, p(2, "quarenta", n=2, d=-.1), x, y - 150, tam=190, cor=R, circ=p(2, "horas", d=.1))
q.num(40, p(2, "quarenta", n=3, d=-.1), x + 300, y - 150, tam=190, cor=B)
q.tag("16/12/2026", p(2, "duas", d=-.1), x, y + 70, tam=30)
q.tag("dez/2027", p(2, "dezembro", d=.1), x + 300, y + 70, tam=30)
seta(p(2, "baixa", d=-.1), [[x - 190, y - 150], [x - 120, y - 150]], cor=B)
seta(p(2, "Em", d=-.1), [[x + 110, y - 150], [x + 190, y - 150]], cor=B)
q.imp("p_agenciabrasil.jpg", t + 1.0, x - 140, y + 330, 420, rot=-2, tema=True)
q.tag("a conta cai aos poucos", p(2, "dezembro", d=.5), x + 270, y + 330, tam=30)
q.cam(t, 0, 2, 1.0, dy=-90); q.cam(p(2, "baixa", d=-.2), 0, 2, 1.0, dy=90, d=3.4, e="lin")

# f3 8h24
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("o dia fica *maior*", t + .05, x, y - 560, tam=98, tema=True)
q.foto("despertador", t + .4, x - 200, y - 170, 400, tema=True)
q.txt("42 ÷ 5 =", p(3, "quarenta", d=-.1), x + 250, y - 250, tam=70, tema=True)
q.num("8h24", p(3, "oito", d=-.1), x + 250, y - 40, tam=150, cor=R, circ=p(3, "minutos", d=.2))
q.tag("por dia, sem hora extra automática", p(3, "dia", d=-.1), x + 20, y + 270, tam=30)
q.tag("STF e IOB · dez/2026", t + 1.4, x, y + 560, tam=24)
q.cam(t, 1, 2, 1.0, dy=-90); q.cam(p(3, "nó", d=-.1), 1, 2, 1.0, dy=90, d=3.4, e="lin")

# f4 7h20 -> 8h24, reclama
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("por isso *reclama*", t + .05, x, y - 560, tam=96, tema=True)
q.gif(M3, t + .4, x - 180, y - 120, 440, base="fim do dia, 8h24", tema=True)
q.num("7h20", p(4, "sete", d=-.1), x + 260, y - 270, tam=120, cor=B)
q.num("8h24", p(4, "agora", d=-.1), x + 260, y - 50, tam=120, cor=R)
seta(p(4, "agora", d=-.2), [[x + 260, y - 200], [x + 260, y - 130]], cor=B)
q.num("+1h04", p(4, "hora", d=-.1), x - 120, y + 290, tam=150, cor=R, circ=p(4, "quatro", d=.3))
q.tag("hora a mais todo dia", p(4, "reclama", d=-.1), x + 260, y + 300, tam=30, tema=True)
q.cam(t, 1, 1, 1.0, dy=-90); q.cam(p(4, "agora", d=-.2), 1, 1, 1.0, dy=90, d=3.4, e="lin")

# f5 menos 2 h, mais 1 dia
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("e sobra *1 dia*", t + .05, x, y - 560, tam=104, tema=True)
q.foto("familia_churrasco", t + .4, x - 100, y - 90, 440, tema=True)
q.num("−2 h", p(5, "duas", d=-.1), x + 280, y + 220, tam=150, cor=B, circ=p(5, "menos", d=.3))
q.car("+1 DIA", p(5, "dia", d=-.1), x - 280, y + 250, tam=60, rot=-7)
q.tag("família · estudo · descanso", p(5, "família", d=-.1), x, y + 450, tam=36, tema=True)
q.tag("44 h − 42 h = 2 h a menos por semana", t + 1.2, x, y + 560, tam=24)
q.cam(t, 1, 0, 1.0, dy=-90); q.cam(p(5, "família", d=-.2), 1, 0, 1.0, dy=90, d=3.4, e="lin")

# f6+f7 conta da empresa e preços
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("a conta *aperta*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("p_bcb.jpg", t + .4, x - 230, y - 190, 440, rot=-2, tema=True)
q.gif(M5, p(6, "folha", d=-.1), x + 250, y - 150, 330, base="a conta chegou", tema=True)
q.num("79%", p(6, "oito", d=-.1), x - 230, y + 110, tam=150, cor=R, circ=p(6, "dez", d=.1))
q.car("BANCO CENTRAL", p(6, "Banco", d=-.1), x - 20, y + 20, tam=30, rot=4)
q.car("FOLHA MAIS CARA", p(6, "cara", d=-.1), x + 230, y + 120, tam=36, rot=-6)
q.foto("etiqueta_preco", p(7, "preços", d=-.3), x + 230, y + 330, 360, rot=-3, tema=True)
q.num("62%", p(7, "seis", d=-.1), x - 230, y + 370, tam=130, cor=B, circ=p(7, "dez", d=.2))
q.tag("Firmus · Banco Central · 339 empresas", t + 1.4, x, y + 570, tam=22)
q.cam(t, 2, 0, 1.0, dy=-90); q.cam(p(6, "Banco", d=-.2), 2, 0, 1.0, dy=90, d=4.5, e="lin")

# f8 Natal e equipe
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("loja aberta,\nequipe *pela metade*", t + .05, x, y - 540, tam=76, tema=True)
q.foto("vendedora_loja", t + .5, x - 200, y - 90, 460, tema=True)
q.tag("FUNCIONÁRIO 1", p(8, "dois", d=-.1), x + 280, y - 240, tam=30, tema=True)
q.tag("FUNCIONÁRIO 2", p(8, "dois", d=.1), x + 280, y - 130, tam=30)
q.car("FALTA 1", p(8, "falta", d=-.1), x + 270, y - 20, tam=40, rot=-6)
q.num("1/2", p(8, "metade", d=-.1), x + 260, y + 120, tam=150, cor=R, circ=p(8, "metade", d=.3))
q.tag("folgas em revezamento · Gazeta do Povo", t + 1.4, x, y + 560, tam=24)
q.cam(t, 2, 1, 1.0, dy=-90); q.cam(p(8, "reveza", d=-.1), 2, 1, 1.0, dy=90, d=3.4, e="lin")

# f9 temporários
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("vagas de *Natal*", t + .05, x, y - 560, tam=104, tema=True)
q.imp("p_cnc.jpg", t + .4, x - 100, y - 190, 520, rot=2, tema=True)
q.num("103 mil", p(9, "cento", d=-.1), x - 160, y + 220, tam=160, cor=R, circ=p(9, "vagas", d=.3))
q.tag("2025: 104,8 mil", p(9, "menos", d=-.1), x + 250, y + 200, tam=34, tema=True)
q.tag("CNC · Gazeta do Povo", t + 1.2, x, y + 560, tam=24)
q.cam(t, 2, 2, 1.0, dy=-90); q.cam(p(9, "previsão", d=-.2), 2, 2, 1.0, dy=90, d=3.0, e="lin")

# f10 automação
x, y = q.cel(3, 2); t = q.ini[10]
q.txt("entra a *máquina*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("braco_robo", t + .4, x - 150, y - 140, 480, tema=True)
q.num("6 em 10", p(10, "seis", d=-.1), x + 230, y + 150, tam=130, cor=B, circ=p(10, "dez", d=.2))
q.car("AUTOMAÇÃO", p(10, "automação", d=-.1), x - 220, y + 250, tam=44, rot=-6)
q.tag("quase 60% das empresas · Firmus/Banco Central", t + 1.4, x, y + 560, tam=22)
q.cam(t, 3, 2, 1.0, dy=-90); q.cam(p(10, "investir", d=-.2), 3, 2, 1.0, dy=90, d=3.0, e="lin")

# f11+f12 agente de IA
x, y = q.cel(3, 1); t = q.ini[11]
q.txt("o agente de *IA*", t + .05, x, y - 560, tam=100, tema=True)
q.foto("atendimento_chat", t + .4, x - 230, y - 190, 400, tema=True)
q.tag("✔ responde cliente", p(11, "responde", d=-.1), x + 230, y - 260, tam=30, tema=True)
q.tag("✔ monta a escala", p(11, "monta", d=-.1), x + 230, y - 190, tam=30)
q.tag("✔ confere o estoque", p(11, "estoque", d=-.2), x + 230, y - 120, tam=30)
q.txt("descarregar\ncaminhão: *só gente*", p(11, "caminhão", d=-.2), x - 200, y + 230, tam=48, tema=True)
q.car("ESCALA PRONTA", p(11, "escala", d=-.1), x + 230, y + 20, tam=30, rot=-4)
q.car("CLIENTE BRAVO", p(11, "bravo", d=-.1), x + 270, y + 250, tam=30, rot=5)
q.car("NÃO FAZ", p(11, "Só", d=-.1), x + 40, y + 140, tam=40, rot=6)
q.car("VAGA: VIGIAR O AGENTE", p(12, "montar", d=-.1), x + 200, y + 400, tam=34, rot=3)
q.car("ABRE ESPAÇO", p(12, "Abre", d=-.1), x - 230, y + 480, tam=34, rot=-5)
q.tag("vagas para quem sabe de IA", p(12, "espaço", d=-.1), x + 20, y + 560, tam=26)
q.cam(t, 3, 1, 1.0, dy=-90); q.cam(p(11, "agente", d=.3), 3, 1, 1.0, dy=90, d=5.0, e="lin")

# f13 conclusão
x, y = q.cel(3, 0); t = q.ini[13]
q.txt("*bom* ou *ruim*?", t + .05, x, y - 540, tam=100, tema=True)
q.foto("balanca", p(13, "ruim", d=-.1), x - 150, y - 90, 440, tema=True)
q.gif(M6, p(13, "combinar", d=-.1), x + 250, y + 200, 330, base="combinado")
q.gif(M4, p(13, "Os", d=-.1), x - 250, y + 320, 280, base="os dois", tema=True)
q.car("DESCANSO", p(13, "descanso", d=-.1), x - 290, y + 110, tam=36, rot=-6)
q.car("CUSTO", p(13, "custo", d=-.1), x + 250, y - 200, tam=36, rot=6)
q.tag("escala escrita", p(13, "escrita", d=-.1), x - 150, y + 410, tam=34)
q.tag("folga marcada", p(13, "marcada", d=-.1), x - 150, y + 470, tam=34)
q.tag("sindicato", p(13, "sindicato", d=-.3), x - 150, y + 530, tam=34)
q.cam(t, 3, 0, 1.0, dy=-90); q.cam(p(13, "custo", d=-.3), 3, 0, 1.0, dy=90, d=4.0, e="lin")

# conclusão (revela) + CTA
tr = p(13, "sindicato", d=-.2)
q.revela(tr, "combinar *antes*", tam=150)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(14, "segue", d=-.1))

# Padrão 01 (Quadro), 21 células. Rode da raiz: python 04-Projetos/30-11-2026_guerra-dos-agentes/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
quadro.H = 8650
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
VM, AZ, CZ, VD, AM = "#d9321f", "#1f4fc4", "#33353b", "#2f9a3a", "#e0a100"
_k = -1


def cena(f, titulo, tam=110, meio=None):
    """próxima célula em S: título + 2 câmeras (a segunda em `meio`)"""
    global _k, x, y, t
    _k += 1; r = _k // 3; c = _k % 3 if r % 2 == 0 else 2 - _k % 3
    x, y = q.cel(r, c); t = q.ini[f]; s = (-1) ** _k
    tam = min(tam, int(940 / (.55 * len(titulo.replace("*", "")))))
    q.txt(titulo, t + .05 if f else -2, x, y - 570, tam=tam, vel=36)
    if f: q.cam(t, r, c, 1.0, dy=-85, rot=.5 * s)
    else: q.cam(0, r, c, 1.14, dy=-110, rot=-1); q.cam(.3, r, c, 1.0, d=1.8, dy=-70)
    if meio: q.cam(meio, r, c, 1.0, dy=55, rot=-.5 * s)


# 0 acordar
cena(0, "enquanto você *dormia*", 92, p(0, "concorrentes", d=-.3))
q.imp("p_dormindo.jpg", -1, x - 170, y - 235, 600, rot=-2, ima=VM)
q.foto("relogio1", p(0, "celular", d=-.2), x + 340, y - 220, 300, rot=6)
for k, (w, s, dx, dy) in enumerate((("clientes", "clientes respondidos", -230, 75), ("finanças", "finanças em dia", 265, 100), ("concorrentes", "concorrentes pesquisados", -200, 215),
                                    ("apresentação", "apresentação pronta", 240, 320), ("publicações", "posts programados", -220, 390))):
    q.tag(s, p(0, w, d=-.25), x + dx, y + dy, tam=44, rot=(-1) ** k * 2, ima=(AZ, VM, CZ, VD, AM)[k])
q.car("QUEM FEZ ISSO?", p(0, "publicações", d=.35), x + 60, y + 505, tam=78, rot=-4)
# 1 sem salário
cena(1, "o funcionário *ideal*?", 96, p(1, "começou", d=-.25))
for k, (w, s) in enumerate((("salário", "salário"), ("férias", "férias"), ("café", "cafezinho"))):
    q.txt(s, p(1, w, d=-.2), x - 260, y - 400 + k * 140, tam=104, vel=40); q.add("xis", p(1, w, d=.2), x - 260, y - 335 + k * 140, s=90, lw=12, d=.2)
q.foto("cafe", t + .35, x + 280, y - 200, 290)
q.txt("a *GUERRA* dos", p(1, "guerra", d=-.2), x, y + 60, tam=124, vel=30)
q.txt("AGENTES de IA", p(1, "agentes", d=-.1), x, y + 195, tam=124, cor=R, vel=30)
q.gif("069_robo_comedia_robo_e_homem_encarando", p(1, "começou", d=-.1), x, y + 455, 400, rot=-2)
# 2 responder x executar
cena(2, "o que *mudou*?", 124, p(2, "briga", d=-.3))
q.txt("antes", t + .3, x - 270, y - 420, tam=90, cor=B); q.txt("agora", p(2, "agora", d=-.1), x + 270, y - 420, tam=90, cor=R)
q.lin(t + .5, [[x, y - 400], [x + 4, y + 130]], lw=8, d=.4)
q.tag("pergunta", p(2, "perguntava", d=-.2), x - 270, y - 240, tam=56, rot=-2, ima=AZ)
q.lin(p(2, "recebia", d=-.2), [[x - 270, y - 180], [x - 270, y - 70]], lw=9, seta=True, d=.3)
q.tag("resposta", p(2, "resposta", d=-.2), x - 270, y - 10, tam=56, rot=2, ima=AZ)
for k, s in enumerate(("objetivo", "planeja", "usa ferramentas", "entrega")):
    tt = p(2, "objetivo", d=-.2) if k == 0 else p(2, "executa", d=-.3 + k * .4)
    q.tag(s, tt, x + 270, y - 270 + k * 125, tam=50, rot=(-1) ** k * 2, ima=VM)
q.txt("quem responde melhor", p(2, "responde", d=-.2), x, y + 235, tam=88, vel=40)
q.lin(p(2, "executa", n=2, d=-.3), [[x - 440, y + 290], [x + 440, y + 282]], lw=12, cor=R, d=.3)
q.txt("quem *EXECUTA* melhor", p(2, "executa", n=2, d=-.1), x, y + 375, tam=88, vel=34)
# 3 Dots
cena(3, "OpenAI: *Dots*", 124, p(3, "segundo", d=-.4))
q.imp("p_dots.jpg", t + .35, x - 130, y - 120, 490, rot=-1.5, leg="Tecnoblog, set/2026", tl=28, ima=VM)
q.imp("u_dots.jpg", p(3, "dots", d=-.1), x + 270, y + 270, 440, rot=3, leg="imagem: OpenAI", tl=24, ima=AZ)
q.tag("segundo plano", p(3, "plano", d=-.4), x - 275, y + 250, tam=50, rot=-2, ima=VD)
q.tag("acompanha objetivos", p(3, "objetivos", d=-.4), x - 240, y + 365, tam=40, rot=2, ima=AZ)
q.txt("computador na *nuvem*", p(3, "computador", d=-.2), x, y + 470, tam=84, vel=34)
# 4 Muse
cena(4, "Meta: *Muse*", 124)
q.imp("p_muse.jpg", t + .25, x - 130, y - 120, 490, rot=1.5, leg="Tecnoblog, set/2026", tl=28, ima=VM)
q.imp("u_muse.jpg", p(4, "muse", d=-.1), x + 270, y + 270, 440, rot=-3, leg="imagem: Meta", tl=24, ima=AZ)
q.tag("até no WhatsApp", p(4, "whatsapp", d=-.2), x - 275, y + 290, tam=46, rot=-2, ima=VD)
q.txt("no Brasil: sem data (out/2026)", p(4, "whatsapp"), x, y + 475, tam=56, vel=40)
# 5 Spark
cena(5, "Google: *Gemini Spark*", 96, p(5, "brasil", d=-.2))
q.imp("p_spark.jpg", t + .3, x - 190, y - 160, 560, rot=-1.5, leg="Blog do Google Brasil, 31/07/2026", tl=26, ima=VM)
q.imp("u_gemini.jpg", p(5, "gemini", d=-.1), x + 340, y - 200, 290, rot=4)
q.car("JÁ NO BRASIL", p(5, "brasil", d=-.2), x + 130, y + 190, tam=80, rot=-5)
for k, (w, s) in enumerate((("ligado", "e-mails"), ("documentos", "documentos"), ("compromissos", "agenda"))):
    q.tag(s, p(5, w, d=-.2 if k else .3), x - 330 + k * 330, y + 370, tam=54, rot=(-1) ** k * 2, ima=(VM, AZ, VD)[k])
q.txt("assinantes Pro e Ultra", p(5, "compromissos", d=-.2), x, y + 470, tam=60, vel=40)
# 6 Grok
cena(6, "xAI: *Grok Bot*", 124, p(6, "navegar", d=-.4))
q.imp("p_grok.jpg", t + .3, x - 215, y - 60, 480, rot=1.5, leg="Gizmodo Brasil, ago/2026", tl=28, ima=VM)
q.imp("u_grok.jpg", p(6, "grok", d=-.1), x + 300, y - 260, 400, rot=-4, ima=AZ)
for k, (w, s) in enumerate((("navegar", "navega"), ("escrever", "escreve"), ("código", "roda código"))):
    q.tag(s, p(6, w, d=-.25), x + 330, y - 60 + k * 125, tam=50, rot=(-1) ** k * 2, ima=(VM, AZ, CZ)[k])
q.txt("um PC *só dele*", p(6, "nuvem", d=-.2), x, y + 400, tam=110, vel=34)
# 7 Claude
cena(7, "Anthropic: *Claude*", 108, p(7, "produzir", d=-.5))
q.imp("u_claude.jpg", t + .3, x - 260, y - 190, 420, rot=-3, ima=VM)
for k, (w, s, d) in enumerate((("code", "Code", "programar"), ("cowork", "Cowork", "produzir"), ("duet", "Duet", "segue sozinho"))):
    q.txt(s, p(7, w, d=-.2), x + 250, y - 420 + k * 200, tam=100, cor=R if k == 2 else G, vel=20)
    q.tag(d, p(7, w, d=.15), x + 250, y - 270 + k * 200, tam=40, rot=(-1) ** k * 2, ima=(AZ, VD, VM)[k])
q.gif("226_trabalho_cachorro_deitado_com_notebook", p(7, "fechado", d=-.9), x - 240, y + 330, 400, rot=2)
q.balao("eu, com o app fechado", p(7, "fechado", d=-.5), x + 250, y + 320, tam=46, rabo="15%")
q.tag("Duet: prévia de pesquisa, out/2026 (IT Show)", p(7, "duet", d=.2), x + 30, y + 545, tam=28)
# 8 abertos
cena(8, "os *rebeldes* de código aberto", 78, p(8, "hospeda", d=-.4))
q.imp("u_openclaw.jpg", t + .35, x - 245, y - 230, 470, rot=-3, ima=VM)
q.imp("u_hermes.jpg", p(8, "hermes", d=-.2), x + 260, y - 220, 460, rot=3, ima=AZ)
q.car("CÓDIGO ABERTO", p(8, "aberto", d=-.4), x, y + 25, tam=84, rot=-4)
for k, (w, s) in enumerate((("hospeda", "você hospeda"), ("modelo", "troca o modelo"), ("habilidades", "cria habilidades"), ("aplicativos", "conecta seus apps"))):
    q.tag(s, p(8, w, d=-.3), x + (-265, 265)[k % 2], y + 210 + k // 2 * 130, tam=46, rot=(-1) ** k * 2, ima=(VM, AZ, VD, CZ)[k])
q.txt("seu PC, suas regras", p(8, "aplicativos", d=-.1), x, y + 435, tam=88, vel=34)
# 9 n8n, Nod e Manus
cena(9, "*Nod* (n8n) e *Manus*", 120, p(9, "manus", d=-.3))
q.imp("u_n8n.jpg", t + .3, x - 365, y - 290, 230, rot=-4, ima=VM)
q.lin(p(9, "lançou", d=-.1), [[x - 245, y - 290], [x - 160, y - 285]], lw=9, seta=True, d=.3, cor=R)
q.imp("u_nod2.jpg", p(9, "nod", d=-.1), x + 265, y - 190, 420, rot=4, ima=AZ)
q.imp("u_nod.jpg", p(9, "nod", d=-.35), x + 60, y - 260, 420, rot=-2, leg="Nod, n8n Labs (prévia)", tl=26, ima=VM)
q.tag("código aberto", p(9, "aberto", d=-.4), x - 340, y - 60, tam=40, rot=-2, ima=VD)
q.tag("roda no seu PC", p(9, "computador", d=-.5), x + 10, y - 15, tam=40, rot=2, ima=VM)
q.tag("pede aprovação", p(9, "computador", d=-.1), x + 325, y + 40, tam=36, rot=-2, ima=AZ)
q.imp("p_manus.jpg", p(9, "manus", d=-.1), x - 200, y + 265, 480, rot=1.5, leg="Canaltech, 11/06/2026", tl=26, ima=VM)
q.imp("g_manus.jpg", p(9, "manus", d=.2), x + 330, y + 190, 200, rot=4)
q.num(2, p(9, "dois", d=-.15), x + 320, y + 310, pre="US$ ", suf=" bi", tam=84, d=.3)
q.car("BARRADO", p(9, "barrou", d=-.25), x + 250, y + 465, tam=80, rot=-8)
q.tag("e mais: Copilot Studio, Perplexity, Agentforce, Alexa+, Codex, CrewAI, Dify", p(9, "manus", d=.4), x, y + 550, tam=24)
# 10 e 11 anatomia
cena(10, "por *dentro* do agente", 100, p(10, "memória", d=-.3))
q.foto("cerebro", t + .35, x - 385, y - 280, 220, rot=-4)
q.txt("*modelo* = cérebro", p(10, "modelo", d=-.1), x + 145, y - 350, tam=76, vel=36)
q.foto("maos", p(10, "mãos", d=-.6), x - 310, y - 45, 380, esp=True)
q.txt("*APIs* = mãos", p(10, "mãos", d=-.4), x + 200, y - 120, tam=80, vel=36)
q.txt("*memória* = experiência", p(10, "memória", d=-.1), x + 40, y + 40, tam=84, vel=36)
q.txt("*agendador* = turno da noite", p(10, "agendadores", d=-.1), x, y + 155, tam=66, vel=40)
for k, (tt, s) in enumerate(((p(11, "habilidades", d=-.2), "skills"), (p(11, "habilidades", d=.1), "MCP"), (p(11, "habilidades", d=.3), "RAG"), (p(11, "subagentes", d=-.2), "subagentes"), (p(11, "limites", d=-.2), "travas"), (p(11, "permissão", d=-.2), "caixa de areia"))):
    q.tag(s, tt, x - 350 + (k % 3) * 325, y + 300 + (k // 3) * 95, tam=44, rot=(-1) ** k * 2, ima=(AZ, VM, VD, AM, CZ, VM)[k])
q.txt("nem todos têm tudo isso", p(11, "pronto", d=-.2), x, y + 485, tam=62, vel=40)
# 12 dinheiro
cena(12, "a corrida do *dinheiro*", 100, p(12, "instinct", d=-.4))
q.num(21, p(12, "21", d=-.1), x - 300, y - 420, suf="", tam=190, cor=B, d=.4); q.txt("startups", p(12, "startups", d=-.1), x - 300, y - 225, tam=86)
q.num(1.8, p(12, "bilhão", d=-.4), x + 190, y - 420, pre="US$ ", suf=" bi", casas=1, tam=120, cor=R, d=.6); q.txt("em 2026, até setembro", p(12, "2026", d=-.1), x + 205, y - 245, tam=58, vel=38)
q.foto("cofre", t + .35, x + 220, y - 20, 420, rot=-3)
q.txt("2023: 87 mi\n2025: 620 mi", p(12, "captaram", d=-.1), x - 290, y - 110, tam=76, vel=40)
q.txt("*Instinct*", p(12, "instinct", d=-.1), x - 300, y + 140, tam=96); q.add("caixa", p(12, "instinct", d=.1), x - 480, y + 260, w=740, h=95, lw=7, hach=VM, d=.5)
q.txt("1,4 bi", p(12, "instinct", d=.5), x - 110, y + 265, tam=80)
q.txt("as outras 20", p(12, "vinte", d=-.2), x + 270, y + 365, tam=62); q.add("caixa", p(12, "vinte"), x + 275, y + 260, w=210, h=95, lw=7, d=.3); q.txt("troco", p(12, "troco", d=-.1), x + 380, y + 272, tam=64, cor=R)
q.gif("127_raiva_anime_emburrada", p(12, "troco", d=-.3), x - 200, y + 460, 220, rot=-2)
q.tag("Dealroom, 30/09/2026 (parcial)", t + .6, x + 220, y + 550, tam=30)
# 13 IDC
cena(13, "nas *empresas*", 120, p(13, "25%", d=-.6))
q.imp("p_funcionario1.jpg", t + .3, x + 250, y - 230, 480, rot=2, leg="o escritório de antes", tl=26)
q.num(95, p(13, "95%", d=-.2), x - 260, y - 420, suf="%", tam=250, cor=R, d=.6); q.txt("com ao menos\n1 fluxo com agente", p(13, "fluxo", d=-.4), x - 260, y - 130, tam=52, vel=40)
q.num(25, p(13, "25%", d=-.2), x - 230, y + 110, pre="~", suf="%", tam=220, cor=B, d=.5); q.txt("com *mais de 15*", p(13, "mais", d=-.1), x + 270, y + 190, tam=66, vel=34)
q.txt("não é o mundo todo:\né a pesquisa da IDC", p(13, "quinze", d=-.2), x, y + 370, tam=66, vel=44)
q.tag("IDC MarketScape 2026, dado de julho/2026", t + .6, x, y + 545, tam=28)
# 14 por que
cena(14, "por que *tanto* dinheiro?", 92, p(14, "compra", d=-.5))
q.txt("você", t + .4, x - 385, y - 330, tam=100, cor=B)
q.foto("robos", t + .5, x, y - 220, 230, rot=-3)
q.txt("tudo", t + .6, x + 385, y - 330, tam=100, cor=B)
q.lin(p(14, "entre", d=-.2), [[x - 250, y - 265], [x - 140, y - 262]], lw=9, seta=True, d=.3, cor=R); q.lin(p(14, "entre", d=.1), [[x + 140, y - 262], [x + 235, y - 265]], lw=9, seta=True, d=.3, cor=R)
q.txt("o *atravessador* das suas decisões", p(14, "decisões", d=-.6), x, y + 35, tam=54, vel=44)
for k, (tt, s) in enumerate(((p(14, "decisões", d=-.2), "contexto pessoal"), (p(14, "compra", d=-.2), "comércio"), (p(14, "trabalha", d=-.2), "automação"), (p(14, "fala", d=-.4), "ecossistema"), (p(14, "fala", d=.1), "assinatura"))):
    q.tag(s, tt, x + (-260, 260, -270, 260, 0)[k], y + (190, 200, 315, 325, 440)[k], tam=52, rot=(-1) ** k * 2, ima=(AZ, VM, VD, CZ, AM)[k])
# 15 pequena empresa
cena(15, "a empresa de *uma pessoa*", 90, p(15, "pessoa", d=-.4))
q.imp("p_loja.jpg", t + .35, x - 20, y - 225, 600, rot=-1.5, ima=VM)
for k, (w, s) in enumerate((("atendimento", "atendimento"), ("marketing", "marketing"), ("financeiro", "financeiro"), ("desenvolvimento", "sistemas"))):
    q.tag(s, p(15, w, d=-.25), x + (-300, 300)[k % 2], y + 60 + k // 2 * 120, tam=54, rot=(-1) ** k * 3, ima=(AZ, VM, VD, AM)[k])
q.txt("*1* coordena", p(15, "pessoa", d=-.2), x, y + 270, tam=130, vel=26)
q.txt("o que exigia vários", p(15, "vários", d=-.3), x, y + 430, tam=92, vel=34)
# 16 casa
cena(16, "e na *sua casa*", 116, p(16, "aniversário", d=-.4))
for k, (w, s) in enumerate((("despesas", "organiza despesas"), ("preços", "pesquisa preços"), ("aniversário", "lembra datas"))):
    q.tag(s, p(16, w, d=-.3), x - 240, y - 360 + k * 150, tam=52, rot=(-1) ** k * 2, ima=(AZ, VD, VM)[k])
q.foto("cofre1", t + .35, x + 280, y - 230, 380, rot=4)
q.imp("p_casal1.jpg", p(16, "casamento", d=-.4), x - 200, y + 280, 520, rot=-2, ima=VM)
q.balao("amor, você lembrou!", p(16, "casamento", d=.1), x + 250, y + 90, tam=50, rabo="20%")
q.car("SALVO PELA IA", p(16, "salvar", d=-.1), x + 210, y + 470, tam=58, rot=-5)
# 17 problema
cena(17, "só que tem um *problema*", 92, p(17, "agente", d=-.3))
q.txt("chatbot erra a\n*resposta*", p(17, "chatbot", d=-.1), x - 265, y - 410, tam=64, vel=36)
q.txt("agente erra a\n*AÇÃO*", p(17, "agente", d=-.1), x + 270, y - 410, tam=68, vel=36)
q.foto("lixeira", t + .35, x + 300, y + 20, 300, rot=-3)
for k, (w, s) in enumerate((("errado", "e-mail errado"), ("arquivos", "arquivos apagados"), ("dinheiro", "dinheiro movido"))):
    q.tag(s, p(17, w, d=-.35), x - 230, y - 130 + k * 120, tam=52, rot=(-1) ** k * 2, ima=VM)
q.gif("156_dor_senhor_e_casa_pegando_fogo", p(17, "apaga", d=-.2), x - 230, y + 385, 330, rot=-2)
q.txt("mais riscos: vazamento,\ncusto de API, invasão", p(17, "dinheiro", d=-.2), x + 260, y + 340, tam=44, vel=48)
# 18 Summer Yue
cena(18, "e já *aconteceu*", 116, p(18, "mandou", d=-.4))
q.imp("p_yue.jpg", t + .3, x - 190, y - 100, 490, rot=-1.5, leg="Tecnoblog, fev/2026", tl=28, ima=VM)
q.balao("não faça nada\nsem eu mandar", p(18, "faça", d=-.4), x + 330, y - 260, tam=44, rabo="20%")
q.tag("apagando...", p(18, "apagar", d=-.3), x + 330, y - 30, tam=50, rot=-3, ima=VM)
q.txt("*PARE!*", p(18, "parar", d=-.2), x - 320, y + 240, tam=140, vel=12)
q.txt("ignorado", p(18, "ignorou", d=-.2), x - 320, y + 400, tam=90)
q.foto("correndo2", p(18, "correu", d=-.3), x + 60, y + 310, 220)
q.gif("141_medo_gato_boca_aberta", p(18, "detalhe", d=-.2), x + 370, y + 360, 270, rot=3)
q.tag("ela trabalha com segurança de IA", p(18, "segurança", d=-.4), x - 150, y + 530, tam=34, ima=AZ)
# 19 índice
cena(19, "e a *segurança*?", 116, p(19, "permissão", d=-.4))
q.num(30, p(19, "30", d=-.15), x - 270, y - 420, suf=" agentes", tam=94, d=.4)
q.imp("p_porta1.jpg", t + .35, x + 270, y - 240, 430, rot=2)
q.num(25, p(19, "25", d=-.15), x - 265, y - 285, suf=" de 30", tam=124, cor=R, d=.4)
q.txt("não mostram os testes\ninternos de segurança", p(19, "divulgam", d=-.1), x - 265, y - 120, tam=44, vel=44)
for k, (w, s) in enumerate((("permissão", "1. permissão limitada"), ("aprovação", "2. aprovação humana"), ("ambiente", "3. ambiente isolado"))):
    q.tag(s, p(19, w, d=-.25), x + (-70, 60, -30)[k], y + 110 + k * 145, tam=66, rot=(-1) ** k * 2, ima=(VM, AZ, VD)[k])
q.tag("Índice de Agentes de IA 2025 (Cambridge, MIT e outros)", p(19, "cambridge", d=-.2), x, y + 555, tam=30)
# 20 futuro
cena(20, "o que *vem aí*", 116, p(20, "negociando", d=-.5))
q.car("CENÁRIO, NÃO GARANTIA", p(20, "garantia", d=-.3), x, y - 360, tam=60, rot=-3)
for k, (tt, a, s) in enumerate(((t + .5, "2026", "corrida dos assistentes"), (p(20, "equipes", d=-.2), "2027", "equipes digitais"), (p(20, "negociando", d=-.3), "2028", "agente fala com agente"), (p(20, "minúsculas", d=-.3), "2030", "empresas nativas em IA"))):
    q.txt(f"*{a}*", tt, x - 400, y - 260 + k * 130, tam=90, vel=20); q.txt(s, tt + .2, x + 130, y - 250 + k * 130, tam=60, vel=40)
q.foto("reuniao", p(20, "agentes", n=2, d=-.2), x - 250, y + 420, 400, rot=-2)
q.foto("xadrez1", p(20, "gigante", d=-.3), x + 280, y + 410, 170, rot=4)
# 21 e 22 habilidade e pergunta
cena(21, "a nova *habilidade*", 110, p(21, "décadas", d=-.5))
q.imp("p_maestro4.jpg", t + .35, x - 250, y - 210, 460, rot=-2, leg="maestro, Erich Salomon", tl=24)
for k, (w, s) in enumerate((("delegar", "delegar"), ("supervisionar", "supervisionar"), ("coordenar", "coordenar"))):
    q.txt(s, p(21, w, d=-.2), x + 275, y - 400 + k * 130, tam=68, cor=R, vel=34)
q.txt("antes: *operar* computadores", p(21, "operar", d=-.2), x, y + 70, tam=68, vel=40)
q.txt("agora: *administrar* os que\noperam por nós", p(21, "administrar", d=-.2), x, y + 180, tam=70, vel=40)
q.txt("*comandar* agentes?", p(22, "comandar", d=-.2), x, y + 375, tam=100, vel=34)
q.txt("ou competir contra eles?", p(22, "competir", d=-.2), x, y + 485, tam=72, vel=34)
# 23 revelação + CTA
q.revela(q.ini[23] - .1, "*comandar* ou *competir*?", tam=262)
q.C[-1]["z"] = .166
q.salvar(cta=p(23, "segue", d=-.1), duracaoMax=200.0)

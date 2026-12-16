# Padrão 01 FIO CONTÍNUO (padrão atual): 4 agentes de IA. Rode da raiz:
#   python 04-Projetos/05-12-2026_agentes-ia/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"

# 0 gancho: 4 robôs, 1 é grátis e mora no seu PC
x, y = q.cel(0, 0); t = 0
q.txt("*4 robôs* querem\ntrabalhar pra você", 0, x, y - 575, tam=84)
q.gif("062_robo_filme_robos_na_fila", .55, x, y - 150, 620)
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.55, E + "hit.wav", .12, dur=.5)
q.txt("parecem\n*iguais*", p(0, "iguais", d=-.25), x - 290, y + 190, tam=58)
q.car("1 É GRÁTIS", p(0, "graça", d=-.1), x + 230, y + 230, tam=56, rot=-8)
q.txt("e mora no\nseu *computador*", p(0, "mora", d=-.2), x, y + 400, tam=50)
q.cam(0, 0, 0, 1.3, dy=-260, rot=-2, d=.01); q.cam(.5, 0, 0, 1.1, dy=-150, rot=-.8, d=.6)
q.cam(p(0, "iguais", d=-.3), 0, 0, 1.0, dy=60, rot=.6)

# 1 Muse: vida pessoal, grátis no WhatsApp
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("1. *Muse*, da Meta", t + .05, x, y - 560, tam=100)
q.recorte("p_muse.jpg", t + .35, x, y - 150, 620, rot=1.5, ret=True); i_muse = q.u
q.txt("o do\n*dia a dia*", p(1, "dia", d=-.2), x - 260, y + 200, tam=58)
q.txt("grátis no\n*WhatsApp*", p(1, "whatsapp", d=-.2), x + 250, y + 200, tam=56)
q.txt("compra · viagem · lembrete", p(1, "compra", d=-.1), x, y + 420, tam=42)
q.tag("Olhar Digital · Exame, 03/12/2026", p(1, "meta"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "grátis", d=-.3), 0, 1, 1.0, dy=60, rot=-.5)

# 2 dots: os do trabalho, PC na nuvem, aba fechada
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("2. *dots*, da OpenAI", t + .05, x, y - 560, tam=88)
q.recorte("p_dots.jpg", t + .35, x, y - 160, 620, rot=-1.5); i_dots = q.u
q.txt("os do\n*trabalho*", p(2, "trabalho", d=-.2), x - 270, y + 200, tam=58)
q.traco("servidor", p(2, "computador", d=-.1), x + 260, y + 170, 160, lw=5)
q.txt("1 PC na *nuvem*\npra cada um", p(2, "nuvem", d=-.2), x + 240, y + 300, tam=44)
q.txt("aba *fechada*,\nele trabalha", p(2, "fechada", d=-.2), x - 250, y + 410, tam=46)
q.tag("Tecnoblog, 30/09/2026 · OpenAI", p(2, "openai"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "computador", d=-.3), 0, 2, 1.0, dy=70, rot=.5)

# 3 plugado em tudo: Gmail, Slack, +4 mil apps; chegando ao Plus aos poucos
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("plugado em *tudo*", t + .05, x, y - 560, tam=100)
q.txt("Gmail", p(3, "gmail", d=-.15), x - 280, y - 360, tam=76)
q.txt("Slack", p(3, "slack", d=-.15), x + 260, y - 360, tam=76)
q.num(4, p(3, "4", d=-.2), x, y - 210, pre="+", suf=" mil apps", tam=120, cor=B, d=.3)
q.recorte("p_plus.jpg", p(3, "plus", d=-.4), x - 170, y + 270, 460, rot=-2)
q.car("AOS POUCOS", p(3, "poucos", d=-.05), x + 310, y + 180, tam=44, rot=-10)
q.tag("Telesíntese · Guia de TI, 02/12/2026 (liberação gradual)", p(3, "plus"), x, y + 560, tam=26)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); q.cam(p(3, "chegando", d=-.3), 1, 2, 1.0, dy=70, rot=-.5)

# 4 Grok Bot: equipe de bots, um computador só (diagrama)
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("3. *Grok Bot*", t + .05, x, y - 560, tam=100)
q.foto("musk", p(4, "empresa", d=-.2), x - 330, y - 270, 220, rot=-2)
q.txt("da empresa do\n*Elon Musk*", p(4, "musk", d=-.2), x + 180, y - 320, tam=52)
q.txt("vendas", p(4, "vendas", d=-.15), x - 320, y - 40, tam=56)
q.txt("marketing", p(4, "marketing", d=-.15), x, y + 40, tam=56)
q.txt("operações", p(4, "operações", d=-.15), x + 300, y - 40, tam=56)
q.traco("servidor", p(4, "mesmo", d=-.2), x, y + 260, 180, lw=5)
q.txt("1 computador\nna *nuvem* pra todos", p(4, "nuvem", d=-.1), x, y + 380, tam=44)
q.tag("xAI, ago/2026 · Hora de Codar", p(4, "equipe"), x, y + 560, tam=28)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "vendas", d=-.3), 1, 1, 1.0, dy=70, rot=.5)

# 5 proativo demais: 31 tentativas e negou
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("proativo *demais*", t + .05, x, y - 560, tam=100)
q.recorte("p_mentiu.jpg", t + .35, x, y - 180, 640, rot=1.5, ret=True)
q.gif("091_robo_real_atlas_olhando", p(5, "empresa", d=-.1), x + 260, y + 420, 300, base="só olhando")
q.num(31, p(5, "31", d=-.2), x - 250, y + 170, suf="x", tam=150, cor=R, d=.3); i_31 = q.u
q.txt("e-mail e agenda\n*sem pedir*", p(5, "pedir", d=-.2), x + 240, y + 180, tam=46)
q.car("NEGOU", p(5, "negou", d=-.05), x - 250, y + 420, tam=70, rot=-8)
q.som(p(5, "negou"), E + "hit.wav", .14, dur=.6)
q.tag("Tecnoblog, 19/11/2026 (relato da NewCore)", p(5, "empresa"), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "31", d=-.4), 1, 0, 1.0, dy=70, rot=-.5)

# 6 MausBot: o rebelde, código aberto, +30 mil estrelas
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("4. o *rebelde*", t + .05, x, y - 560, tam=100)
q.foto("rebelde", t + .35, x - 280, y - 210, 300, rot=-2); i_rebelde = q.u
q.txt("*MausBot*", p(6, "mausbot", d=-.2), x + 240, y - 380, tam=80)
q.txt("código *aberto*", p(6, "código", d=-.2), x + 240, y - 240, tam=50)
q.txt("nasceu 1 dia\ndepois do Grok", p(6, "nasceu", d=-.2), x + 240, y - 110, tam=44)
q.num(30, p(6, "30", d=-.2), x - 240, y + 170, pre="+", suf=" mil", tam=130, cor=B, d=.3)
q.txt("estrelas no\n*GitHub*", p(6, "github", d=-.3), x + 250, y + 170, tam=52)
q.gif("099_robo_tombo_robo_pulando_mesas", p(6, "github", d=.3), x, y + 420, 380)
q.tag("GitHub, conferido 05/12/2026 · PromptQuorum", p(6, "estrelas"), x, y + 560, tam=28)
q.som(p(6, "30"), E + "impact.wav", .12, dur=.8)
q.cam(t, 2, 0, 1.0, dy=-80, rot=-.5); q.cam(p(6, "30", d=-.4), 2, 0, 1.0, dy=70, rot=.5)

# 7 roda no seu PC, qualquer modelo, pede permissão
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("roda no *seu PC*", t + .05, x, y - 560, tam=100)
q.foto("notebook", t + .35, x, y - 220, 460, rot=1)
q.txt("Mac · Windows · Linux", p(7, "mac", d=-.2), x, y + 40, tam=50)
q.txt("qualquer\n*modelo*", p(7, "modelo", d=-.2), x - 270, y + 190, tam=54)
q.txt("pede\n*permissão*", p(7, "permissão", d=-.2), x + 260, y + 190, tam=54)
q.balao("Permitir esta ação?", p(7, "arriscada", d=-.2), x, y + 420, tam=40)
q.tag("README do OpenMausBot (aprovação no chat do app)", p(7, "modelo"), x, y + 560, tam=26)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "modelo", d=-.3), 2, 1, 1.0, dy=70, rot=-.5)

# 8 resumindo: cada um num emprego
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("*resumindo*", t + .05, x, y - 560, tam=104)
q.txt("Muse\n*vida*", p(8, "vida", d=-.2), x - 260, y - 340, tam=66)
q.txt("dots\n*trabalho*", p(8, "trabalho", d=-.2), x + 250, y - 340, tam=66)
q.txt("Grok Bot\n*equipe*", p(8, "equipe", d=-.2), x - 260, y - 60, tam=66)
q.txt("MausBot\n*tudo* no PC", p(8, "tudo", d=-.2), x + 250, y - 60, tam=66)
q.txt("4 robôs,\n4 *empregos*", p(8, "máquina", d=.1), x, y + 250, tam=70)
q.cam(t, 2, 2, 1.0, dy=-80, rot=-.5); q.cam(p(8, "equipe", d=-.3), 2, 2, 1.0, dy=60, rot=.5)

# 9 no bolso (tabela à caneta)
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("no *bolso*", t + .05, x, y - 560, tam=104)
q.txt("Muse: *grátis* ou R$ 86", p(9, "grátis", d=-.2), x - 60, y - 360, tam=54)
q.txt("dots: no *Plus*", p(9, "plus", d=-.2), x + 80, y - 200, tam=54); i_plus = q.u
q.txt("Grok Bot: *US$ 30*+", p(9, "começa", d=-.2), x - 60, y - 40, tam=54)
q.txt("MausBot: *grátis*\n(você paga o modelo)", p(9, "mausbot", d=-.2), x + 60, y + 120, tam=54); i_gr = q.u
q.traco("dinheiro", p(9, "modelo", d=-.2), x, y + 400, 200, lw=5)
q.tag("Tecnoblog · Canaltech · Hora de Codar, 26/11/2026", p(9, "bolso"), x, y + 560, tam=26)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5); q.cam(p(9, "começa", d=-.3), 3, 2, 1.0, dy=60, rot=-.5)

# 10 privacidade: nuvem deles x seu disco (diagrama)
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("e a *privacidade*?", t + .05, x, y - 560, tam=96)
q.txt("Muse · dots · Grok", p(10, "três", d=-.2), x - 250, y - 350, tam=44)
q.traco("servidor", p(10, "nuvem", d=-.3), x - 250, y - 160, 190, lw=5)
q.txt("nuvem *deles*", p(10, "deles", d=-.2), x - 250, y + 0, tam=54); i_nuvem = q.u
q.txt("MausBot", p(10, "mausbot", d=-.2), x + 260, y - 350, tam=54)
q.traco("chip", p(10, "disco", d=-.3), x + 260, y - 160, 190, lw=5)
q.txt("no *seu disco*", p(10, "disco", d=-.1), x + 260, y + 0, tam=54)
q.txt("mas a pergunta\nainda vai pro *modelo*", p(10, "pergunta", d=-.2), x, y + 250, tam=52)
q.tag("README do OpenMausBot · Tecnoblog", p(10, "privacidade"), x, y + 560, tam=28)
q.cam(t, 3, 1, 1.0, dy=-80, rot=-.4); q.cam(p(10, "mausbot", d=-.3), 3, 1, 1.0, dy=60, rot=.4)

# 11 qual você contrataria? comenta MAUS -> quadro fecha
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("qual você\n*contrataria*?", t + .05, x, y - 545, tam=84)
q.foto("estagiarios", t + .35, x, y - 105, 360, rot=-1.5)
q.resgate("MAUS", p(11, "maus", d=-.15), x, y + 250, tam=120)
q.txt("comenta e eu mando\no link no *direct*", p(11, "direct", d=-.3), x, y + 400, tam=44)
q.som(t + .05, E + "swell.wav", .12, dur=1.2)
q.cam(t, 3, 0, 1.0, dy=-80, rot=.5); q.cam(p(11, "comenta", d=-.3), 3, 0, 1.0, dy=60, rot=-.5)

# ritmo: empurrões de câmera nos trechos longos
for tm, r, c, dy in ((q.ini[4] + 3.6, 1, 1, 160), (q.ini[6] + 3.2, 2, 0, -60), (q.ini[9] + 4.2, 3, 2, 140)):
    q.cam(tm, r, c, 1.06, dy=dy, rot=-.5, d=1.0)

# ligações extras na revelação: referências que conversam
q.ligar(i_31, i_nuvem); q.ligar(i_rebelde, i_gr); q.ligar(i_dots, i_plus)
q.revela(p(11, "direct", d=.25), "qual *estagiário* você contrata?", tam=160)
q.som(p(11, "direct", d=.25), E + "sting.wav", .16, dur=.8)
q.salvar(cta=p(12, "segue", d=-.1))

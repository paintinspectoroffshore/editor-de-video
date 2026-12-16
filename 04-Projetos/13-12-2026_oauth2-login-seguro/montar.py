# OAUTH 2.0 SEM ENTREGAR A SENHA — PADRÃO 01 (Série Integrações 1/10).
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
import quadro
from quadro import Quadro
quadro.H = 3950
q = Quadro(A, continuo=True, temas=True, fio=4.5, fina=True, chega_seta=True, ponte=.85, calma=1.3, lento=1.6); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"


def seta(t, pts, cor=R, lw=4, d=.6, **k):
    q.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)


# 0 gancho
x, y = q.cel(0, 0)
q.txt("nunca entregue\nsua *senha*", 0, x, y - 575, tam=104, tema=True, vel=40)
q.traco("app_anjinho", .15, x - 220, y - 110, 420, lw=3, tema=True)
q.gif("252_emoji_grito", 0, x + 250, y - 140, 300, tema=True)
q.car("NEM PENSAR", p(0, "nem", d=-.1), x + 210, y + 110, tam=50, rot=-8)
q.gif("255_emoji_abraco", p(0, "bonzinho", d=-.35), x - 200, y + 330, 250, tema=True)
q.txt("\"confia em *mim*\"", p(0, "bonzinho", d=-.1), x + 190, y + 330, tam=60)
q.som(0, E + "boom_grave.wav", .16, dur=.6)
q.deslize(0, 0, 0, 3.5)

# 1 senha = chave mestra (metade de cima)
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("senha = chave *mestra*", t + .05, x, y - 570, tam=80, tema=True)
q.traco("chave_mestra", t + .35, x - 90, y - 280, 420, lw=3, tema=True)
q.car("ABRE TUDO", p(1, "toda", d=-.15), x + 300, y - 300, tam=44, rot=8)
q.txt("não dá pra\nemprestar *metade*", p(1, "emprestar", d=-.15), x + 250, y - 200, tam=42)
q.cam(t, 0, 1, 1.05, dy=-150, d=1.6)

# 2 chave de manobrista (metade de baixo)
t = q.ini[2]
q.txt("chave de *manobrista*", t + .05, x, y - 20, tam=76, tema=True)
q.imp("chavecarro.jpg", t + .35, x - 280, y + 220, 380, rot=-3, tema=True)
q.foto("portamalas", p(2, "liga", d=-.1), x + 200, y + 215, 520, tema=True)
q.car("PORTA-MALAS NÃO", p(2, "portamalas", d=-.15), x + 230, y + 120, tam=36, rot=-7)
q.traco("manobrista_carro", p(2, "oauth", d=-.35), x - 250, y + 500, 300, lw=3, tema=True)
q.txt("*OAuth* = essa chave", p(2, "oauth", d=-.1), x + 150, y + 425, tam=64, tema=True)
q.cam(p(2, "carro", d=-.3), 0, 1, 1.05, dy=190, d=2.6, e="lin")

# 3 quatro personagens
x, y = q.cel(0, 2); t = q.ini[3]
q.txt("os *4* personagens", t + .05, x, y - 570, tam=88, tema=True)
q.traco("dono_conta", p(3, "você", d=-.15), x - 250, y - 290, 300, lw=3)
q.tag("1 · você", p(3, "você", d=.15), x - 250, y - 115, tam=36)
q.traco("app_anjinho", p(3, "aplicativo", d=-.15), x + 250, y - 290, 290, lw=3, tema=True)
q.tag("2 · o app", p(3, "aplicativo", d=.15), x + 250, y - 115, tam=36)
q.foto("seguranca", p(3, "porteiro", d=-.15), x - 250, y + 225, 165, tema=True)
q.tag("3 · porteiro (login)", p(3, "porteiro", d=.15), x - 250, y + 540, tam=34)
q.foto("cofre", p(3, "cofre", d=-.15), x + 250, y + 210, 320)
q.tag("4 · cofre (dados)", p(3, "cofre", d=.15), x + 250, y + 500, tam=34)
q.cam(t, 0, 2, 1.05, dy=-120, d=1.4)
q.cam(p(3, "porteiro", d=-.3), 0, 2, 1.04, dy=110, d=4.0, e="lin")

# 4 passo 1: login no site do provedor
x, y = q.cel(1, 2); t = q.ini[4]
q.txt("passo *1*: sai do app", t + .05, x, y - 570, tam=80, tema=True)
q.traco("login_no_site", t + .35, x - 40, y - 150, 620, lw=3, tema=True)
q.tag("site do Google, com cadeado", p(4, "google", d=-.1), x, y + 150, tam=34)
q.txt("senha digitada *lá*", p(4, "digita", d=-.1), x, y + 230, tam=66, tema=True)
q.car("O APP NEM VÊ", p(4, "nem", d=-.15), x, y + 420, tam=60, rot=-5)
q.ok(p(4, "lá", d=.15), x + 420, y + 270)
q.cam(t, 1, 2, 1.04, dy=-90, d=1.4)
q.cam(p(4, "google", d=-.2), 1, 2, 1.07, dy=90, d=4.0, e="lin")

# 5 passo 2: consentimento
x, y = q.cel(1, 1); t = q.ini[5]
q.txt("passo *2*: pode?", t + .05, x, y - 570, tam=90, tema=True)
q.traco("porteiro_quepe", t + .35, x - 310, y - 230, 320, lw=3, tema=True)
q.conversa("Porteiro", [("ele", "Esse app pode SÓ LER sua agenda?", p(5, "porteiro", d=.1)),
                        ("eu", "Pode. Só ler!", p(5, "autoriza", d=-.1))], p(5, "porteiro", d=-.3), x + 170, y - 190, 540)
q.car("AUTORIZAR", p(5, "autoriza", d=.1), x - 220, y + 320, tam=56, rot=-6)
q.car("NEGAR", p(5, "nega", d=-.15), x + 240, y + 340, tam=56, rot=7)
q.txt("você *manda*", p(5, "nega", d=.2), x, y + 420, tam=64)
q.cam(t, 1, 1, 1.04, dy=-90, d=1.4)
q.cam(p(5, "agenda", d=-.3), 1, 1, 1.06, dy=90, d=4.0, e="lin")

# 6 passo 3: código -> token
x, y = q.cel(1, 0); t = q.ini[6]
q.txt("passo *3*: o cupom", t + .05, x, y - 570, tam=88, tema=True)
q.traco("cupom_codigo", p(6, "código", d=-.2), x - 200, y - 260, 440, lw=3)
q.tag("código · vale 1 vez", p(6, "único", d=-.1), x - 200, y - 50, tam=36)
seta(p(6, "troca", d=-.2), [[x + 100, y - 180], [x + 250, y - 110], [x + 250, y + 40]])
q.txt("o app\n*troca*", p(6, "troca", d=-.1), x + 390, y - 160, tam=54, fio=False)
q.traco("pulseira_token", p(6, "token", d=-.3), x + 120, y + 240, 460, lw=3, tema=True)
q.txt("token =\npulseira\nde festival", p(6, "token", d=-.1), x - 300, y + 120, tam=60, fio=False)
q.cam(t, 1, 0, 1.04, dy=-90, d=1.4)
q.cam(p(6, "troca", d=-.2), 1, 0, 1.06, dy=90, d=3.5, e="lin")

# 7 PKCE
x, y = q.cel(2, 0); t = q.ini[7]
q.txt("e se *roubarem*?", t + .05, x, y - 570, tam=90, tema=True)
q.foto("mascara", t + .35, x - 250, y - 230, 420, tema=True)
q.traco("ladrao_cupom", p(7, "código", d=-.2), x + 250, y - 240, 330, lw=3, tema=True)
q.car("PKCE", p(7, "pkce", d=-.15), x - 300, y + 110, tam=76, rot=-8)
q.traco("metades_segredo", p(7, "segredo", d=-.2), x + 60, y + 210, 380, lw=3, tema=True)
q.txt("sem a outra metade,\no código *não vale*", p(7, "só", d=-.1), x, y + 420, tam=58, tema=True)
q.tag("PKCE · RFC 7636 e 9700 (IETF)", p(7, "troca", d=-.2), x, y + 580, tam=28)
q.gif("254_emoji_disfarce", p(7, "ladrão", d=-.2), x + 370, y + 190, 220, fio=False)
q.cam(t, 2, 0, 1.04, dy=-90, d=1.4)
q.cam(p(7, "pkce", d=-.3), 2, 0, 1.06, dy=100, d=4.5, e="lin")

# 8 passo 4: usar, vencer, cancelar
x, y = q.cel(2, 1); t = q.ini[8]
q.txt("passo *4*: só o liberado", t + .05, x, y - 570, tam=74, tema=True)
q.traco("cofre_dados", t + .35, x - 280, y - 260, 380, lw=3, tema=True)
q.txt("só a\n*agenda*", p(8, "liberou", d=-.3), x, y - 320, tam=62)
q.num("~1 h", p(8, "hora", d=-.45), x + 350, y - 300, tam=130, cor=R, circ=p(8, "hora", d=-.1))
q.tag("token de acesso do Google", p(8, "vence", d=.05), x + 250, y - 100, tam=28)
q.imp("p_auth0.jpg", p(8, "google", d=-.3), x, y + 130, 920, rot=-1, tema=True)
q.tag("auth0.com/pt", p(8, "google", d=.1), x, y + 260, tam=26)
q.txt("\"Entrar com Google\" =\n*OpenID Connect* por cima", p(8, "vence", d=-.2), x, y + 340, tam=54, tema=True)
q.cam(t, 2, 1, 1.04, dy=-100, d=1.4)
q.cam(p(8, "liberou", d=-.3), 2, 1, 1.06, dy=90, d=4.0, e="lin")

# 9 quem programa
x, y = q.cel(2, 2); t = q.ini[9]
q.txt("vai *programar*?", t + .05, x, y - 570, tam=90, tema=True)
q.traco("carimbo_state", p(9, "state", d=-.35), x - 320, y - 300, 280, lw=3, tema=True)
q.txt("1. confira\no *state*", p(9, "state", d=-.1), x + 90, y - 360, tam=66)
q.traco("dosador_minimo", p(9, "peça", d=-.2), x - 320, y - 20, 260, lw=3, tema=True)
q.txt("2. peça o\n*mínimo*", p(9, "mínimo", d=-.2), x + 90, y - 80, tam=66, fio=False)
q.traco("rack_trancado", p(9, "guarde", d=-.2), x - 320, y + 270, 270, lw=3, tema=True)
q.txt("3. token no\n*servidor*", p(9, "servidor", d=-.2), x + 40, y + 200, tam=66)
q.gif("258_emoji_palhaco", p(9, "solto", d=-.25), x + 340, y + 320, 250, fio=False)
q.txt("token solto no navegador", p(9, "navegador", d=-.25), x + 100, y + 500, tam=50, fio=False)
q.xis(p(9, "navegador", d=.1), x + 340, y + 320, 110) if hasattr(q, "xis") else None
q.cam(t, 2, 2, 1.04, dy=-100, d=1.4)
q.cam(p(9, "mínimo", d=-.3), 2, 2, 1.06, dy=90, d=4.0, e="lin")

# 10 conclusão / pergunta + CTA
tr = p(10, "resumindo", d=-.2)
q.revela(tr, "quantos apps ainda\ntêm a *sua chave*?", tam=130)
q.som(tr + .1, E + "sting.wav", .14, dur=.7)
q.salvar(cta=p(11, "segue", d=-.1))

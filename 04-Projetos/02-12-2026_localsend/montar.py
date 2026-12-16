# Padrão 01 (Quadro), LocalSend 30 s. Rode da raiz: python 04-Projetos/02-12-2026_localsend/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
# 0 gancho: foto pro próprio WhatsApp
x, y = q.cel(0, 0); t = 0
q.txt("pare de mandar\npra *você mesmo*", -2, x, y - 560, tam=96)
q.conversa("Eu (você)", [("eu", "IMG_2041.jpg", .3), ("eu", "IMG_2042.jpg", p(0, "próprio")), ("ele", "de novo isso?", p(0, "computador", d=-.2))], -1, x - 170, y - 60, 560)
q.gif("216_vergonha_boneco_ninja_azul", p(0, "passar", d=-.2), x + 340, y + 230, 300)
q.car("PARA", p(0, "para", d=-.1), x + 40, y + 390, tam=120, rot=-6)
q.cam(0, 0, 0, 1.12, dy=-120, rot=-1); q.cam(p(0, "passar", d=-.3), 0, 0, 1.0, d=1.0, dy=40, rot=.5)
# 1 o que é
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("LocalSend", t + .05, x - 160, y - 560, tam=110, cor=B, vel=20)
q.foto("logo", t + .25, x + 360, y - 520, 150)
q.imp("p_site.jpg", t + .35, x - 130, y - 200, 600, rot=-1.5, leg="site oficial, localsend.org", tl=28)
q.tag("celular ↔ PC", p(1, "celular"), x + 310, y - 260, tam=44, rot=4, ima="#d9321f")
q.tag("sem internet", p(1, "internet"), x - 260, y + 210, tam=62, rot=-2)
q.tag("sem criar conta", p(1, "conta"), x - 200, y + 360, tam=62, rot=2)
q.foto("cabo", p(1, "cabo", d=-.3), x + 300, y + 230, 380, rot=3)
q.car("SEM CABO", p(1, "cabo"), x + 280, y + 400, tam=70, rot=-7)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); q.cam(p(1, "internet", d=-.2), 0, 1, 1.0, dy=60, rot=-.5)
# 2 como funciona
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("pelo *Wi-Fi*\nda sua casa", t + .05, x, y - 560, tam=92, vel=30)
q.foto("roteador", t + .35, x - 220, y - 290, 440, rot=-2)
q.foto("cadeado", p(2, "criptografia", d=-.2), x + 330, y - 270, 260, rot=4)
q.tag("criptografia", p(2, "criptografia"), x + 300, y - 70, tam=48, ima="#d9321f")
q.txt("sem *servidor*\nno meio", p(2, "servidor", d=-.2), x - 230, y - 50, tam=62, vel=30)
q.imp("p_blog.jpg", p(2, "servidor", d=.3), x, y + 300, 760, rot=-1, leg="Blog do Edivaldo, 06/07/2026", tl=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); q.cam(p(2, "servidor", d=-.1), 0, 2, 1.0, dy=60, rot=.5)
# 3 plataformas
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("roda em *tudo*", t + .05, x, y - 560, tam=104, vel=30)
for k, (w, s) in enumerate((("windows", "Windows"), ("mac", "Mac"), ("linux", "Linux"), ("android", "Android"), ("iphone", "iPhone"))):
    q.tag(s, p(3, w, d=-.1) if k else t + .35, x + (-260, 250, -230, 240, 0)[k], y + (-330, -220, -60, 60, 240)[k], tam=88, rot=(-1) ** k * 3, ima="#d9321f" if k == 4 else "#33353b")
q.foto("logo", p(3, "iphone"), x, y + 470, 160)
q.cam(t, 1, 2, 1.0, dy=-60, rot=.5); q.cam(p(3, "android", d=-.1), 1, 2, 1.0, dy=60, rot=-.5)
# 4 grátis + estrelas
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*de graça*", t + .05, x - 150, y - 560, tam=110, vel=24)
q.imp("p_faq.jpg", t + .35, x - 60, y - 220, 660, rot=-1.5, leg="FAQ do site oficial", tl=28)
q.gif("106_robo_danca_cao_e_robo_dancando", p(4, "anúncio"), x + 360, y - 470, 260)
q.tag("código aberto", p(4, "código"), x - 260, y - 30, tam=60, rot=-2)
q.num(101, p(4, "101", d=-.3), x - 120, y + 200, suf=" mil", tam=150, cor=R, d=.3)
q.txt("estrelas no GitHub", p(4, "estrelas"), x - 120, y + 340, tam=58)
q.car("★", p(4, "estrelas"), x + 330, y + 210, tam=140, rot=8)
q.tag("GitHub, 02/12/2026", p(4, "estrelas"), x - 120, y + 560, tam=30)
q.cam(t, 1, 1, 1.0, dy=-80, rot=-.5); q.cam(p(4, "código", d=-.1), 1, 1, 1.0, dy=60, rot=.5)
# 5 como usa
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("2 toques\ne *pronto*", t + .05, x, y - 560, tam=96, vel=30)
q.imp("celular_pc.jpg", t + .3, x - 220, y - 10, 440, rot=-2, leg="foto: Rawpixel (CC BY)", tl=26)
q.tag("1. abre nos dois", p(5, "abre"), x + 260, y - 250, tam=46, rot=3)
q.tag("2. toca no nome", p(5, "toca"), x + 260, y - 150, tam=46, rot=-2, ima="#d9321f")
q.gif("188_rindo_rapaz_no_microfone", p(5, "pronto", d=-.2), x + 300, y + 60, 340)
q.car("PRONTO", p(5, "pronto"), x + 40, y + 440, tam=120, rot=-6)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "toca", d=-.1), 1, 0, 1.0, dy=60, rot=-.5)
# 6 revelação + CTA
q.revela(q.ini[6] - .1, "*sem internet*\nsem cabo", tam=200)
q.salvar(cta=p(6, "segue", d=-.1))

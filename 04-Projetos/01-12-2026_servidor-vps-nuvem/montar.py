# Padrão 01 (Quadro). Rode da raiz: python 04-Projetos/01-12-2026_servidor-vps-nuvem/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A); p = q.p
R, G, B = "vermelho", "grafite", "azul"
def box(t, x, y, w, h, **k): q.add("caixa", t, x - w / 2, y - h / 2, w=w, h=h, **k)

# 0 gancho
x, y = q.cel(0, 0); t = 0
q.txt("a *CAMA* que\ncaiu da nuvem", -2, x, y - 560, tam=110)
q.imp("p_cama.jpg", -1, x - 255, y - 65, 440, rot=-3, leg="a cama (ilustrativa)", tl=40)
q.imp("p_nuvem.jpg", -.5, x + 255, y - 65, 420, rot=3, leg="a nuvem", tl=42)
q.car("CAIU", p(0, "caiu", d=-.1), x + 255, y - 80, tam=110, rot=-10)
q.imp("p_pes.jpg", p(0, "teve", d=-.1), x - 255, y + 365, 420, rot=2, leg="3h da manhã", tl=42)
q.gif("024_reacao_olhar_vazio_camera", p(0, "conseguiu", d=-.2), x + 265, y + 320, 400, base="sem sono")
q.tag("queda da AWS · 20/10/2025", p(0, "teve"), x + 265, y + 530, tam=28)
q.cam(0, 0, 0, 1.04, dy=-110, rot=-1); q.cam(p(0, "teve", d=-.3), 0, 0, 1.02, d=.9, dy=110, rot=.5)

# 1 a cama
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("*preocupação?*", t + .05, x, y - 560, tam=110, vel=32)
q.car("FOI A CAMA", p(1, "cama", d=-.15), x + 255, y - 320, tam=58, rot=-5)
q.imp("p_quarto.jpg", t + .35, x - 260, y - 165, 440, rot=-2, leg="quarto ilustrativo", tl=38)
q.txt("travada\nna *inclinação*", p(1, "travaram", d=-.2), x + 255, y - 190, tam=72, vel=28)
q.num(43, p(1, "esquentando", d=-.2), x - 250, y + 120, suf=" °C", tam=200, cor=R, d=.4)
q.tag("110 °F · relato de um cliente", p(1, "esquentando", d=.2), x - 250, y + 370, tam=30)
q.foto("ventilador", p(1, "Modelos"), x + 270, y + 200, 380)
q.txt("plano B", p(1, "dono", d=-.1), x + 270, y + 420, tam=72, cor=B, vel=24)
q.tag("PCWorld e BNN Bloomberg, 10/2025 · depois ganhou modo sem nuvem", p(1, "travaram"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.03, dy=-130, rot=.5); q.cam(p(1, "travaram", d=.1), 0, 1, 1.02, dy=100, rot=-.5)

# 2 servidor
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("*SERVIDOR*", t + .05, x, y - 560, tam=125, vel=26)
q.imp("p_cabos.jpg", t + .35, x - 265, y - 95, 360, rot=-2, leg="o servidor", tl=42)
q.imp("p_pes.jpg", t + .7, x + 265, y - 250, 320, rot=3, leg="a cama", tl=40)
q.lin(p(2, "dependia", d=-.1), [[x + 250, y - 40], [x + 130, y + 10], [x - 30, y - 20]], cor=R, lw=12, seta=True, d=.45)
q.txt("“posso\nesfriar?”", p(2, "computador", d=-.2), x + 280, y + 10, tam=80, vel=28)
q.txt("atende *os outros*", p(2, "atendendo", d=-.1), x, y + 200, tam=92, vel=30)
q.num(24, p(2, "24", d=-.15), x - 330, y + 350, suf="h", tam=180, cor=R, d=.3)
q.add("cartao", p(2, "sem", d=-.15), x + 235, y + 460, w=500, pad=26, tam=50, titulo="holerite", ct=R, rot=2, linhas=["hora extra: 0", "café: energia"])
q.cam(t, 0, 2, 1.03, dy=-130, rot=-.4); q.cam(p(2, "atendendo", d=-.2), 0, 2, 1.02, dy=110, rot=.4)

# 3 PC
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("*PC* atende você", t + .05, x, y - 560, tam=110, vel=30)
q.imp("p_pc.jpg", t + .35, x - 245, y - 190, 480, rot=-2, leg="o seu", tl=42)
q.balao("um usuário:\nvocê", p(3, "você", d=-.2), x + 285, y - 250, tam=66, rabo="20%")
q.txt("servidor?", p(3, "servidor", d=-.1), x + 260, y - 70, tam=84, cor=B, vel=26)
q.imp("p_robo.jpg", p(3, "tomada", d=-.35), x - 250, y + 290, 470, rot=2, leg="“me dá essa tomada?”", tl=40)
q.gif("201_confuso_homem_esfregando_o_rosto", p(3, "aspirador", d=-.5), x + 270, y + 270, 410, topo="o site caiu", base="por causa do tapete")
q.tag("dramatização", p(3, "tomada"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.03, d=.6, dy=-130, rot=.4); q.cam(p(3, "ninguém", d=-.2), 1, 2, 1.02, dy=100, rot=-.4)

# 4a VPS apartamento
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("*VPS* = apartamento", t + .05, x, y - 560, tam=100, vel=34)
q.imp("p_predio.jpg", t + .35, x - 245, y - 60, 480, rot=-2, leg="prédio dividido", tl=42)
q.foto("chave", p(4, "chave", d=-.2), x + 275, y + 30, 380)
q.txt("a chave\né *sua*", p(4, "chave"), x + 270, y - 330, tam=110, vel=26)
q.tag("VPS: servidor virtual privado", p(4, "apartamento"), x - 225, y + 385, tam=28)
q.txt("vizinhos no mesmo prédio", p(4, "dividido", d=-.1), x, y + 450, tam=68, cor=B, vel=36)
q.cam(t, 1, 1, 1.03, d=.6, dy=-100, rot=-.4); q.cam(p(4, "chave", d=-.3), 1, 1, 1.04, dy=40, rot=.4)
# 4b encanador
x, y = q.cel(1, 0); t1 = p(4, "se", d=-.3)
q.txt("o cano *estourou*", t1, x, y - 560, tam=108, vel=40)
q.imp("p_pia.jpg", t1 + .25, x - 250, y - 190, 460, rot=-2, leg="o seu servidor", tl=42)
q.imp("p_encanador.jpg", p(4, "encanador", d=-.3), x + 255, y - 170, 450, rot=2, leg="quem você queria", tl=40)
q.gif("227_trabalho_alien_na_obra", p(4, "você", d=-.35), x - 250, y + 310, 350, base="quem você tem")
q.car("VOCÊ!", p(4, "você", d=-.15), x + 255, y + 290, tam=96, rot=-5)
q.tag("há VPS gerenciada, com suporte incluso", p(4, "encanador"), x, y + 560, tam=28)
q.cam(t1, 1, 0, 1.03, d=.6, dy=-120, rot=.4); q.cam(p(4, "encanador", d=.1), 1, 0, 1.02, d=.7, dy=90, rot=-.4)

# 5a nuvem hotel
x, y = q.cel(2, 0); t = q.ini[5]
q.txt("*NUVEM* = hotel", t + .05, x, y - 560, tam=115, vel=30)
q.imp("p_quarto1.jpg", t + .35, x - 250, y - 200, 460, rot=-2, leg="usa", tl=44)
q.foto("hotel", p(5, "quarto", d=-.6), x + 265, y - 210, 360)
q.balao("mais um\nquarto!", p(5, "quarto", d=-.2), x + 270, y + 15, tam=72, rabo="50%")
q.add("cartao", p(5, "quarto", d=.15), x, y + 345, w=800, pad=30, tam=60, titulo="conta por consumo", ct=R, rot=-1, linhas=["usou 1 hora: paga 1", "usou 100: paga 100"])
q.tag("definição: Instituto de Padrões dos EUA (800-145) · conta ilustrativa", p(5, "consumo", d=-.3), x, y + 560, tam=26)
q.cam(t, 2, 0, 1.03, d=.6, dy=-130, rot=.4); q.cam(p(5, "quarto"), 2, 0, 1.02, dy=80, rot=-.4)
# 5b luz acesa
x, y = q.cel(2, 1); t1 = p(5, "Esqueceu", d=-.3)
q.txt("esqueceu a *luz*?", t1, x, y - 560, tam=108, vel=42)
q.imp("p_lampada.jpg", t1 + .25, x - 250, y - 180, 470, rot=-2, leg="acesa desde março", tl=40)
q.gif("182_surpresa_bichinho_amarelo_boquiaberto", p(5, "fatura", d=-.5), x + 270, y - 160, 420, base="abrindo a fatura")
q.add("cartao", p(5, "vai", d=-.3), x, y + 310, w=780, pad=30, tam=54, titulo="fatura", ct=R, rot=1, linhas=["quarto vazio: R$", "máquina à toa: R$"])
q.tag("dramatização", p(5, "fatura"), x, y + 540, tam=28)
q.cam(t1, 2, 1, 1.02, d=.5, dy=-90, rot=.4); q.cam(p(5, "vai", d=-.1), 2, 1, 1.02, d=.8, dy=70, rot=-.4)

# 6 pc dos outros
x, y = q.cel(2, 2); t = q.ini[6]
q.txt("“o PC de *outra pessoa*”", t + .05, x, y - 560, tam=76, vel=38)
q.imp("p_corredor.jpg", t + .35, x - 250, y - 190, 480, rot=-2, leg="“outra pessoa”", tl=42)
q.gif("110_engracado_menina_olhar_de_lado", p(6, "Quase", d=-.35), x + 270, y - 190, 410, base="quase.")
q.imp("p_predio2.jpg", p(6, "milhares", d=-.3), x - 250, y + 280, 470, rot=2, leg="casa de máquinas", tl=40)
q.imp("p_tecnico.jpg", p(6, "gente", d=-.3), x + 260, y + 280, 450, rot=-2, leg="gente cuidando", tl=40)
q.car("MILHARES", p(6, "milhares"), x - 250, y + 210, tam=72, rot=-6)
q.tag("fotos: centro do governo dos EUA e ESpanix (ilustrativas)", p(6, "cuidando", d=-.3), x, y + 562, tam=28)
q.cam(t, 2, 2, 1.03, d=.6, dy=-140, rot=-.4); q.cam(p(6, "milhares", d=-.3), 2, 2, 1.02, dy=100, rot=.4)

# 7a estudar / VPS
x, y = q.cel(3, 2); t = q.ini[7]
q.txt("qual usar?", t + .05, x, y - 560, tam=110, vel=26)
q.imp("p_site.jpg", t + .25, x - 250, y - 205, 460, rot=-2, leg="estudar", tl=44)
q.txt("seu *PC*", p(7, "PC", d=-.3), x + 265, y - 260, tam=150, vel=26)
q.add("cartao", p(7, "site", d=-.2), x - 245, y + 270, w=480, pad=28, tam=50, titulo="custo fixo", ct=B, rot=2, linhas=["site no ar", "robô rodando", "todo mês igual"])
q.txt("*VPS*", p(7, "VPS", d=-.25), x + 265, y + 160, tam=190, vel=22)
q.tag("sugestão nossa", p(7, "fixo"), x, y + 530, tam=32)
q.cam(t, 3, 2, 1.03, d=.6, dy=-130, rot=.4); q.cam(p(7, "site", d=-.2), 3, 2, 1.03, dy=80, rot=-.4)
# 7b nuvem
x, y = q.cel(3, 1); t1 = p(7, "acesso", d=-.35)
q.txt("acesso que *explode*", t1, x, y - 560, tam=98, vel=42)
q.imp("p_show.jpg", t1 + .25, x, y - 95, 660, rot=-1, leg="apareceu na TV", tl=44)
q.lin(p(7, "explode", d=-.25), [[x - 400, y + 420], [x - 100, y + 390], [x + 10, y + 235]], cor=R, lw=14, seta=True, d=.4)
q.txt("*NUVEM*", p(7, "nuvem", d=-.3), x + 240, y + 280, tam=150, vel=24)
q.cam(t1, 3, 1, 1.03, d=.5, dy=-80, rot=-.4); q.cam(p(7, "nuvem", d=-.4), 3, 1, 1.03, d=.7, dy=40, rot=.4)

# 8 botão
x, y = q.cel(3, 0); t = q.ini[8]
q.txt("e pra *dormir*…", t - .1, x, y - 560, tam=115, vel=46)
q.imp("p_gato.jpg", t + .1, x, y - 140, 520, rot=-2, leg="funciona sem internet", tl=44)
box(p(8, "botão", d=-.3), x, y + 260, 420, 240, lw=14, hach="#e0a39f", d=.3)
q.txt("*LIGA*", p(8, "botão", d=-.25), x, y + 190, tam=130, vel=20)
q.car("UM BOTÃO", p(8, "botão"), x, y + 470, tam=80, rot=-4)
q.cam(t - .15, 3, 0, 1.02, d=.5, dy=-40, rot=.4)

# 9 revelação + CTA
q.revela(q.ini[9] - .1, "a cama e a *NUVEM*", tam=210)
q.salvar(cta=p(9, "segue", d=-.1))

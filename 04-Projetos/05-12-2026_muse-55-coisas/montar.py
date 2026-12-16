# Padrão 01 fio contínuo, versão "fio fino" (vídeo 81, 05/12/2026): fio 6 px, nunca cruza, trocas de cena mais lentas.
# Layout limpo: cada cena = título + 2–3 itens + fonte, na ordem do caminho em S (o último item fica do lado da próxima cena).
#   python 04-Projetos/05-12-2026_muse-55-coisas/montar.py
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "..", "..", "00-Sistema", "01-Bin"))
from quadro import Quadro
q = Quadro(A, continuo=True, fio=6, calma=1.5, lento=1.3); p = q.p
R, B = "vermelho", "azul"
E = "earshot/"
def punch(tm, r, c, dy=0): q.cam(tm, r, c, 1.1, dy=dy, rot=-1, d=.3)  # câmera rápida no meio da cena (ritmo.py)

# 0 gancho: 55 coisas? fui conferir
x, y = q.cel(0, 0); t = 0
q.txt("chequei as *55 coisas*\ndo Muse", .05, x, y - 545, tam=82)
q.num(55, .15, x - 250, y - 190, tam=280, cor=B, d=.3); i_55 = q.u
q.som(0, E + "boom_grave.wav", .18, dur=.5); q.som(.35, E + "hit.wav", .12, dur=.5)
q.txt("o post viral\n*12,8 mil* curtidas", p(0, "post", d=-.1), x - 250, y + 260, tam=48)
q.car("CHECADO?", 1.9, x + 250, y - 190, tam=78, rot=-8)
q.gif("240_e_monoculo", 2.5, x + 250, y + 230, 280)
q.som(1.9, E + "hit.wav", .12, dur=.5)
q.tag("post no Instagram, 05/12/2026", 1.0, x, y + 560, tam=28)
# gancho (ritmo.py 1º render: energia 0–3 s 3,1 x média 4,8): 5 câmeras curtas que batem em cada item
q.cam(0, 0, 0, 1.35, dy=-300, rot=-2, d=.01); q.cam(.35, 0, 0, 1.2, dx=-180, dy=-200, rot=-1.2, d=.2)
q.cam(1.0, 0, 0, 1.25, dx=-200, dy=180, rot=1.2, d=.2); q.cam(1.85, 0, 0, 1.25, dx=200, dy=-150, rot=-1.2, d=.2)
q.cam(2.45, 0, 0, 1.2, dx=200, dy=200, rot=1, d=.2); q.cam(3.1, 0, 0, 1.0, dy=40, rot=.4, d=.4)

# 1 palavras repetidas: compara 8x, promoção 6x
x, y = q.cel(0, 1); t = q.ini[1]
q.txt("a mesma coisa\n*repetida*", t + .05, x, y - 545, tam=84)
q.num(8, p(1, "oito", d=-.2), x - 250, y - 250, suf="x", tam=200, cor=R, d=.3)
q.txt("“compara”", p(1, "oito", d=-.2), x - 250, y - 30, tam=50, fio=False)
q.som(p(1, "oito", d=-.2), E + "hit.wav", .12, dur=.5)
q.num(6, p(1, "seis", d=-.2), x + 250, y - 250, suf="x", tam=200, cor=B, d=.3)
q.txt("“promoção”", p(1, "seis", d=-.2), x + 250, y - 30, tam=50, fio=False)
q.gif("020_reacao_orelhas_de_coelho", p(1, "fantasia", d=-.3), x + 120, y + 300, 380, base="nova fantasia")
q.tag("contagem nossa no post", p(1, "compara"), x, y + 560, tam=28)
q.cam(t, 0, 1, 1.0, dy=-80, rot=.5); punch(p(1, "seis", d=-.1), 0, 1, -120); q.cam(p(1, "fantasia", d=-.4), 0, 1, 1.0, dy=80, rot=-.5)

# 2 o Muse é real
x, y = q.cel(0, 2); t = q.ini[2]
q.txt("o Muse é *real*", t + .05, x, y - 560, tam=96)
q.gif("238_e_robo", t + .35, x - 270, y - 260, 250)
q.txt("chegou\n*3/12*", p(2, "três", d=-.2), x + 230, y - 260, tam=78)
q.car("GRÁTIS", p(2, "graça", d=-.1), x - 220, y + 120, tam=96, rot=-8); i_gratis = q.u
q.txt("app · site · *WhatsApp*", p(2, "whatsapp", d=-.3), x + 60, y + 380, tam=60)
q.tag("Olhar Digital · Exame, 03/12/2026", p(2, "brasil"), x, y + 560, tam=28)
q.cam(t, 0, 2, 1.0, dy=-80, rot=-.5); punch(p(2, "graça", d=-.1), 0, 2, 60); q.cam(p(2, "whatsapp", d=-.4), 0, 2, 1.0, dy=90, rot=.5)

# 3 verdade 1: vigia o preço (Canaltech + Kindle)
x, y = q.cel(1, 2); t = q.ini[3]
q.txt("verdade:\nvigia o *preço*", t + .05, x, y - 545, tam=84)
q.recorte("p_canaltech.jpg", t + .35, x, y - 190, 600, rot=1.5)
q.txt("avisa quando\n*cai*", p(3, "cai", d=-.2), x + 250, y + 300, tam=58)
q.recorte("kindle.jpg", p(3, "testou", d=-.1), x - 260, y + 300, 300, rot=-3, ret=True)
q.som(p(3, "verdade", d=-.1), E + "sting.wav", .1, dur=.6)
q.tag("Canaltech · Meta BR, 03/12/2026", p(3, "preço"), x, y + 560, tam=28)
q.cam(t, 1, 2, 1.0, dy=-90, rot=.5); punch(p(3, "cai", d=-.1), 1, 2, 120); q.cam(p(3, "testou", d=-.3), 1, 2, 1.0, dy=90, rot=-.5)

# 4 verdade 2: viagem e mercado
x, y = q.cel(1, 1); t = q.ini[4]
q.txt("verdade:\n*viagem* e *mercado*", t + .05, x, y - 545, tam=80)
q.recorte("p_times.jpg", t + .35, x, y - 200, 580, rot=-1.5)
q.gif("237_e_aviao", p(4, "voo", d=-.1), x + 260, y + 130, 200)
q.txt("Decolar · *CVC*", p(4, "decolar", d=-.2), x + 240, y + 360, tam=52)
q.foto("mercado", p(4, "mercado", d=-.2), x - 260, y + 260, 320, rot=2)
q.tag("Times Brasil · Meta BR, 03/12/2026", p(4, "pacote"), x, y + 560, tam=28)
q.cam(t, 1, 1, 1.0, dy=-90, rot=-.5); punch(p(4, "decolar", d=-.1), 1, 1, 120); q.cam(p(4, "mercado", d=-.4), 1, 1, 1.0, dy=90, rot=.5)

# 5 verdade 3: faz, mas pede o ok
x, y = q.cel(1, 0); t = q.ini[5]
q.txt("verdade:\nfaz, mas *pede ok*", t + .05, x, y - 545, tam=80)
q.conversa("Muse", [("ele", "Achei por R$ 89. Compro?", t + .35), ("eu", "Pode comprar!", p(5, "depois", d=-.1))], t + .35, x, y - 140, 580)
q.car("SÓ COM SEU OK", p(5, "só", d=-.05), x, y + 340, tam=72, rot=-6)
q.tag("Olhar Digital · Meta BR, 03/12/2026", p(5, "manda"), x, y + 560, tam=28)
q.cam(t, 1, 0, 1.0, dy=-80, rot=.5); q.cam(p(5, "só", d=-.3), 1, 0, 1.0, dy=110, rot=-.5)

# 6 agora o exagero: quem não te segue de volta
x, y = q.cel(2, 0); t = q.ini[6]
q.txt("agora o *exagero*", t + .05, x, y - 560, tam=100)
q.som(t, E + "swell.wav", .12, dur=1.0)
q.txt("“lista de quem não\nte segue de volta”", p(6, "lista", d=-.2), x, y - 340, tam=54)
q.recorte("celular.jpg", p(6, "segue", d=-.1), x - 250, y + 60, 330, rot=-2, ret=True)
q.gif("023_reacao_piscada_fundo_verde", p(6, "relato", d=-.1), x + 260, y + 60, 300, base="só nos EUA")
q.car("NADA OFICIAL", p(6, "oficial", d=-.1), x, y + 390, tam=72, rot=-6); i_nada = q.u
q.tag("WIRED via cut.pro, 20/11/2026 (EUA)", p(6, "lista"), x, y + 560, tam=28)
q.cam(t, 2, 0, 1.0, dy=-90, rot=-.5); punch(p(6, "relato", d=-.1), 2, 0, 0); q.cam(p(6, "oficial", d=-.4), 2, 0, 1.0, dy=110, rot=.5)

# 7 resumir o direct? não achei
x, y = q.cel(2, 1); t = q.ini[7]
q.txt("resumir o *direct*?", t + .05, x, y - 560, tam=94)
q.gif("031_reacao_rapaz_neon_parado", t + .35, x - 240, y - 220, 330, base="procurando...")
q.txt("e escrever\nas *respostas*?", p(7, "escrever", d=-.2), x + 250, y - 220, tam=56)
q.car("SEM FONTE", p(7, "nenhum", d=-.2), x + 40, y + 230, tam=100, rot=-8); i_sem = q.u
q.tag("nossas buscas, 05/12/2026", p(7, "achei"), x, y + 560, tam=28)
q.cam(t, 2, 1, 1.0, dy=-80, rot=.5); q.cam(p(7, "nenhum", d=-.4), 2, 1, 1.08, dy=120, rot=-.8)

# 8 remédio e exame? também não
x, y = q.cel(2, 2); t = q.ini[8]
q.txt("lembrar *remédio*?", t + .05, x, y - 560, tam=96)
q.foto("remedios", t + .35, x - 250, y - 250, 320, rot=-2)
q.txt("guardar\n*exame*?", p(8, "exame", d=-.2), x + 250, y - 250, tam=62)
q.car("TAMBÉM NÃO", p(8, "também", d=-.1), x + 180, y + 70, tam=72, rot=6)
q.txt("Drogasil e Raia:\nsó pra *achar* o remédio", p(8, "drogasil", d=-.2), x, y + 360, tam=50)
q.tag("Tecnoblog, 03/12/2026 (parceiros)", p(8, "raia"), x, y + 560, tam=28)
q.cam(t, 2, 2, 1.0, dy=-90, rot=-.5); punch(p(8, "também", d=-.1), 2, 2, 0); q.cam(p(8, "drogasil", d=-.3), 2, 2, 1.0, dy=110, rot=.5)

# 9 provador e investimento? nenhuma fonte
x, y = q.cel(3, 2); t = q.ini[9]
q.txt("provador?\n*investimento*?", t + .05, x, y - 545, tam=84)
q.recorte("arara.jpg", t + .35, x - 250, y - 200, 330, rot=2, ret=True)
q.gif("239_e_dinheiro", p(9, "investimento", d=-.1), x + 260, y - 250, 220)
q.car("NENHUMA FONTE", p(9, "nenhuma", d=-.1), x + 160, y + 40, tam=64, rot=-6)
q.txt("acha look\nna *Renner*", p(9, "look", d=-.2), x + 250, y + 310, tam=54)
q.gif("100_robo_tombo_atlas_parkour", p(9, "personal", d=-.3), x - 250, y + 330, 300, base="seu personal")
q.tag("Tecnoblog, 03/12/2026 · nossas buscas", p(9, "fonte"), x, y + 560, tam=28)
q.cam(t, 3, 2, 1.0, dy=-90, rot=.5); punch(p(9, "nenhuma", d=-.1), 3, 2, 0); q.cam(p(9, "look", d=-.3), 3, 2, 1.0, dy=110, rot=-.5)

# 10 o que o post esqueceu: conversas treinam a IA
x, y = q.cel(3, 1); t = q.ini[10]
q.txt("o que o post\n*esqueceu*", t + .05, x, y - 545, tam=84)
q.gif("057_robo_filme_robo_nas_sombras", t + .35, x + 230, y - 210, 340, base="aprendendo com você")
q.txt("por\n*padrão*", p(10, "padrão", d=-.2), x - 280, y - 210, tam=72)
q.txt("suas conversas\n*treinam* a IA", p(10, "treinam", d=-.2), x, y + 120, tam=60); i_treino = q.u
q.txt("dá pra *desligar*", p(10, "desligar", d=-.2), x + 170, y + 360, tam=58)
q.gif("241_e_cadeado", p(10, "desligar", d=.0), x - 330, y + 360, 200)
q.som(p(10, "esqueceu", d=-.1), E + "hit.wav", .1, dur=.5)
q.tag("Tecnoblog · Malwarebytes", p(10, "padrão"), x, y + 560, tam=28)
q.cam(t, 3, 1, 1.0, dy=-90, rot=-.5); punch(p(10, "treinam", d=-.1), 3, 1, 100); q.cam(p(10, "desligar", d=-.4), 3, 1, 1.0, dy=110, rot=.5)

# 11 placar + 12 resumindo (mesma célula: placar em cima, resumo embaixo)
x, y = q.cel(3, 0); t = q.ini[11]
q.txt("*placar*: 12 checadas", t + .05, x, y - 560, tam=88)
q.num(5, p(11, "cinco", d=-.2), x - 340, y - 330, tam=170, cor=B, d=.3); i_5 = q.u
q.txt("com prova", p(11, "cinco", d=-.2), x - 340, y - 140, tam=40, fio=False)
q.num(3, p(11, "três", d=-.2), x, y - 330, tam=170, d=.3)
q.txt("meia-verdade", p(11, "três", d=-.2), x, y - 140, tam=40, fio=False)
q.num(4, p(11, "quatro", d=-.2), x + 340, y - 330, tam=170, cor=R, d=.3)
q.txt("sem fonte", p(11, "quatro", d=-.2), x + 340, y - 140, tam=40, fio=False)
q.som(p(11, "quatro", d=-.2), E + "hit.wav", .12, dur=.5)
t2 = q.ini[12]
q.txt("útil, mas *não é*\nbabá · médico · consultor", t2 + .1, x, y + 60, tam=54)
q.resgate("CONFERE", p(12, "confere", d=-.1), x, y + 340, tam=92)
q.tag("PESQUISA: 12 itens, fontes BR, 05/12/2026", p(11, "chequei"), x, y + 560, tam=28)
q.cam(t, 3, 0, 1.0, dy=-150, rot=.5); punch(p(11, "três", d=-.1), 3, 0, -200)
q.cam(t2, 3, 0, 1.0, dy=120, rot=-.5); punch(p(12, "babá", d=-.1), 3, 0, 160)

# revelação: o quadro fecha, o fio acende; extras ligam o que conversa
q.ligar(i_55, i_5); q.ligar(i_gratis, i_treino); q.ligar(i_nada, i_sem)
q.revela(p(12, "antes", d=.2), "chequei: *5 de 12*", tam=200)
q.som(p(12, "antes", d=.2), E + "sting.wav", .16, dur=.8)
q.C.sort(key=lambda c: c["t"])
q.salvar(cta=p(13, "segue", d=-.1))

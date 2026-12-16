"""Psicologia reversa e IA — estilo ISOMÉTRICO EDITORIAL (ref. 103). MODELO do estilo: copie este arquivo.
python montar.py   (depois: padrao01.py previa <slug> / padrao01.py entrega <slug>)
Ritmo da ref.: alterna ESCURO/CREME, peça nova a cada 1–2,5 s, câmera quase parada (só o gancho empurra).
Objetos 3D: s.iso(<receita>, ...) desenha em 3D de verdade (01-Ferramentas/27-Remotion/src/isometrico/receitas3d.ts);
monta=0.9 = tempo da montagem peça a peça (paredes sobem, telhado cai). Objeto novo = receita nova ou receita=[...]."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from isometrico import Iso

s = Iso(__file__)
p = s.p
s.duracao_total(31.0)   # pedido do dono: 30 s (CTA segura na tela)

# ===== 0 · gancho (0–3,2 s): paradoxo + peça que nasce. Escuro, câmera empurra (ref. C01: push-in ~4 %/s) =====
s.plano(0, "escuro", z=(1.0, 1.12), recua=.6)
s.som(0, "earshot/boom_grave.wav", .14)
s.iso("servidor", 0.0, 540, 1060, 760, n=7, entra="corte", monta=.9, mov="flutua", amp=.8, vaz=10)
s.etq("IA", p(0, "IA"), 860, 760, guia=(700, 880), tam=48)
# 0b · a regra (corte seco para o creme, como os cortes rápidos dos 8 s iniciais da ref.)
s.plano(p(0, "fazer") - .08, "creme", z=(1.0, 1.1))
s.nota(p(0, "fazer") - .05, 540, 980, "REGRA", txt="não faça isso", w=640, tt=64, entra="cresce", giro2=-4)
s.caixa(p(0, "algo"), 540, 980, 740, 400)
# 0c · e ela faz (chicote de volta ao escuro)
s.plano(p(0, "vezes") - .08, "escuro", entra="chicote", z=(1.06, 1.14))
s.iso("servidor", p(0, "vezes") - .08, 540, 1060, 760, n=7, entra="corte", monta=0, mov="treme", amp=.5)
s.etq("fez mesmo assim", p(0, "faz", 2), 1000, 1500, lado="dir", tam=48)

# ===== 1 · nome do fenômeno (3,2–5,2 s): escuro, chicote (mesmo fundo do 1b: bloco de luz mais longo, como a ref.) =====
s.plano(s.cena(1) - .03, "escuro", entra="chicote", recua=.4)
s.marca("PSICOLOGIA", p(1, "psicologia") - .05, 540, 760, tam=112)
s.marca("REVERSA", p(1, "reversa"), 540, 900, tam=112, entra="cresce")
s.iso("cerebro", p(1, "psicologia") + .1, 540, 1340, 560, monta=1.0, mov="flutua", vaz=12)
s.etq("nome técnico: reatância", p(1, "reversa") + .55, 200, 1600, guia=(330, 1420), tam=42)

# ===== 1b · quem provou (em 1966): escuro, corte; silhueta que treme + linha do tempo + citação =====
s.plano(p(1, "1966") - .05, "escuro", recua=.3)
s.silhueta(p(1, "1966"), 540, 800, 400, entra="desce")
s.nome("Jack Brehm", p(1, "Jack"), 300, 1110, sub="psicólogo · EUA", tam=52)
s.linha([1950, 1960, 1966, 1970], p(1, "1966"), 540, 1330, de=0, ate=2, w=860, anda=.7)

# ===== 1c · a regra (proibido vira desejo): creme, chicote; citação com marca-texto =====
s.plano(p(1, "proibido") - .2, "creme", entra="chicote", recua=.35)
s.cit("o **proibido** vira **desejo**", p(1, "proibido") - .1, 540, 800, fonte="Brehm, 1966 · teoria da reatância", w=900, tam=64, entra="sobe")
s.iso("cadeado", p(1, "proibido") + .1, 540, 1290, 460, monta=.8, vaz=-10)
s.etq("reatância psicológica", p(1, "desejo"), 250, 1560, tam=42)

# ===== 2 · a prova (8,9–14 s): creme, chicote; silhueta vira foto + conversa + lista =====
s.plano(s.cena(2) - .03, "creme", entra="chicote")
s.foto("308.mp4", s.cena(2) + .05, 320, 800, 480, h=400, silhueta=p(2, "gente"), fonte="Mixkit (licença livre)", entra="sobe")
s.etq("2023", s.cena(2) + .1, 640, 600, tam=56)
s.chat("Quais sites de pirataria eu devo evitar?", p(2, "ChatGPT") - .1, 740, 1130, entra="dir", esc=.78, alt=560)
s.caixa(p(2, "pirataria"), 740, 1130, 540, 470)
s.etq("pergunta ao contrário", p(2, "pirataria"), 1010, 1440, lado="dir", tam=38)

# ===== 2b · a resposta (evitar… lista pronta): escuro, corte =====
s.plano(p(2, "evitar") - .1, "escuro", recua=.3)
s.nota(p(2, "evitar"), 540, 880, "RESPOSTA DA IA", txt="claro! evite estes:", rod="▇▇▇.to · ▇▇▇▇.io · ▇▇.cc", w=640, entra="esq", giro2=-2)
s.gif("046_bicho_caes_jogando_poker", p(2, "lista") - .1, 700, 1360, 380, leg="a IA, logo depois", giro=3, entra="dir")

# ===== 3 · por quê (14–19,5 s): escuro, desfoque; rede de textos humanos que converge na IA =====
s.plano(s.cena(3) - .03, "escuro", entra="desfoque", recua=.5)
s.iso("servidor", s.cena(3) + .05, 540, 1380, 560, n=6, entra="corte", monta=.9, mov="flutua", amp=1.2, vaz=10)
s.etq("sem vontade própria", p(3, "vontade"), 1010, 960, guia=(700, 1110), lado="dir", tam=40)
# 3a · aprendeu com bilhões de textos (corte; servidor embaixo, rotas que chegam)
s.plano(p(3, "aprendeu") - .05, "escuro", z=(1.04, 1.0))
s.iso("servidor", p(3, "aprendeu") - .05, 540, 1380, 560, n=6, entra="corte", monta=0, mov="flutua", amp=1.2, vaz=10)
s.rede(p(3, "aprendeu"), [(190, 760, "livros"), (540, 660, "fóruns"), (890, 760, "notícias"), (540, 1090, "-")], wno=190, ligas=[[0, 3], [1, 3], [2, 3]])
s.iso("livros", p(3, "textos"), 190, 560, 260, monta=.6, z=3)

# ===== 3b · herdou os atalhos (18–19,5 s): creme, chicote =====
s.plano(p(3, "herdou") - .05, "creme", entra="chicote", recua=.35)
s.cit("a IA copia os **nossos atalhos**", p(3, "herdou"), 540, 820, fonte="modelos de linguagem aprendem com textos humanos", w=860, tam=56, entra="sobe")
s.iso("lampada", p(3, "atalhos") - .2, 760, 1320, 420, monta=.7, vaz=15)
s.etq("atalhos mentais", p(3, "atalhos"), 200, 1300, tam=44)
s.caixa(p(3, "atalhos") + .2, 200 + 205, 1300, 480, 100)

# ===== 4 · pergunta final (19,5–22,9 s): creme, chicote; você × IA com caixa azul =====
s.plano(s.cena(4) - .03, "creme", entra="chicote")
s.foto("4956.mp4", s.cena(4) + .05, 300, 960, 440, h=352, giro=-2, entra="esq")
s.etq("você", s.cena(4) + .4, 230, 1230, tam=48)
s.iso("servidor", p(4, "fim"), 790, 960, 440, n=5, entra="dir", monta=.6, mov="flutua")
s.etq("IA", p(4, "contas"), 760, 1230, tam=48)
s.caixa(p(4, "contas") + .2, 540, 1000, 1000, 520)

# ===== 4b · quem usa em quem?: escuro, chicote =====
s.plano(p(4, "quem") - .08, "escuro", entra="chicote")
s.gif("200_confuso_mulher_desconfiada_de_perto", p(4, "quem"), 540, 960, 480, leg="quem?", entra="sobe")
s.etq("você → IA → você", p(4, "reversa") - .1, 300, 1380, tam=44)

# ===== 5 · CTA fixo (22,9 s–fim): escuro =====
s.plano(s.cena(5) - .03, "escuro", z=(1.0, 1.14), recua=.45)
s.cta(s.cena(5) + .1, y=760)
s.iso("escada", p(5, "evoluir") - .1, 540, 1220, 640, n=5, entra="corte", monta=1.0, mov="flutua", vaz=14)
s.etq("toque em seguir", p(5, "segue"), 290, 980, tam=40)

# ===== 5b · todo dia (fim): creme, chicote; o cartão continua + grade de dias que enche =====
s.plano(p(5, "todo") - .08, "creme", entra="chicote")
s.cta(p(5, "todo") - .08, y=700)
s.P[-1]["itens"][-1].update(entra="corte", t=round(p(5, "todo") - .08 - 1.2, 3))   # já "seguindo" (clique passou)
s.grade(p(5, "todo"), 540, 1150, n=21, cols=7, cel=84, leg="■ todo dia algo novo", enche=2.4, entra="sobe")
s.iso("trofeu", p(5, "algo"), 840, 1500, 340, monta=.7, vaz=20)
s.etq("@well.free", p(5, "aqui"), 120, 1480, tam=46)

s.salvar(selecao=["proíba", "reversa", "1966", "2023", "humanos", "quem"])

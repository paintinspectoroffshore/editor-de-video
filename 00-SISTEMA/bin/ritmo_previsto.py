"""Ritmo previsto ANTES do render, com a MESMA regra do ritmo.py (07/12/2026).

O ritmo.py mede energia (diferença entre quadros) por segundo e acusa "trecho morto" quando >= 2 s seguidos
ficam abaixo de 25% da média do vídeo. O previsto antigo só contava eventos e errava (vídeo 91: disse ok, o
render achou 3 trechos mortos e custou 1 render a mais). Aqui a energia é estimada de roteiro.json:
câmera mexe a tela toda (cresce com a velocidade), item mexe só a área dele na tela enquanto entra.
Uso solto: python ritmo_previsto.py <pasta_do_projeto>
"""
import json, math, sys

FPS = 10                      # resolução da conta (0,1 s); o ritmo.py agrega por segundo
TELA = 1080 * 1920
TINTA = {"foto": 1.0, "impresso": 1.0, "recorte": 1.0, "gif": .9, "clipe": 1.0, "fala": 1.0, "cartao": 1.0,
         "conversa": .5, "balao": .45, "carimbo": 1.0, "texto": .22, "numero": .3, "resgate": .45, "etiqueta": .15}
K_CAM, K_ITEM = 7.0, 210.0    # calibrado nos vídeos 91 (v1: 6–8/18–20/26–29 s mortos; v2: nenhum) e 89 (nenhum)


def _area(i):
    """área (px do quadro) que o item ocupa e quanto dela é tinta"""
    tp = i["tipo"]
    if tp in ("foto", "impresso", "recorte", "gif", "clipe", "fala"):
        w = i.get("w", 300); return w * w / max(i.get("prop", 1.3), .3)
    if tp in ("texto", "carimbo", "etiqueta", "numero", "resgate"):
        txt = str(i.get("txt", i.get("valor", "")))
        ls = txt.split("\n"); tam = i.get("tam", 60)
        a = max(len(l) for l in ls) * .55 * tam * len(ls) * tam * 1.15
        return a * 3 if tp == "carimbo" else a  # carimbo cai de 2x com moldura: mexe ~3x a área do texto (vídeo 91, 29 s)
    if tp == "cartao": return i.get("w", 400) * (i.get("tam", 32) * 1.5 * (len(i.get("linhas", [])) + 1.5) + 2 * i.get("pad", 24))
    if tp == "conversa": return i.get("w", 560) * (150 + 105 * len(i.get("msgs", [])))
    if tp == "balao": return 330 * 150
    pts = i.get("pts")
    if pts and len(pts) > 1:  # linha/seta: comprimento × espessura (inclui ponta)
        L = sum(math.dist(pts[k], pts[k + 1]) for k in range(len(pts) - 1)); return (L + 60) * i.get("lw", 6) * 1.6
    if tp == "elipse": return 2 * math.pi * math.sqrt((i.get("rx", 100) ** 2 + i.get("ry", 60) ** 2) / 2) * i.get("lw", 6) * 1.6
    if tp == "cota": return (abs(i.get("x2", i["x"]) - i["x"]) + abs(i.get("y2", i["y"]) - i["y"]) + 60) * 4 * 1.6
    if tp == "xis": return 2.8 * i.get("s", 120) * 10 * 1.6
    if tp == "caixa": return 2 * (i.get("w", 100) + i.get("h", 100)) * i.get("lw", 5) * 1.6
    if tp == "traco": return i.get("w", 300) ** 2 * .12
    return 0


def energia(r):
    """energia estimada por segundo (lista), como o ritmo.py veria"""
    fim = sum(c["duracao"] for c in r["cenas"]) + r.get("respiroFinal", 0)
    n = int(fim * FPS) + 2; e = [0.0] * n
    def soma(a, b, v):
        for k in range(max(0, int(a * FPS)), min(n, max(int(a * FPS) + 1, int(b * FPS)))): e[k] += v
    cams = sorted(r.get("camera", []), key=lambda c: c["t"]); z_em = lambda t: next((c["z"] for c in reversed(cams) if c["t"] <= t), 1.0)
    ant = None
    for c in cams:
        if ant:
            px = math.hypot(c["x"] - ant["x"], c["y"] - ant["y"]) * c["z"] + abs(c["z"] - ant["z"]) * 900 + abs(c.get("r", 0) - ant.get("r", 0)) * 25
            d = max(c["d"], .1); vel = px / (d * 30)  # px por quadro
            soma(c["t"], c["t"] + d, K_CAM * min(vel, 40) ** .6)
        ant = c
    for i in r["itens"]:
        tp = i["tipo"]
        if tp in ("trilho", "fio"): continue
        a = _area(i) * z_em(i["t"]) ** 2
        de = i.get("d", .45) if tp in ("linha", "elipse", "cota", "caixa", "xis", "traco") else .45
        if tp in ("fala", "clipe"): de = i.get("dur", i.get("fim", i["t"] + 3) - i["t"])
        soma(i["t"], i["t"] + de, K_ITEM * min(1, a / TELA) * TINTA.get(tp, .6) / max(de, .15) * .45)
        if tp == "carimbo":  # a batida do carimbo treme a tela (vídeo 91: 29 s não ficou morto por causa dele)
            soma(i["t"], i["t"] + .3, K_CAM * 4)
        if tp == "gif":  # gif anima enquanto está na tela (pouco)
            soma(i["t"], i["t"] + 5, K_ITEM * min(1, a / TELA) * .25)
    if r.get("capa_ms"):  # revela: zoom para o quadro todo + fio acendendo (~3 s fortes), depois o card do CTA
        tr = r["capa_ms"] / 1000 - 3.2
        soma(tr, tr + 3, K_CAM * 7); soma(tr + 3, fim, K_CAM * 3)
    seg = [sum(e[k:k + FPS]) / FPS for k in range(0, n - FPS + 1, FPS)]
    piso = .12 * sum(seg) / max(len(seg), 1)  # legenda palavra a palavra + textura: a tela real nunca zera (vídeos 89 e 91)
    return [v + piso for v in seg]


def mortos(seg):
    """mesma regra do ritmo.py: >= 2 s seguidos abaixo de 25% da média, fora dos 3 s iniciais e 2 s finais"""
    if not seg: return []
    media = sum(seg) / len(seg); baixo = [v < media * .25 for v in seg]; out, i = [], 3
    while i < len(seg) - 2:
        j = i
        while j < len(seg) - 2 and baixo[j]: j += 1
        if j - i >= 2: out.append(f"{i}–{j} s")
        i = max(j, i + 1)
    return out


if __name__ == "__main__":
    r = json.load(open(sys.argv[1].rstrip("/\\") + "/roteiro.json", encoding="utf8"))
    s = energia(r); m = mortos(s)
    print("  energia prevista/s:", " ".join(f"{v:.0f}" for v in s))
    print("  ritmo previsto:", "mortos " + ", ".join(m) if m else "ok")

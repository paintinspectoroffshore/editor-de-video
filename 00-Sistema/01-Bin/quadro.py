"""Base do padrão 01 (estilo Quadro): âncoras por palavra, itens e câmera. Exemplo: 04-Projetos/29-11-2026_simulacao/montar.py"""
import sys as _sys, pathlib as _pl; _sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))  # funciona com python -I
import json
import os
import re
import unicodedata
from PIL import Image

W, H = 3300, 5060
X = [590, 1650, 2710]


def _n(s):
    return re.sub(r"[^a-z0-9%]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


FORTES = ("foto", "impresso", "gif", "recorte", "resgate", "numero", "carimbo", "conversa", "cartao", "barras")
NOS = ("foto", "impresso", "gif", "recorte", "resgate", "texto", "numero", "carimbo", "balao", "cartao", "conversa", "fala", "clipe", "barras", "marca")


class Quadro:
    def __init__(s, proj, neural=False, continuo=False, fio=10, calma=1.3, lento=1.2, ramos=False, gy=80, temas=False, incl=0, pont=False, ponte=0, fina=False, chega_seta=True):
        """neural=True: cada imagem/meme/texto nasce ligada por um fio fino ao seu contexto (ctx=índice; padrão: âncora da célula,
        e a âncora liga na célula anterior). Na `revela`, ligações cruzadas + pulsos + contorno de cérebro (variante "Rede neural")."""
        s.proj, s.neural, s.continuo, s.t_rev = proj, neural, continuo, None
        s.extras = []  # continuo: ligações extras (q.ligar) desenhadas na revelação
        s.temas = temas  # temas: fio FINO só entre itens marcados tema=True (padrão 01 clássico + fio de temas, 06/12/2026)
        s.ramos, s.gy = ramos, gy  # ramos: espinha grossa imagem→imagem (câmera segue) + ramos finos para o contexto (06/12/2026)
        s.fio_lw, s.calma, s.lento = fio, calma, lento  # fio: espessura do fio contínuo (px) · calma: câmeras mais lentas · lento: entradas mais lentas (vídeo 81, 05/12/2026: fio=6, calma=1.6)
        s.F = os.path.join(proj, "assets", "fotos")
        s.I, s.S, s.C, s.fios = [], [], [], []
        s.chega_seta = chega_seta  # 09/12/2026: com fina=True, a linha de caneta viaja ~1-1,5 s e ao chegar desenha a ponta de seta curva (PADRÃO desde 09/12/2026; chega_seta=False = seta fina antiga; só vale com fina=True)
        s.ponte, s.fina = ponte, fina  # 09/12/2026 (vídeo blockchain): ponte = câmera abre entre cenas e mostra a atual + a que surge; fina = fio de temas vira seta fina de caneta
        s.incl, s.pont = incl, pont  # pont: fio pontilhado azul (ref. 70) · incl: quadro deitado em perspectiva 3D (graus) nas cenas; a revela volta a 0 (fusão 01 + ref. 70, 06/12/2026)
        s.r = json.load(open(os.path.join(proj, "roteiro.json"), encoding="utf8"))
        ws = json.load(open(os.path.join(proj, "audio", "narracao.words.json"), encoding="utf8"))
        s.ini, t, s.ws, s.faltam = [], 0, [], []
        for c in s.r["cenas"]:
            s.ini.append(t)
            s.ws.append([w for w in ws if t - .03 <= w["start"] < t + c["duracao"] - .03])
            t += c["duracao"]

    def p(s, cena, palavra, n=1, d=0):
        """tempo em que a n-ésima `palavra` é falada na cena"""
        a = [w["start"] for w in s.ws[cena] if _n(w["word"]) == _n(palavra)]
        if len(a) < n:  # 07/12/2026: junta TODAS as âncoras erradas e para só no salvar (antes: 1 erro por rodada)
            s.faltam.append(f"cena {cena}: '{palavra}'" + (f" (n={n})" if n > 1 else "") + " → fala tem: " + " ".join(_n(w["word"]) for w in s.ws[cena]))
            return round(s.ini[cena] + .5 + d, 3)
        return round(a[n - 1] + d, 3)

    def cel(s, r, c): return X[c], 992 + r * 1145
    def add(s, tipo, t, x, y, /, **k):
        ctx = k.pop("ctx", None)
        s.I.append(dict(tipo=tipo, t=t, x=x, y=y, **k))
        i = len(s.I) - 1
        if s.neural and tipo in NOS and not k.get("solto"):
            s._ligar(i, ctx)
        return i

    def _ponta(s, i, j):
        """onde o fio encosta no item i indo para o item j: na borda da caixa (não atravessa o item)"""
        ci, cj = s._caixa(s.I[i]), s._caixa(s.I[j])
        if not ci: return (s.I[i]["x"], s.I[i]["y"])
        cx, cy = (ci[0] + ci[2]) / 2, (ci[1] + ci[3]) / 2
        tx, ty = ((cj[0] + cj[2]) / 2, (cj[1] + cj[3]) / 2) if cj else (s.I[j]["x"], s.I[j]["y"])
        dx, dy = tx - cx, ty - cy
        hw, hh = (ci[2] - ci[0]) / 2 + 16, (ci[3] - ci[1]) / 2 + 16
        k = min(hw / abs(dx) if dx else 9e9, hh / abs(dy) if dy else 9e9, 1)
        return round(cx + dx * k), round(cy + dy * k)

    def _celula(s, i):
        x, y = s.I[i]["x"], s.I[i]["y"]
        return min(range(3), key=lambda c: abs(X[c] - x)), round((y - 992) / 1145)

    def _nos(s, ate):
        return [j for j in range(ate) if s.I[j]["tipo"] in NOS and not s.I[j].get("solto")]

    def _hub(s, i):
        """título (1º nó) da célula do item i"""
        m = [j for j in s._nos(i + 1) if s._celula(j) == s._celula(i)]
        return m[0] if m else None

    def _ligar(s, i, ctx=None):
        nos = s._nos(i)
        hub = False
        if ctx is None:
            mesma = [j for j in nos if s._celula(j) == s._celula(i)]
            if mesma: ctx = mesma[0]  # item → título da própria cena
            elif nos: ctx, hub = s._hub(nos[-1]), True  # título → título da cena anterior (a espinha)
        if ctx is None: return
        s.fios.append(dict(a=ctx, b=i, t=round(s.I[i]["t"] + .08, 3), hub=hub))


    @property
    def u(s):
        """índice do último item criado (para ctx= ou ligar)"""
        return len(s.I) - 1

    def ligar(s, a, b, t=None):
        """fio manual entre dois itens (índice: q.u logo depois de criar o item). continuo: vira ligação extra na revelação"""
        if s.continuo: s.extras.append((a, b))
        else: s.fios.append(dict(a=a, b=b, t=round(t, 3)))
    def som(s, t, arq, vol, dur=1.5): s.S.append(dict(t=round(t, 3), arq=arq, vol=vol, dur=dur))  # dur: corte em s (earshot/ tem sons de 2-7 s)

    def _som_img(s, t, foto=False):
        """Som de imagem entrando (pedido do dono 12/12/2026: trocar o click igual por algo diferente, simples e prático).
        Foto real = obturador suave; print/papel = deslize de papel, alternando 2 timbres para não soar repetido."""
        if foto: return s.som(t + .12, "earshot/shutter.wav", .09, dur=.36)
        s._ni = getattr(s, "_ni", 0) + 1
        if s._ni % 2: s.som(t + .04, "earshot/slide.wav", .13, dur=.32)
        else: s.som(t + .02, "earshot/papel.wav", .11, dur=.55)

    def foto(s, src, t, x, y, w, **k):
        if not os.path.exists(os.path.join(s.F, src + ".png")) and os.path.exists(os.path.join(s.F, src + ".jpg")):
            return s.recorte(src + ".jpg", t, x, y, w, ret=True, **k)  # só .jpg (fundo confuso, sem recorte): vira foto retangular
        im = Image.open(os.path.join(s.F, src + ".png"))
        s.add("foto", t, x, y, src=src, w=w, prop=round(im.width / im.height, 4), px=im.width, **k)
        if t > 0: s._som_img(t, foto=True)
        if "bug" in k: s.som(k["bug"], "whoosh.wav", .12)

    def imp(s, src, t, x, y, w, **k):
        im = Image.open(os.path.join(s.F, src))
        s.add("impresso", t, x, y, src=src, w=w, prop=round(im.width / im.height, 4), **k)
        s._som_img(t)

    def recorte(s, src, t, x, y, w, **k):
        """papercraft (vox-director): foto/print num papel de borda rasgada, com fita (`fita=False` tira), `ret=True` retícula, `leg`, `papel` (cor)"""
        im = Image.open(os.path.join(s.F, src))
        s.add("recorte", t, x, y, src=src, w=w, prop=round(im.width / im.height, 4), seed=len(s.I) + 3, **k)
        s._som_img(t)

    def resgate(s, txt, t, x, y, **k):
        """manchete "carta de resgate": cada letra num retalho de papel, entrando em tapa (tam=110, passo=.05 s por letra)"""
        s.add("resgate", t, x, y, txt=txt, seed=len(s.I) + 5, **k)
        s.som(t + .05, "pop.wav", .12)

    def gif(s, nome, t, x, y, w, **k):
        """meme animado da biblioteca (memes.py listar). `topo`/`base` = texto de meme. Copia o sprite e guarda o crédito."""
        import shutil
        B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "03-Assets", "05-Memes")
        d = json.load(open(os.path.join(B, "indice.json"), encoding="utf8"))
        if nome not in d: raise SystemExit(f"meme '{nome}' não existe: memes.py listar")
        if "_emoji_" in nome: raise SystemExit(f"'{nome}': figurinha de emoji é proibida (dono, 14/12/2026). Use meme de verdade, recorte de foto ou q.traco")
        m, D = d[nome], os.path.join(s.proj, "assets", "memes"); os.makedirs(D, exist_ok=True)
        shutil.copy(os.path.join(B, "sprites", nome + ".webp"), D)
        cj = os.path.join(s.proj, "creditos-memes.json"); c = json.load(open(cj, encoding="utf8")) if os.path.exists(cj) else {}
        c[nome] = dict(autor=m["autor"], licenca=m["licenca"], pagina=m["pagina"]); json.dump(c, open(cj, "w", encoding="utf8"), ensure_ascii=False, indent=1)
        if "NÃO VERIFICADA" in m["licenca"]: print(f"  atenção: meme '{nome}' sem licença verificada")
        s.add("gif", t, x, y, src=nome, w=w, gw=m["w"], gh=m["h"], prop=round(m["w"] / m["h"], 4), n=m["n"], cols=m["cols"], fps=m["fps"], alfa=m["alfa"], **k)
        s.som(t + .2, "pop.wav", .14)

    def fala(s, src, t, x, y, w, ini, dur, moldura="tv", nome="", cargo="", fonte="", leg=(), **k):
        """Bloco "Fala real": trecho real (assets/clipes/<src>.mp4) tocando com som no cartaz. Use numa cena `N. [FALA dur]`.
        moldura: tv | celular | polaroid | quadrado. leg = [(ini_rel, fim_rel, "legenda em pt-BR"), ...] (tempos a partir de t).
        px/py = enquadramento do recorte (0–100). Trilha abaixa sozinha. Fonte com veículo e data, em pt-BR."""
        if not os.path.exists(os.path.join(s.proj, "assets", "clipes", src + ".mp4")): raise SystemExit(f"clipe {src}.mp4 não está em assets/clipes")
        s.add("fala", t, x, y, src=src, w=w, ini=ini, fim=round(t + dur, 3), moldura=moldura, nome=nome, cargo=cargo, fonte=fonte,
              leg=[dict(t=round(t + a, 3), ate=round(t + b, 3), txt=x_) for a, b, x_ in leg], **k)
        s.som(t - .05, "whoosh.wav", .14)

    def traco(s, nome, t, x, y, w=300, **k):
        """objeto à caneta fina (01-Ferramentas/27-Remotion/src/quadro/tracos.ts): lampada servidor chip bandeira globo cerebro pessoa
        multidao calendario grafico engrenagem brilho relogio dinheiro cifrao seta bloco caderno elos elo_quebrado digital cadeado. DOODLES REFINADOS multicoloridos (11/12/2026, tinta à mão; NÃO passe `cor=`, use lw=3): robo notebook celular xicara maleta fabrica balanca_justica lupa_doc microfone foguete prancheta carro_autonomo casa ampulheta mao arvore cidade escada bussola fone funil envelope calculadora braco_robo bonde semaforo volante caixa_som orelha escudo wifi botao_mudo livro_aberto pergaminho pomba lamparina ovelha bacia_jarro mascara olho pao_peixe coracao_chip (código: 01-Ferramentas/27-Remotion/src/quadro/finos_*.ts; falta um? crie em finos_N.ts). k: cor, lw (4; desenho técnico fino = 3), d (1.1 s), rot, dash."""
        s.add("traco", t, x, y, src=nome, w=w, **k)

    def clipe(s, src, t, x, y, w, dur, ini=0, **k):
        """vídeo MUDO num cartão (assets/clipes/<src>.mp4): render 3D do three.js (skill motion-3d-por-referencia /
        01-Ferramentas/19-Motor3D), B-roll do stock.py ou trecho de tela. Proporção lida do arquivo; x,y = canto superior esquerdo do cartão. k: leg, rot, py, tema=True."""
        import subprocess
        a = os.path.join(s.proj, "assets", "clipes", src + ".mp4")
        if not os.path.exists(a): raise SystemExit(f"clipe {src}.mp4 não está em assets/clipes")
        wh = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", a],
                            capture_output=True, text=True).stdout.strip().split(",")
        ar = round(int(wh[0]) / int(wh[1]), 4) if len(wh) == 2 and all(v.isdigit() for v in wh) else 9 / 16
        k.setdefault("prop", ar); k.setdefault("ar", ar)
        s.add("clipe", t, x, y, src=src, w=w, ini=ini, fim=round(t + dur, 3), **k)
        s.som(t + .1, "whoosh.wav", .12)

    def obj(s, forma, t, x, y, w=360, h=None, **k):
        """objeto 3D de verdade (01-Ferramentas/27-Remotion/src/isometrico/receitas3d.ts; ver BIBLIOTECA 103 §14 e §17):
        qualquer coisa que o roteiro pedir. forma = receita (pessoa, carro, moto, virus, usina, cavalo, cerebro, ia…) ou
        receita={"pecas": [...]} feita na hora. k: args={...}, monta (1,0 s montagem), az/el (câmera), zoom, tema=True (fio chega)."""
        s.add("obj3d", t, x, y, src=forma, w=w, h=h or round(w * .8), **k); s.som(t + .15, "pop.wav", .10)

    def tag(s, txt, t, x, y, **k): s.add("etiqueta", t, x, y, txt=txt, **k); s.som(t + .22, "tick.wav", .12)
    def balao(s, txt, t, x, y, **k): s.add("balao", t, x, y, txt=txt, **k); s.som(t + .1, "pop.wav", .16)

    def conversa(s, nome, msgs, t, x, y, w=560, **k):
        """print de conversa animado (meme). msgs = [("eu"|"ele", "texto", tempo), ...]; o celular entra em t, cada
        mensagem no seu tempo (use s.p(cena, "palavra")); "ele" mostra "digitando" 0,45 s antes. Altura ≈ 140 + 90/msg."""
        ms = [dict(de=d, txt=tx, t=round(tm, 3)) for d, tx, tm in msgs]
        s.add("conversa", t, x, y, nome=nome, msgs=ms, w=w, **k)
        s.som(t + .22, "click.wav", .1)
        for m in ms: s.som(m["t"], "pop.wav" if m["de"] == "eu" else "tick.wav", .12)

    def txt(s, v, t, x, y, **k):
        tam, lim = k.get("tam", 90), k.pop("lim", 1000)
        for l in v.replace("*", "").split("\n"):
            if len(l) * tam * .56 > lim: print(f"  texto largo: '{l}' (~{len(l) * tam * .56:.0f}px)")
        s.add("texto", t, x, y, txt=v, centro=k.pop("centro", True), **k)

    def num(s, v, t, x, y, **k):
        """número na tela. circ=True (ou o tempo, ex. s.p(2,"palavra")) = círculo vermelho AO REDOR do número, medido
        pela fonte real no render (12/12/2026: nunca use q.add("elipse") à mão sobre número; sai torto). circCor, circLw."""
        if not isinstance(v, (int, float)):  # "1 em 5", "8%", "+2,05 °C": o contador só anima número puro (vídeo 91 quebrou o render)
            return s.txt(str(v), t, x, y, **{a: b for a, b in k.items() if a in ("tam", "cor", "rot", "fio", "tema", "circ", "circCor", "circLw")})
        return s.add("numero", t, x, y, valor=v, **k)

    def seta(s, t, pts, cor="vermelho", lw=7, d=.35, **k):
        """seta de fluxo à caneta (ponta no fim): causa → resultado (padrão 01)"""
        s.lin(t, pts, cor=cor, lw=lw, d=d, seta=True, **k)

    def ok(s, t, x, y, esc=1.0, cor="vermelho"):
        """✔ à caneta (item marcado/confirmado) + tique"""
        s.lin(t, [[x - 40 * esc, y], [x - 8 * esc, y + 38 * esc], [x + 55 * esc, y - 50 * esc]], cor=cor, lw=int(11 * esc), d=.25)
        s.som(t + .05, "earshot/tick.wav", .14, dur=.3)
    def barras(s, dados, t, x, y, w=860, **k):
        """comparação de números desenhada a marcador. dados = [(rótulo, valor[, cor[, tempo]]), ...]; (x, y) = centro do topo.
        cor: azul (padrão) | vermelho | grafite; tempo = quando a barra cresce (use s.p). k: pre, suf, casas, tam (46), d (.7).
        Altura = tam * 2.85 por barra."""
        ds = []
        for n, (r, v, *o) in enumerate(dados):
            ds.append(dict(r=r, v=v, c=o[0] if o else "azul", t=round(o[1] if len(o) > 1 else t + n * .35, 3)))
            s.som(ds[-1]["t"], "tick.wav", .12)
        return s.add("barras", t, x, y, dados=ds, w=w, **k)

    def marca(s, destaque, t, x, y, antes="", depois="", modo="marca", em=None, **k):
        """frase à caneta com uma parte grifada. modo: marca (marca-texto) | circulo | sublinha; em = instante do grifo
        (use s.p, no número falado). (x, y) = centro do topo, como s.txt. k: cor (vermelho), tam (90), rot."""
        tam = k.get("tam", 90)
        if len(antes + destaque + depois) * tam * .56 > 1000: print(f"  texto largo: '{antes}{destaque}{depois}'")
        em = round(t + .25 if em is None else em, 3)
        s.som(em, "tick.wav", .12)
        return s.add("marca", t, x, y, antes=antes, destaque=destaque, depois=depois, modo=modo, em=em, **k)

    def grifo(s, t, x, y, w, h=46, cor="vermelho", **k):
        """marca-texto translúcido por cima de um print/foto (grifa a linha do número). (x, y) = começo e meio da linha."""
        tinta = {"vermelho": "#d9321f59", "azul": "#1f4fc459"}.get(cor, cor)
        s.lin(t, [[x, y], [x + w, y - 4]], cor=tinta, lw=h, d=k.pop("d", .35), **k)

    def lin(s, t, pts, **k): s.I.append(dict(tipo="linha", t=t, x=pts[0][0], y=pts[0][1], pts=pts, **k))
    def car(s, txt, t, x, y, **k): s.add("carimbo", t, x, y, txt=txt, **k); s.som(t + .08, "carimbo.wav", .28)

    def cam(s, t, r, c, z=1.0, d=.85, dx=0, dy=0, rot=0, incl=None, e=None, liso=False):
        """e="lin" = velocidade constante (deslize); liso=True = troca de célula sem a câmera ponte abrir (pan direto)"""
        a, b = s.cel(r, c)
        if s.continuo: d = round(d * s.calma, 3)  # fio contínuo: trocas de cena mais calmas (aprovado 05/12/2026)
        s.C.append(dict(t=max(0, round(t, 3)), d=d, x=a + dx, y=b + dy, z=z, r=rot, i=s.incl if incl is None else incl, cel=[r, c],
                        **({"e": e} if e else {}), **({"liso": 1} if liso else {})))

    def deslize(s, t, r, c, d, de=(-90, -140, 1.06), ate=(110, 60, 1.0)):
        """VÍDEO 01 (09/12/2026, aprovado pelo dono): câmera CONTÍNUA, sem punch-in nem sobe-desce. Pousa em `de` (dx, dy, z)
        e desliza em velocidade constante até `ate` em `d` s, por cima da foto e do painel. Gancho: q.deslize(0, 0, 0, 3.5)."""
        s.cam(t, r, c, de[2], dx=de[0], dy=de[1], d=.01 if t <= .05 else .85)
        s.cam(t + (.02 if t <= .05 else 1.6), r, c, ate[2], dx=ate[0], dy=ate[1], d=d, e="lin")

    def _pontes(s):
        """09/12/2026 (pedido do dono): na troca de cena a câmera NÃO corta direto. Ela abre devagar até enquadrar as duas células
        (a atual e a que está surgindo, com a seta fina indo de uma à outra), segura um instante e entra na nova.
        Quadro(ponte=1.0): 1.0 = padrão (~2 s de travessia); 1.3 = mais calmo."""
        k, C, out, ant = s.ponte, sorted(s.C, key=lambda c: c["t"]), [], None
        for c in C:
            if ant and c.get("cel") and ant.get("cel") and c["cel"] != ant["cel"] and not c.get("liso") and (s.t_rev is None or c["t"] < s.t_rev - .5):
                (xa, ya), (xb, yb) = s.cel(*ant["cel"]), s.cel(*c["cel"])
                z = round(min(1080 / (abs(xb - xa) + 1100), 1920 / (abs(yb - ya) + 1300)) * 1.1, 3)
                mx = (xa + xb) / 2; my = (ya + yb) / 2
                mx = min(max(mx, 540 / z), W - 540 / z)
                t0 = c["t"]
                out.append(dict(t=round(max(0, t0 - .15), 3), d=round(.75 * k, 3), x=round(mx), y=round(my), z=z, r=0, i=c.get("i", 0)))
                c = {**c, "t": round(t0 + .85 * k, 3), "d": round(max(c["d"], 1.0 * k), 3)}
            out.append(c); ant = c
        s.C = out

    def revela(s, t, titulo, d=1.7, tam=250, z=None, placa=False):
        s.t_rev = t
        z = z or round(min(.284 * 5060 / H, 1060 / W), 3)  # quadro de 3 linhas (H 3950) cabe maior
        s.C.append(dict(t=t, d=d, x=W / 2, y=H / 2 + 80, z=z, r=0, i=0)); s.z_rev = z
        if placa:  # mesa (ref. 70): placa de papel cai no espaço livre de cima, com anel e baque
            s.add("placa", t + .5, W / 2, 200, txt=titulo, tam=tam, fio=False); s.som(t + .75, "earshot/drop.wav", .14, dur=.8)
        else:
            s.txt(titulo, t + .1, W / 2, 110, tam=tam, vel=30, lim=3200, solto=True)

    # ---------- MESA (ref. opuscar 70 na íntegra, 06/12/2026): salvar(mesa=1) ----------
    def mascote(s, pts, px=16, tique=.05, **k):
        """personagem pixel (moedinha voxel) que salta de parada em parada: pts = [(t, x, y), ...]; aperta=[t]; grande=[t, escala]"""
        s.I.append(dict(tipo="mascote", t=pts[0][0], x=pts[0][1], y=pts[0][2], pts=[list(map(lambda v: round(v, 3), p)) for p in pts], px=px, fio=False, **k))
        s.som(pts[0][0] + .05, "earshot/pop.wav", .08, dur=.4)
        for p in pts[1:]: s.som(p[0] + .4, "earshot/tick.wav", tique, dur=.3)  # cada pouso tem som (ref. 70)

    def pilula(s, n, txt, t, x, y, ate=None, tam=58):
        """pílula de passo em pé: número + uma palavra, cor de destaque"""
        s.I.append(dict(tipo="pilula", t=t, x=x, y=y, n=n, txt=txt, tam=tam, fio=False, **({"ate": ate} if ate else {})))

    def _caixa(s, i):
        """caixa aproximada do item (x0, y0, x1, y1)"""
        t, x, y = i["tipo"], i["x"], i["y"]
        if t == "texto":
            ls = i["txt"].replace("*", "").split("\n"); tam = i.get("tam", 90); w = max(map(len, ls)) * tam * .53; h = len(ls) * tam * 1.12
            return (x - w / 2, y, x + w / 2, y + h) if i.get("centro") else (x, y, x + w, y + h)
        if t == "barras":
            tam = i.get("tam", 46); return x - i["w"] / 2, y, x + i["w"] / 2, y + len(i["dados"]) * tam * 2.85 - tam * .4
        if t == "marca":
            tam = i.get("tam", 90); w = len(i["antes"] + i["destaque"] + i["depois"]) * tam * .53 + 20
            return x - w / 2, y, x + w / 2, y + tam * 1.2
        if t == "numero":
            tam = i.get("tam", 150); w = (len(str(i["valor"])) + len(i.get("pre", "")) + len(i.get("suf", ""))) * tam * .53
            return x - w / 2, y, x + w / 2, y + tam
        if t in ("etiqueta", "balao", "carimbo"):
            ls = i["txt"].split("\n"); tam = i.get("tam", 50 if t != "carimbo" else 100); k = {"etiqueta": .56, "balao": .46, "carimbo": .7}[t]
            w = max(map(len, ls)) * tam * k + tam * 1.6; h = len(ls) * tam * 1.15 + tam * .5
            return x - w / 2, y - h / 2, x + w / 2, y + h / 2
        if t == "fala":
            m, w = i["moldura"], i["w"]; h = {"celular": w * 16 / 9, "polaroid": w * .86, "quadrado": w}.get(m, w * 9 / 16)
            w2, h2 = {"tv": (w * 1.09, h + w * .12), "celular": (w * 1.08, h + w * .08), "polaroid": (w * 1.1, h + w * .25)}.get(m, (w * 1.044, h + w * .044))
            h2 += 46 if i.get("fonte") else 0
            return x - w2 / 2, y - h2 / 2, x + w2 / 2, y + h2 / 2
        if t == "obj3d":
            w, h = i["w"], i.get("h") or i["w"] * .8; return x - w / 2, y - h / 2, x + w / 2, y + h / 2
        if t == "traco":
            w = i.get("w", 300); return x - w / 2, y - w / 2, x + w / 2, y + w / 2
        if t == "resgate":
            tam = i.get("tam", 110); w = len(i["txt"]) * tam * .78; h = tam * 1.4
            return x - w / 2, y - h / 2, x + w / 2, y + h / 2
        if t in ("foto", "impresso", "gif", "recorte"):
            w = i["w"] * (1.06 if t == "impresso" else 1); h = i["w"] / i["prop"] + (70 if i.get("leg") else 20 if t == "impresso" else 0)
            return x - w / 2, y - h / 2, x + w / 2, y + h / 2

    def _confere(s):
        """avisa antes da prévia: item saindo da célula e coisa cobrindo texto (desenhado antes)"""
        ok = [(i, c) for i in s.I if i["y"] > 300 for c in [s._caixa(i)] if c]
        nome = lambda i: (i.get("txt") or i.get("src") or i.get("destaque") or (i["dados"][0]["r"] if "dados" in i else str(i.get("valor")))).replace("\n", " ")[:26]
        for i, c in ok:
            cx = min(X, key=lambda v: abs(v - i["x"]))
            if i["tipo"] != "foto" and (c[0] < cx - 535 or c[2] > cx + 535):
                print(f"  sai da célula: {i['tipo']} '{nome(i)}' ({c[0] - cx:.0f} a {c[2] - cx:.0f}; limite ±535)")
        for a, (i, c) in enumerate(ok):
            if i["tipo"] not in ("texto", "numero", "balao", "etiqueta", "barras", "marca"): continue
            for j, d in ok[a + 1:]:
                w, h = min(c[2], d[2]) - max(c[0], d[0]), min(c[3], d[3]) - max(c[1], d[1])
                area = (c[2] - c[0]) * (c[3] - c[1])
                if w > 0 and h > 0 and w * h > area * .07 and j["tipo"] != "carimbo":
                    print(f"  cobre texto: {j['tipo']} '{nome(j)}' em cima de '{nome(i)}' ({100 * w * h / area:.0f}%)")
                elif j["tipo"] in ("texto", "numero", "balao", "etiqueta") and w > -60 and h > -60 and not (w > 0 and h > 0) and "etiqueta" not in (i["tipo"], j["tipo"]):
                    print(f"  texto agarrado: '{nome(i)}' e '{nome(j)}' a {-min(w, h):.0f}px (deixe >= 60)")  # 06/12/2026: textos colados

    def _mixa(s):
        """junta todos os efeitos num arquivo só (mais de 100 <Audio> no Remotion atrasam o render)"""
        import subprocess
        import numpy as np
        SR, sfx = 48000, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "03-Assets", "09-Sfx")
        fim = sum(c["duracao"] for c in s.r["cenas"]) + 1
        out, cache = np.zeros((int(fim * SR), 2), "float32"), {}
        import sons; slug = os.path.basename(os.path.normpath(s.proj)); vez = {}
        for e in s.S:
            vez[e["arq"]] = n = vez.get(e["arq"], -1) + 1; arq, ganho = sons.variante(e["arq"], n, slug)   # efeito gravado da vez, nunca o mesmo seguido
            k = (str(arq), max(e.get("dur", 1.5), 1.1 if sons.TROCA.get(e["arq"]) in ("passagem", "descida", "subida") else 0))
            if k not in cache:
                b = subprocess.run(["ffmpeg", "-v", "error", "-i", k[0], "-t", str(k[1]), "-af", f"afade=t=out:st={max(0, k[1] - .15)}:d=0.15", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
                cache[k] = np.frombuffer(b, "float32").reshape(-1, 2)
            i, w = int(max(0, e["t"]) * SR), cache[k]
            n = min(len(w), len(out) - i)
            if n > 0: out[i:i + n] += w[:n] * e.get("vol", .1) * ganho
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "flac", "-sample_fmt", "s16",
                        os.path.join(s.proj, "assets", "sfx.flac")], input=np.clip(out, -1, 1).astype("float32").tobytes(), check=True)

    def _leves(s, fundos):
        """fundo escurecido (>= .3) usa cópia 720p: 41 s -> 33 s por 240 quadros (29/11). Cenas claras ficam em 1080p."""
        import subprocess
        D = os.path.join(s.proj, "assets", "clipes"); os.makedirs(os.path.join(D, "leve"), exist_ok=True)
        for f in fundos:
            if f.get("escuro", .36) < .3 or f["src"].startswith("leve/"): continue
            a, b = os.path.join(D, f["src"] + ".mp4"), os.path.join(D, "leve", f["src"] + ".mp4")
            if not os.path.exists(b) or os.path.getmtime(b) < os.path.getmtime(a):
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-vf", "scale=720:-2", "-c:v", "libx264", "-crf", "18", "-preset", "fast", "-g", "15", "-bf", "0", "-an", b], check=True)
            f["src"] = "leve/" + f["src"]

    def _rede(s):
        """rede limpa: estrela por célula (item → título) + corrente entre títulos; na revelação os itens esmaecem,
        os fios se redesenham em vermelho por cima, poucas sinapses ligam títulos distantes e um cérebro de perfil fecha a rede"""
        if not s.fios: return
        tr = s.t_rev

        def fio(f, k, **extra):
            (x0, y0), (x1, y1) = s._ponta(f["a"], f["b"]), s._ponta(f["b"], f["a"])
            return dict(tipo="fio", t=f["t"], x=x0, y=y0, x2=x1, y2=y1, d=.4, seed=k, hub=bool(f.get("hub")), **extra)

        base = [fio(f, k) for k, f in enumerate(s.fios)]
        if tr is not None:
            hubs = sorted({s._hub(f["a"]) for f in s.fios} | {s._hub(f["b"]) for f in s.fios} - {None})
            ja = {frozenset((s._hub(f["a"]), s._hub(f["b"]))) for f in s.fios}
            viz = lambda i, j: sum(abs(u - v) for u, v in zip(s._celula(i), s._celula(j))) == 1
            cruz = [dict(a=i, b=j, hub=True) for k, i in enumerate(hubs) for j in hubs[k + 1:] if viz(i, j) and frozenset((i, j)) not in ja]  # grade: vizinhos
            pre = {id(f): (s._ponta(f["a"], f["b"]), s._ponta(f["b"], f["a"])) for f in s.fios + cruz}
        s.I = base + s.I  # fio cinza fica embaixo dos itens
        if tr is not None:
            todos = sorted(s.fios, key=lambda f: (not f.get("hub"), f["t"])) + cruz
            n = len(todos)
            s.I.append(dict(tipo="veu", t=round(tr + .2, 3), x=W / 2, y=H / 2, w=W, h=H))
            for k, f in enumerate(todos):  # por cima do véu: primeiro a espinha dos títulos, depois os ramos
                (x0, y0), (x1, y1) = pre[id(f)]
                s.I.append(dict(tipo="fio", t=round(tr + .35 + k * 1.3 / n, 3), x=x0, y=y0, x2=x1, y2=y1, d=.35, seed=1000 + k,
                                hub=bool(f.get("hub")), viva=1, pulso=round(tr + 1.8, 3)))
            s.I.append(dict(tipo="cerebro", t=round(tr + 1.0, 3), x=W / 2, y=(H + 340) / 2, w=W * 1.04, h=H - 300, d=1.6))  # visto de cima: abraça o quadro
            s.som(tr + 1.0, "earshot/riser.wav", .12, dur=1.6)
            print(f"  rede neural: {len(base)} fios + {len(cruz)} sinapses na revelação")
        else:
            print(f"  rede neural: {len(base)} fios")

    def _segue(s, f, b):
        """câmera segue a ponta da linha grossa (mesma velocidade, sem tranco) e assenta na célula da imagem nova"""
        import math
        pts, t0, d = f["pts"], f["t"], f["d"]
        seg = [math.dist(p, q) for p, q in zip(pts, pts[1:])]; tot = sum(seg) or 1
        zz = .9 * 1.045; mx, my = 540 / zz + 20, 835 / zz + 20  # não mostra a parede: centro fica dentro do quadro (lados e topo)
        cl = lambda x, y: (min(max(x, mx), W - mx), max(y, my))
        def em(u):
            return cl(*em0(u))
        def em0(u):
            a = u * tot
            for (p, q), l in zip(zip(pts, pts[1:]), seg):
                if a <= l: k = a / l if l else 0; return p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k
                a -= l
            return pts[-1]
        x, y = em(0)
        s.C.append(dict(t=round(max(0, t0 - .35), 3), d=.4, x=round(x), y=round(y), z=.9, r=0))  # vai até a ponta e espera a caneta
        n = 5
        for k in range(1, n + 1):
            x, y = em(k / n)
            s.C.append(dict(t=round(t0 + d * (k - 1) / n, 3), d=round(d / n, 3), x=round(x), y=round(y), z=.9, r=0, e="lin"))
        c, r = s._celula(b)
        s.C.append(dict(t=round(t0 + d, 3), d=.7, x=X[c], y=992 + r * 1145 + s.gy, z=1.0, r=0))  # assenta: célula inteira

    def _trilho(s):
        """Mapa mental "fio contínuo": um fio grosso passa por todos os itens na ordem em que nascem (A* numa grade de 30 px,
        contornando a caixa de todos os itens, evitando cruzar o próprio fio). Cada trecho chega junto com o item.
        Na revelação, o fio acende em vermelho do começo ao fim e as ligações extras (q.ligar) aparecem tracejadas."""
        import heapq, math
        G, M = 30, 34
        gw, gh = W // G + 2, H // G + 2
        cx = [(i, c) for i, c in ((i, s._caixa(it)) for i, it in enumerate(s.I) if it["tipo"] not in ("linha", "cota", "fio") and it["y"] > 300) if c]
        cx = dict(cx)
        occ, pen = [0] * (gw * gh), [0] * (gw * gh)
        def cel_de(c, m):
            return [(gx, gy) for gx in range(max(0, int((c[0] - m) // G)), min(gw, int((c[2] + m) // G) + 1))
                    for gy in range(max(0, int((c[1] - m) // G)), min(gh, int((c[3] + m) // G) + 1))]
        for c in cx.values():
            for gx, gy in cel_de(c, M): occ[gy * gw + gx] += 1
        livre = lambda x, y: 0 <= x < W and 300 < y < H and occ[int(y // G) * gw + int(x // G)] == 0 and not pen[int(y // G) * gw + int(x // G)]  # atalho reto também não cruza o fio
        def reta(a, b):
            n = max(2, int(math.dist(a, b) / (G / 2)))
            return all(livre(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n))
        def borda(c, x, y, m=12):  # ponto da borda (com folga m) mais perto de (x, y)
            px, py = min(max(x, c[0] - m), c[2] + m), min(max(y, c[1] - m), c[3] + m)
            if c[0] - m < px < c[2] + m and c[1] - m < py < c[3] + m:
                d = [(px - c[0] + m, c[0] - m, py), (c[2] + m - px, c[2] + m, py), (py - c[1] + m, px, c[1] - m), (c[3] + m - py, px, c[3] + m)]
                _, px, py = min(d)
            return round(px), round(py)
        def rota(a, b, duro=True):
            ca, cb = cx[a], cx[b]
            ra, rb = cel_de(ca, M), cel_de(cb, M)
            for gx, gy in ra + rb: occ[gy * gw + gx] -= 1
            ok = lambda gx, gy: 0 <= gx < gw and 11 <= gy < gh - 1 and occ[gy * gw + gx] == 0 and not (duro and pen[gy * gw + gx])  # duro: nunca cruza o próprio fio
            anel = lambda c: [(gx, gy) for gx, gy in cel_de(c, M + G) if ok(gx, gy) and not (c[0] - M < gx * G + G / 2 < c[2] + M and c[1] - M < gy * G + G / 2 < c[3] + M)]
            fonte, alvo = anel(ca), set(anel(cb))
            h = lambda gx, gy: math.hypot(max(cb[0] - M - gx * G, 0, gx * G - cb[2] - M), max(cb[1] - M - gy * G, 0, gy * G - cb[3] - M)) / G
            fila = [(h(*f), 0.0, f) for f in fonte]; heapq.heapify(fila)
            g, de, fim = {f: 0.0 for f in fonte}, {}, None
            while fila:
                _, gc, u = heapq.heappop(fila)
                if u in alvo: fim = u; break
                if gc > g.get(u, 9e9): continue
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)):
                    v = (u[0] + dx, u[1] + dy)
                    if not ok(*v): continue
                    nc = gc + (1.414 if dx and dy else 1) * (1 + pen[v[1] * gw + v[0]])
                    if nc < g.get(v, 9e9): g[v] = nc; de[v] = u; heapq.heappush(fila, (nc + h(*v), nc, v))
            if fim is None:
                pts = None
            else:
                cam = [fim]
                while cam[-1] in de: cam.append(de[cam[-1]])
                cam = [(gx * G + G / 2, gy * G + G / 2) for gx, gy in reversed(cam)]
                cam = [borda(ca, *cam[0])] + cam + [borda(cb, *cam[-1])]
                pts, i = [cam[0]], 0  # puxa a corda: pula pontos com linha reta livre
                while i < len(cam) - 1:
                    j = len(cam) - 1
                    while j > i + 1 and not reta(cam[i], cam[j]): j -= 1
                    pts.append(cam[j]); i = j
                pts = [(round(x), round(y)) for x, y in pts]
            for gx, gy in ra + rb: occ[gy * gw + gx] += 1
            return pts
        def marca(pts):
            for a, b in zip(pts, pts[1:]):
                n = max(2, int(math.dist(a, b) / (G / 2)))
                for k in range(n + 1):
                    gx, gy = int((a[0] + (b[0] - a[0]) * k / n) // G), int((a[1] + (b[1] - a[1]) * k / n) // G)
                    for ex in (-1, 0, 1):
                        for ey in (-1, 0, 1):
                            if 0 <= gx + ex < gw and 0 <= gy + ey < gh: pen[(gy + ey) * gw + gx + ex] = 6
        def no(i):  # 06/12/2026: o fio só passa pelos fatos (imagem, número, título, destaque); texto miúdo, balão e etiqueta ficam fora (eram o emaranhado)
            it = s.I[i]
            if s.temas: return bool(it.get("tema"))  # só os temas principais (tema=True); o resto fica limpo
            if it["tipo"] not in NOS or it.get("solto") or it.get("fio") is False: return False
            if it.get("fio"): return True
            if it["tipo"] == "texto": return it.get("tam", 90) >= 80
            return it["tipo"] not in ("balao", "gif")  # meme é tempero: não é parada do fio
        def suave(pts, n=3):  # Chaikin: cantos viram curvas de caneta (sem laço do Catmull em canto vivo)
            for _ in range(n):
                if len(pts) < 3: break
                q = [pts[0]]
                for a, b in zip(pts, pts[1:]):
                    q += [(a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75)]
                pts = q[:1] + q[2:-1] + [pts[-1]]
            return [(round(x), round(y)) for x, y in pts]
        cad = sorted((i for i in cx if no(i)), key=lambda i: (s.I[i]["t"], i))
        pares = [(a, b, "") for a, b in zip(cad, cad[1:])]
        if s.ramos:
            # 06/12/2026 (pedido do dono): ESPINHA grossa com seta liga imagem → imagem (foto, recorte, impresso, meme, hub=True)
            # e a câmera segue a ponta; RAMOS finos saem da imagem para o contexto dela (título, legenda, nota, número, carimbo).
            def esp(i): it = s.I[i]; return it.get("fio") is not False and (it.get("hub") or it["tipo"] in ("foto", "recorte", "impresso", "gif", "fala", "clipe"))
            def ram(i): it = s.I[i]; return it.get("fio") is not False and not it.get("solto") and it["tipo"] in NOS and not esp(i)
            cad = sorted((i for i in cx if esp(i)), key=lambda i: (s.I[i]["t"], i))
            pares = [(a, b, "") for a, b in zip(cad, cad[1:])]
            for j in (i for i in cx if ram(i)):
                cel = s._celula(j); mesma = [h for h in cad if s._celula(h) == cel]
                if not mesma: continue
                h = mesma[0]  # ramos saem da imagem principal da cena (a 1ª)
                if s.I[j]["t"] < s.I[h]["t"]: print(f"  AVISO ramo antes da imagem: '{str(s.I[j].get('txt', s.I[j].get('valor')))[:24]}' nasce antes de '{s.I[h].get('src')}' (ponha depois)")
                pares.append((h, j, "ramo"))
            pares.sort(key=lambda p: (s.I[p[1]]["t"], p[2] != ""))
        fios, ruins, voltas = [], 0, []
        for a, b, tipo in pares:
            if tipo == "ramo":
                pts = rota(a, b, duro=False)  # ramo fino vai direto: só desvia dos itens
                if not pts:
                    ca, cb = cx[a], cx[b]
                    pts = [borda(ca, (cb[0] + cb[2]) / 2, (cb[1] + cb[3]) / 2), borda(cb, (ca[0] + ca[2]) / 2, (ca[1] + ca[3]) / 2)]
                pts = suave(pts)  # não marca: a espinha grossa continua livre para passar
                L = sum(math.dist(p, q) for p, q in zip(pts, pts[1:]))
                ta, tb = s.I[a]["t"], s.I[b]["t"]
                t0 = max(ta + .15, tb - .4); d = max(tb + .05 - t0, .35)
                fios.append(dict(tipo="trilho", t=round(t0, 3), d=round(d, 3), x=pts[0][0], y=pts[0][1], pts=pts, L=round(L), lw=3, fino=1))
                continue
            pts = rota(a, b) or rota(a, b, duro=False)
            if not pts:
                ruins += 1; ca, cb = cx[a], cx[b]
                pts = [borda(ca, (cb[0] + cb[2]) / 2, (cb[1] + cb[3]) / 2), borda(cb, (ca[0] + ca[2]) / 2, (ca[1] + ca[3]) / 2)]
            marca(pts)
            reto = math.dist(pts[0], pts[-1])
            L = sum(math.dist(p, q) for p, q in zip(pts, pts[1:]))
            if L > 1.9 * reto + 250: voltas.append(f"{s.I[a].get('txt', s.I[a].get('src', '?'))!s:.18}→{s.I[b].get('txt', s.I[b].get('src', '?'))!s:.18}")
            pts = suave(pts)
            tb, ta = s.I[b]["t"], s.I[a]["t"]
            if s.ramos:
                # velocidade de leitura: ~900 px/s, entre 0,6 e 1,5 s; a linha chega quando a imagem nasce
                d = min(max(L / 900, .6), 1.5) * getattr(s, 'viagem', 1.0); t0 = max(ta + .2, tb + .05 - d); d = max(tb + .05 - t0, .4)
                f = dict(tipo="trilho", t=round(t0, 3), d=round(d, 3), x=pts[0][0], y=pts[0][1], pts=pts, L=round(L), lw=s.fio_lw, lin=1)
                fios.append(f)
                if s._celula(a) != s._celula(b): s._segue(f, b)
                continue
            d = min(max(L / 2600, .3), .9) if not (s.fina and s.chega_seta) else min(max(L / 900, 1.0), 1.5); t0 = max(ta + .1, tb + .05 - d)
            fios.append(dict(tipo="trilho", t=round(t0, 3), d=round(max(tb + .05 - t0, .25), 3), x=pts[0][0], y=pts[0][1], pts=pts, L=round(L), lw=s.fio_lw, **({"pont": 1} if s.pont else {}), **({"fina": 1} if s.fina else {}), **({"chega": 1} if (s.fina and s.chega_seta) else {})))
        tr = s.t_rev
        if tr is not None and fios:
            esp = [f for f in fios if not f.get("fino")]
            tot, acc = sum(f["L"] for f in esp), 0
            for f in esp:  # o vermelho corre o fio inteiro em ~2,6 s, na mesma velocidade
                f["acende"] = round(tr + .9 + 2.6 * acc / tot, 3); f["da"] = round(max(2.6 * f["L"] / tot, .04), 3); acc += f["L"]
            for k, (a, b) in enumerate(s.extras):
                pts = rota(a, b)
                if pts: fios.append(dict(tipo="trilho", t=round(tr + 1.2 + k * .25, 3), d=.6, x=pts[0][0], y=pts[0][1], pts=pts, extra=1))
            s.som(tr + .9, "earshot/riser.wav", .12, dur=2.6)
        s.I = fios + s.I  # o fio fica embaixo dos itens
        print(f"  fio contínuo: {len(cad)} itens, {len(cad) - 1} trechos" + (f", {ruins} SEM ROTA (reta; abra espaço)" if ruins else "") + (f", {len(s.extras)} extras" if s.extras else ""))
        if voltas: print(f"  AVISO fio dá volta (item fora da ordem de leitura; ponha o próximo no caminho): {'; '.join(voltas)}")
        n0 = len(fios)  # s.I ganhou os fios na frente: índices andaram
        for c in sorted({s._celula(i + n0) for i in cad}):  # máx. 4 paradas por célula: mais que isso vira emaranhado
            k = sum(1 for i in cad if s._celula(i + n0) == c)
            if k > 4: print(f"  AVISO célula {c}: {k} paradas do fio (máx. 4; marque fio=False no resto)")

    def _ritmo_previsto(s):
        """ritmo.py ANTES do render (custa 0 s): trecho morto (mesma conta de energia do ritmo.py) e gancho fraco.
        Corrigir aqui evita o 2º render (vídeos 77 e 91 perderam ~4–7 min cada assim)."""
        import ritmo_previsto  # 07/12/2026: mesma regra do ritmo.py (energia por segundo), calibrado nos vídeos 89 e 91
        mortos = ritmo_previsto.mortos(ritmo_previsto.energia(s.r))
        gancho = sum(1 for i in s.I if 0 <= i["t"] < 3 and i["tipo"] not in ("etiqueta", "trilho", "fio"))
        if mortos: print(f"  AVISO ritmo previsto: trechos parados {', '.join(mortos)} (ponha item, carimbo ou q.cam ali)")
        if gancho < 3: print(f"  AVISO ritmo previsto: gancho com {gancho} item(ns) em 0–3 s (o padrão bom tem 3+)")
        # vídeo 83 (05/12/2026): 4 itens em 0–3 s mas câmeras lentas -> ritmo.py deu gancho fraco (3,1 x 4,8) e custou 1 render.
        # 09/12/2026 (vídeo 01, ordem do dono): gancho com câmera CONTÍNUA (q.deslize), sem punch-in; o aviso de "câmera rápida" saiu.
        mov = any(c["t"] < 3 and c["d"] >= 1 for c in s.C)
        if not mov: print("  AVISO ritmo previsto: gancho sem câmera contínua (use q.deslize(0, 0, 0, 3.5))")
        if not mortos and gancho >= 3 and mov: print("  ritmo previsto: ok")

    def _repetidos(s):
        """Ordem do dono (12/12/2026): cada vídeo com desenhos e objetos 3D ORIGINAIS. Avisa traço fino ou 3D já usado
        em QUALQUER projeto anterior (roteiro.json de 04-Projetos/). Saída: crie desenho sob medida em finos_N.ts / receita nova."""
        import glob, json
        meus = {(i["tipo"], i.get("src")) for i in s.I if i["tipo"] in ("traco", "obj3d") and isinstance(i.get("src"), str)}
        if not meus: return
        raiz = os.path.dirname(os.path.abspath(s.proj)); vistos = {}
        outros = sorted((d for d in glob.glob(os.path.join(raiz, "*", "roteiro.json")) if os.path.dirname(d) != os.path.abspath(s.proj)),
                        key=os.path.getmtime)
        for f in outros:
            try: its = json.load(open(f, encoding="utf-8")).get("itens", [])
            except Exception: continue
            for i in its:
                c = (i.get("tipo"), i.get("src"))
                if c in meus: vistos.setdefault(c, os.path.basename(os.path.dirname(f)))
        for (tp, src), proj in sorted(vistos.items()):
            print(f"  AVISO repetido: {'traço' if tp == 'traco' else '3D'} '{src}' já saiu em {proj}; faça um desenho/objeto original para este vídeo (regra do dono 12/12/2026)")

    def salvar(s, **k):
        if s.faltam: raise SystemExit("âncoras que não estão na fala (corrija todas de uma vez):\n  " + "\n  ".join(dict.fromkeys(s.faltam)))
        s._confere()
        if s.neural: s._rede()
        if s.continuo: s._trilho()
        if k.get("fundos"): s._leves(k["fundos"])
        ng = sum(i["tipo"] == "gif" for i in s.I)
        if not 2 <= ng <= 5: print(f"  humor: {ng} gif(s); o padrão é de 2 a 5 por vídeo (memes.py listar)")
        nt, nc = sum(i["tipo"] == "traco" for i in s.I), len(s.ini) if hasattr(s, "ini") else 0
        if nc and nt < max(4, nc - 2): print(f"  AVISO traço fino: {nt} q.traco para {nc - 2} cenas (sem revela e CTA); o padrão 01 pede 1 desenho fino colorido por cena (lw=3, sem cor=; lista em q.traco)")
        s._repetidos()
        s._mixa()
        k["sfx"] = "assets/sfx.flac"
        if s.continuo: k.setdefault("lento", s.lento)  # entradas dos itens mais calmas (padrão 20%)
        if s.t_rev is not None: k.setdefault("capa_ms", int((s.t_rev + 3.2) * 1000))  # capa = quadro fechado (enviar.py)
        if "capa_ms" in k:  # capa a >= 0,8 s do fim: sem CTA ela passava do vídeo e a Meta recusou a mídia (post 224, 12/12/2026)
            k["capa_ms"] = min(k["capa_ms"], int((sum(c["duracao"] for c in s.r["cenas"]) - .8) * 1000))
        if k.get("cta") is not None and s.t_rev is not None and getattr(s, "z_rev", None):
            # 12/12/2026: CTA nunca parado (vídeos 165–168 mediram 2 s mortos no "Meu nome é"): aproximação lenta e
            # contínua do quadro fechado do começo do CTA até o fim do vídeo
            t0 = max(s.t_rev + 1.9, k["cta"] - .3)
            s.C.append(dict(t=round(t0, 3), d=4.5, x=W / 2, y=H / 2 + 40, z=round(s.z_rev * 1.3, 3), r=0, i=0, e="lin"))
        s.C.sort(key=lambda c: c["t"])
        if s.ponte: s._pontes(); s.C.sort(key=lambda c: c["t"])
        s.r.update(camera=s.C, itens=s.I, sons=s.S, quadro=dict(w=W, h=H), **k)
        import obj3d; obj3d.preparar(s.proj, [i for i in s.I if i.get("tipo") == "obj3d"], "src")   # forma do Blender (cache)
        json.dump(s.r, open(os.path.join(s.proj, "roteiro.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
        s._ritmo_previsto()
        print(len(s.I), "itens")

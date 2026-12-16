"""Foto real -> quadro pintado ao entardecer no tom de uma referência (método "foto como modelo").
Universal: serve para qualquer foto aérea/paisagem (fábrica, cidade, fazenda, porto...).

  python 00-Sistema/01-Bin/foto2pintura.py <config.json>

config.json:
{
  "foto": "caminho/foto.jpg",          # foto livre (fotos.py)
  "ref": "caminho/quadro_ref.jpg",     # quadro da referência (cores e tons)
  "saida": "caminho/saida.jpg",
  "W": 1080, "H": 1920,
  "corte": [x0, y0, x1, y1],           # pedaço da foto que vira o chão (y0 = linha do horizonte da foto)
  "horizonte": 0.5,                    # altura do horizonte no quadro final (fração)
  "apagar": [[x0,y0,x1,y1], ...],      # marcas/logos a apagar (coords da foto)
  "luzes": [[x0,y0,x1,y1,n], ...],     # fileiras de lâmpadas (coords da foto): de (x0,y0) a (x1,y1), n pontos
  "janelas": [[x0,y0,x1,y1], ...],     # faixas de janela acesa (coords da foto)
  "letreiro": {"texto": "MEMÓRIA", "quad": [[x,y],[x,y],[x,y],[x,y]]},  # 4 cantos na foto (sup-esq, sup-dir, inf-dir, inf-esq)
  "noite": 0.55                        # 0 = dia, 1 = noite fechada
}
Etapas: recorte -> apaga marcas (inpaint) -> transfere cor da ref (Lab, por zona) -> escurece em entardecer com
luz quente de lado -> pincel (oilPainting + stylization + contorno) -> luzes e janelas com brilho -> céu pintado
-> névoa no horizonte -> grão.
"""
import json, math, sys
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

C = json.load(open(sys.argv[1], encoding="utf8"))
W, H = C.get("W", 1080), C.get("H", 1920)
HZ = int(H * C.get("horizonte", 0.5))
rnd = np.random.default_rng(7)

foto = cv2.imread(C["foto"])
for x0, y0, x1, y1 in C.get("apagar", []):
    m = np.zeros(foto.shape[:2], np.uint8); m[y0:y1, x0:x1] = 255
    foto = cv2.inpaint(foto, m, 9, cv2.INPAINT_TELEA)
x0, y0, x1, y1 = C["corte"]
chao = foto[y0:y1, x0:x1]
esc = W / chao.shape[1]
gh = int(chao.shape[0] * esc)
chao = cv2.resize(chao, (W, gh), interpolation=cv2.INTER_CUBIC)
falta = H - HZ - gh
if falta > 0:                                     # completa embaixo espelhando a faixa de baixo (mata contínua)
    tira = chao[-max(1, min(falta, gh)):][::-1]
    while tira.shape[0] < falta: tira = np.vstack([tira, tira[::-1]])
    chao = np.vstack([chao, tira[:falta]])
chao = chao[:H - HZ]
P = lambda x, y: ((x - x0) * esc, (y - y0) * esc)   # foto -> quadro (somar HZ no y)

# ---- cor: transferência Lab da faixa de chão da referência, com peso por luminância
ref = cv2.resize(cv2.imread(C["ref"]), (W, H))
refchao = ref[int(H * C.get("horizonte", 0.5)) + 30:, :]
def lab(a): return cv2.cvtColor(a, cv2.COLOR_BGR2LAB).astype(np.float32)
a, b = lab(chao), lab(refchao)
for c in range(3):
    k = C.get('cor_forca', [0.5, 1, 1])[c]
    ma, sa, mb, sb = a[..., c].mean(), a[..., c].std() + 1e-3, b[..., c].mean(), b[..., c].std()
    a[..., c] = a[..., c] * (1 - k) + ((a[..., c] - ma) * (sb / sa) + mb) * k
chao = cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)

# ---- entardecer: luz quente vindo da esquerda, sombra azulada, telhados claros preservados
f = chao.astype(np.float32) / 255
hh, ww = f.shape[:2]
xx = np.linspace(0, 1, ww)[None, :, None]; yy = np.linspace(0, 1, hh)[:, None, None]
quente = np.array([0.55, 0.72, 1.0])[None, None, :]          # BGR laranja
frio = np.array([0.75, 0.5, 0.45])[None, None, :]
lum = f.mean(2, keepdims=True)
noite = C.get("noite", 0.55)
f = f * (1 - noite * 0.3) * (0.55 + 0.45 * (frio * (1 - lum) + quente * lum * (1.2 - 0.3 * xx)))
f = np.clip(f, 0, 1)

# ---- pincel: óleo + estilização + contorno escuro fino (cara de ilustração)
img = (f * 255).astype(np.uint8)
img = cv2.xphoto.oilPainting(img, C.get('pincel', 3), 1)
img = cv2.edgePreservingFilter(img, flags=1, sigma_s=20, sigma_r=0.3)
cinza = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
bordas = cv2.adaptiveThreshold(cv2.medianBlur(cinza, 3), 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 9, 4)
img = (img.astype(np.float32) * (0.9 + 0.1 * (bordas[..., None] / 255.0))).astype(np.uint8)
nit = cv2.GaussianBlur(img, (0, 0), 2.0); img = cv2.addWeighted(img, 1.5, nit, -0.5, 0)

# ---- quadro final
quadro = np.zeros((H, W, 3), np.uint8); quadro[HZ:] = img

# céu pintado (pinceladas longas, barriga rosa no horizonte, estrelas)
ceu = np.zeros((HZ + 4, W, 3), np.float32)
cores = [(0, (80, 33, 28)), (0.45, (98, 42, 38)), (0.75, (116, 50, 58)), (0.9, (134, 67, 106)), (0.97, (122, 96, 192)), (1.0, (96, 144, 243))]
for y in range(HZ + 4):
    k = min(1, y / HZ)
    for i in range(len(cores) - 1):
        if cores[i][0] <= k <= cores[i + 1][0]:
            u = (k - cores[i][0]) / (cores[i + 1][0] - cores[i][0]); ceu[y] = np.array(cores[i][1]) * (1 - u) + np.array(cores[i + 1][1]) * u
for _ in range(170):
    y, x = int(rnd.random() ** 1.2 * HZ * 0.7), int(rnd.random() * W); ceu[y:y + 2, x:x + 2] = 160 + rnd.random() * 90
def pincel(cx, cy, comp, esp, ang, cor, alfa):
    m = np.zeros((HZ + 4, W), np.float32); cv2.ellipse(m, (int(cx), int(cy)), (int(comp), max(1, int(esp))), ang, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), max(1, esp * 0.4)) * alfa
    ceu[:] = ceu * (1 - m[..., None]) + np.array(cor)[None, None, :] * m[..., None]
for _ in range(240):
    k = rnd.random() ** 0.55; y = HZ - k * HZ * 0.55; perto = 1 - k
    cor = (122, 144, 240) if perto > 0.85 else (134, 106, 216) if perto > 0.7 else (154, 79, 138) if perto > 0.45 else (130, 58, 61)
    pincel(rnd.random() * W * 1.3 - W * 0.15, y, 50 + rnd.random() * 200, (5 + rnd.random() * 16) * (0.6 + perto), 14 + rnd.random() * 16, cor, 0.06 + rnd.random() * 0.14)
for _ in range(60):
    pincel(rnd.random() * W, HZ - HZ * (0.18 + rnd.random() * 0.45), 80 + rnd.random() * 170, 14 + rnd.random() * 30, 16 + rnd.random() * 12, (88, 34, 38), 0.12 + rnd.random() * 0.12)
for y in range(HZ - 70, HZ + 4):
    u = max(0, (y - (HZ - 70)) / 70) ** 2; ceu[y] = ceu[y] * (1 - 0.85 * u) + np.array((90, 150, 255)) * 0.85 * u
quadro[:HZ] = np.clip(ceu[:HZ], 0, 255).astype(np.uint8)

# névoa roxa sobre o chão distante (some em ~9% da altura)
for y in range(HZ, min(H, HZ + int(H * 0.11))):
    u = 1 - (y - HZ) / (H * 0.11); u = u ** 1.6
    quadro[y] = (quadro[y].astype(np.float32) * (1 - 0.75 * u) + np.array((92, 64, 104)) * 0.75 * u).astype(np.uint8)
# serra fina no horizonte
for x in range(W):
    h = int(3 + 4 * math.sin(x * 0.006) + 2 * math.sin(x * 0.021 + 1)); quadro[HZ - h:HZ + 1, x] = (62, 42, 58)

# ---- luzes, janelas e letreiro (em alta, por cima)
pil = Image.fromarray(cv2.cvtColor(quadro, cv2.COLOR_BGR2RGB)).convert("RGBA")
brilho = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(brilho); nitido = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dn = ImageDraw.Draw(nitido)
for xa, ya, xb, yb in C.get("janelas", []):
    (ax, ay), (bx, by) = P(xa, ya), P(xb, yb)
    for i in range(int(abs(bx - ax) / 5)):
        x = ax + i * 5
        if rnd.random() < 0.7: dn.rectangle([x, ay + HZ, x + 3, by + HZ], fill=(255, 214, 150, 230))
    d.rectangle([ax, ay + HZ - 6, bx, by + HZ + 6], fill=(255, 170, 90, 70))
for xa, ya, xb, yb, n in C.get("luzes", []):
    for i in range(int(n)):
        u = i / max(1, n - 1); (x, y) = P(xa + (xb - xa) * u, ya + (yb - ya) * u); y += HZ
        d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(255, 170, 80, 110)); dn.ellipse([x - 2.2, y - 2.2, x + 2.2, y + 2.2], fill=(255, 240, 210, 255))
brilho = brilho.filter(__import__("PIL.ImageFilter", fromlist=["x"]).GaussianBlur(6))
pil = Image.alpha_composite(pil, brilho); pil = Image.alpha_composite(pil, nitido)
if C.get("letreiro"):
    L = C["letreiro"]; q = [P(x, y) for x, y in L["quad"]]; q = [(x, y + HZ) for x, y in q]
    tw, th = 1400, 220
    t = Image.new("RGBA", (tw, th), (0, 0, 0, 0)); dt = ImageDraw.Draw(t)
    try: fonte = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 190)
    except Exception: fonte = ImageFont.load_default()
    bb = dt.textbbox((0, 0), L["texto"], font=fonte); dt.text(((tw - bb[2]) / 2, (th - bb[3]) / 2 - bb[1] / 2), L["texto"], font=fonte, fill=(250, 250, 255, 255))
    src = np.float32([[0, 0], [tw, 0], [tw, th], [0, th]]); dst = np.float32(q)
    M = cv2.getPerspectiveTransform(src, dst)
    warp = cv2.warpPerspective(np.array(t), M, (W, H), flags=cv2.INTER_CUBIC)
    lt = Image.fromarray(warp); g = lt.filter(__import__("PIL.ImageFilter", fromlist=["x"]).GaussianBlur(5))
    pil = Image.alpha_composite(pil, g); pil = Image.alpha_composite(pil, lt)

out = cv2.cvtColor(np.array(pil.convert("RGB")), cv2.COLOR_RGB2BGR).astype(np.float32)
out += rnd.normal(0, 3.0, out.shape)                     # grão
yy = (np.linspace(-1, 1, H)[:, None] ** 2 + np.linspace(-1, 1, W)[None, :] ** 2)
out *= (1 - 0.18 * np.clip(yy - 0.4, 0, 1))[..., None]     # vinheta
cv2.imwrite(C["saida"], np.clip(out, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
print("ok", C["saida"])

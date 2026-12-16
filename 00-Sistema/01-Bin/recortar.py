"""Recorta fotos (isnet local) com cor do padrão 01 e sombra pronta.
   python -I 00-Sistema/01-Bin/recortar.py <pasta_orig> <pasta_fotos> nome[:x0,y0,x1,y1] ...   (corte em fração 0-1)"""
import os, sys
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

Image.MAX_IMAGE_PIXELS = None
AQUI = os.path.dirname(os.path.abspath(__file__))
O, D = sys.argv[1], sys.argv[2]
s = ort.InferenceSession(os.path.join(AQUI, "..", "03-Assets", "06-Modelos", "recorte", "isnet-general-use.onnx"), providers=["CPUExecutionProvider"])


def grade(im):
    a = 14 + np.asarray(ImageEnhance.Color(im).enhance(.9)).astype(float) * (241 / 255)
    return Image.fromarray((a * np.array([1.02, 1.0, .97])).clip(0, 255).astype("uint8"))


def mat(im):
    x = np.asarray(im.resize((1024, 1024), Image.BILINEAR)).astype("float32") / 255 - .5
    m = s.run(None, {s.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]
    m = (m - m.min()) / (m.max() - m.min() + 1e-6)
    m = np.clip((m - .15) / .7, 0, 1)
    # só a maior mancha: tira restos de fundo soltos
    import cv2
    n, lab, st, _ = cv2.connectedComponentsWithStats((m > .3).astype("uint8"))
    if n > 1:
        g = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        m = m * cv2.dilate((lab == g).astype("uint8"), np.ones((9, 9)))
    return Image.fromarray((m * 255).astype("uint8")).resize(im.size, Image.LANCZOS)


def polir(im, m):
    """POLIR=1 (09/12/2026): borda limpa, sem halo: contraste do matte, erosão de 1 px, serrilhado suave e cor da franja puxada de dentro"""
    import cv2
    a = np.asarray(m).astype("float32") / 255
    a = np.clip((a - .5) * 2.6 + .5, 0, 1)
    a = cv2.erode(a, np.ones((3, 3), "uint8"))
    a = cv2.GaussianBlur(a, (0, 0), 0.9)
    inn = cv2.erode((a > .97).astype("uint8"), np.ones((5, 5), "uint8")).astype("float32")
    c = np.asarray(im).astype("float32")
    num = cv2.GaussianBlur(c * inn[..., None], (0, 0), 7); den = cv2.GaussianBlur(inn, (0, 0), 7)[..., None]
    fill = num / np.maximum(den, 1e-3)
    w = np.clip((a - .6) / .38, 0, 1)[..., None]  # perto do miolo = cor original; na borda = cor de dentro
    out = c * w + fill * (1 - w) * (den > .02) + c * (1 - w) * (den <= .02)
    return Image.fromarray(out.clip(0, 255).astype("uint8")), Image.fromarray((a * 255).astype("uint8"))


for arg in sys.argv[3:]:
    n, _, c = arg.partition(":")
    im = Image.open(os.path.join(O, n + ".jpg")).convert("RGB")
    if c:
        a = [float(v) for v in c.split(",")]
        im = im.crop((int(a[0] * im.width), int(a[1] * im.height), int(a[2] * im.width), int(a[3] * im.height)))
    m = mat(im)
    if os.environ.get('POLIR'): im, m = polir(im, m)
    o = grade(im).convert("RGBA"); o.putalpha(m); o = o.crop(m.point(lambda v: 255 if v > 30 else 0).getbbox()); o.thumbnail((1100, 1100), Image.LANCZOS)
    o.save(os.path.join(D, n + ".png"))
    b = Image.new("L", (o.width + 120, o.height + 120), 0); b.paste(o.getchannel("A"), (60, 60)); b = b.filter(ImageFilter.GaussianBlur(14))
    sh = Image.new("RGBA", b.size, (40, 34, 28, 0)); sh.putalpha(b.point(lambda v: int(v * .55))); sh.resize((sh.width // 2, sh.height // 2)).save(os.path.join(D, n + "_s.png"))
    print(n, o.size)
ns = [a.partition(":")[0] for a in sys.argv[3:]]
T = Image.new("RGB", (6 * 280, ((len(ns) + 5) // 6) * 280), (215, 212, 204))
for i, n in enumerate(ns):
    a = Image.open(os.path.join(D, n + ".png")); a.thumbnail((270, 255)); T.paste(a, (i % 6 * 280, i // 6 * 280 + 16), a); ImageDraw.Draw(T).text((i % 6 * 280, i // 6 * 280), n, fill="red")
T.save(os.path.join(O, "_rec.png"))

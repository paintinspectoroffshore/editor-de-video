"""STAR KITTEN - a 20 s path-traced Christmas short. Every asset is built from code (see assets.py).

Beat sheet (24 fps, 480 frames, 1920x804 = 2.39:1)
  dark    1-84     Christmas Eve, a cold moonlit room, snow at the window. Mochi the kitten sits looking up at
                   the dark tree - its top is bare. She sighs. Behind her, in the moon pool, something glints.
  find    85-180   low and close: wiggle... pounce! The fallen star skitters and flickers gold. A careful
                   paw-bat, a sniff - warm light on her nose. She picks it up.
  climb   181-288  star in her mouth, she bounds up the staircase of presents - one, two, three - and teeters
                   on the top box.
  place   289-372  close: a gulp, a big stretch on tiptoe, and the star goes on the tip of the tree. Nothing...
                   then it flickers and blooms. Gold light on her face; her eyes go huge.
  glow    373-480  pull back: the fairy lights wake in a wave down the tree, the blue room turns warm.
                   Mochi turns, sits under her star, and slow-blinks at us. Snow keeps falling.

Run from this folder:
  blender -b --factory-startup -P film.py -- --stills --draft --out render/stills
  blender -b --factory-startup -P film.py -- --shot place --out render/final      (one fresh process per shot)
Env: SK_FUR=0.3 thins the fur for quick previews; SK_RANGE=a,b renders part of a shot; SK_SPP overrides samples.
"""
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", ".claude", "skills", "blender-film", "scripts"))
sys.path.insert(0, HERE)
import filmkit as fk  # noqa: E402
import assets as A    # noqa: E402

if "--engine" not in sys.argv:
    sys.argv += ["--engine", "cycles"] if "--" in sys.argv else ["--", "--engine", "cycles"]
args = fk.parse_args()
FUR = float(os.environ.get("SK_FUR", 1.0))
RES = (1920, 804)
FPS = 24
D = math.radians

SHOTS = [
    {"name": "dark", "start": 1, "end": 84, "key": 40, "spp": 13},
    {"name": "find", "start": 85, "end": 180, "key": 160, "spp": 13},
    {"name": "climb", "start": 181, "end": 288, "key": 256, "spp": 13},
    {"name": "place", "start": 289, "end": 372, "key": 362, "spp": 13},
    {"name": "glow", "start": 373, "end": 480, "key": 470, "spp": 13},
]
LAST = SHOTS[-1]["end"]


# ================================================================ animation toolkit
def _ease(t, kind):
    if kind == "lin":
        return t
    if kind == "in":
        return t * t
    if kind == "out":
        return 1 - (1 - t) ** 2
    if kind == "back":
        c = 1.9
        return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2
    if kind == "hold":
        return 0.0 if t < 1 else 1.0
    return t * t * t * (t * (6 * t - 15) + 10)


class Tr:
    """Keyed scalar track: Tr((frame, value[, ease-into-this-key]), ...)."""

    def __init__(self, *keys):
        self.k = [(k[0], k[1], k[2] if len(k) > 2 else "io") for k in keys]

    def __call__(self, f):
        k = self.k
        if f <= k[0][0]:
            return k[0][1]
        for (f0, v0, _), (f1, v1, e) in zip(k, k[1:]):
            if f <= f1:
                return v0 + (v1 - v0) * _ease((f - f0) / (f1 - f0), e)
        return k[-1][1]


class VTr:
    """Keyed point track."""

    def __init__(self, *keys):
        self.t = [Tr(*[(k[0], k[1][i]) + tuple(k[2:]) for k in keys]) for i in range(3)]

    def __call__(self, f):
        return Vector((self.t[0](f), self.t[1](f), self.t[2](f)))


class Spring:
    def __init__(self, hz, zeta, x0=0.0):
        self.w, self.z, self.x, self.v = math.tau * hz / FPS, zeta, x0, 0.0

    def step(self, target, sub=8):
        h = 1.0 / sub
        for _ in range(sub):
            a = self.w * self.w * (target - self.x) - 2 * self.z * self.w * self.v
            self.v += a * h
            self.x += self.v * h
        return self.x


def blink(*frames, dur=3):
    ks = [(0, 0)]
    for f in frames:
        ks += [(f - dur, 0), (f, 1, "in"), (f + 1, 1), (f + 1 + dur + 1, 0, "out")]
    return Tr(*ks)


def pulses(*items):
    """Sum of short bumps: (frame, amplitude, half-width)."""
    def fn(f):
        return sum(a * max(0.0, 1 - abs(f - f0) / w) ** 2 for f0, a, w in items)
    return fn


# ================================================================ Mochi's performance (frames / degrees / metres)
P0 = (0.30, 0.05, 0.0)
P1 = (-0.20, -0.03, 0.0)
F1 = (-0.26, 0.40, 0.0)
G1, G2, G3 = (0.02, 0.50, 0.22), (0.34, 0.74, 0.47), (0.640, 0.88, 0.74)
HOPS = [  # f_takeoff, f_land, from, to, height
    (66, 74, P0, P0, 0.07),
    (107, 117, P0, P1, 0.15),
    (190, 200, P1, F1, 0.13),
    (209, 219, F1, G1, 0.17),
    (229, 239, G1, G2, 0.16),
    (251, 262, G2, G3, 0.19),
    (386, 393, G3, G3, 0.05),
]
STAR0 = Vector((A.POOL[0], A.POOL[1], 0.040))
TIP_STAR = Vector((A.TIP[0], A.TIP[1], A.TIP[2] + 0.058))
F_GLINT, F_PICK0, F_PICK1, F_PUT0, F_PUT1, F_LIT, F_WAVE = 44, 170, 177, 318, 330, 352, 376

T = dict(
    yaw=Tr((1, 128), (62, 128), (76, -68, "out"), (104, -72), (180, -72), (186, -110), (200, -168), (206, 120), (219, 112), (226, 126),
           (239, 124), (247, 112), (262, 96), (372, 94), (384, 94), (394, 28, "out"), (430, 16), (480, 12)),
    lean=Tr((1, -6), (26, -6), (34, 3), (62, 2), (66, -8), (76, 6), (88, 16), (104, 20), (107, -12, "out"), (118, 10), (124, -14, "out"),
            (136, -8), (142, 6), (150, 16), (166, 18), (172, 30), (178, 26), (184, 4), (190, -10), (200, 8), (208, 14), (209, -14),
            (219, 10), (228, 14), (229, -14), (239, 10), (250, 16), (251, -16), (262, 14), (272, -6), (280, 4), (288, 0),
            (298, -8), (308, 12), (318, 26, "back"), (332, 27), (340, 4, "back"), (352, -4), (360, -8), (372, -6),
            (384, 0), (400, 0), (440, -4), (480, -5)),
    side=Tr((1, 0), (260, 0), (264, 12), (269, -10), (274, 7), (279, -4), (284, 2), (288, 0), (318, 0), (322, 4), (326, -3), (330, 0), (480, 0)),
    wiggle=Tr((1, 0), (88, 0), (92, 1), (103, 1), (106, 0), (480, 0)),
    squash=Tr((1, 1), (22, 1), (28, 1.05), (36, 0.90), (60, 0.92), (64, 0.86), (66, 1.0), (86, 0.84), (104, 0.80), (107, 1.0),
              (124, 1.0), (128, 1.06), (140, 0.96), (150, 0.90), (168, 0.88), (172, 0.82), (180, 0.9), (186, 1.0), (294, 1.0),
              (300, 0.96), (306, 0.84), (316, 1.17, "back"), (332, 1.17), (338, 0.86, "out"), (346, 0.97), (352, 1.0), (356, 1.07, "out"),
              (364, 1.0), (400, 1.0), (412, 0.94), (480, 0.93)),
    # head, added on top of the automatic look-at
    hpitch=Tr((1, 0), (26, 0), (34, -12), (58, -10), (64, 0), (166, 0), (172, 0), (480, 0)),
    htilt=Tr((1, 4), (30, 4), (40, -3), (52, 12, "out"), (64, 0), (126, 0), (132, 14, "back"), (146, 14), (152, -8), (166, -5), (176, 0),
             (296, 0), (302, 9), (310, 0), (340, 0), (346, -10, "back"), (352, -10), (358, 6, "back"), (372, 4), (430, 4), (444, -9), (480, -7)),
    look_w=Tr((1, 1.0), (480, 1.0)),
    lid=Tr((1, 0.30), (26, 0.30), (34, 0.46), (48, 0.44), (52, 0.02, "out"), (84, 0.05), (86, 0.20), (104, 0.22), (107, 0.0), (120, 0.0),
           (130, 0.0), (150, 0.04), (168, 0.06), (176, 0.30), (184, 0.10), (290, 0.10), (300, 0.22), (318, 0.30), (332, 0.24),
           (338, 0.10), (346, 0.22), (352, 0.0, "out"), (372, 0.0), (396, 0.04), (424, 0.14), (444, 0.42), (480, 0.50)),
    lidlo=Tr((1, 0.0), (150, 0.0), (166, 0.12), (176, 0.1), (300, 0.0), (318, 0.4), (332, 0.4), (338, 0.0), (358, 0.0), (368, 0.35),
             (396, 0.35), (424, 0.45), (444, 0.85), (480, 0.9)),
    blink=blink(18, 80, 96, 134, 186, 244, 292, 342, 404, 428, 462),
    slow=Tr((1, 0), (446, 0), (454, 1), (462, 1), (472, 0.55), (480, 0.55)),          # the slow happy blink at the end
    pupil=Tr((1, 0.56), (50, 0.56), (56, 0.74), (86, 0.70), (104, 0.84), (118, 0.84), (128, 0.60), (150, 0.72), (168, 0.82), (186, 0.70),
             (290, 0.66), (346, 0.62), (352, 0.60), (360, 0.90), (480, 0.88)),
    smile=Tr((1, 0), (150, 0), (166, 0.6), (180, 0.3), (346, 0.0), (366, 0.8), (372, 1.0), (480, 1.0)),
    frown=Tr((1, 0.55), (48, 0.6), (56, 0.1), (86, 0), (338, 0), (344, 0.5), (350, 0.5), (354, 0), (480, 0)),
    mouth_o=Tr((1, 0), (26, 0), (30, 0.35), (36, 0), (118, 0), (122, 0.6, "out"), (130, 0), (352, 0), (356, 0.9, "out"), (364, 0.75), (370, 0.0), (480, 0)),
    # ears
    droop=Tr((1, 0.30), (26, 0.30), (36, 0.75), (48, 0.75), (52, 0.0, "back"), (118, 0.0), (122, 0.8, "out"), (134, 0.1), (296, 0.1),
             (302, 0.5), (316, 0.3), (338, 0.3), (344, 0.8), (351, 0.8), (355, -0.15, "back"), (372, 0.0), (444, 0.0), (456, 0.35), (480, 0.3)),
    # arms: swing fwd (deg), abduct (deg)
    swing=Tr((1, 6), (86, 6), (100, 20), (107, 70, "out"), (114, 80), (119, 14), (124, 40), (136, 10), (140, 10), (480, 6)),
    reach=Tr((1, 0), (136, 0), (141, 62, "out"), (144, 78), (148, 30), (156, 0), (306, 0), (316, 105, "back"), (332, 110), (338, 10, "out"),
             (352, 0), (354, 0), (358, 46, "back"), (366, 30), (372, 10), (400, 0), (480, 0)),      # right paw (bat) / both (stretch)
    both=Tr((1, 0), (300, 0), (306, 1), (372, 1), (400, 0), (480, 0)),
    # tail
    tup=Tr((1, 4), (50, 4), (56, 28), (64, 40), (86, 30), (104, 22), (107, 62), (118, 46), (124, 20), (150, 50), (180, 62), (288, 70),
           (300, 60), (318, 40), (338, 55), (344, 30), (352, 30), (358, 84, "back"), (400, 80), (420, 30), (440, 6), (480, 5)),
    tcurl=Tr((1, 26), (50, 26), (60, 8), (104, 5), (124, 12), (180, 6), (288, 7), (344, 12), (358, 4), (400, 6), (420, 16), (440, 27), (480, 28)),
    tbend=Tr((1, 0), (50, 0), (60, 9), (180, 10), (288, 8), (344, 4), (358, 12), (400, 12), (420, 4), (440, 0), (480, 0)),
    tswish=Tr((1, 5), (26, 2), (50, 2), (56, 9), (88, 14), (104, 26), (108, 4), (150, 12), (180, 8), (288, 8), (296, 3), (344, 2), (358, 16),
              (400, 12), (440, 5), (480, 4)),
)
EAR_TWITCH = pulses((48, 1.0, 3), (51, -0.6, 2), (94, 0.5, 2), (160, 0.6, 3), (348, 0.9, 2), (408, 0.5, 3), (466, 0.4, 3))

# what she is looking at (world)
TREE_TOP = (A.TIP[0], A.TIP[1], A.TIP[2] + 0.05)
LOOK = VTr((1, TREE_TOP), (48, TREE_TOP), (56, tuple(STAR0)), (118, tuple(STAR0)), (124, (-0.5, -0.14, 0.14)), (132, tuple(STAR0)),
           (178, tuple(STAR0)), (186, (-0.3, 0.6, 0.3)), (200, (0.0, 0.5, 0.45)), (219, (0.34, 0.74, 0.75)), (239, (0.64, 0.88, 1.0)),
           (262, (0.9, 0.9, 0.9)), (268, (0.64, 0.5, 0.2)), (278, (0.64, 0.5, 0.2)), (288, TREE_TOP), (334, TREE_TOP), (338, tuple(TIP_STAR)),
           (396, tuple(TIP_STAR)), (406, (1.0, 0.75, 0.6)), (418, (0.9, 0.2, 0.5)), (432, (0.3, -4.0, 0.95)), (462, (0.3, -4.0, 0.95)),
           (474, (0.5, -3.0, 1.25)), (480, (0.5, -3.0, 1.25)))
HEAD_SHARE = Tr((1, 0.75), (166, 0.75), (176, 0.9), (480, 0.8))

# the star
GLOW = Tr((1, 0.0), (F_GLINT - 2, 0.0), (F_GLINT, 0.30, "out"), (F_GLINT + 5, 0.0), (116, 0.0), (119, 0.34, "out"), (128, 0.05), (141, 0.05),
          (144, 0.30, "out"), (152, 0.10), (160, 0.12), (168, 0.20), (180, 0.14), (288, 0.10), (330, 0.10), (334, 0.0), (346, 0.0),
          (348, 0.22), (349, 0.02), (351, 0.30), (352, 0.05), (356, 1.25, "out"), (364, 1.0), (480, 1.0))
WARM = Tr((1, 0.0), (F_WAVE, 0.0), (424, 1.0), (480, 1.0))
STAR_FLOOR = VTr((1, tuple(STAR0)), (117, tuple(STAR0)), (121, tuple(STAR0 + Vector((-0.02, 0.0, 0.055))), "out"), (126, tuple(STAR0 + Vector((-0.035, 0.0, 0.0))), "in"),
                 (143, tuple(STAR0 + Vector((-0.035, 0.0, 0.0)))), (150, tuple(STAR0 + Vector((-0.095, -0.03, 0.0))), "out"), (480, tuple(STAR0 + Vector((-0.095, -0.03, 0.0)))))
STAR_SPIN = Tr((1, 20), (117, 20), (126, 95, "out"), (143, 95), (156, 330, "out"), (480, 330))


def hop_state(f):
    """-> (pos Vector, air 0..1, squash multiplier, tuck 0..1)."""
    pos, air, sq, tuck = None, 0.0, 1.0, 0.0
    for f0, f1, a, b, h in HOPS:
        a, b = Vector(a), Vector(b)
        if f < f0:
            if pos is None:
                pos = a
            if f >= f0 - 5:                                     # anticipation crouch
                sq *= 1 - 0.20 * _ease((f - (f0 - 5)) / 5, "io")
            break
        if f <= f1:
            t = (f - f0) / (f1 - f0)
            pos = a.lerp(b, _ease(t, "lin"))
            pos.z = a.z + (b.z - a.z) * t + h * 4 * t * (1 - t)
            air = 1.0
            sq *= 1.0 + 0.16 * abs(2 * t - 1) ** 1.5              # stretch on take-off and coming down
            tuck = math.sin(math.pi * t)
            break
        pos = b
        k = f - f1
        if k < 14:                                              # landing squash, damped bounce back
            sq *= 1 - 0.26 * math.exp(-k / 3.2) * math.cos(k * 0.95)
    return pos, air, sq, tuck


def flick(f):
    return 0.72 + 0.28 * math.sin(f * 2.13) * math.sin(f * 0.71 + 1.0)


# ================================================================ world + light
def build_world():
    w = bpy.data.worlds.new("night")
    w.use_nodes = True
    bpy.context.scene.world = w
    bg = w.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = (0.010, 0.022, 0.055, 1)
    bg.inputs[1].default_value = 1.0


def spot(name, loc, target, watts, color, cone, blend=0.5, size=0.3, vol=1.0):
    o = fk.light("SPOT", name, loc, watts, color, size=size)
    o.data.spot_size = D(cone)
    o.data.spot_blend = blend
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    try:
        o.data.volume_factor = vol
    except AttributeError:
        pass
    return o


def area(name, loc, target, watts, color, size):
    o = fk.light("AREA", name, loc, watts, color, size=size)
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def build_lights():
    L = {}
    moon = (0.50, 0.66, 1.0)
    W = A.WIN
    wc = Vector(((W["x0"] + W["x1"]) / 2, W["y"], (W["z0"] + W["z1"]) / 2))
    pool = Vector((A.POOL[0] + 0.25, A.POOL[1] + 0.25, 0.0))
    src = wc + (wc - pool).normalized() * 9.0
    # KEY: the moon through the window - a hard-edged pool on the floor and a shaft in the haze
    L["moon"] = spot("moon", src, pool, 62000, moon, 13.0, 0.25, 0.10, vol=float(os.environ.get("SK_MOONVOL", 1.0)))
    # sky glow pouring in through the glass (soft, wide)
    L["sky"] = area("sky", wc + Vector((0, 0.5, 0.2)), (0.1, 0.0, 0.6), 130, (0.35, 0.52, 1.0), 1.3)
    L["sky"].visible_camera = False
    # soft cool top light = bounce off the ceiling, so shapes in the shadows still read
    L["top"] = area("top", (0.4, -0.4, 2.9), (0.4, 0.4, 0.0), 60, (0.30, 0.46, 1.0), 3.0)
    L["tree"] = area("tree_fill", (-0.6, -1.6, 2.2), (0.95, 0.9, 0.7), 26, (0.35, 0.5, 1.0), 1.5)
    # FILL: cool, from camera side, very low
    L["fill"] = area("fill", (-1.5, -4.5, 3.0), (0.2, 0.3, 0.5), 60, (0.25, 0.42, 1.0), 5.0)
    # eye light: specular only, so there is always life in her eyes
    L["eye"] = area("eye", (-0.6, -3.2, 1.3), (0.2, 0.3, 0.5), 5, (0.7, 0.82, 1.0), 1.4)
    L["eye"].visible_diffuse = False
    for k in ("sky", "top", "tree", "fill", "eye"):
        L[k].visible_volume_scatter = False
    L["cool"] = [(L[k], L[k].data.energy) for k in ("moon", "sky", "top", "fill", "tree")]
    # WARM: the tree's glow once the lights wake (fades in with WARM)
    L["warm"] = []
    cx, cy = A.TREE
    for i, (loc, w, sz) in enumerate([((cx - 0.75, cy - 0.75, 0.75), 80, 0.6), ((cx + 0.6, cy - 0.85, 0.5), 60, 0.6),
                                      ((cx - 0.15, cy - 0.95, 1.35), 60, 0.5), ((cx, cy - 0.5, 0.25), 24, 0.3)]):
        p = fk.light("POINT", "warm%d" % i, loc, 0.0, (1.0, 0.62, 0.26), size=sz)
        p.data.volume_factor = 0.0
        p.visible_volume_scatter = False
        L["warm"].append((p, w))
    wf = area("warm_fill", (0.0, -3.5, 1.6), (0.5, 0.5, 0.6), 0.0, (1.0, 0.66, 0.34), 4.0)
    L["warm"].append((wf, 170))
    return L


def build_haze():
    c = fk.prim("cube", "haze", (0, -1.0, 1.6), (0, 0, 0), (8.2, 6.4, 3.1), A.mat_haze(0.035, (0.60, 0.72, 1.0), 0.5))
    c.visible_shadow = False
    return c


# ================================================================ bake the performance
def keyobj(o, f, loc=None, rot=None, scale=None):
    if loc is not None:
        o.location = loc
        o.keyframe_insert("location", frame=f)
    if rot is not None:
        o.rotation_euler = rot
        o.keyframe_insert("rotation_euler", frame=f)
    if scale is not None:
        o.scale = scale
        o.keyframe_insert("scale", frame=f)


def clampf(v, lo, hi):
    return max(lo, min(hi, v))


def animate(R, S, L, bulbs, snow):
    R["head"].rotation_mode = "XYZ"
    S["root"].rotation_mode = "XYZ"
    for e in R["eyes"]:
        e.rotation_mode = "XYZ"
    sk = R["mouth"].data.shape_keys.key_blocks
    s_lean, s_side = Spring(2.4, 0.38, D(T["lean"](1))), Spring(2.6, 0.32)
    s_hy, s_hp = Spring(2.6, 0.62), Spring(2.6, 0.62)
    s_ear = [Spring(4.0, 0.30), Spring(4.3, 0.28)]
    s_arm = Spring(2.4, 0.4)
    s_tail = [Spring(1.9 - 0.12 * i, 0.38) for i in range(A.TAIL_N)]
    s_tlift = Spring(2.0, 0.4, D(T["tup"](1)))
    prev_z, prev_yaw, first = 0.0, T["yaw"](1), True
    star_mouth = Vector(A.MOUTH) + Vector((0.0, -0.034, -0.030))
    for f in range(0, LAST + 2):
        pos, air, hsq, tuck = hop_state(f)
        yaw = D(T["yaw"](f))
        wig = T["wiggle"](f) * math.sin(f * 2.1)
        lean = s_lean.step(D(T["lean"](f)))
        side = s_side.step(D(T["side"](f) + 7 * wig))
        sq = T["squash"](f) * hsq
        vz = 0.0 if first else pos.z - prev_z
        dyaw = 0.0 if first else yaw - prev_yaw
        prev_z, prev_yaw, first = pos.z, yaw, False
        M_root = Matrix.Translation(pos) @ Matrix.Rotation(yaw, 4, "Z")
        keyobj(R["root"], f, loc=pos, rot=(0, 0, yaw))
        body_rot = Euler((lean, side, D(5) * wig), "XYZ")
        xy = 1 / math.sqrt(sq)
        keyobj(R["body"], f, loc=(0.012 * wig, 0, 0), rot=body_rot, scale=(xy, xy, sq))
        M_body = M_root @ Matrix.Translation((0.012 * wig, 0, 0)) @ body_rot.to_matrix().to_4x4() @ Matrix.Diagonal((xy, xy, sq, 1))
        # ---- head: turn toward the look target (head takes a share, the eyes do the rest)
        tgt = LOOK(f)
        M_neck = M_body @ Matrix.Translation(A.NECK)
        d = M_neck.inverted() @ tgt - Vector(A.HC)
        want_y = clampf(math.atan2(d.x, -d.y), D(-80), D(80))
        want_p = clampf(math.atan2(d.z, math.hypot(d.x, d.y)), D(-40), D(52))
        share = HEAD_SHARE(f)
        hy = s_hy.step(want_y * share)
        hp = s_hp.step(want_p * share) + D(T["hpitch"](f))
        head_rot = Euler((-hp - 0.25 * lean, D(T["htilt"](f)), hy), "XYZ")
        keyobj(R["head"], f, rot=head_rot)
        M_head = M_neck @ head_rot.to_matrix().to_4x4()
        Mi = M_head.inverted()
        for i, e in enumerate(R["eyes"]):
            dd = (Mi @ tgt) - Vector(A.EYE_POS[i])
            ey = clampf(math.atan2(dd.x, -dd.y), D(-26), D(26))
            ep = clampf(math.atan2(dd.z, math.hypot(dd.x, dd.y)), D(-20), D(26))
            keyobj(e, f, rot=(-ep, 0, ey))
            b = max(T["blink"](f), T["slow"](f))
            u = max(0.5 * T["lid"](f), b)
            lo = max(0.7 * T["lidlo"](f), 0.9 * b)
            keyobj(R["lid_up"][i], f, rot=(D(-62 + 84 * u) - 0.22 * ep, 0, 0))
            keyobj(R["lid_lo"][i], f, rot=(D(62 - 47 * lo) - 0.25 * ep, 0, 0))
            e.color = (1, 1, 1, 0.30 + 0.70 * T["pupil"](f))
            e.keyframe_insert("color", frame=f, index=3)
        # ---- ears: droop / perk, twitch, drag behind vertical motion
        for i, piv in enumerate(R["ears"]):
            sx = -1 if i == 0 else 1
            dr = T["droop"](f) + (EAR_TWITCH(f) if i == 0 else 0.6 * EAR_TWITCH(f + 1))
            lag = s_ear[i].step(-vz * 9.0 + abs(dyaw) * 0.5)
            keyobj(piv, f, rot=(D(-8) - D(26) * max(dr, 0) - lag * 0.8, sx * (D(20) + D(40) * dr + 0.4 * lag), sx * D(12) * dr))
        # ---- mouth
        o = T["mouth_o"](f)
        sk["smile"].value, sk["frown"].value = T["smile"](f), T["frown"](f)
        for k in ("smile", "frown"):
            sk[k].keyframe_insert("value", frame=f)
        keyobj(R["mouth_o"], f, scale=(max(0.0005, 0.011 * o), 0.006, max(0.0005, 0.013 * o)))
        # ---- arms
        al = s_arm.step(lean)
        for i, piv in enumerate(R["arms"]):
            sx = -1 if i == 0 else 1
            use = T["both"](f) if i == 0 else 1.0
            sw = D(T["swing"](f)) + D(T["reach"](f)) * use + 0.8 * (al - lean) + D(40) * tuck - 0.9 * lean
            ab = D(4) + D(10) * tuck + D(14) * T["both"](f) * (T["reach"](f) / 110.0)
            keyobj(piv, f, rot=(-sw, -sx * ab, 0))
        # ---- hind feet: planted on the ground, tucked in the air
        for i, piv in enumerate(R["feet"]):
            sx = -1 if i == 0 else 1
            keyobj(piv, f, loc=(sx * (0.085 + 0.012 * max(0.0, 1 - sq) * 3), -0.075 + 0.02 * tuck, 0.02 * tuck), rot=(D(30) * tuck, 0, 0))
        # ---- tail: lift, curl, travelling swish, follow-through
        lift = s_tlift.step(D(T["tup"](f)) + vz * 6.0)
        amp = D(T["tswish"](f))
        for i, piv in enumerate(R["tail"]):
            sw = s_tail[i].step(amp * math.sin(f * 0.21 - i * 0.55) - dyaw * (0.9 + 0.25 * i))
            if i == 0:
                keyobj(piv, f, rot=(lift - lean * 0.9, 0, D(T["tcurl"](f)) * 0.6 + sw * 0.5))
            else:
                keyobj(piv, f, rot=(D(T["tbend"](f)) * (0.5 + 0.2 * i), 0, D(T["tcurl"](f)) + sw))
        # ---- the star: floor -> mouth -> tree top
        floor_p = STAR_FLOOR(f)
        floor_r = Euler((D(60), 0, D(STAR_SPIN(f))), "XYZ")
        M_m = M_head @ Matrix.Translation(star_mouth) @ Euler((D(-18), D(12), 0), "XYZ").to_matrix().to_4x4()
        mouth_p, mouth_q = M_m.to_translation(), M_m.to_quaternion()
        a = _ease(clampf((f - F_PICK0) / (F_PICK1 - F_PICK0), 0, 1), "io")
        b = _ease(clampf((f - F_PUT0) / (F_PUT1 - F_PUT0), 0, 1), "io")
        p = floor_p.lerp(mouth_p, a)
        q = floor_r.to_quaternion().slerp(mouth_q, a)
        if b > 0:
            p = mouth_p.lerp(TIP_STAR, b)
            q = mouth_q.slerp(Euler((0, 0, D(-28)), "XYZ").to_quaternion(), b)
        keyobj(S["root"], f, loc=p, rot=q.to_euler("XYZ"))
        g = GLOW(f) * (flick(f) if f < F_LIT + 4 else 0.93 + 0.07 * math.sin(f * 0.5))
        for o_ in (S["mesh"], S["socket"]):
            o_.color = (1, 1, 1, g)
            o_.keyframe_insert("color", frame=f, index=3)
        S["light"].data.energy = g * 9.0
        S["light"].data.keyframe_insert("energy", frame=f)
        w = WARM(f)
        for lo_, base in L["warm"]:
            lo_.data.energy = base * w
            lo_.data.keyframe_insert("energy", frame=f)
        for lo_, base in L["cool"]:
            lo_.data.energy = base * (1 - 0.45 * w)
            lo_.data.keyframe_insert("energy", frame=f)
    # ---- fairy lights: a wave rolling down from the star, then a gentle twinkle
    rng = np.random.default_rng(9)
    zs = [p[2] for (o, c), p in zip(bulbs, [b[0].location for b in bulbs])]
    ztop, zbot = max(zs), min(zs)
    for (o, c), z in zip(bulbs, zs):
        t0 = F_WAVE + 2 + 34 * (ztop - z) / (ztop - zbot) + rng.uniform(-2, 2)
        ph = rng.uniform(0, math.tau)
        for f in range(F_WAVE - 2, LAST + 2, 2):
            k = clampf((f - t0) / 4.0, 0, 1)
            v = k * (1.0 + 0.5 * math.exp(-max(f - t0 - 4, 0) / 5.0)) * (0.85 + 0.15 * math.sin(f * 0.23 + ph))
            o.color = (*c, v)
            o.keyframe_insert("color", frame=f, index=3)
    # ---- snow drifting past the window (linear, seamless)
    for o, x, y, z0, sp, ph in snow:
        for f in range(0, LAST + 2, 4):
            z = 3.4 - ((z0 + sp * f / FPS) % 3.4)
            keyobj(o, f, loc=(x + 0.06 * math.sin(f * 0.05 + ph), y, z))
        fk.interp(o, "LINEAR", path="location")


# ================================================================ cameras
def cam(shot, lens, pos, aim, fstop=2.0, focus=None, lens_keys=None):
    tgt = fk.empty("aim_" + shot["name"], aim[0][1])
    c = fk.camera("cam_" + shot["name"], lens, pos[0][1], tgt, None, clip_end=300)
    c.data.sensor_width = 36
    for f, p in pos:
        fk.key(c, "location", f, p)
    for f, p in aim:
        fk.key(tgt, "location", f, p)
    foc = tgt
    if focus:
        foc = fk.empty("focus_" + shot["name"], focus[0][1])
        for f, p in focus:
            fk.key(foc, "location", f, p)
    c.data.dof.use_dof = True
    c.data.dof.focus_object = foc
    c.data.dof.aperture_fstop = fstop
    c.data.dof.aperture_blades = 0
    for f, v in lens_keys or []:
        fk.key(c.data, "lens", f, v)
    shot["cam"] = c
    return c


def build_cameras():
    s = {x["name"]: x for x in SHOTS}
    cam(s["dark"], 35, [(1, (-0.60, -2.9, 0.36)), (84, (-0.48, -2.45, 0.34))], [(1, (0.34, 0.4, 0.64)), (84, (0.36, 0.4, 0.60))], 2.8,
        focus=[(1, (0.3, 0.05, 0.35))])
    cam(s["find"], 50, [(85, (-1.42, -1.30, 0.20)), (140, (-1.34, -1.22, 0.21)), (180, (-1.22, -1.08, 0.22))],
        [(85, (-0.05, 0.02, 0.24)), (118, (-0.30, -0.06, 0.22)), (180, (-0.30, -0.08, 0.20))], 2.4,
        focus=[(85, (0.3, 0.0, 0.3)), (106, (0.3, 0.0, 0.3)), (118, (-0.25, -0.08, 0.25))])
    cam(s["climb"], 35, [(181, (-0.75, -2.35, 0.34)), (230, (-0.45, -2.45, 0.55)), (288, (-0.10, -2.50, 0.86))],
        [(181, (-0.20, 0.1, 0.30)), (205, (-0.15, 0.4, 0.32)), (224, (0.10, 0.5, 0.52)), (244, (0.36, 0.74, 0.76)), (268, (0.62, 0.88, 0.98)),
         (288, (0.66, 0.88, 0.98))], 2.8, focus=[(181, P1), (205, F1), (224, G1), (244, G2), (268, G3)])
    cam(s["place"], 62, [(289, (1.62, -0.32, 1.02)), (372, (1.50, -0.22, 1.08))],
        [(289, (0.80, 0.87, 1.00)), (372, (0.80, 0.87, 1.05))], 2.2,
        focus=[(289, (0.70, 0.86, 1.02))])
    cam(s["glow"], 32, [(373, (0.30, -1.75, 0.80)), (480, (-0.10, -3.1, 0.92))], [(373, (0.74, 0.88, 0.88)), (480, (0.42, 0.7, 0.80))], 2.8,
        focus=[(373, (0.64, 0.88, 0.95))])
    fk.bind_shots(SHOTS)


# ================================================================ render
def setup_render():
    sc = fk.setup_render(args, res=RES, fps=FPS)
    sc.render.image_settings.color_depth = "16"
    sc.render.image_settings.compression = 30
    sc.render.use_motion_blur = not (args.no_mblur or args.stills or args.frames)
    sc.render.motion_blur_shutter = 0.5
    if sc.render.engine == "CYCLES":
        cy = sc.cycles
        cy.samples = args.samples or (12 if args.draft else 16)
        cy.use_adaptive_sampling = False
        cy.use_denoising = True
        cy.denoiser = "OPENIMAGEDENOISE"
        cy.denoising_input_passes = "RGB_ALBEDO_NORMAL"
        try:
            cy.denoising_prefilter = "ACCURATE"
            cy.denoising_use_gpu = True
        except Exception:  # noqa: BLE001
            pass
        cy.max_bounces, cy.diffuse_bounces, cy.glossy_bounces = 5, 2, 3
        cy.transmission_bounces, cy.volume_bounces, cy.transparent_max_bounces = 4, 0, 8
        cy.sample_clamp_indirect = 4.0
        cy.sample_clamp_direct = 0.0
        cy.caustics_reflective = cy.caustics_refractive = False
        cy.blur_glossy = 1.0
        cy.use_light_tree = True
        cy.volume_step_rate = 4.0
        cy.seed = 3
        cy.use_animated_seed = False
        cy.filter_width = 1.5
        sc.render.use_persistent_data = False   # ON made every motion-blurred frame take 40 s here (5.3, hair curves)
        try:
            sc.cycles_curves.shape = "RIBBONS"
            sc.cycles_curves.subdivisions = 2
        except Exception as ex:  # noqa: BLE001
            print("[film] curve settings skipped:", ex)
    return sc


def render():
    import time
    sc = bpy.context.scene
    if args.stills or args.frames or sc.render.engine != "CYCLES" or args.samples or args.draft:
        return fk.render(SHOTS, args)
    out = os.path.abspath(args.out)
    os.makedirs(out, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "film.blend"))
    for sh in SHOTS:
        if args.shot and sh["name"] != args.shot:
            continue
        t0 = time.time()
        sc.cycles.samples = int(os.environ.get("SK_SPP", sh["spp"]))
        sc.frame_start, sc.frame_end = sh["start"], sh["end"]
        if os.environ.get("SK_RANGE"):
            sc.frame_start, sc.frame_end = (int(v) for v in os.environ["SK_RANGE"].split(","))
        sc.camera = sh["cam"]
        sc.render.filepath = os.path.join(out, "frame_")
        bpy.ops.render.render(animation=True)
        n = sc.frame_end - sc.frame_start + 1
        print("[film] shot %s done: %d frames, %.0f s, %.1f s/frame" % (sh["name"], n, time.time() - t0, (time.time() - t0) / n), flush=True)


def main():
    fk.reset()
    build_world()
    A.build_room()
    A.build_gifts()
    tree = A.build_tree()
    bulbs = A.build_bulbs(tree["bulbs"])
    A.build_baubles(tree["tips"])
    snow = A.build_snow()
    R = A.build_kitten(FUR)
    S = A.build_star()
    L = build_lights()
    build_haze()
    animate(R, S, L, bulbs, snow)
    # motion blur: everything moves rigidly, so skip deformation blur; fully static props skip blur altogether
    for o in bpy.data.objects:
        o.cycles.use_deform_motion = False
        top = o
        while top.parent is not None:
            top = top.parent
        moving = top.name.startswith(("cat_", "star_", "flake")) or o.type in ("CAMERA", "EMPTY")
        if not moving:
            o.cycles.use_motion_blur = False
    build_cameras()
    setup_render()
    fk.bloom(strength=0.5, threshold=2.5)
    render()


main()

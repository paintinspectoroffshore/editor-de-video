"""LITTLE LIGHT - a 20 s short (480 frames @ 24 fps, 1920x804 scope), path-traced in Cycles.

Pip, a mushroom kid, is alone and afraid in a cold moonlit glade. A dying firefly falls at
his feet; he shelters it in his hands, its light comes back - and the whole forest answers.

BEAT SHEET
  alone    001-084  wide, slow push-in. Blue moon shafts. Pip hugs himself, shivers, looks left/right,
                    flinches at a twig snap, then spots a faint light sinking through the trees.
  fall     085-180  medium. The sputtering light tumbles down past him and lands. Pip startles, hops back,
                    yanks his cap over his eyes, trembles ... then one eye peeks out.
  rescue   181-288  low close-up, firefly foreground. It tries to fly, flops, its glow fading.
                    Pip tilts his head, hops closer (rack focus), crouches, cups his hands round it.
                    The light almost dies ... then swells.
  warmth   289-372  close on Pip's face, gold light blooming from below. Eyes widen, smile.
                    The firefly lifts to his nose, loops around his head; Pip giggles.
  glade    373-480  crane up and back. The firefly spirals up, flashes - and hundreds of lights wake
                    across the glade in a spreading wave. Cold blue turns warm gold. It settles on Pip's cap.
"""
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".claude", "skills", "blender-film", "scripts"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import filmkit as fk  # noqa: E402
import assets as A    # noqa: E402

if "--engine" not in sys.argv:
    sys.argv += ["--engine", "cycles"] if "--" in sys.argv else ["--", "--engine", "cycles"]
args = fk.parse_args()
LIGHT = bool(os.environ.get("LL_LIGHT"))        # thin foliage for fast previews
RES = (1920, 804)
FPS = 24
D = math.radians

SHOTS = [
    {"name": "alone", "start": 1, "end": 84, "key": 44, "spp": 18},
    {"name": "fall", "start": 85, "end": 180, "key": 122, "spp": 16},
    {"name": "rescue", "start": 181, "end": 288, "key": 270, "spp": 14},
    {"name": "warmth", "start": 289, "end": 372, "key": 330, "spp": 12},
    {"name": "glade", "start": 373, "end": 480, "key": 470, "spp": 18},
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
    if kind == "back":                       # overshoot then settle
        c = 1.9
        return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2
    if kind == "hold":
        return 0.0 if t < 1 else 1.0
    return t * t * t * (t * (6 * t - 15) + 10)   # "io": smootherstep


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


class Spring:
    """Second-order follower for overlap / follow-through (per-frame units)."""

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


# ================================================================ Pip's performance (all in frames / degrees)
P0, P1, P2, P3 = (0.0, 0.0), (-0.04, 0.30), (0.14, 0.02), (0.36, -0.36)
HOPS = [  # f_takeoff, f_land, from, to, height
    (131, 141, P0, P1, 0.24),
    (222, 231, P1, P2, 0.13),
    (237, 247, P2, P3, 0.15),
    (348, 354, P3, P3, 0.045),
    (357, 363, P3, P3, 0.035),
    (427, 437, P3, P3, 0.14),
]
T = dict(
    yaw=Tr((1, 0), (18, 0), (26, -14), (40, -14), (48, 13), (58, 13), (64, 0), (88, -4), (100, -20), (112, -14), (128, 12),
           (150, 8), (190, 8), (204, 20), (236, 18), (250, 9), (300, 9), (322, -14), (334, -12), (346, 26), (360, -18), (372, 2), (404, 0), (420, -42), (436, -30),
           (452, 34), (462, 20), (474, 4)),
    lean=Tr((1, 4), (58, 4), (62, 12, "out"), (72, -5), (92, -5), (104, -10), (122, -4), (128, 9), (133, -16, "out"),
            (142, 4), (150, 15), (192, 15), (208, 5), (214, 5), (221, 13), (224, -6), (232, 6), (238, -6), (248, 10),
            (262, 15), (296, 15), (326, -7), (346, 0), (372, -3), (384, -12), (404, -13), (420, -7), (452, -7), (468, -4)),
    side=Tr((1, 0), (196, 0), (208, 10), (216, 10), (222, 0), (330, 0), (340, 6), (352, -5), (364, 4), (372, 0),
            (440, 0), (462, 4), (474, -2), (480, 0)),
    squash=Tr((1, 1), (59, 1), (62, 0.87, "out"), (70, 1.0), (144, 1.0), (150, 0.88), (194, 0.88), (208, 1.0), (250, 1.0),
              (262, 0.82), (296, 0.82), (322, 1.03), (332, 1.0)),
    capx=Tr((1, 1), (59, 1), (62, 20, "out"), (72, -5), (92, -6), (120, -8), (128, 4), (144, 6), (150, 27, "back"),
            (164, 27), (176, 2), (194, 2), (210, 2), (250, 0), (262, -9), (296, -9), (326, -6), (372, -2), (384, -11),
            (452, -8), (470, -3)),
    swing=Tr((1, 68), (92, 68), (106, 22), (126, 30), (133, -15, "out"), (142, 20), (150, 72, "back"), (194, 72),
             (210, 30), (250, 22), (262, 40), (278, 96), (300, 98), (322, 100), (334, 92), (346, 70), (350, 96), (364, 74),
             (372, 35), (402, 22), (416, 8), (452, 8), (468, 28)),
    abd=Tr((1, 4), (92, 4), (106, 26), (126, 26), (133, 72, "out"), (142, 40), (150, 2, "back"), (194, 2), (210, 22),
           (250, 24), (262, 26), (278, 13), (300, 13), (322, 16), (334, 30), (346, 34), (350, 10), (364, 8), (372, 40),
           (402, 36), (416, 76), (452, 70), (468, 42)),
    armasym=Tr((1, 0), (404, 0), (420, 14), (436, -10), (452, 12), (468, 0)),     # one arm leads the other
    look_w=Tr((1, 0), (64, 0), (70, 1), (144, 1), (148, 0), (164, 0), (168, 1), (404, 1), (410, 0), (450, 0), (458, 1)),
    look_yaw=Tr((1, -8), (18, -8), (25, -30), (38, -30), (46, 30), (56, 30), (62, 0), (410, 0), (420, -24), (436, -18), (450, 26)),
    look_pit=Tr((1, -6), (18, -4), (25, 5), (38, 2), (46, 6), (56, 4), (62, 8), (410, 24), (436, 20), (450, 26)),
    lid=Tr((1, -0.05), (59, -0.05), (61, 1.0, "in"), (64, 1.0), (68, -0.3, "out"), (144, -0.3), (148, 1.0), (476, 1.0)),   # shared, until hide
    lidL=Tr((1, 0), (148, 1), (164, 1), (170, 0.05), (210, -0.05), (250, 0.0), (264, 0.28), (290, 0.28), (300, -0.32),
            (334, -0.12), (346, -0.1), (350, 0.05), (364, 0.05), (372, -0.15), (452, -0.2), (466, 0.0)),
    lidR=Tr((1, 0), (148, 1), (176, 1), (184, 0.25), (210, -0.05), (250, 0.0), (264, 0.28), (290, 0.28), (300, -0.32),
            (334, -0.12), (346, -0.1), (350, 0.05), (364, 0.05), (372, -0.15), (452, -0.2), (466, 0.0)),
    lidlo=Tr((1, 0.1), (144, 0.1), (150, 0.9), (164, 0.9), (184, 0.15), (300, 0.0), (312, 0.25), (346, 0.3), (350, 0.7),
             (364, 0.7), (372, 0.2), (452, 0.2), (466, 0.6)),
    blink=blink(31, 53, 112, 216, 256, 338, 398, 444),
    pupil=Tr((1, 0.31), (62, 0.25), (144, 0.25), (200, 0.33), (290, 0.34), (312, 0.50), (480, 0.50)),
    smile=Tr((1, 0), (304, 0), (314, 1), (480, 1)),
    frown=Tr((1, 0.7), (92, 0.7), (100, 0.0), (146, 0), (152, 1), (194, 1), (208, 0.3), (250, 0.4), (262, 0.9), (292, 0.9), (300, 0)),
    mouth_o=Tr((1, 0), (59, 0), (62, 0.55, "out"), (72, 0.35), (92, 0.35), (102, 0.8), (128, 0.8), (133, 1.0), (146, 1.0),
               (152, 0), (294, 0), (300, 0.7), (308, 0.7), (316, 0.0), (346, 0), (350, 0.55), (364, 0.5), (370, 0.0),
               (380, 0), (390, 0.6), (404, 0.7), (412, 1.0), (440, 0.9), (456, 0.0)),
    shiver=Tr((1, 0.8), (58, 1.0), (70, 0.5), (92, 0.3), (130, 0.3), (150, 1.6), (176, 1.2), (200, 0.5), (236, 0.0)),
)


def hop_state(f):
    """Root position / height / squash-stretch / foot tuck from the hop table."""
    x, y = P0
    z, sq, tuck = 0.0, 1.0, 0.0
    for f0, f1, a, b, h in HOPS:
        k = min(1.0, h / 0.15)
        if f >= f1:
            x, y = b
        elif f > f0:
            t = (f - f0) / (f1 - f0)
            x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
            z = 4 * h * t * (1 - t)
            tuck = math.sin(math.pi * t)
        env = Tr((f0 - 6, 1), (f0 - 1, 1 - 0.20 * k), (f0 + 2, 1 + 0.16 * k, "out"), (f1 - 3, 1 + 0.06 * k), (f1, 1 + 0.10 * k),
                 (f1 + 2, 1 - 0.22 * k, "out"), (f1 + 6, 1 + 0.07 * k), (f1 + 10, 1 - 0.02 * k), (f1 + 14, 1))
        sq *= env(f)
    return x, y, z, sq, tuck


# ================================================================ firefly's performance
REST = (0.42, -0.74, 0.078)
NOSE = (0.10, -0.80, 0.45)
FLASH = (0.30, -0.45, 2.55)
F_LAND, F_RISE0, F_RISE1, F_LOOP0, F_LOOP1, F_TOP, F_DESC, F_CAP = 130, 294, 326, 334, 372, 402, 440, 462
FX = Tr((56, -3.6), (84, -2.4), (100, -1.35), (116, -0.38), (126, 0.20), (130, 0.36, "lin"), (134, 0.40, "out"), (138, REST[0], "in"),
        (196, REST[0]), (203, REST[0] - 0.05), (209, REST[0] + 0.02, "in"), (F_RISE0, REST[0] + 0.02), (F_RISE1, NOSE[0]))
FY = Tr((56, 2.2), (84, 0.6), (100, -0.2), (116, -0.62), (126, -0.72), (130, -0.72), (138, REST[1]),
        (196, REST[1]), (203, REST[1] - 0.02), (209, REST[1]), (F_RISE0, REST[1]), (F_RISE1, NOSE[1]))
FZ = Tr((56, 4.4), (84, 2.3), (100, 1.42), (116, 0.92), (126, 0.50, "lin"), (130, REST[2], "in"), (134, 0.115, "out"), (138, REST[2], "in"),
        (196, REST[2]), (203, 0.20, "out"), (209, REST[2], "in"), (F_RISE0, REST[2]), (F_RISE1, NOSE[2]))
WOB = Tr((56, 1), (124, 1), (130, 0), (196, 0), (200, 0.5), (208, 0), (F_RISE0, 0), (310, 0.35), (F_LOOP0, 0.3), (F_CAP - 6, 0.3), (F_CAP, 0))
GROUNDED = Tr((129, 0), (132, 1), (196, 1), (198, 0.3), (207, 0.3), (210, 1), (F_RISE0 - 2, 1), (F_RISE0 + 4, 0), (F_CAP - 3, 0), (F_CAP + 2, 0.0))
GLOW = Tr((1, 0.5), (124, 0.42), (130, 0.30), (132, 0.10), (150, 0.16), (196, 0.13), (201, 0.34), (209, 0.07), (240, 0.10),
          (262, 0.06), (272, 0.012), (278, 0.012), (290, 0.30), (304, 0.85), (326, 1.0), (F_TOP - 4, 1.0), (F_TOP + 3, 2.6, "out"),
          (F_TOP + 16, 1.15), (480, 1.1))
FLICK = Tr((1, 0.75), (130, 0.9), (262, 0.9), (276, 0.3), (292, 0.0))        # how badly the light is failing
WARM = Tr((1, 0), (F_TOP + 2, 0), (452, 1.0), (480, 1.0))                     # the glade waking up


def flicker(f):
    s = 0.5 + 0.5 * math.sin(f * 2.13) * math.sin(f * 0.71 + 1.0)
    dip = 1.0 if (math.sin(f * 1.37) + math.sin(f * 0.53 + 2.0)) > -1.2 else 0.25
    d = FLICK(f)
    return (1 - d) + d * (0.35 + 0.65 * s) * dip


def fly_free(f):
    """Firefly world position before it settles on the cap."""
    if f <= F_LOOP0:
        p = Vector((FX(f), FY(f), FZ(f)))
    else:
        if f <= F_LOOP1:                                     # one loop round Pip's head
            t = (f - F_LOOP0) / (F_LOOP1 - F_LOOP0)
            te = _ease(min(1, t * 6), "in") / 6 if t < 1 / 6 else t      # ease away from the hover
            ph = math.tau * (0.92 * te + 0.08 * _ease(t, "io"))
            r = 0.50 + 0.06 * math.sin(math.pi * t)
            z = NOSE[2] + 0.12 + 0.40 * t
        else:                                                # spiral up to the flash point, hang, come down
            t = min(1.0, (f - F_LOOP1) / (F_TOP - F_LOOP1))
            ph = math.tau * (1 + 0.85 * t) + 0.25 * math.sin((f - F_TOP) * 0.11) * (f > F_TOP)
            r = 0.56 - 0.26 * _ease(t, "io") + 0.06 * math.sin((f - F_TOP) * 0.17) * (f > F_TOP)
            z = NOSE[2] + 0.52 + (FLASH[2] - NOSE[2] - 0.52) * _ease(t, "io")
            if f > F_TOP:
                z += 0.07 * math.sin((f - F_TOP) * 0.21)
        c = Vector((P3[0], P3[1] - 0.0))
        nose_r = math.hypot(NOSE[0] - P3[0], NOSE[1] - P3[1])
        ph0 = math.atan2(NOSE[0] - P3[0], -(NOSE[1] - P3[1]))
        rr = nose_r + (r - nose_r) * min(1.0, (f - F_LOOP0) / 8.0)
        p = Vector((c.x + rr * math.sin(ph0 + ph), c.y - rr * math.cos(ph0 + ph), z))
    w = WOB(f)
    p += Vector((0.07 * math.sin(f * 0.83) + 0.03 * math.sin(f * 2.1), 0.05 * math.sin(f * 0.61 + 1.0),
                 0.06 * math.sin(f * 1.17 + 0.5) + 0.025 * math.sin(f * 2.7))) * w
    return p


# ================================================================ world
def build_world():
    w = bpy.data.worlds.new("night")
    w.use_nodes = True
    bpy.context.scene.world = w
    nt = w.node_tree
    bg = nt.nodes.get("Background")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs[2], ramp.inputs[0])
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0.45, (0.010, 0.022, 0.050, 1)
    e[1].position, e[1].color = 0.95, (0.002, 0.005, 0.016, 1)
    nt.links.new(ramp.outputs[0], bg.inputs[0])
    bg.inputs[1].default_value = 1.0


def spot(name, loc, target, watts, color, cone, blend=0.5, size=0.3, gobo=None, vol=1.0):
    o = fk.light("SPOT", name, loc, watts, color, size=size)
    o.data.spot_size = D(cone)
    o.data.spot_blend = blend
    d = Vector(target) - Vector(loc)
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    try:
        o.data.volume_factor = vol
    except AttributeError:
        pass
    if gobo:                               # break the beam into dappled, canopy-filtered shafts
        try:
            o.data.use_nodes = True
            nt = o.data.node_tree
            em = next(n for n in nt.nodes if n.type == "EMISSION")
            tc = nt.nodes.new("ShaderNodeTexCoord")
            no = nt.nodes.new("ShaderNodeTexNoise")
            no.inputs["Scale"].default_value = gobo[0]
            no.inputs["Detail"].default_value = 2.0
            mr = nt.nodes.new("ShaderNodeMapRange")
            mr.interpolation_type = "SMOOTHSTEP"
            mr.inputs[1].default_value, mr.inputs[2].default_value = gobo[1], gobo[1] + 0.12
            mr.inputs[3].default_value, mr.inputs[4].default_value = gobo[2], 1.0
            nt.links.new(tc.outputs["Normal"], no.inputs["Vector"])
            nt.links.new(no.outputs[0], mr.inputs[0])
            nt.links.new(mr.outputs[0], em.inputs["Strength"])
        except Exception as ex:  # noqa: BLE001
            print("[film] gobo skipped:", ex)
    return o


def build_lights():
    L = {}
    moon = (0.50, 0.66, 1.0)
    # KEY/RIM: moon from behind-left, dappled; the pool Pip stands in
    L["moon"] = spot("moon", (-8.5, 12.0, 21.0), (0.15, -0.25, 0.3), 260000, moon, 8.0, 0.6, 0.5, gobo=(34, 0.40, 0.25))
    # more shafts through the canopy for depth
    for i, (loc, tgt, w, cone) in enumerate([((-16, 14, 22), (-5.5, 4.0, 0), 150000, 7), ((2, 22, 24), (3.5, 6.5, 0), 170000, 8),
                                              ((-12, 26, 24), (-2.5, 10.5, 0), 190000, 9), ((14, 20, 23), (8.0, 9.0, 0), 150000, 7),
                                              ((-20, 8, 20), (-8.0, 0.5, 0), 90000, 6)]):
        L["shaft%d" % i] = spot("shaft%d" % i, loc, tgt, w, moon, cone, 0.5, 0.6, gobo=(20 + 3 * i, 0.44, 0.1))
    # FILL: big soft sky bounce from camera side, very low
    L["fill"] = fk.light("AREA", "fill", (3.5, -6.0, 5.0), 130, (0.22, 0.40, 1.0), size=7.0)
    L["fill"].rotation_euler = (Vector((0.2, 0, 0.4)) - L["fill"].location).to_track_quat("-Z", "Y").to_euler()
    # KICKER: cool edge from back-right so the silhouette always separates
    L["kick"] = spot("kick", (5.5, 5.0, 4.0), (0.2, -0.2, 0.5), float(os.environ.get("LL_KICK", 5000)), (0.50, 0.70, 1.0), 16, 0.8, 2.5, vol=0.1)
    # WARM glade lights (fade in with WARM track): firefly-coloured pockets through the haze
    L["warm"] = []
    for i, (loc, w, sz) in enumerate([((-1.6, -2.4, 2.4), 260, 2.5), ((2.8, -1.2, 2.0), 200, 2.0), ((-3.5, 3.0, 2.2), 340, 1.4),
                                      ((3.5, 4.5, 2.6), 420, 1.4), ((0.0, 8.5, 3.0), 650, 1.6), ((-6.5, 8.0, 3.0), 600, 1.6),
                                      ((7.0, 9.5, 3.2), 650, 1.6), ((0.3, 1.9, 1.6), 150, 0.8)]):
        o = fk.light("POINT", "warm%d" % i, loc, w, (1.0, 0.58, 0.20), size=sz)
        o.data.volume_factor = 0.05
        L["warm"].append((o, w))
    L["face"] = fk.light("AREA", "face", (-0.3, -5.0, 0.8), 75, (0.45, 0.62, 1.0), size=1.6)
    L["face"].rotation_euler = (Vector((0.1, 0, 0.45)) - L["face"].location).to_track_quat("-Z", "Y").to_euler()
    L["face"].data.volume_factor = 0.0
    # eye light: specular-only ping so the eyes always have life
    L["eye"] = fk.light("AREA", "eyelight", (1.2, -4.5, 2.2), 60, (0.8, 0.9, 1.0), size=1.2)
    L["eye"].rotation_euler = (Vector((0.2, 0, 0.4)) - L["eye"].location).to_track_quat("-Z", "Y").to_euler()
    try:
        L["eye"].data.diffuse_factor = 0.0
        L["eye"].data.volume_factor = 0.0
    except AttributeError:
        pass
    return L


def build_haze():
    c = fk.prim("cube", "haze", (0, 11, 7.0), (0, 0, 0), (50, 50, 16), A.mat_haze(0.022))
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


def animate(R, F, L, swarm):
    for e in R["eyes"]:
        e.rotation_mode = "XYZ"
    sk = R["mouth"].data.shape_keys.key_blocks
    s_lean, s_side = Spring(2.6, 0.32, D(T["lean"](1))), Spring(2.6, 0.32)
    s_h, s_arm, s_armh = Spring(3.2, 0.35), Spring(2.2, 0.4, D(T["lean"](1))), Spring(2.4, 0.45)
    s_yaw = Spring(2.0, 0.6)
    fly_yaw, prev_p = 0.0, fly_free(0)
    s_fyaw = Spring(3.0, 0.8)
    log = {}
    for f in range(0, LAST + 2):
        px, py, pz, hsq, tuck = hop_state(f)
        sh = T["shiver"](f)
        burst = 0.5 + 0.5 * math.sin(f * 0.19) * math.sin(f * 0.071 + 1.0)
        shv = sh * burst * math.sin(f * math.tau / 3.3)
        yaw = D(T["yaw"](f)) + D(1.5) * shv
        lean, side = D(T["lean"](f)), D(T["side"](f)) + D(0.9) * shv
        breath = 1 + 0.012 * math.sin(f * math.tau / 50)
        sz = T["squash"](f) * hsq * breath
        sxy = 1 / math.sqrt(sz)
        M_root = Matrix.Translation((px + 0.004 * shv, py, pz)) @ Euler((0, 0, yaw)).to_matrix().to_4x4()
        M_body = M_root @ Euler((lean, side, 0)).to_matrix().to_4x4() @ Matrix.Diagonal((sxy, sxy, sz, 1))
        keyobj(R["root"], f, (px + 0.004 * shv, py, pz), (0, 0, yaw))
        keyobj(R["body"], f, rot=(lean, side, 0), scale=(sxy, sxy, sz))
        # --- cap: drags behind the body (follow-through) and squashes on landings
        cl, cs, ch = s_lean.step(lean), s_side.step(side), s_h.step(pz)
        dh = max(-0.12, min(0.12, ch - pz))
        cap_rot = (D(T["capx"](f)) + 1.25 * (cl - lean) + D(1.2) * shv, 1.25 * (cs - side), 1.4 * (s_yaw.step(yaw) - yaw))
        csz = 1 + 1.1 * dh
        cap_scale = (1 / math.sqrt(csz) / sxy * (1 / math.sqrt(1 / sz)) ** 0, 1, csz)
        cap_scale = (1 / math.sqrt(csz), 1 / math.sqrt(csz), csz)
        keyobj(R["cap_piv"], f, rot=cap_rot, scale=cap_scale)
        M_cap = M_body @ Matrix.Translation((0, 0, A.CAP_Z)) @ Euler(cap_rot).to_matrix().to_4x4() @ Matrix.Diagonal((*cap_scale, 1))
        # --- arms: keyed pose + drag from body lean and from vertical motion
        al, ah = s_arm.step(lean), s_armh.step(pz)
        lift = max(-0.3, min(0.9, (ah - pz) * 5.0))
        for i, piv in enumerate(R["arms"]):
            sx = -1 if i == 0 else 1
            asym = D(T["armasym"](f)) * sx
            sw = D(T["swing"](f)) + 1.6 * (al - lean) + asym
            ab = D(T["abd"](f)) + lift - 0.5 * asym
            keyobj(piv, f, rot=(-sw, -sx * ab, 0))
        # --- feet: stay planted through leans, tuck in the air, splay on landing
        for i, piv in enumerate(R["feet"]):
            sx = -1 if i == 0 else 1
            land = max(0.0, 1 - hsq) * 1.2
            keyobj(piv, f, loc=(sx * (0.135 + 0.03 * land), -0.07, 0.03 * tuck), rot=(D(22) * tuck, 0, 0))
        # --- firefly
        pfree = fly_free(f)
        cap_pt = M_cap @ Vector(A.CAP_TOP) + Vector((0, 0, 0.022))
        a = _ease(min(1.0, max(0.0, (f - F_DESC) / (F_CAP - F_DESC))), "io")
        arc = Vector((0, 0, 0.35 * math.sin(math.pi * a) * (1 - a)))
        fp = pfree.lerp(cap_pt, a) + arc
        vel = fp - prev_p
        prev_p = fp.copy()
        g = GROUNDED(f)
        if vel.length > 0.012 and g < 0.5 and f < F_CAP - 2:
            want = math.atan2(vel.x, -vel.y)
            fly_yaw += (want - fly_yaw + math.pi) % math.tau - math.pi
        if f >= F_CAP - 6:                                    # on the cap: turn to look down at Pip's face
            want = yaw + D(180 - 25)
            fly_yaw += ((want - fly_yaw + math.pi) % math.tau - math.pi) * 0.25
        fy = s_fyaw.step(fly_yaw)
        hover = 1 - g
        on_cap = _ease(min(1.0, max(0.0, (f - F_CAP + 2) / 6)), "io")
        pitch = D(-22) * hover * (1 - on_cap) + D(-28) * on_cap   # nose-up in flight; follows the cap's slope at the end
        roll = D(64) * g
        keyobj(F["root"], f, loc=fp, rot=(pitch, roll, fy))
        flap = hover * (1 - on_cap)
        for i, piv in enumerate(F["wings"]):
            sx = -1 if i == 0 else 1
            up = D(18) + D(58) * (1 if f % 2 else -1) * flap + D(8) * math.sin(f * 0.4) * (1 - flap)
            fold = D(62) * (1 - flap)
            keyobj(piv, f, rot=(0, -sx * up * (0.25 + 0.75 * flap), sx * fold))
        gl = GLOW(f) * flicker(f)
        F["abdomen"].color = (1, 1, 1, gl * 5.0 / 15.0)
        F["abdomen"].keyframe_insert("color", frame=f, index=3)
        F["light"].data.energy = gl * 15.0
        F["light"].data.keyframe_insert("energy", frame=f)
        # --- eyes: converge on the firefly (or keyed look), lids, pupils
        tgt = fp
        Mi = M_body.inverted()
        lw = T["look_w"](f)
        for i, e in enumerate(R["eyes"]):
            d = (Mi @ tgt) - Vector(A.EYE_POS[i])
            ty = math.atan2(d.x, -d.y)
            tp = math.atan2(d.z, math.hypot(d.x, d.y))
            ey = lw * ty + (1 - lw) * D(T["look_yaw"](f))
            ep = lw * tp + (1 - lw) * D(T["look_pit"](f))
            ey, ep = max(D(-30), min(D(30), ey)), max(D(-26), min(D(32), ep))
            keyobj(e, f, rot=(-ep, 0, ey))
            b = T["blink"](f)
            u = max(min(1.0, T["lid"](f) + (T["lidL"](f) if i == 0 else T["lidR"](f))) if f >= 148 else T["lid"](f), b)
            if f >= 148:
                u = max(T["lidL"](f) if i == 0 else T["lidR"](f), b)
            lo = max(T["lidlo"](f), 0.9 * b)
            keyobj(R["lid_up"][i], f, rot=(D(-58 + 80 * u) - 0.45 * ep, 0, 0))
            keyobj(R["lid_lo"][i], f, rot=(D(62 - 47 * lo) - 0.25 * ep, 0, 0))
        for e in R["eyes"]:
            e.color = (1, 1, 1, T["pupil"](f))
            e.keyframe_insert("color", frame=f, index=3)
        o = T["mouth_o"](f)
        sk["smile"].value, sk["frown"].value, sk["tiny"].value = T["smile"](f) * (1 - 0.0 * o), T["frown"](f) * (1 - o), min(1.0, o * 2) * (1 - 0.75 * T["smile"](f))
        for k in ("smile", "frown", "tiny"):
            sk[k].keyframe_insert("value", frame=f)
        wide = 1 + 0.5 * T["smile"](f)
        keyobj(R["mouth_o"], f, scale=(max(0.001, 0.034 * o * wide), 0.016, max(0.001, 0.046 * o * (1 - 0.25 * T["smile"](f)))))
        log[f] = dict(fly=fp.copy(), M_body=M_body.copy(), M_cap=M_cap.copy())
        # --- lights that change over the film
        w = WARM(f)
        for lo_, base in L["warm"]:
            lo_.data.energy = base * w
            lo_.data.keyframe_insert("energy", frame=f)
    # --- the glade wakes: a wave of lights spreading out from the flash
    for o, base, ph in swarm:
        o.hide_render = True
        o.keyframe_insert("hide_render", frame=F_TOP)
        o.hide_render = False
        o.keyframe_insert("hide_render", frame=F_TOP + 1)
        dist = math.hypot(base[0] - FLASH[0], base[1] - FLASH[1])
        t0 = F_TOP + 3 + dist * 3.1 + 5 * math.sin(ph * 7.0)
        for f in range(F_TOP, LAST + 2, 2):
            p = base + np.array([0.16 * math.sin(f * 0.045 + ph), 0.16 * math.cos(f * 0.038 + 1.3 * ph), 0.10 * math.sin(f * 0.06 + 2 * ph)])
            keyobj(o, f, loc=p)
            t = (f - t0) / 9.0
            a = 0.0 if t <= 0 else (1.5 * _ease(min(t, 1), "out") if t < 1 else 1.5 - 0.6 * min(1.0, (t - 1) / 1.5))
            a *= 0.82 + 0.18 * math.sin(f * 0.16 + ph * 3)
            o.color = (1, 1, 1, a)
            o.keyframe_insert("color", frame=f, index=3)
    return log


# ================================================================ cameras
def cam(shot, lens, pos, aim, fstop=2.0, focus=None, lens_keys=None):
    """pos / aim / focus: lists of (frame, xyz). Bezier keys = eased moves, zero jitter."""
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
    cam(s["alone"], 42, [(1, (-1.25, -6.6, 0.36)), (84, (-0.85, -5.3, 0.36))], [(1, (0.15, 0, 0.66)), (84, (0.1, 0, 0.64))], 2.2,
        focus=[(1, (0, -0.25, 0.4))])
    cam(s["fall"], 50, [(85, (2.05, -4.3, 0.30)), (180, (1.75, -4.0, 0.24))], [(85, (0.05, -0.2, 0.60)), (128, (0.12, -0.25, 0.56)), (180, (0.12, -0.1, 0.5))],
        2.0, focus=[(85, (0, -0.25, 0.4)), (130, (0, -0.25, 0.4)), (146, (-0.04, 0.05, 0.4))])
    cam(s["rescue"], 38, [(181, (-0.70, -2.30, 0.10)), (230, (-0.80, -2.50, 0.12)), (288, (-1.05, -3.05, 0.15))],
        [(181, (0.22, -0.60, 0.24)), (230, (0.24, -0.58, 0.30)), (288, (0.36, -0.52, 0.42))], 2.0,
        focus=[(181, REST), (216, REST), (252, (0.38, -0.56, 0.25)), (288, (0.38, -0.60, 0.22))])
    cam(s["warmth"], 58, [(289, (1.22, -2.75, 0.36)), (330, (1.02, -2.80, 0.50)), (372, (0.92, -2.85, 0.56))],
        [(289, (0.38, -0.44, 0.31)), (330, (0.38, -0.42, 0.52)), (372, (0.38, -0.40, 0.56))], 2.0,
        focus=[(289, (0.38, -0.60, 0.3)), (330, (0.38, -0.60, 0.45))])
    cam(s["glade"], 30, [(373, (1.0, -3.7, 0.42)), (480, (0.55, -6.4, 1.5))], [(373, (0.36, -0.3, 0.82)), (480, (0.36, 0.8, 1.35))], 2.8,
        focus=[(373, (0.36, -0.5, 0.5))])
    fk.bind_shots(SHOTS)


# ================================================================ render
def setup_render():
    sc = fk.setup_render(args, res=RES, fps=FPS)
    sc.render.image_settings.color_depth = "16"
    sc.render.image_settings.compression = 30
    sc.render.use_motion_blur = not (args.no_mblur or args.stills or args.frames)
    sc.render.motion_blur_shutter = 0.5
    sc.view_settings.exposure = 0.0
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
        cy.max_bounces, cy.diffuse_bounces, cy.glossy_bounces = 4, 2, 2
        cy.transmission_bounces, cy.volume_bounces, cy.transparent_max_bounces = 4, 0, 6
        cy.sample_clamp_indirect = 4.0
        cy.sample_clamp_direct = 0.0
        cy.caustics_reflective = cy.caustics_refractive = False
        cy.blur_glossy = 1.0
        cy.use_light_tree = True
        cy.volume_step_rate = 4.0
        cy.seed = 3
        cy.use_animated_seed = False
        sc.render.use_persistent_data = True
        sc.render.film_filter_size if False else None
        cy.filter_width = 1.5
    return sc


def render():
    """fk.render, but with a per-shot sample count and a timing log."""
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
        sc.cycles.samples = sh["spp"]
        sc.frame_start, sc.frame_end = sh["start"], sh["end"]
        if os.environ.get("LL_RANGE"):               # partial re-render inside one shot
            sc.frame_start, sc.frame_end = (int(v) for v in os.environ["LL_RANGE"].split(","))
        sc.cycles.samples = int(os.environ.get("LL_SPP", sh["spp"]))
        sc.camera = sh["cam"]
        sc.render.filepath = os.path.join(out, "frame_")
        bpy.ops.render.render(animation=True)
        n = sh["end"] - sh["start"] + 1
        print("[film] shot %s done: %d frames, %.0f s, %.1f s/frame" % (sh["name"], n, time.time() - t0, (time.time() - t0) / n), flush=True)


def main():
    fk.reset()
    build_world()
    A.build_ground()
    A.build_flora(light=LIGHT)
    A.build_trees()
    A.build_stones()
    A.build_leaves()
    A.build_mushrooms()
    R = A.build_pip()
    F = A.build_firefly()
    swarm = A.build_swarm()
    L = build_lights()
    build_haze()
    animate(R, F, L, swarm)
    build_cameras()
    setup_render()
    fk.bloom(strength=0.55, threshold=2.5)
    render()


main()

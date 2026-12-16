"""EMBER AND THE RING SUN - a 10 s cinematic short. Path-traced Cycles, everything built from code.
Workflow based on a prompt by @chetaslua - https://x.com/chetaslua

Beat sheet (24 fps, 240 frames, 1920x804)
  afraid   1-64     Rooftop ledge high in a neon cyber city. Ember, a tiny teal baby dragon, huddles and shivers.
                    A flying car screams past behind (f14-28): flinch. The gold glow from the sky starts to
                    flicker (f50) - Ember looks up.
  sky      65-96    Over Ember's shoulder: the Dyson sphere around the sun. One patch of panels sputters and
                    dies (f74). Ember cowers.
  brave    97-168   Close on the face. Gulp (f108), a look down, then the brow sets: Ember stands tall (f122),
                    wings open, breathes in (f146) and blows a first little flame at the sky (f149-170).
  relight  169-204  Over the shoulder again: a spark climbs to the sphere (f162-185), the dead patch blazes on
                    (f186) and the whole sphere surges gold. Ember cheers.
  gold     205-240  Close on the face in warm gold light: wide eyes, pupils grow, turn to us with a happy squint.

Run from this folder:
  blender -b --factory-startup -P film.py -- --stills --draft --out render/stills
  ../../.claude/skills/blender-film-making/scripts/final.sh "afraid sky brave relight gold"
Env: EMBER_SPP overrides samples, EMBER_RANGE=a,b renders part of a shot.
"""
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
SK = os.path.join(HERE, "..", "..", ".claude", "skills")
sys.path[:0] = [os.path.join(SK, "blender-film", "scripts"), os.path.join(SK, "blender-film-making", "scripts"), HERE]
import filmkit as fk   # noqa: E402
import cinekit as ck   # noqa: E402
import kit             # noqa: E402

args = ck.parse_args()
SHOTS = [
    {"name": "afraid", "start": 1, "end": 64, "key": 22, "spp": 14},
    {"name": "sky", "start": 65, "end": 96, "key": 70, "spp": 14},
    {"name": "brave", "start": 97, "end": 168, "key": 154, "spp": 14},
    {"name": "relight", "start": 169, "end": 204, "key": 196, "spp": 14},
    {"name": "gold", "start": 205, "end": 240, "key": 236, "spp": 14},
]
LAST = SHOTS[-1]["end"]
D, Tr = ck.D, ck.Tr

# ---- geography: the dragon sits at the origin facing -Y; the ring sun hangs up and to its front-left
_h = Vector((-0.41, -0.91, 0.0)).normalized()
S = (_h * math.cos(D(20)) + Vector((0, 0, math.sin(D(20))))).normalized()       # direction to the sphere
SPH_R = 24.0
SPH = S * 150.0
_right = S.cross(Vector((0, 0, 1))).normalized()
_up = _right.cross(S).normalized()
PATCH_DIR = (-S + 0.30 * _right - 0.22 * _up).normalized()                       # dead patch, facing the city
PATCH_POS = SPH + PATCH_DIR * SPH_R

# ---- the performance, as data
SQ = Tr((1, 0.90), (14, 0.90), (18, 0.80), (26, 0.86), (60, 0.88), (64, 0.88), (80, 0.84), (96, 0.84), (104, 0.86),
        (108, 0.82), (114, 0.84), (122, 1.12, "back"), (130, 1.04), (138, 1.04), (146, 1.13), (149, 0.94, "in"),
        (160, 0.97), (170, 1.03), (186, 1.03), (192, 1.10, "back"), (204, 1.05), (214, 1.04), (240, 1.04))
STAND = Tr((1, 0), (114, 0), (122, 0.05, "back"), (240, 0.05))
YAW = Tr((1, 22), (12, 26), (18, 10), (26, -28), (38, -24), (46, -8), (52, -10), (60, -22), (96, -22), (104, -20),
         (110, -6), (118, -4), (128, -16), (146, -12), (216, -14), (227, 9, "back"), (240, 9))
PITCH = Tr((1, -4), (14, -4), (18, -14), (26, -2), (46, 0), (52, 2), (60, 20), (96, 20), (104, 18), (108, 6), (112, 14),
           (118, -6), (128, 12), (140, 18), (146, 26), (149, 10, "in"), (166, 14), (180, 24), (198, 24), (205, 16), (216, 16),
           (227, 4, "back"), (240, 4))
ROLL = Tr((1, 0), (216, 0), (228, 9, "back"), (240, 8))
UPLID = Tr((1, -80), (15, -84), (18, -30), (24, -84), (60, -86), (104, -84), (118, -55), (128, -58), (145, -58),
           (149, -36), (160, -40), (166, -70), (186, -86), (216, -86), (227, -72), (240, -72))
LOLID = Tr((1, 72), (116, 72), (124, 50), (146, 50), (149, 30), (166, 60), (205, 72), (216, 72), (227, 26, "back"), (240, 26))
BROW = Tr((1, 14), (114, 14), (122, -14, "back"), (166, -12), (186, 0), (240, 4))       # + worried, - determined
BLINK = ck.blink(40, 108, 133)
PUPIL = Tr((1, 0.36), (186, 0.36), (196, 0.50), (205, 0.50), (212, 0.64, "back"), (240, 0.62))
SHIV = Tr((1, 1), (60, 0.7), (104, 1), (116, 0.3), (122, 0), (240, 0))
ARM = Tr((1, -65), (114, -65), (124, 25, "back"), (146, 35), (150, 5), (170, 15), (186, 15), (194, -115, "back"),
         (204, -105), (214, -45), (240, -40))
FOLD = Tr((1, 62), (114, 62), (126, 8, "back"), (146, 0), (150, 20), (170, 10), (186, 10), (194, -8, "back"), (206, 22), (240, 24))
RAISE = Tr((1, -10), (114, -10), (126, 20, "back"), (146, 32), (150, 5), (186, 12), (194, 38, "back"), (206, 14), (240, 12))
TAIL = Tr((1, -40), (114, -40), (128, -18), (240, -16))
WAG = Tr((1, 0), (192, 0), (204, 10), (240, 10))
EAR = Tr((1, 35), (16, 35), (18, 50), (26, 35), (114, 35), (124, -10, "back"), (240, -12))
MOUTH = Tr((1, 0), (147, 0), (149, 1, "back"), (164, 0.8), (170, 0), (240, 0))
FLAME = Tr((148, 0), (152, 1, "back"), (160, 0.9), (166, 0.45), (172, 0), (240, 0))
SUNL = Tr((1, 0.12), (48, 0.12), (50, 0.04, "lin"), (52, 0.10, "lin"), (55, 0.03, "lin"), (58, 0.08, "lin"),
          (61, 0.02, "lin"), (64, 0.07, "lin"), (68, 0.02, "lin"), (71, 0.06, "lin"), (74, 0.0, "lin"),
          (186, 0.0), (189, 0.5, "out"), (200, 1.0), (240, 1.0))
SHELL = Tr((1, 0.32), (186, 0.32), (190, 0.5), (200, 1.0, "out"), (240, 1.0))
BURST = Tr((184, 0), (187, 1.8, "out"), (198, 1.0), (240, 1.0))
WARM = Tr((186, 0), (204, 1), (240, 1))
SPARK = (162, 185)


def patch_level(f):
    return SUNL(f) / 0.12 if f < 184 else BURST(f)


# ================================================================ small helpers
def paint(o, col):
    kit.set_tint(o, col if callable(col) else (lambda P: np.broadcast_to(np.array(col, dtype=float), P.shape)))
    return o


def mat_glow(name, color, k, base=(0.03, 0.03, 0.03)):
    """Emission = object colour alpha * k (key it with ck.key_alpha)."""
    n = kit.NT(name)
    oi = n.new("ShaderNodeObjectInfo")
    n.set("Base Color", base)
    n.set("Roughness", 0.4)
    n.set("Emission Color", color)
    n.set("Emission Strength", n.math("MULTIPLY", oi.outputs["Alpha"], k))
    return n.mat


def boxes(c, h):
    """Axis-aligned boxes as one quad soup: centres (n,3), half sizes (n,3) -> verts, quads."""
    sg = np.array([(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)], dtype=float)
    V = (c[:, None, :] + h[:, None, :] * sg[None]).reshape(-1, 3)
    q = np.array([(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    Q = (np.arange(len(c))[:, None, None] * 8 + q[None]).reshape(-1, 4)
    return V, Q


def ke(o, f, e):
    o.data.energy = e
    o.data.keyframe_insert("energy", frame=f)


# ================================================================ city
NEON = np.array([(0.05, 0.75, 1.0), (1.0, 0.12, 0.55), (0.45, 0.25, 1.0), (0.05, 0.75, 1.0), (1.0, 0.12, 0.55), (1.0, 0.55, 0.15)])


def mat_tower():
    n = kit.NT("tower")
    _o = n.sep(n.coord("Object"))
    x, y, z = _o[0], _o[1], _o[2]
    tint = n.attr("tint").outputs["Color"]
    uz, uh = n.math("MULTIPLY", z, 1.2), n.math("MULTIPLY", n.math("ADD", x, y), 0.9)
    cx = n.new("ShaderNodeCombineXYZ")
    n._set(cx.inputs[0], n.math("FLOOR", uh))
    n._set(cx.inputs[1], n.math("FLOOR", uz))
    n._set(cx.inputs[2], n.vmath("DOT_PRODUCT", tint, (12.9, 78.2, 37.7)))
    wn = n.new("ShaderNodeTexWhiteNoise", noise_dimensions="3D")
    n._set(wn.inputs["Vector"], cx.outputs[0])
    lit = n.math("GREATER_THAN", wn.outputs["Value"], 0.56)
    fz, fh = n.math("FRACT", uz), n.math("FRACT", uh)
    mz = n.math("MULTIPLY", n.math("GREATER_THAN", fz, 0.3), n.math("LESS_THAN", fz, 0.8))
    mh = n.math("MULTIPLY", n.math("GREATER_THAN", fh, 0.2), n.math("LESS_THAN", fh, 0.8))
    geo = n.new("ShaderNodeNewGeometry")
    side = n.math("LESS_THAN", n.math("ABSOLUTE", n.sep(geo.outputs["Normal"])[2]), 0.5)
    m = n.math("MULTIPLY", n.math("MULTIPLY", lit, side), n.math("MULTIPLY", mz, mh))
    n.set("Base Color", (0.09, 0.10, 0.13))
    n.set("Roughness", 0.3)
    n.set("Emission Color", tint)
    n.set("Emission Strength", n.math("MULTIPLY", m, 4.0))
    return n.mat


def build_city():
    fk.world((0.006, 0.008, 0.022), 1.0)
    rng = np.random.default_rng(8)
    az_s = math.atan2(S.y, S.x)
    C, H, T = [], [], []
    while len(C) < 200:
        r, a = rng.uniform(7.5, 70), rng.uniform(0, math.tau)
        if rng.random() < 0.4:
            r, a = rng.uniform(16, 48), rng.uniform(D(35), D(145))
        w = rng.uniform(1.6, 4.5, 2) * (1 + r / 60)
        da = abs((a - az_s + math.pi) % math.tau - math.pi)
        if da < D(30):
            top = r * rng.uniform(-0.04, 0.10)                     # keep the view of the sphere open
        elif math.sin(a) < 0:
            top = rng.uniform(2, 10) + r * rng.uniform(0.1, 0.9)   # tall frames either side of the sky view
        else:
            top = rng.uniform(3, 8) + r * rng.uniform(0.2, 0.9)    # backdrop behind the hero
        if (da < D(60) and r < 14) or (math.sin(a) > 0 and r < 13):
            continue
        zb = -70.0
        C.append((r * math.cos(a), r * math.sin(a), (top + zb) / 2))
        H.append((w[0] / 2, w[1] / 2, (top - zb) / 2))
        T.append(NEON[rng.integers(len(NEON))] * rng.uniform(0.6, 1.0))
    C, H, T = np.array(C), np.array(H), np.array(T)
    V, Q = boxes(C, H)
    tw = kit.raw_mesh("city_towers", V, Q, mat=mat_tower(), colors=np.repeat(T, 8, axis=0), smooth=False)
    ck.glow_only(tw)

    # neon strips and billboards on the towers, one mesh
    nc, nh, nt = [], [], []
    for i in rng.choice(len(C), 70):
        c, h = C[i], H[i]
        top = c[2] + h[2]
        ax = rng.integers(2)
        sgn = rng.choice([-1, 1])
        p = c.copy()
        p[ax] += sgn * (h[ax] + 0.06)
        p[1 - ax] += rng.uniform(-0.8, 0.8) * h[1 - ax]
        if rng.random() < 0.6:                                      # vertical strip
            L = rng.uniform(2, 9)
            hs = np.array([0.05, 0.05, L / 2])
            hs[1 - ax] = rng.uniform(0.06, 0.16)
        else:                                                       # billboard
            L = rng.uniform(1.0, 2.6)
            hs = np.array([0.05, 0.05, L / 2])
            hs[1 - ax] = rng.uniform(0.8, 2.2)
        p[2] = top - rng.uniform(0.5, 8) - L / 2
        nc.append(p)
        nh.append(hs)
        nt.append(NEON[rng.integers(len(NEON))])
    V, Q = boxes(np.array(nc), np.array(nh))
    n = kit.NT("neon")
    n.set("Base Color", (0.02, 0.02, 0.02))
    n.set("Emission Color", n.attr("tint").outputs["Color"])
    n.set("Emission Strength", 5.0)
    ck.glow_only(kit.raw_mesh("city_neon", V, Q, mat=n.mat, colors=np.repeat(np.array(nt), 8, axis=0), smooth=False))

    # stars: one mesh of tiny cubes on a far shell
    ns = 500
    d = rng.normal(size=(ns, 3))
    d[:, 2] = np.abs(d[:, 2]) * 0.8 + 0.05
    d /= np.linalg.norm(d, axis=1, keepdims=True)
    V, Q = boxes(d * 260.0, np.repeat(rng.uniform(0.07, 0.2, (ns, 1)), 3, axis=1))
    ck.glow_only(kit.raw_mesh("city_stars", V, Q, mat=kit.mat_simple("star", (0, 0, 0), 0.5, emit=(0.7, 0.85, 1.0), strength=3.0), smooth=False))


def build_roof():
    conc = kit.mat_simple("ledge", (0.07, 0.075, 0.085), 0.28, bump=(26, 0.35, 0.01))
    dark = kit.mat_simple("roof", (0.025, 0.027, 0.032), 0.22, bump=(9, 0.2, 0.01))
    metal = kit.mat_simple("roof_metal", (0.05, 0.05, 0.055), 0.35)
    fk.prim("cube", "roof_ledge", (0, 0.14, -0.25), (0, 0, 0), (9, 0.72, 0.5), conc, size=1.0)
    fk.prim("cube", "roof_slab", (0, 4.0, -0.75), (0, 0, 0), (9, 7.0, 0.5), dark, size=1.0)
    fk.prim("cube", "roof_wall", (0, 0.2, -10.5), (0, 0, 0), (9, 0.6, 20), dark, size=1.0)
    fk.prim("cube", "roof_ac", (2.1, 2.4, -0.15), (0, 0, 14), (0.9, 0.7, 0.7), metal, size=1.0)
    fk.prim("cyl", "roof_pipe", (2.9, 1.4, -0.38), (0, 90, 30), 1.0, metal, r=0.07, d=1.6)
    fk.prim("cyl", "roof_mast", (-1.9, 3.2, 0.6), (0, 0, 0), 1.0, metal, r=0.025, d=2.2, seg=10)
    red = fk.prim("sphere", "roof_beacon", (-1.9, 3.2, 1.72), (0, 0, 0), 1.0, mat_glow("beacon", (1.0, 0.1, 0.08), 6.0), r=0.035)
    ck.glow_only(red)
    # a neon sign on a frame behind the hero: motivates the rim light and gives the bokeh a shape
    cy, mg = mat_glow("sign_c", (0.05, 0.8, 1.0), 4.0), mat_glow("sign_m", (1.0, 0.12, 0.55), 4.0)
    for o in (fk.prim("torus", "roof_sign_ring", (1.25, 3.4, 0.55), (90, 0, 0), 1.0, cy, R=0.36, r=0.022),
              fk.prim("cube", "roof_sign_bar", (-0.75, 3.6, 0.42), (0, 0, 0), (0.9, 0.04, 0.06), mg, size=1.0),
              fk.prim("cube", "roof_sign_bar2", (-0.75, 3.6, 0.24), (0, 0, 0), (0.55, 0.04, 0.06), cy, size=1.0)):
        ck.glow_only(o)
    for x in (0.95, 1.55, -1.15, -0.35):
        fk.prim("cyl", "roof_sign_leg", (x, 3.62, -0.1), (0, 0, 0), 1.0, metal, r=0.015, d=1.0, seg=8)
    haze = fk.prim("cube", "haze", (0, 0, 1.0), (0, 0, 0), (10, 10, 6), kit.mat_haze(0.006, (0.75, 0.8, 1.0), 0.3), size=1.0)
    haze.visible_shadow = False


def build_cars():
    """Flying traffic: dark pods with a white nose and a red tail, on straight lanes. Motion blur makes the streaks."""
    rng = np.random.default_rng(21)
    body = kit.mat_simple("car", (0.03, 0.03, 0.04), 0.25, coat=0.5)
    nose, tail = mat_glow("car_nose", (0.7, 0.95, 1.0), 9.0), mat_glow("car_tail", (1.0, 0.1, 0.25), 9.0)
    cars = []
    lanes = [(rng.uniform(4, 22), rng.uniform(-4, 7)) for _ in range(14)] + [(-rng.uniform(8, 40), rng.uniform(-8, 9)) for _ in range(14)]
    for i, (y, z) in enumerate(lanes):
        sgn = rng.choice([-1, 1])
        v = sgn * rng.uniform(0.7, 1.5)
        cars.append((y, z, v, rng.uniform(-150, 150), 1.0 + abs(y) / 25))
    cars.append((1.7, 0.55, -1.25, 21 * 1.25 + 0.3, 0.55))                  # the close pass behind Ember, overhead at f21
    hero_light = None
    for i, (y, z, v, x0, sc) in enumerate(cars):
        r = fk.empty("fly_car%02d" % i, (x0, y, z), (0, 0, 0 if v > 0 else 180))
        r.scale = (sc, sc, sc)
        fk.prim("sphere", "fly_body", (0, 0, 0), (0, 0, 0), (0.55, 0.20, 0.13), body, r, r=1.0, seg=16, rings=8)
        for o in (fk.prim("sphere", "fly_nose", (0.5, 0, 0), (0, 0, 0), (0.06, 0.15, 0.05), nose, r, r=1.0, seg=12, rings=6),
                  fk.prim("sphere", "fly_tail", (-0.52, 0, 0), (0, 0, 0), (0.05, 0.16, 0.05), tail, r, r=1.0, seg=12, rings=6)):
            ck.glow_only(o)
        fk.key(r, "location", 1, (x0, y, z))
        fk.key(r, "location", LAST, (x0 + v * (LAST - 1), y, z))
        fk.interp(r, "LINEAR", path="location")
        if i == len(cars) - 1:
            hero_light = fk.light("POINT", "fly_light", (0, 0, 0), 90, (1.0, 0.2, 0.6), size=0.15, parent=r)
            ck.no_haze(hero_light)


# ================================================================ the ring sun
def build_sphere():
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)
    sv, sf, pv, pf = [], [], [], []
    for face in bm.faces:
        c = face.calc_center_median()
        tri = [c + (v.co - c) * 0.84 for v in face.verts]
        vs, fs = (pv, pf) if c.normalized().angle(PATCH_DIR) < 0.33 else (sv, sf)
        fs.append(tuple(range(len(vs), len(vs) + 3)))
        vs.extend(tuple(p) for p in tri)
    bm.free()
    panel = mat_glow("dyson_panel", (1.0, 0.30, 0.03), 2.6, base=(0.05, 0.04, 0.03))
    R = {"shell": fk.mesh_from("dyson_shell", sv, sf, mat=panel, loc=SPH, scale=SPH_R),
         "patch": fk.mesh_from("dyson_patch", pv, pf, mat=panel, loc=SPH, scale=SPH_R),
         "core": fk.prim("sphere", "dyson_core", SPH, (0, 0, 0), SPH_R * 0.955, mat_glow("dyson_core", (1.0, 0.62, 0.20), 9.0), r=1.0, seg=48, rings=24)}
    ring = fk.prim("torus", "dyson_ring", SPH, (0, 0, 0), SPH_R, mat_glow("dyson_ringm", (0.3, 0.85, 1.0), 3.0), R=1.42, r=0.007, seg=96)
    ring.rotation_euler = (_up * 0.92 + S * 0.25 + _right * 0.3).to_track_quat("Z", "Y").to_euler()
    n = kit.NT("dyson_halo")                      # soft corona: a big disc facing the city, brightness = object alpha
    oi = n.new("ShaderNodeObjectInfo")
    d = n.vmath("LENGTH", n.coord("Object"))
    fall = n.math("POWER", n.smooth(d, 0.16, 1.0, 1.0, 0.0), 2.6)
    em, tr, ad = n.new("ShaderNodeEmission"), n.new("ShaderNodeBsdfTransparent"), n.new("ShaderNodeAddShader")
    em.inputs["Color"].default_value = (1.0, 0.36, 0.06, 1)
    n._set(em.inputs["Strength"], n.math("MULTIPLY", n.math("MULTIPLY", fall, oi.outputs["Alpha"]), 1.5))
    n.t.links.new(tr.outputs[0], ad.inputs[0])
    n.t.links.new(em.outputs[0], ad.inputs[1])
    n.t.links.new(ad.outputs[0], n.out.inputs["Surface"])
    R["halo"] = fk.prim("plane", "dyson_halo", SPH + S * (SPH_R * 1.2), (0, 0, 0), SPH_R * 6.5, n.mat, size=2.0)
    R["halo"].rotation_euler = (-S).to_track_quat("Z", "Y").to_euler()
    fk.no_shadow(R["halo"])
    for o in list(R.values()) + [ring]:
        ck.glow_only(o)
    return R


# ================================================================ the dragon
TEAL, TEAL_D = np.array([0.03, 0.40, 0.38]), np.array([0.012, 0.20, 0.25])
CREAM, CORAL = np.array([0.82, 0.66, 0.40]), (0.80, 0.22, 0.13)
EYE, EYE_R = (0.055, -0.088, 0.095), 0.040
SNOUT_C, SNOUT_R = np.array([0.0, -0.105, 0.042]), np.array([0.066, 0.078, 0.050])


def mat_scales():
    n = kit.NT("drg_scales")
    a = n.attr("tint").outputs["Color"]
    v = n.voronoi(120)
    n.set("Base Color", n.mix(n.math("MULTIPLY", n.smooth(v, 0.22, 0.5), 0.45), a, (0.0, 0.02, 0.03)))
    n.set("Roughness", 0.36)
    n.set("Coat Weight", 0.3)
    n.set("Normal", n.bump(n.math("SUBTRACT", 1.0, v), 0.45, 0.004))
    n.sss(0.12, (0.3, 1.0, 0.8), 0.01)
    return n.mat


def body_color(P):
    c = TEAL + (TEAL_D - TEAL) * np.clip(0.5 + 0.5 * kit.snoise(P, 28.0, 2.0), 0, 1)[:, None] * 0.6
    bib = (P[:, 1] < -0.03) & (np.abs(P[:, 0]) < 0.088 - 0.12 * np.abs(P[:, 2] - 0.09))
    plate = np.sin(P[:, 2] * 150) > 0.86
    return np.where(bib[:, None], np.where(plate[:, None], CREAM * 0.6, CREAM), c)


def head_color(P):
    t = np.clip((P[:, 2] - 0.02) / 0.16, 0, 1)[:, None]
    c = TEAL * (1.15 - 0.45 * t) + (TEAL_D - TEAL) * np.clip(kit.snoise(P, 30.0, 5.0), 0, 1)[:, None] * 0.5
    return c


def snout_pt(a, phi, k=1.03):
    a, phi = D(a), D(phi)
    return tuple(SNOUT_C + k * SNOUT_R * np.array([math.sin(a) * math.cos(phi), -math.cos(a) * math.cos(phi), math.sin(phi)]))


def build_flame(head):
    """A little teardrop of fire at the mouth, pointing forward and up; scaled from nothing by the FLAME track."""
    piv = fk.empty("drg_flame", (0, -0.172, 0.012), (56, 0, 0), parent=head)
    for name, k, col, st in (("drg_flame_out", 1.0, (1.0, 0.13, 0.0), 4.0), ("drg_flame_in", 0.55, (1.0, 0.42, 0.04), 9.0)):
        n = kit.NT(name)
        lw = n.new("ShaderNodeLayerWeight")
        lw.inputs["Blend"].default_value = 0.35
        z = n.sep(n.coord("Generated"))[2]
        alpha = n.math("MULTIPLY", n.math("MULTIPLY", n.math("POWER", n.math("SUBTRACT", 1.0, lw.outputs["Facing"]), 1.2), 0.8), n.smooth(z, 0.55, 1.0, 1.0, 0.0))
        em, tr, mx = n.new("ShaderNodeEmission"), n.new("ShaderNodeBsdfTransparent"), n.new("ShaderNodeMixShader")
        em.inputs["Color"].default_value = (*col, 1)
        em.inputs["Strength"].default_value = st
        n._set(mx.inputs[0], alpha)
        n.t.links.new(tr.outputs[0], mx.inputs[1])
        n.t.links.new(em.outputs[0], mx.inputs[2])
        n.t.links.new(mx.outputs[0], n.out.inputs["Surface"])
        o = kit.lathe(name, [(0.0, 0.0), (0.014 * k, 0.008), (0.032 * k, 0.05 * k), (0.027 * k, 0.11 * k), (0.012 * k, 0.20 * k), (0.0, 0.29 * k)],
                      seg=24, n=24, mat=n.mat, parent=piv)
        ck.glow_only(o)
        fk.no_shadow(o)
    lt = fk.light("POINT", "drg_flame_light", (0, -0.30, 0.10), 0.0, (1.0, 0.5, 0.15), size=0.05, parent=head)
    ck.no_haze(lt)
    return piv, lt


def build_dragon():
    """Rig of empties: root -> body (squash pivot at the feet) -> head -> eyes, lids, ears; arms, wings, tail pivots."""
    R = {"root": fk.empty("drg_root")}
    R["body"] = fk.empty("drg_body", parent=R["root"])
    sc = mat_scales()
    horn = kit.mat_simple("drg_horn", (0.80, 0.68, 0.48), 0.35, coat=0.4)

    torso = kit.lathe("drg_torso", [(0.0, 0.0), (0.09, 0.005), (0.126, 0.07), (0.116, 0.15), (0.078, 0.215), (0.0, 0.245)],
                      seg=48, n=32, mat=sc, parent=R["body"])
    paint(torso, body_color)
    for z, r in ((0.075, 0.122), (0.125, 0.118), (0.175, 0.098)):
        fk.prim("cone", "drg_spine", (0, r + 0.008, z), (-62, 0, 0), (0.6, 1, 1), horn, R["body"], r=0.017, d=0.045, seg=12)
    for sx in (-1, 1):
        paint(fk.prim("sphere", "drg_thigh", (0.098 * sx, -0.012, 0.055), (0, 0, 0), (0.85, 1.15, 1.0), sc, R["body"], r=0.058), TEAL)
        paint(fk.prim("sphere", "drg_foot", (0.086 * sx, -0.10, 0.021), (0, 0, 8 * sx), (0.042, 0.072, 0.023), sc, R["root"], r=1.0), TEAL * 0.9)
        for dx in (-0.022, 0.0, 0.022):
            fk.prim("sphere", "drg_claw", (0.086 * sx + dx, -0.168 + abs(dx) * 0.3, 0.013), (0, 0, 0), (0.6, 1.3, 0.6), horn, R["root"], r=0.011, seg=12, rings=8)

    # head
    R["head"] = fk.empty("drg_head", (0, -0.012, 0.205), parent=R["body"])
    skull = kit.lathe("drg_skull", [(0.0, -0.02), (0.08, -0.01), (0.125, 0.05), (0.121, 0.11), (0.08, 0.165), (0.0, 0.185)],
                      seg=48, n=32, mat=sc, parent=R["head"])
    paint(skull, head_color)
    snout = fk.prim("sphere", "drg_snout", tuple(SNOUT_C), (0, 0, 0), 1.0, sc, R["head"], r=1.0, seg=40, rings=20)
    kit.put_co(snout, kit.get_co(snout) * SNOUT_R.astype(np.float32))
    paint(snout, TEAL * 1.25)
    dk = kit.mat_simple("drg_dark", (0.012, 0.03, 0.035), 0.5)
    for sx in (-1, 1):
        fk.prim("sphere", "drg_nostril", snout_pt(20 * sx, 34, 0.99), (0, 0, 0), (1, 0.6, 0.8), dk, R["head"], r=0.0065, seg=12, rings=8)
        fk.prim("cone", "drg_horn", (0.052 * sx, 0.03, 0.172), (-28, 22 * sx, 0), 1.0, horn, R["head"], r=0.019, d=0.06, seg=16)
        paint(fk.prim("sphere", "drg_cheek", (0.092 * sx, -0.055, 0.035), (0, 0, 0), (1, 0.9, 0.85), sc, R["head"], r=0.042), TEAL * 1.1)
    for y, z in ((0.085, 0.145), (0.045, 0.178)):
        fk.prim("cone", "drg_spine", (0, y, z), (-45, 0, 0), (0.6, 1, 1), horn, R["head"], r=0.015, d=0.04, seg=12)
    mm = kit.mat_simple("drg_mouth", (0.015, 0.01, 0.012), 0.6)
    R["smile"] = fk.curve_tube("drg_smile", [snout_pt(a, -12 - 20 * math.cos(D(a) * 1.3)) for a in (-62, -40, -20, 0, 20, 40, 62)], 0.0028, mm, R["head"])
    R["frown"] = fk.curve_tube("drg_frown", [snout_pt(a, -30 + 9 * math.cos(D(a) * 2.2)) for a in (-36, -18, 0, 18, 36)], 0.0026, mm, R["head"])
    R["maw"] = fk.prim("sphere", "drg_maw", snout_pt(0, -40, 0.95), (0, 0, 0), 1.0, kit.mat_simple("drg_maw", (0.06, 0.008, 0.008), 0.5), R["head"], r=1.0, seg=20, rings=10)

    eye = kit.mat_eye("drg_eye", radius=EYE_R, iris=((1.0, 0.62, 0.05), (0.75, 0.22, 0.02)))
    lidm = kit.mat_simple("drg_lid", (0.014, 0.21, 0.22), 0.5, coat=0.2)
    R["eyes"], R["up"], R["lo"] = [], [], []
    for sx in (-1, 1):
        p = (EYE[0] * sx, EYE[1], EYE[2])
        R["eyes"].append((fk.prim("sphere", "drg_eye", p, (0, 0, 0), 1.0, eye, R["head"], r=EYE_R, seg=48, rings=24), sx))
        R["up"].append((kit.eyelid("drg_lid_up", EYE_R * 1.06, lidm, R["head"], p), sx))
        R["lo"].append((kit.eyelid("drg_lid_lo", EYE_R * 1.05, lidm, R["head"], p), sx))

    R["ears"] = []
    for sx in (-1, 1):
        piv = fk.empty("drg_earpiv", (0.108 * sx, 0.025, 0.115), parent=R["head"])
        paint(fk.prim("cone", "drg_ear", (0.036 * sx, 0, 0.022), (0, 58 * sx, 0), (1, 0.28, 1), sc, piv, r=0.036, d=0.095, seg=16), np.array(CORAL) * 0.9)
        R["ears"].append((piv, sx))

    # arms
    R["arms"] = []
    for sx in (-1, 1):
        piv = fk.empty("drg_armpiv", (0.104 * sx, -0.035, 0.158), parent=R["body"])
        paint(fk.prim("sphere", "drg_arm", (0, 0, -0.042), (0, 0, 0), (0.027, 0.029, 0.055), sc, piv, r=1.0, seg=20, rings=10), TEAL)
        paint(fk.prim("sphere", "drg_hand", (0, -0.004, -0.092), (0, 0, 0), 1.0, sc, piv, r=0.024, seg=16, rings=8), TEAL * 1.1)
        R["arms"].append((piv, sx))

    # wings: three finger bones and a scalloped membrane, per side, on a shoulder pivot
    wm = kit.mat_simple("drg_wing", CORAL, 0.5, sss=0.3, sss_scale=0.02)
    bone = kit.mat_simple("drg_bone", (0.02, 0.26, 0.27), 0.4)
    R["wings"] = []
    for sx in (-1, 1):
        piv = fk.empty("drg_wingpiv", (0.055 * sx, 0.095, 0.172), parent=R["body"])
        tips = [np.array(t) for t in ((0.17 * sx, 0.02, 0.14), (0.21 * sx, 0.04, 0.03), (0.14 * sx, 0.05, -0.07), (0.03 * sx, 0.03, -0.09))]
        for t in tips[:3]:
            fk.curve_tube("drg_wingbone", [(0, 0, 0), tuple(t * 0.5 + np.array([0, 0, 0.012])), tuple(t)], 0.0055, bone, piv)
        V, Q = [], []
        nu = nv = 7
        for a, b in zip(tips, tips[1:]):
            base = len(V)
            for u in np.linspace(0.04, 1, nu):
                for v in np.linspace(0, 1, nv):
                    V.append(u * (a + (b - a) * v) * (1 - 0.20 * u * math.sin(math.pi * v)))
            for i in range(nu - 1):
                for j in range(nv - 1):
                    k = base + i * nv + j
                    Q.append((k, k + 1, k + nv + 1, k + nv))
        mem = kit.raw_mesh("drg_membrane", np.array(V), np.array(Q), mat=wm)
        mem.parent = piv
        R["wings"].append((piv, sx))

    # tail: a chain of pivots curling round to the right, ending in a little spade
    R["tail"] = []
    par, rad = R["body"], 0.052
    for i in range(7):
        j = fk.empty("drg_tail%d" % i, (0, 0.085, 0.045) if i == 0 else (0, 0.052, 0), parent=par)
        paint(fk.prim("sphere", "drg_tailseg", (0, 0.026, 0), (0, 0, 0), (1, 1.45, 1), sc, j, r=rad, seg=20, rings=10), TEAL)
        R["tail"].append(j)
        par, rad = j, rad * 0.80
    fk.prim("cone", "drg_tailtip", (0, 0.07, 0), (-90, 0, 0), (1.3, 0.5, 1), horn, par, r=0.022, d=0.055, seg=16)
    R["flame"], R["flame_light"] = build_flame(R["head"])
    R["spark"] = fk.prim("sphere", "fly_spark", (0, 0, -50), (0, 0, 0), 1.0, mat_glow("spark", (1.0, 0.6, 0.15), 12.0), r=1.0, seg=16, rings=8)
    ck.glow_only(R["spark"])
    return R


# ================================================================ lights
def build_lights():
    """Cold act: cyan fill, magenta rim. The ring sun is the only light in the haze: dim, dead, then blazing gold."""
    L = {}
    head = (0, 0, 0.30)
    L["sun"] = ck.spot("sun", tuple(S * 14.0), (0, 0, 0.2), 26000, (1.0, 0.60, 0.22), 26, 0.4, 0.25)        # the shaft
    L["wash"] = fk.light("SUN", "wash", (0, 0, 20), 0.0, (1.0, 0.66, 0.32), size=3)
    L["wash"].rotation_euler = (-S).to_track_quat("-Z", "Y").to_euler()
    L["fill"] = ck.area("fill", (-1.9, -2.3, 0.9), head, 75, (0.16, 0.72, 1.0), 2.5)
    L["rim"] = ck.area("rim", (1.5, 2.3, 1.0), head, 80, (1.0, 0.16, 0.60), 1.0)
    L["rim2"] = ck.area("rim2", (-1.6, 1.8, 0.9), head, 40, (0.2, 0.6, 1.0), 1.0)
    L["top"] = ck.area("top", (0, 0.3, 3.5), (0, 0.3, 0), 80, (0.25, 0.35, 1.0), 4.0)
    L["warm"] = ck.area("warm_fill", tuple(S * 3.2 + Vector((0.8, 0, 0))), head, 0.0, (1.0, 0.68, 0.36), 2.5)
    L["eye"] = ck.area("eye_light", (0.6, -1.9, 0.95), head, 12, (0.8, 0.9, 1.0), 0.5)                       # catch-light only
    L["eye"].visible_diffuse = False
    for k in ("fill", "rim", "rim2", "top", "warm", "eye"):
        L[k].visible_camera = False
    ck.no_haze(*[L[k] for k in ("wash", "fill", "rim", "rim2", "top", "warm", "eye")])
    return L


# ================================================================ animation
def animate(R, SP, L):
    cool = [(L[k], L[k].data.energy) for k in ("fill", "rim", "rim2", "top")]
    sun_w = L["sun"].data.energy
    yaw, pitch = ck.Spring(2.8, 0.6, YAW(1)), ck.Spring(2.8, 0.6, PITCH(1))
    ear, wing, tail = ck.Spring(2.4, 0.35, EAR(1)), ck.Spring(2.2, 0.4, RAISE(1)), ck.Spring(1.8, 0.4, TAIL(1))
    mouth0 = Vector((-0.07, -0.22, 0.44))
    for f in range(1, LAST + 1):
        s = SQ(f) * (1 + 0.012 * math.sin(f / 24 * 0.5 * math.tau))
        sh = SHIV(f) * math.sin(f * math.tau / 2.6)
        ck.keyobj(R["root"], f, loc=(0.0028 * sh, 0, 0), rot=(0, D(0.9 * sh), 0))
        ck.keyobj(R["body"], f, loc=(0, 0, STAND(f)), scale=(1 / math.sqrt(s), 1 / math.sqrt(s), s))
        y, p = yaw.step(YAW(f)), pitch.step(PITCH(f))
        ck.keyobj(R["head"], f, rot=(D(-p), D(ROLL(f) - 0.7 * sh), D(y)))
        b = BLINK(f)
        up = UPLID(f) + (10 - UPLID(f)) * b
        for o, sx in R["up"]:
            ck.keyobj(o, f, rot=(D(up), D(sx * BROW(f) * (1 - b)), 0))
        for o, sx in R["lo"]:
            ck.keyobj(o, f, rot=(D(180 + LOLID(f)), 0, 0))
        for o, sx in R["eyes"]:
            ck.keyobj(o, f, rot=(D(-0.30 * PITCH(f)), 0, D(5 * sx + 0.25 * (YAW(f) - y) + 0.12 * YAW(f))))
            ck.key_alpha(o, f, PUPIL(f))
        e = ear.step(EAR(f))
        for piv, sx in R["ears"]:
            ck.keyobj(piv, f, rot=(0, D(sx * (e + 3 * sh)), 0))
        for piv, sx in R["arms"]:
            ck.keyobj(piv, f, rot=(D(ARM(f) + 4 * sh), 0, D(-sx * 14)))
        flut = 9 * math.sin(f * 1.5) * max(0.0, 1 - abs(f - 222) / 14.0)
        w = wing.step(RAISE(f)) + flut
        for piv, sx in R["wings"]:
            ck.keyobj(piv, f, rot=(0, D(-sx * w), D(sx * FOLD(f))))
        t = tail.step(TAIL(f))
        for i, j in enumerate(R["tail"]):
            ck.keyobj(j, f, rot=(D(4 if i else -8), 0, D(t + WAG(f) * math.sin(f * 0.75 - i * 0.6) + 2.5 * sh * (i > 2))))
        m = max(0.0, MOUTH(f))
        ck.keyobj(R["maw"], f, scale=tuple(max(1e-4, v * m) for v in (0.026, 0.016, 0.017)))
        happy = f >= 205
        ck.keyobj(R["smile"], f, scale=(1, 1, 1) if happy else (1e-4,) * 3)
        ck.keyobj(R["frown"], f, scale=(1e-4,) * 3 if (happy or m > 0.3) else (1, 1, 1))
        fl = max(0.0, FLAME(f)) * (1 + 0.12 * math.sin(f * 2.3))
        ck.keyobj(R["flame"], f, scale=(max(1e-4, fl ** 0.7 * (1 + 0.1 * math.sin(f * 3.1))),) * 2 + (max(1e-4, fl),))
        ke(R["flame_light"], f, 7 * fl)
        # the spark that carries the flame up to the sphere
        u = (f - SPARK[0]) / (SPARK[1] - SPARK[0])
        if 0 <= u <= 1:
            pos = mouth0.lerp(PATCH_POS, ck.ease(u, "in"))
            k = 0.012 + (pos - mouth0).length * 0.0075
            ck.keyobj(R["spark"], f, loc=tuple(pos), scale=(k, k, k))
        else:
            ck.keyobj(R["spark"], f, loc=(0, 0, -50), scale=(1e-4,) * 3)
        # sky and mood
        sl, shell, wm = SUNL(f), SHELL(f), WARM(f)
        ck.key_alpha(SP["shell"], f, shell)
        ck.key_alpha(SP["core"], f, shell)
        ck.key_alpha(SP["halo"], f, max(0.0, shell - 0.30) ** 1.5 * 1.6 + 0.25 * max(0.0, BURST(f) - 1.0))
        ck.key_alpha(SP["patch"], f, shell * patch_level(f))
        ke(L["sun"], f, sun_w * sl)
        ke(L["wash"], f, 2.6 * wm)
        ke(L["warm"], f, 120 * wm)
        for o, en in cool:
            ke(o, f, en * (1 - 0.5 * wm))
    rig = ([R["root"], R["body"], R["head"], R["maw"], R["smile"], R["frown"], R["flame"], R["spark"]] + R["tail"]
           + [o for k in ("up", "lo", "eyes", "ears", "arms", "wings") for o, _ in R[k]])
    for o in rig:
        for path in ("location", "rotation_euler", "scale"):
            fk.interp(o, "LINEAR", path=path)


def build_cameras():
    s = {x["name"]: x for x in SHOTS}
    ots = Vector((0.66, 2.05, 0.22))
    look = (_h * math.cos(D(12.5)) + Vector((0, 0, math.sin(D(12.5))))).normalized()
    ck.cam(s["afraid"], 40, [(1, (0.80, -1.95, 0.30)), (64, (0.66, -1.68, 0.29))], [(1, (0.0, 0, 0.21)), (64, (0.0, 0, 0.23))], 2.8,
           focus=[(1, (0, -0.08, 0.30))])
    ck.cam(s["sky"], 24, [(65, tuple(ots)), (96, tuple(ots + look * 0.12))], [(65, tuple(ots + look * 10))], 8.0,
           focus=[(65, (0, 0, 0.3))])
    ck.cam(s["brave"], 46, [(97, (0.40, -1.42, 0.30)), (168, (0.33, -1.22, 0.36))], [(97, (-0.02, -0.03, 0.255)), (112, (-0.02, -0.03, 0.255)), (124, (-0.03, -0.03, 0.335)), (168, (-0.06, -0.05, 0.36))], 2.6,
           focus=[(97, (0, -0.10, 0.30)), (125, (0, -0.10, 0.36))])
    ck.cam(s["relight"], 24, [(169, tuple(ots + look * 0.10)), (204, tuple(ots + look * 0.30))], [(169, tuple(ots + look * 10))], 8.0,
           focus=[(169, (0, 0, 0.3))])
    ck.cam(s["gold"], 50, [(205, (0.34, -1.40, 0.36)), (240, (0.30, -1.24, 0.37))], [(205, (-0.01, -0.03, 0.355)), (240, (0.0, -0.03, 0.36))], 2.4,
           focus=[(205, (0, -0.10, 0.37))])
    fk.bind_shots(SHOTS)


def main():
    fk.reset()
    build_city()
    build_roof()
    build_cars()
    SP = build_sphere()
    R = build_dragon()
    L = build_lights()
    animate(R, SP, L)
    build_cameras()
    ck.freeze_static(moving_prefixes=("drg_", "fly_"))
    ck.setup_cycles(args, res=(1920, 804))
    fk.bloom(strength=0.5, threshold=2.5)
    ck.render_shots(SHOTS, args, env="EMBER")


main()

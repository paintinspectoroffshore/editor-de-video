"""assets.py - every model + material for STAR KITTEN, generated from code (no external assets).

Units: metres. Mochi the kitten is ~0.53 tall sitting, faces -Y, sits on z = 0.
"""
import math

import bpy
import numpy as np
from mathutils import Vector

import filmkit as fk
from kit import NT, catmull, grid_object, lathe, lathe_verts, mat_haze, mat_simple, raw_mesh, snoise  # noqa: F401

RNG = np.random.default_rng(5)

GINGER, STRIPE, CREAM = (0.56, 0.20, 0.045), (0.20, 0.06, 0.012), (0.84, 0.75, 0.62)

# ---- kitten layout (body space unless noted)
BODY_PROFILE = [(0.0, 0.0), (0.07, 0.003), (0.112, 0.04), (0.124, 0.10), (0.110, 0.17), (0.086, 0.23),
                (0.066, 0.28), (0.04, 0.315), (0.0, 0.32)]
NECK = (0.0, -0.008, 0.265)                      # head pivot, body space
HC = np.array([0.0, -0.02, 0.10])                # head centre, head space
EYE_R = 0.040
EYE_POS = [tuple(HC + (-0.053, -0.076, 0.004)), tuple(HC + (0.053, -0.076, 0.004))]
EAR_POS = [tuple(HC + (-0.072, 0.004, 0.072)), tuple(HC + (0.072, 0.004, 0.072))]
MOUTH = tuple(HC + (0.0, -0.128, -0.052))        # where a carried thing sits, head space
NOSE = tuple(HC + (0.0, -0.127, -0.020))
SHOULDER = [(-0.068, -0.078, 0.195), (0.068, -0.078, 0.195)]
ARM_LEN = 0.145
TAIL_BASE = (0.0, 0.10, 0.045)
TAIL_SEG, TAIL_N = 0.052, 7

# ---- set layout (world)
TREE = (0.95, 0.90)
TREE_H, TREE_R, TREE_Z0 = 1.05, 0.43, 0.16
TIP = (TREE[0], TREE[1], TREE_H + 0.012)
GIFTS = [  # name, centre x, y, size x, y, z, yaw, paper, ribbon
    ("g1", 0.02, 0.50, 0.34, 0.30, 0.22, 12, "stripe", (0.80, 0.62, 0.22)),
    ("g2", 0.34, 0.74, 0.32, 0.30, 0.47, -8, "dots", (0.85, 0.82, 0.76)),
    ("g3", 0.615, 0.88, 0.26, 0.28, 0.74, 5, "kraft", (0.62, 0.05, 0.05)),
    ("g4", 1.38, 0.35, 0.30, 0.26, 0.20, -25, "dots2", (0.80, 0.62, 0.22)),
    ("g5", 0.78, 0.28, 0.20, 0.20, 0.14, 30, "stripe2", (0.85, 0.82, 0.76)),
    ("g6", 1.62, 0.78, 0.26, 0.34, 0.30, 14, "kraft", (0.10, 0.30, 0.16)),
]
WIN = dict(x0=-1.55, x1=-0.45, z0=0.72, z1=2.05, y=2.3)
POOL = (-0.46, -0.12)                              # where the fallen star lies, in the moon pool


# =============================================================== sampling + fur
def sample_surface(obj, n, rng):
    """n area-weighted random points + smooth normals on obj's evaluated mesh (object space)."""
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    ev = obj.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    nt = len(me.loop_triangles)
    tri = np.empty(nt * 3, dtype=np.int32)
    me.loop_triangles.foreach_get("vertices", tri)
    tri = tri.reshape(-1, 3)
    co = np.empty(len(me.vertices) * 3, dtype=np.float32)
    me.vertices.foreach_get("co", co)
    co = co.reshape(-1, 3).astype(np.float64)
    vn = np.empty(len(me.vertices) * 3, dtype=np.float32)
    me.vertex_normals.foreach_get("vector", vn)
    vn = vn.reshape(-1, 3).astype(np.float64)
    ev.to_mesh_clear()
    a, b, c = co[tri[:, 0]], co[tri[:, 1]], co[tri[:, 2]]
    area = 0.5 * np.linalg.norm(np.cross(b - a, c - a), axis=1)
    idx = rng.choice(nt, size=n, p=area / area.sum())
    u, v = rng.random(n), rng.random(n)
    f = u + v > 1
    u[f], v[f] = 1 - u[f], 1 - v[f]
    w = 1 - u - v
    P = a[idx] * w[:, None] + b[idx] * u[:, None] + c[idx] * v[:, None]
    N = vn[tri[idx, 0]] * w[:, None] + vn[tri[idx, 1]] * u[:, None] + vn[tri[idx, 2]] * v[:, None]
    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    return P, N


def fur(obj, n, length, mat, color, comb=(0, 0, -1), comb_w=0.55, width=0.0011, keep=None, lenf=None,
        seed=0, k=5, frizz=0.10):
    """Hair-curves object parented to obj. color(P)->(n,3); keep(P,N)->mask; lenf(P)->length factor."""
    rng = np.random.default_rng(seed)
    P, N = sample_surface(obj, n, rng)
    if keep is not None:
        m = keep(P, N)
        P, N = P[m], N[m]
    n = len(P)
    L = length * rng.uniform(0.65, 1.15, n)
    if lenf is not None:
        L = L * lenf(P)
    c = comb(P.copy()) if callable(comb) else np.broadcast_to(np.asarray(comb, dtype=float), P.shape)
    ct = c - (N * c).sum(1, keepdims=True) * N
    ct /= np.linalg.norm(ct, axis=1, keepdims=True) + 1e-9
    t = np.linspace(0, 1, k)
    pts = (P[:, None, :] + L[:, None, None] * (t[None, :, None] * (1 - comb_w) * N[:, None, :]
                                               + (t ** 1.5)[None, :, None] * comb_w * ct[:, None, :]))
    pts += (frizz * L)[:, None, None] * t[None, :, None] ** 2 * rng.normal(size=(n, 1, 3))
    rad = np.broadcast_to(width * (1 - 0.9 * t ** 1.5)[None, :], (n, k)) * rng.uniform(0.8, 1.2, (n, 1))
    col = color(P) * rng.uniform(0.86, 1.10, (n, 1))
    # mesh ribbons, not hair curves: triangles trace ~2x faster than curve primitives on the M2
    seg = np.gradient(pts, axis=1)
    side = np.cross(seg, rng.normal(size=(n, 1, 3)))
    side /= np.linalg.norm(side, axis=2, keepdims=True) + 1e-12
    V = np.stack([pts - side * rad[:, :, None], pts + side * rad[:, :, None]], axis=2)       # (n, k, 2, 3)
    base = (np.arange(n) * k * 2)[:, None] + (np.arange(k - 1) * 2)[None, :]
    Q = np.stack([base, base + 1, base + 3, base + 2], axis=2).reshape(-1, 4)
    shade = (0.45 + 0.55 * t ** 0.7)[None, :, None, None]                                    # darker roots = depth
    C = np.broadcast_to(col[:, None, None, :] * shade, (n, k, 2, 3)).reshape(-1, 3)
    o = raw_mesh(obj.name + "_fur", V.reshape(-1, 3), Q, mat=mat, colors=C, smooth=True)
    o.parent = obj
    return o


def mat_fur():
    """Soft plush fur ribbons: colour from the per-vertex 'tint' attribute."""
    n = NT("fur")
    a = n.attr("tint")
    n.set("Base Color", a.outputs["Color"])
    n.set("Roughness", 0.6)
    n.set("Sheen Weight", 0.5)
    return n.mat


def mat_pelt(name="pelt"):
    """The skin under the fur: same pattern via a vertex colour, matte with a little sheen."""
    n = NT(name)
    a = n.attr("tint")
    n.set("Base Color", a.outputs["Color"])
    n.set("Roughness", 0.75)
    n.set("Sheen Weight", 0.6)
    n.sss(0.25, (1.0, 0.5, 0.3), 0.01)
    return n.mat


def set_tint(obj, fn):
    me = obj.data
    co = np.empty(len(me.vertices) * 3, dtype=np.float32)
    me.vertices.foreach_get("co", co)
    c = np.ones((len(me.vertices), 4), dtype=np.float32)
    c[:, :3] = fn(co.reshape(-1, 3).astype(np.float64))
    a = me.color_attributes.new("tint", "FLOAT_COLOR", "POINT")
    a.data.foreach_set("color", c.ravel())


def _mix(a, b, w):
    return np.asarray(a)[None, :] * (1 - w)[:, None] + np.asarray(b)[None, :] * w[:, None]


def _ss(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


# ---- coat pattern: ginger tabby with a cream bib, muzzle, socks and tail tip
def col_body(P):
    x, y, z = P[:, 0], P[:, 1], P[:, 2]
    stripe = _ss(np.sin(z * 62 + 3.0 * np.abs(x) * 9 + 1.5 * np.sin(x * 30)), 0.35, 0.8) * _ss(y, -0.03, 0.03)
    c = _mix(GINGER, STRIPE, stripe * 0.85)
    bib = _ss(-y, 0.035, 0.075) * _ss(0.085 - np.abs(x), 0.0, 0.03) * _ss(z, 0.0, 0.03)
    return c * (1 - bib[:, None]) + np.asarray(CREAM)[None, :] * bib[:, None]


def col_head(P):
    q = P - HC
    x, y, z = q[:, 0], q[:, 1], q[:, 2]
    stripe = _ss(np.sin(np.abs(x) * 95 + 0.6), 0.2, 0.8) * _ss(z, 0.035, 0.07) * _ss(0.075 - np.abs(x), 0, 0.02)
    cheek = _ss(np.sin(z * 130 + 1.0), 0.3, 0.8) * _ss(np.abs(x), 0.085, 0.11) * _ss(0.03 - np.abs(z + 0.01), 0, 0.02)
    c = _mix(GINGER, STRIPE, np.clip(stripe + cheek, 0, 1) * 0.85)
    muz = _ss(-y, 0.055, 0.085) * _ss(0.062 - np.abs(x), 0.0, 0.03) * _ss(-z, -0.012, 0.012)
    blaze = _ss(-y, 0.06, 0.09) * _ss(0.014 - np.abs(x), 0, 0.012) * _ss(0.06 - z, 0, 0.03)
    w = np.clip(muz + blaze, 0, 1)
    return c * (1 - w[:, None]) + np.asarray(CREAM)[None, :] * w[:, None]


def col_arm(P):
    return _mix(GINGER, CREAM, _ss(-P[:, 2], 0.075, 0.10))


def col_tail(i):
    def f(P):
        ring = _ss(np.sin((P[:, 1] + i * TAIL_SEG) * 95), 0.3, 0.8)
        c = _mix(GINGER, STRIPE, ring * 0.85)
        tip = np.full(len(P), 1.0 if i >= TAIL_N - 1 else 0.0) * _ss(P[:, 1], 0.0, 0.03) if i >= TAIL_N - 1 else np.zeros(len(P))
        return c * (1 - tip[:, None]) + np.asarray(CREAM)[None, :] * tip[:, None]
    return f


def col_flat(c):
    return lambda P: np.broadcast_to(np.asarray(c, dtype=float), P.shape).copy()


# =============================================================== kitten parts
def mat_eye():
    """Big glossy kitten eye; pupil radius = the eye object's colour alpha (keyed per object)."""
    n = NT("cat_eye")
    P = n.vmath("NORMALIZE", n.coord("Object"))
    x, y, z = n.sep(P)
    ang = n.math("ARCCOSINE", n.math("MULTIPLY", y, -1.0, clamp=True))
    oi = n.new("ShaderNodeObjectInfo")
    fib = n.noise(3.0, 6, 0.7, vec=n.scaled(n.vmath("NORMALIZE", n.vmath("MULTIPLY", P, (1, 0, 1))), (10, 10, 10)))
    t = n.math("DIVIDE", ang, 1.02)
    iris = n.ramp(t, [(0.0, (0.75, 0.42, 0.04)), (0.5, (0.50, 0.36, 0.03)), (0.85, (0.16, 0.22, 0.03)), (1.0, (0.02, 0.03, 0.01))])
    iris = n.mix(n.smooth(fib, 0.35, 0.75, 0, 0.5), iris, (0.95, 0.70, 0.18))
    col = n.mix(n.smooth(ang, 1.0, 1.05), iris, (0.80, 0.78, 0.74))
    pm = n.new("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
    n._set(pm.inputs[0], ang)
    n._set(pm.inputs[1], n.math("SUBTRACT", oi.outputs["Alpha"], 0.02))
    n._set(pm.inputs[2], n.math("ADD", oi.outputs["Alpha"], 0.02))
    pm.inputs[3].default_value, pm.inputs[4].default_value = 1.0, 0.0
    col = n.mix(pm.outputs[0], col, (0.003, 0.003, 0.004))
    n.set("Base Color", col)
    n.set("Roughness", 0.03)
    n.set("Coat Weight", 1.0)
    n.set("Coat Roughness", 0.02)
    n.set("IOR", 1.4)
    return n.mat


def lid_mesh(name, radius, upper, mat, parent, loc):
    n, seg = 20, 56
    ph = np.linspace(0.0, math.pi / 2, n + 1)[1:]
    th = np.linspace(0, math.tau, seg, endpoint=False)
    sgn = 1 if upper else -1
    rings = np.stack([radius * np.sin(ph)[:, None] * np.cos(th), radius * np.sin(ph)[:, None] * np.sin(th),
                      sgn * radius * np.cos(ph)[:, None] * np.ones(seg)], axis=-1)
    o = grid_object(name, rings, (0, 0, sgn * radius), None, mat=mat, parent=parent, loc=loc, subsurf=1, flip=upper, recalc=False)
    so = o.modifiers.new("thick", "SOLIDIFY")
    so.thickness = 0.0035
    so.offset = -1
    o.modifiers.move(len(o.modifiers) - 1, 0)
    return o


def tube(name, pts, rad, mat, parent, n=36, seg=10, up=(0, -1, 0)):
    """Smooth tube through pts with per-key radius list (resampled); returns (obj, rings)."""
    rings = tube_rings(pts, rad, n, seg, up)
    o = grid_object(name, rings, rings[0].mean(axis=0), rings[-1].mean(axis=0), mat=mat, parent=parent, subsurf=1)
    return o, rings


def tube_rings(pts, rad, n=36, seg=10, up=(0, -1, 0)):
    C = catmull(pts, n)
    r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(rad)), rad)
    T = np.gradient(C, axis=0)
    T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-12
    U = np.broadcast_to(np.asarray(up, dtype=float), C.shape)
    A = np.cross(T, U)
    A /= np.linalg.norm(A, axis=1, keepdims=True) + 1e-12
    B = np.cross(A, T)
    a = np.linspace(0, math.tau, seg, endpoint=False)
    return C[:, None, :] + r[:, None, None] * (np.cos(a)[None, :, None] * A[:, None, :] + np.sin(a)[None, :, None] * B[:, None, :])


def mouth_pts(smile=0.0, open_=0.0):
    """The little 'w' under the nose, head space. smile lifts the corners."""
    c = np.array(NOSE) + (0, -0.002, -0.018)
    pts = []
    for sx in (-1, 1):
        pts.append([c + (sx * 0.030, 0.012, -0.010 + 0.012 * smile), c + (sx * 0.021, 0.004, -0.016 + 0.004 * smile),
                    c + (sx * 0.010, 0.0, -0.017 - 0.004 * open_), c + (0, -0.001, -0.004)])
    return np.array(pts[0] + pts[1][::-1][1:])


def build_kitten(fur_scale=1.0):
    """Rig: root -> body -> (torso, arms, tail chain, head -> (skull, ears, eyes, lids, muzzle, mouth, whiskers)); feet on root."""
    furm, pelt, eyem = mat_fur(), mat_pelt(), mat_eye()
    lidm = mat_simple("cat_lid", tuple(0.50 * c for c in GINGER), 0.85)
    pink = mat_simple("cat_pink", (0.62, 0.20, 0.20), 0.45, sss=0.6, sss_scale=0.006)
    earin = mat_simple("cat_ear_in", (0.78, 0.42, 0.36), 0.6, sss=1.0, sss_scale=0.02)
    dark = mat_simple("cat_mouth", (0.035, 0.008, 0.010), 0.6)
    wh = mat_simple("cat_whisker", (0.9, 0.88, 0.82), 0.3)
    pad = mat_simple("cat_pad", (0.75, 0.36, 0.36), 0.45, sss=0.8, sss_scale=0.01)
    nf = lambda v: max(200, int(v * fur_scale))      # noqa: E731
    R = {}
    R["root"] = fk.empty("cat_root")
    R["body"] = fk.empty("cat_body", parent=R["root"])
    # ---- torso
    torso = lathe("cat_torso", BODY_PROFILE, seg=72, n=56, mat=pelt, parent=R["body"], subsurf=1)
    set_tint(torso, col_body)
    R["torso"] = torso
    fur(torso, nf(85000), 0.026, furm, col_body, comb=(0, 0.15, -1), comb_w=0.62, seed=1,
        lenf=lambda P: 1.0 + 0.5 * _ss(-P[:, 1], 0.03, 0.08) * _ss(P[:, 2], 0.12, 0.22))
    # ---- head
    R["head"] = fk.empty("cat_head", NECK, parent=R["body"])
    R["head"].rotation_mode = "ZXY"
    hp = [(0.0, -0.098), (0.06, -0.093), (0.105, -0.062), (0.124, -0.012), (0.118, 0.035), (0.092, 0.075),
          (0.05, 0.098), (0.0, 0.104)]
    rings, b, t = lathe_verts(catmull(hp, 56), 80)
    for arr in (rings,):
        arr[..., 0] *= 1.09
        arr[..., 1] *= 0.90
        arr += HC
    skull = grid_object("cat_skull", rings, tuple(HC + (0, 0, hp[0][1])), tuple(HC + (0, 0, hp[-1][1])), mat=pelt,
                        parent=R["head"], subsurf=1)
    set_tint(skull, col_head)
    R["skull"] = skull
    eyes = np.array(EYE_POS)

    def keep_head(P, N):
        d = np.min(np.linalg.norm(P[:, None, :] - eyes[None, :, :], axis=2), axis=1)
        nose = np.linalg.norm(P - np.array(NOSE), axis=1)
        return (d > EYE_R * 1.03) & (nose > 0.014)

    def len_head(P):
        d = np.min(np.linalg.norm(P[:, None, :] - eyes[None, :, :], axis=2), axis=1)
        q = P - HC
        cheek = _ss(np.abs(q[:, 0]), 0.07, 0.12) * _ss(-q[:, 2], -0.03, 0.03)
        return (0.35 + 0.65 * _ss(d, EYE_R * 1.05, EYE_R * 2.0)) * (1 + 0.9 * cheek)

    def comb_head(P):                                    # away from the nose, sweeping back and out
        q = P - np.array(NOSE)
        q[:, 2] -= 0.02
        return q / (np.linalg.norm(q, axis=1, keepdims=True) + 1e-9)

    fur(skull, nf(90000), 0.017, furm, col_head, comb=comb_head, comb_w=0.72, seed=2, keep=keep_head, lenf=len_head, width=0.0009)
    # muzzle puffs + chin (furry cream)
    for i, (dx, dz, r) in enumerate(((-0.019, -0.040, 0.030), (0.019, -0.040, 0.030), (0.0, -0.062, 0.022))):
        p = fk.prim("sphere", f"cat_muzzle{i}", tuple(HC + (dx, -0.094 + (0.012 if i == 2 else 0), dz)), (0, 0, 0), 1.0, pelt,
                    R["head"], r=r, seg=32, rings=16)
        set_tint(p, col_flat(CREAM))
        fur(p, nf(5000), 0.0055, furm, col_flat(CREAM), comb=(0, 0.3, -1), comb_w=0.5, seed=10 + i, width=0.0008,
            keep=lambda P, N: N[:, 1] < 0.35)
    nose = fk.prim("sphere", "cat_nose", NOSE, (0, 0, 0), (0.0125, 0.008, 0.0085), pink, R["head"], r=1.0, seg=32, rings=16)
    R["nose"] = nose
    # mouth with shape keys
    base = tube_rings(mouth_pts(0.0), [0.0006, 0.0020, 0.0023, 0.0020, 0.0023, 0.0020, 0.0006], 40, 8)
    m = grid_object("cat_mouth", base, base[0].mean(axis=0), base[-1].mean(axis=0), mat=dark, parent=R["head"], subsurf=1)
    m.shape_key_add(name="Basis")
    for nm, kw in (("smile", dict(smile=1.0)), ("frown", dict(smile=-0.8))):
        sk = m.shape_key_add(name=nm)
        rv = tube_rings(mouth_pts(**kw), [0.0006, 0.0020, 0.0023, 0.0020, 0.0023, 0.0020, 0.0006], 40, 8)
        pts = np.vstack([rv.reshape(-1, 3), rv[0].mean(axis=0), rv[-1].mean(axis=0)])
        sk.data.foreach_set("co", pts.astype(np.float32).ravel())
    R["mouth"] = m
    R["mouth_o"] = fk.prim("sphere", "cat_mouth_o", tuple(np.array(NOSE) + (0, 0.010, -0.036)), (0, 0, 0), (0.001, 0.001, 0.001),
                           dark, R["head"], r=1.0, seg=32, rings=16)
    # eyes + lids
    R["eyes"], R["lid_up"], R["lid_lo"] = [], [], []
    for i, p in enumerate(EYE_POS):
        e = fk.prim("sphere", f"cat_eye{i}", p, (0, 0, 0), 1.0, eyem, R["head"], r=EYE_R, seg=96, rings=48)
        R["eyes"].append(e)
        R["lid_up"].append(lid_mesh(f"cat_lidU{i}", EYE_R * 1.045, True, lidm, R["head"], p))
        R["lid_lo"].append(lid_mesh(f"cat_lidL{i}", EYE_R * 1.03, False, lidm, R["head"], p))
    # ears
    R["ears"] = []
    for i, p in enumerate(EAR_POS):
        sx = -1 if i == 0 else 1
        piv = fk.empty(f"cat_ear{i}", p, parent=R["head"])
        piv.rotation_mode = "YXZ"
        prof = [(0.0, -0.012), (0.045, -0.010), (0.050, 0.004), (0.040, 0.035), (0.022, 0.070), (0.008, 0.090), (0.0, 0.094)]
        er, eb, et = lathe_verts(catmull(prof, 30), 40)
        er[..., 1] *= 0.42
        ear = grid_object(f"cat_ear_mesh{i}", er, eb, et, mat=pelt, parent=piv, subsurf=1)
        set_tint(ear, col_flat(GINGER))
        fur(ear, nf(9000), 0.007, furm, col_flat(GINGER), comb=(0, 0, 1), comb_w=0.6, seed=20 + i, width=0.0008,
            keep=lambda P, N: (N[:, 1] > -0.55) | (P[:, 2] < 0.012))
        ir = er.copy() * (0.80, 1.0, 0.86)
        ir[..., 1] -= 0.0035
        inner = grid_object(f"cat_ear_in{i}", ir, None, (0, -0.004, 0.078), mat=earin, parent=piv, subsurf=1)
        # tuft of pale fur inside the ear base
        fur(inner, nf(900), 0.016, furm, col_flat(CREAM), comb=(-sx * 0.5, -0.3, 1), comb_w=0.7, seed=30 + i, width=0.0007,
            keep=lambda P, N: (N[:, 1] < -0.5) & (P[:, 2] < 0.03))
        R["ears"].append(piv)
    # whiskers
    for sx in (-1, 1):
        for j, (dz, a) in enumerate(((0.006, 10), (-0.002, -4), (-0.010, -18))):
            p0 = HC + (sx * 0.036, -0.105, -0.040 + dz)
            L = 0.085
            pts = [tuple(p0), tuple(p0 + (sx * L * 0.5, -0.012, L * 0.5 * math.sin(math.radians(a)))),
                   tuple(p0 + (sx * L, 0.004, L * math.sin(math.radians(a)) - 0.008))]
            w = fk.curve_tube(f"cat_whisk{sx}{j}", pts, 0.00055, wh, R["head"])
            w.data.bevel_resolution = 1
    # ---- arms (front legs)
    R["arms"] = []
    for i, p in enumerate(SHOULDER):
        piv = fk.empty(f"cat_arm{i}", p, parent=R["body"])
        piv.rotation_mode = "YXZ"
        prof = [(0.0, 0.035), (0.026, 0.028), (0.034, 0.0), (0.033, -0.05), (0.032, -0.095), (0.038, -0.125),
                (0.036, -0.150), (0.0, -0.160)][::-1]
        arm = lathe(f"cat_arm_mesh{i}", prof, seg=40, n=36, mat=pelt, parent=piv, subsurf=1)
        set_tint(arm, col_arm)
        fur(arm, nf(14000), 0.013, furm, col_arm, comb=(0, 0, -1), comb_w=0.7, seed=40 + i, width=0.0009)
        for j, (dx, dz) in enumerate(((-0.013, 0), (0.0, 0.004), (0.013, 0))):       # toe beans
            fk.prim("sphere", f"cat_bean{i}{j}", (dx, -0.030, -0.146 + dz), (0, 0, 0), (0.0065, 0.004, 0.0075), pad, piv, r=1.0, seg=16, rings=8)
        R["arms"].append(piv)
    # ---- hind feet (on the root so they stay planted)
    R["feet"] = []
    for i, sx in enumerate((-1, 1)):
        piv = fk.empty(f"cat_foot{i}", (sx * 0.085, -0.075, 0.0), parent=R["root"])
        prof = [(0.0, 0.0), (0.030, 0.002), (0.040, 0.016), (0.036, 0.036), (0.020, 0.048), (0.0, 0.050)]
        fr, fb, ft = lathe_verts(catmull(prof, 24), 36)
        fr[..., 1] *= 1.7
        foot = grid_object(f"cat_foot_mesh{i}", fr, fb, ft, mat=pelt, parent=piv, subsurf=1)
        set_tint(foot, col_flat(CREAM))
        foot.rotation_euler = (0, 0, math.radians(-sx * 14))
        fur(foot, nf(7000), 0.010, furm, col_flat(CREAM), comb=(0, -1, -0.4), comb_w=0.6, seed=50 + i, width=0.0009)
        R["feet"].append(piv)
    # ---- tail: chain of furry segments along +Y
    R["tail"] = []
    par, loc = R["body"], TAIL_BASE
    for i in range(TAIL_N):
        piv = fk.empty(f"cat_tail{i}", loc, parent=par)
        piv.rotation_mode = "XYZ"
        r0 = 0.021 - 0.0012 * i
        prof = [(0.0, -0.012), (r0, 0.0), (r0, TAIL_SEG * 0.5), (r0 * 0.96, TAIL_SEG), (0.0, TAIL_SEG + (0.016 if i == TAIL_N - 1 else 0.010))]
        sr, sb, st = lathe_verts(catmull(prof, 16), 20)
        sr = sr[..., [0, 2, 1]]                                         # lathe axis Z -> Y
        seg = grid_object(f"cat_tail_mesh{i}", sr, (0, sb[2], 0), (0, st[2], 0), mat=pelt, parent=piv, subsurf=1)
        set_tint(seg, col_tail(i))
        fur(seg, nf(7500), 0.030, furm, col_tail(i), comb=(0, 1, 0), comb_w=0.45, seed=60 + i, width=0.0010)
        R["tail"].append(piv)
        par, loc = piv, (0, TAIL_SEG, 0)
    return R


# =============================================================== star ornament
def mat_star():
    n = NT("star")
    oi = n.new("ShaderNodeObjectInfo")
    n.set("Base Color", (1.0, 0.72, 0.25))
    n.set("Metallic", 1.0)
    n.set("Roughness", 0.26)
    n.set("Emission Color", (1.0, 0.62, 0.18))
    n.set("Emission Strength", n.math("MULTIPLY", oi.outputs["Alpha"], 2.6))
    return n.mat


def build_star(r_out=0.070, r_in=0.031, depth=0.019):
    """Faceted gold star (points up, faces -Y) on a little cone socket. Origin = centre of the star."""
    S = {}
    m = mat_star()
    S["root"] = fk.empty("star_root")
    S["root"].rotation_mode = "ZXY"
    s = fk.star_mesh("star", 5, r_out, r_in, depth, mat=m, parent=S["root"])
    bv = s.modifiers.new("bev", "BEVEL")
    bv.width, bv.segments = 0.0035, 3
    S["mesh"] = s
    s.visible_diffuse = False            # the point light does the lighting; mesh emission is a noisy light
    s.visible_volume_scatter = False
    sock = fk.prim("cone", "star_socket", (0, 0, -r_out * 0.80), (0, 0, 0), 1.0, m, S["root"], r=0.016, r2=0.008, d=0.04, seg=24)
    sock.data.materials.clear()
    gold = mat_simple("star_socket", (1.0, 0.72, 0.25), 0.3)
    gold.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1.0
    sock.data.materials.append(gold)
    S["socket"] = sock
    S["light"] = fk.light("POINT", "star_light", (0, -0.035, 0), 0.0, (1.0, 0.66, 0.26), size=0.045, parent=S["root"])
    S["light"].data.volume_factor = 0.0
    S["light"].visible_volume_scatter = False   # volume_factor alone is not honoured; lit haze near the star is pure speckle
    return S


# =============================================================== tree
def mat_needle():
    n = NT("needle")
    a = n.attr("tint")
    x, y, z = n.sep(a.outputs["Color"])
    n.set("Base Color", n.mix(x, (0.006, 0.040, 0.016), (0.035, 0.150, 0.045)))
    n.set("Roughness", 0.42)
    n.set("Sheen Weight", 0.3)
    return n.mat


def build_tree():
    """Needle-by-needle fir. Returns dict(bulbs=[xyz...], tips=[xyz...])."""
    rng = np.random.default_rng(8)
    bark = mat_simple("tree_bark", (0.10, 0.055, 0.03), 0.8, bump=(90, 0.5, 0.004))
    cx, cy = TREE
    fk.prim("cone", "tree_trunk", (cx, cy, TREE_H * 0.5 + 0.02), (0, 0, 0), 1.0, bark, None, r=0.032, r2=0.004, d=TREE_H - 0.04, seg=16)
    core = fk.prim("cone", "tree_core", (cx, cy, (TREE_Z0 + TREE_H) / 2 + 0.02), (0, 0, 0), 1.0,
                   mat_simple("tree_core", (0.004, 0.015, 0.007), 0.9), None, r=TREE_R * 0.62, r2=0.0, d=TREE_H - TREE_Z0 - 0.06, seg=32)
    # pot
    pot = lathe("tree_pot", [(0.0, 0.0), (0.13, 0.0), (0.145, 0.012), (0.17, 0.15), (0.185, 0.158), (0.185, 0.175), (0.165, 0.18), (0.0, 0.17)],
                seg=48, n=40, mat=mat_simple("pot", (0.50, 0.14, 0.07), 0.55, bump=(40, 0.3, 0.002)), loc=(cx, cy, 0), subsurf=1)
    twigs, tips = [], []
    ntier = 14
    for ti in range(ntier):
        u = ti / (ntier - 1)
        z = TREE_Z0 + 0.06 + (TREE_H - TREE_Z0 - 0.16) * u ** 0.92
        reach = TREE_R * (1 - (z - TREE_Z0) / (TREE_H - TREE_Z0)) * 1.02 + 0.03
        nb = int(round(20 - 12 * u))
        off = rng.uniform(0, math.tau)
        for bi in range(nb):
            a = off + math.tau * bi / nb + rng.uniform(-0.12, 0.12)
            L = reach * rng.uniform(0.86, 1.06)
            d = np.array([math.cos(a), math.sin(a), 0.0])
            s = np.linspace(0, 1, 9)
            droop = -0.10 * L * (s ** 1.3) + 0.09 * L * s ** 4          # sag, then the tip lifts
            pts = np.array([cx, cy, z]) + d[None, :] * (s * L)[:, None] + np.array([0, 0, 1.0])[None, :] * droop[:, None]
            twigs.append(pts)
            tips.append(pts[-1].copy())
            side = np.array([-d[1], d[0], 0.0])
            for sj in np.arange(0.18, 0.97, 0.075 if L > 0.2 else 0.12):
                for sgn in (-1, 1):
                    l2 = L * 0.42 * (1.1 - sj) + 0.025
                    base = np.array([cx, cy, z]) + d * sj * L + np.array([0, 0, -0.10 * L * sj ** 1.3 + 0.09 * L * sj ** 4])
                    dd = d * 0.6 + sgn * side * 0.8 + np.array([0, 0, rng.uniform(-0.12, 0.05)])
                    dd /= np.linalg.norm(dd)
                    s2 = np.linspace(0, 1, 5)
                    twigs.append(base[None, :] + dd[None, :] * (s2 * l2)[:, None] + np.array([0, 0, 1.0])[None, :] * (-0.04 * l2 * s2 ** 2)[:, None])
    # leader shoot at the top
    twigs.append(np.array([[cx, cy, TREE_H - 0.16], [cx, cy, TREE_H - 0.02]]))
    # needles: quads around every twig
    V, Q, C = [], [], []
    nv = 0
    for pts in twigs:
        seglen = np.linalg.norm(np.diff(pts, axis=0), axis=1)
        total = seglen.sum()
        m = max(4, int(total / 0.0013))
        s = np.sort(rng.uniform(0, total, m))
        cum = np.r_[0, np.cumsum(seglen)]
        j = np.clip(np.searchsorted(cum, s, side="right") - 1, 0, len(seglen) - 1)
        f = (s - cum[j]) / seglen[j]
        P = pts[j] + (pts[j + 1] - pts[j]) * f[:, None]
        ax = (pts[j + 1] - pts[j]) / seglen[j][:, None]
        rv = rng.normal(size=(m, 3))
        rad = rv - (rv * ax).sum(1, keepdims=True) * ax
        rad /= np.linalg.norm(rad, axis=1, keepdims=True) + 1e-9
        rad[:, 2] = np.abs(rad[:, 2]) * 0.6 + 0.15 * rad[:, 2]           # needles favour up/sideways
        dirn = ax * rng.uniform(0.45, 0.8, (m, 1)) + rad
        dirn /= np.linalg.norm(dirn, axis=1, keepdims=True)
        ln = rng.uniform(0.022, 0.036, m) * np.clip(0.55 + 0.6 * (1 - s / total), 0.5, 1.0)
        w = np.cross(dirn, ax)
        w /= np.linalg.norm(w, axis=1, keepdims=True) + 1e-9
        hw = 0.0011
        tipp = P + dirn * ln[:, None]
        quad = np.stack([P - w * hw, P + w * hw, tipp + w * hw * 0.3, tipp - w * hw * 0.3], axis=1)
        V.append(quad.reshape(-1, 3))
        Q.append(nv + np.arange(m * 4).reshape(m, 4))
        nv += m * 4
        tint = np.repeat(rng.uniform(0.15, 1.0, m), 4)
        tint = tint * np.tile([0.55, 0.55, 1.0, 1.0], m)                  # darker at the base
        C.append(np.stack([tint, tint, tint], axis=1))
    o = raw_mesh("tree_needles", np.vstack(V), np.vstack(Q), mat=mat_needle(), colors=np.vstack(C), smooth=False)
    print("[assets] tree needles:", nv // 4)
    # twig wood: every twig as a 3-sided tube, all in ONE mesh (thousands of curve objects made motion-blur sync crawl)
    TV, TQ, tv = [], [], 0
    ang = np.linspace(0, math.tau, 3, endpoint=False)
    for pts in twigs:
        d = np.gradient(pts, axis=0)
        d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        a1 = np.cross(d, (0.0, 0.0, 1.0))
        bad = np.linalg.norm(a1, axis=1) < 1e-4
        a1[bad] = (1.0, 0.0, 0.0)
        a1 /= np.linalg.norm(a1, axis=1, keepdims=True)
        a2 = np.cross(d, a1)
        rr = np.linspace(0.0036, 0.0016, len(pts))[:, None, None]
        ring = pts[:, None, :] + rr * (np.cos(ang)[None, :, None] * a1[:, None, :] + np.sin(ang)[None, :, None] * a2[:, None, :])
        k = len(pts)
        TV.append(ring.reshape(-1, 3))
        idx = tv + np.arange(k * 3).reshape(k, 3)
        for j in range(3):
            j2 = (j + 1) % 3
            TQ.append(np.stack([idx[:-1, j], idx[:-1, j2], idx[1:, j2], idx[1:, j]], axis=1))
        tv += k * 3
    raw_mesh("tree_twigs", np.vstack(TV), np.vstack(TQ), mat=bark, smooth=True)
    # fairy-light spiral on the cone surface
    bulbs, wire = [], []
    turns, nb = 6.5, 64
    for i in range(nb * 6):
        u = i / (nb * 6 - 1)
        z = TREE_Z0 + 0.10 + (TREE_H - TREE_Z0 - 0.20) * u
        r = (TREE_R * (1 - (z - TREE_Z0) / (TREE_H - TREE_Z0)) + 0.012) * 0.93
        a = turns * math.tau * (u ** 0.75) + 1.0
        p = (cx + r * math.cos(a), cy + r * math.sin(a), z + 0.012 * math.sin(a * 5))
        wire.append(p)
        if i % 6 == 3:
            bulbs.append(p)
    w = fk.curve_tube("tree_wire", wire[::2], 0.0016, mat_simple("wire", (0.01, 0.03, 0.015), 0.5))
    w.data.bevel_resolution = 0
    return dict(bulbs=bulbs, tips=tips, needles=o)


def mat_bulb():
    """Fairy light: glassy bead whose glow = object colour alpha; hue picked by the object colour RGB."""
    n = NT("bulb")
    oi = n.new("ShaderNodeObjectInfo")
    n.set("Base Color", n.mix(0.5, oi.outputs["Color"], (0.5, 0.5, 0.5)))
    n.set("Roughness", 0.15)
    n.set("Coat Weight", 0.5)
    n.set("Emission Color", oi.outputs["Color"])
    n.set("Emission Strength", n.math("MULTIPLY", oi.outputs["Alpha"], 40.0))
    return n.mat


BULB_COLS = [(1.0, 0.62, 0.22), (1.0, 0.62, 0.22), (1.0, 0.70, 0.32), (1.0, 0.16, 0.08), (1.0, 0.50, 0.10), (0.25, 0.85, 0.30), (0.25, 0.50, 1.0)]


def build_bulbs(positions):
    m = mat_bulb()
    src = fk.prim("sphere", "bulb_src", (0, 0, -30), (0, 0, 0), 1.0, m, seg=16, rings=8, r=1.0)
    out = []
    rng = np.random.default_rng(3)
    for i, p in enumerate(positions):
        o = fk.instance(src, "bulb%03d" % i, p, scale=(0.008, 0.008, 0.011))
        c = BULB_COLS[rng.integers(len(BULB_COLS))]
        o.color = (*c, 0.0)
        out.append((o, c))
    return out


def build_baubles(tips):
    rng = np.random.default_rng(12)
    mats = [mat_simple("bb_red", (0.55, 0.02, 0.03), 0.12, coat=1.0), mat_simple("bb_gold", (0.9, 0.60, 0.18), 0.2),
            mat_simple("bb_blue", (0.05, 0.16, 0.42), 0.12, coat=1.0), mat_simple("bb_silver", (0.8, 0.8, 0.82), 0.16)]
    for mm in mats[1::2] + [mats[1]]:
        mm.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1.0
    capm = mats[1]
    cx, cy = TREE
    picks = [t for t in tips if t[2] < TREE_H - 0.22 and (t[1] - cy) < 0.12]
    rng.shuffle(picks)
    out = []
    for i, t in enumerate(picks[:20]):
        r = rng.uniform(0.022, 0.034)
        p = (t[0], t[1], t[2] - r - 0.022)
        if any(np.linalg.norm(np.array(p) - np.array(q)) < 0.085 for q in out):
            continue
        out.append(p)
        b = fk.prim("sphere", "bauble%02d" % i, p, (0, 0, 0), 1.0, mats[i % 4], seg=40, rings=20, r=r)
        fk.prim("cyl", "bauble_cap%02d" % i, (0, 0, r + 0.003), (0, 0, 0), 1.0, capm, b, r=0.007, d=0.01, seg=12)
        s = fk.curve_tube("bauble_str%02d" % i, [(p[0], p[1], p[2] + r), (t[0], t[1], t[2])], 0.0007, capm)
        s.data.bevel_resolution = 0
    return out


# =============================================================== gifts
def mat_paper(kind):
    n = NT("paper_" + kind)
    P = n.coord("Object")
    x, y, z = n.sep(P)
    if kind.startswith("stripe"):
        a, b = ((0.50, 0.03, 0.04), (0.82, 0.78, 0.70)) if kind == "stripe" else ((0.05, 0.22, 0.12), (0.80, 0.62, 0.22))
        s = n.math("SINE", n.math("MULTIPLY", n.math("ADD", x, n.math("ADD", y, z)), 46.0))
        col = n.mix(n.smooth(s, -0.08, 0.08), a, b)
    elif kind.startswith("dots"):
        a, b = ((0.05, 0.16, 0.30), (0.85, 0.82, 0.76)) if kind == "dots" else ((0.52, 0.03, 0.05), (0.85, 0.70, 0.30))
        g = n.new("ShaderNodeVectorMath", operation="FRACTION")
        n._set(g.inputs[0], n.scaled(P, (16, 16, 16)))
        d = n.vmath("DISTANCE", g.outputs[0], (0.5, 0.5, 0.5))
        col = n.mix(n.smooth(d, 0.24, 0.27), b, a)
    else:
        col = n.mix(n.noise(60, 4), (0.42, 0.27, 0.14), (0.52, 0.36, 0.20))
    n.set("Base Color", col)
    n.set("Roughness", 0.42 if kind != "kraft" else 0.75)
    n.set("Normal", n.bump(n.noise(14, 3, 0.6), 0.25, 0.004))
    return n.mat


def build_gifts():
    out = {}
    for name, x, y, sx, sy, sz, yaw, paper, rib in GIFTS:
        box = fk.prim("cube", name, (x, y, sz / 2), (0, 0, yaw), (sx, sy, sz), mat_paper(paper), size=1.0)
        bpy.context.view_layer.objects.active = box
        box.select_set(True)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        bv = box.modifiers.new("bev", "BEVEL")
        bv.width, bv.segments = 0.006, 3
        rm = mat_simple("ribbon_" + name, rib, 0.3, coat=0.3)
        rm.node_tree.nodes["Principled BSDF"].inputs["Sheen Weight"].default_value = 0.5
        w = 0.035
        fk.prim("cube", name + "_rx", (0, 0, 0), (0, 0, 0), (w, sy + 0.004, sz + 0.004), rm, box, size=1.0)
        fk.prim("cube", name + "_ry", (0, 0, 0), (0, 0, 0), (sx + 0.004, w, sz + 0.004), rm, box, size=1.0)
        if name not in ("g1", "g2", "g3"):                    # stair boxes stay flat so the kitten can land on them
            for k in range(4):
                a = 45 + 90 * k
                lp = fk.prim("torus", f"{name}_bow{k}", (0.036 * math.cos(math.radians(a)), 0.036 * math.sin(math.radians(a)), sz / 2 + 0.022),
                             (90, 0, a + 90), (1.0, 0.6, 0.42), rm, box, R=0.036, r=0.006, seg=24)
            fk.prim("sphere", name + "_knot", (0, 0, sz / 2 + 0.014), (0, 0, 0), (0.018, 0.018, 0.014), rm, box, r=1.0, seg=16, rings=8)
        out[name] = box
    return out


# =============================================================== room
def mat_floor():
    n = NT("floor")
    P = n.coord("Object")
    x, y, z = n.sep(P)
    plank = n.math("FLOOR", n.math("MULTIPLY", x, 1 / 0.14))
    off = n.math("MULTIPLY", n.math("FRACT", n.math("MULTIPLY", plank, 0.618)), 3.0)
    board = n.math("FLOOR", n.math("ADD", n.math("MULTIPLY", y, 1 / 1.3), off))
    cell = n.new("ShaderNodeTexWhiteNoise", noise_dimensions="2D")
    cv = n.new("ShaderNodeCombineXYZ")
    n._set(cv.inputs[0], plank)
    n._set(cv.inputs[1], board)
    n.t.links.new(cv.outputs[0], cell.inputs["Vector"])
    gv = n.new("ShaderNodeCombineXYZ")
    n._set(gv.inputs[0], n.math("ADD", n.math("MULTIPLY", x, 14.0), n.math("MULTIPLY", cell.outputs["Value"], 37.0)))
    n._set(gv.inputs[1], n.math("MULTIPLY", y, 1.1))
    grain = n.noise(3.2, 6, 0.62, vec=gv.outputs[0], distortion=1.2)
    col = n.mix(grain, (0.10, 0.045, 0.018), (0.26, 0.13, 0.055))
    col = n.mix(n.math("MULTIPLY", cell.outputs["Value"], 0.35), col, (0.16, 0.075, 0.03))
    fx = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", n.math("MULTIPLY", x, 1 / 0.14)), 0.5))
    fy = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", n.math("ADD", n.math("MULTIPLY", y, 1 / 1.3), off)), 0.5))
    gap = n.math("MAXIMUM", n.smooth(fx, 0.482, 0.497), n.smooth(fy, 0.4975, 0.4995))
    n.set("Base Color", n.mix(gap, col, (0.012, 0.006, 0.003)))
    n.set("Roughness", n.math("ADD", 0.22, n.math("MULTIPLY", grain, 0.22)))
    n.set("Coat Weight", 0.25)
    n.set("Normal", n.bump(n.math("SUBTRACT", n.math("MULTIPLY", grain, 0.15), gap), 0.35, 0.004))
    return n.mat


def mat_rug():
    n = NT("rug")
    P = n.coord("Object")
    r = n.vmath("LENGTH", n.vmath("MULTIPLY", P, (1, 1, 0)))
    band = n.math("SINE", n.math("MULTIPLY", r, 30.0))
    col = n.mix(n.smooth(band, 0.55, 0.75), (0.30, 0.03, 0.035), (0.42, 0.10, 0.07))
    col = n.mix(n.smooth(r, 0.86, 0.90), col, (0.50, 0.38, 0.24))
    col = n.mix(n.math("MULTIPLY", n.noise(900, 2), 0.35), col, (0.10, 0.02, 0.02))
    n.set("Base Color", col)
    n.set("Roughness", 0.95)
    n.set("Sheen Weight", 0.8)
    n.set("Normal", n.bump(n.noise(1400, 2, 0.6), 0.6, 0.004))
    return n.mat


def mat_glass():
    """Cheap window glass: mostly see-through, a little reflection, frost creeping in from the pane edges."""
    m = bpy.data.materials.new("glass")
    m.use_nodes = True
    t = m.node_tree
    for nd in list(t.nodes):
        t.nodes.remove(nd)
    out = t.nodes.new("ShaderNodeOutputMaterial")
    tr = t.nodes.new("ShaderNodeBsdfTransparent")
    tr.inputs[0].default_value = (0.86, 0.92, 1.0, 1)
    gl = t.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.03
    fr = t.nodes.new("ShaderNodeBsdfTranslucent")
    fr.inputs[0].default_value = (0.75, 0.85, 1.0, 1)
    df = t.nodes.new("ShaderNodeBsdfDiffuse")
    df.inputs[0].default_value = (0.7, 0.8, 0.95, 1)
    m1, m2, m3 = (t.nodes.new("ShaderNodeMixShader") for _ in range(3))
    m1.inputs[0].default_value = 0.07
    t.links.new(tr.outputs[0], m1.inputs[1])
    t.links.new(gl.outputs[0], m1.inputs[2])
    m3.inputs[0].default_value = 0.35
    t.links.new(fr.outputs[0], m3.inputs[1])
    t.links.new(df.outputs[0], m3.inputs[2])
    tc = t.nodes.new("ShaderNodeTexCoord")
    no = t.nodes.new("ShaderNodeTexNoise")
    no.inputs["Scale"].default_value = 9.0
    no.inputs["Detail"].default_value = 8.0
    no.inputs["Roughness"].default_value = 0.7
    t.links.new(tc.outputs["Object"], no.inputs["Vector"])
    at = t.nodes.new("ShaderNodeAttribute")
    at.attribute_name = "edge"
    ad = t.nodes.new("ShaderNodeMath")
    ad.operation = "ADD"
    t.links.new(at.outputs["Fac"], ad.inputs[0])
    mu = t.nodes.new("ShaderNodeMath")
    mu.operation = "MULTIPLY"
    mu.inputs[1].default_value = 0.55
    t.links.new(no.outputs[0], mu.inputs[0])
    t.links.new(mu.outputs[0], ad.inputs[1])
    mr = t.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs[1].default_value, mr.inputs[2].default_value = 1.12, 1.42
    mr.inputs[3].default_value, mr.inputs[4].default_value = 0.0, 0.6
    t.links.new(ad.outputs[0], mr.inputs[0])
    t.links.new(mr.outputs[0], m2.inputs[0])
    t.links.new(m1.outputs[0], m2.inputs[1])
    t.links.new(m3.outputs[0], m2.inputs[2])
    t.links.new(m2.outputs[0], out.inputs["Surface"])
    return m


def pane(name, x0, x1, z0, z1, y, mat, nx=24, nz=28):
    """Subdivided glass pane with an 'edge' attribute (1 at the border, 0 in the middle) for frost."""
    xs, zs = np.linspace(x0, x1, nx), np.linspace(z0, z1, nz)
    X, Z = np.meshgrid(xs, zs)
    V = np.stack([X.ravel(), np.full(X.size, y), Z.ravel()], axis=1)
    idx = np.arange(nx * nz).reshape(nz, nx)
    Q = np.stack([idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()], axis=1)
    o = raw_mesh(name, V, Q, mat=mat, smooth=False)
    u = np.minimum(X.ravel() - x0, x1 - X.ravel()) / (x1 - x0)
    v = np.minimum(Z.ravel() - z0, z1 - Z.ravel()) / (z1 - z0)
    e = 1 - np.clip(np.minimum(u * 1.0, v * 1.4) / 0.42, 0, 1)
    a = o.data.attributes.new("edge", "FLOAT", "POINT")
    a.data.foreach_set("value", (e + 0.25 * (1 - np.clip(v * 4, 0, 1)) * (Z.ravel() < (z0 + z1) / 2)).astype(np.float32))
    o.visible_shadow = True
    return o


def build_room():
    W = WIN
    wall = NT("wall")
    wall.set("Base Color", wall.mix(wall.noise(3.0, 4), (0.030, 0.070, 0.075), (0.045, 0.095, 0.10)))
    wall.set("Roughness", 0.8)
    wall.set("Normal", wall.bump(wall.noise(120, 3), 0.15, 0.002))
    wm = wall.mat
    wood = mat_simple("trim", (0.34, 0.27, 0.19), 0.45, bump=(30, 0.15, 0.002))
    fl = fk.prim("plane", "floor", (0, 0, 0), (0, 0, 0), 1.0, mat_floor(), size=14.0)
    rug = fk.prim("cyl", "rug", (0.05, 0.15, 0.006), (0, 0, 0), 1.0, mat_rug(), r=1.25, d=0.012, seg=96)
    y, T, H = W["y"], 0.16, 3.2
    yc = y + T / 2
    # back wall around the window hole
    fk.prim("cube", "wall_l", ((-6 + W["x0"]) / 2, yc, H / 2), (0, 0, 0), (W["x0"] + 6, T, H), wm, size=1.0)
    fk.prim("cube", "wall_r", ((6 + W["x1"]) / 2, yc, H / 2), (0, 0, 0), (6 - W["x1"], T, H), wm, size=1.0)
    fk.prim("cube", "wall_b", ((W["x0"] + W["x1"]) / 2, yc, W["z0"] / 2), (0, 0, 0), (W["x1"] - W["x0"], T, W["z0"]), wm, size=1.0)
    fk.prim("cube", "wall_t", ((W["x0"] + W["x1"]) / 2, yc, (H + W["z1"]) / 2), (0, 0, 0), (W["x1"] - W["x0"], T, H - W["z1"]), wm, size=1.0)
    fk.prim("cube", "wall_side_l", (-4.2, -2, H / 2), (0, 0, 0), (T, 9, H), wm, size=1.0)
    fk.prim("cube", "wall_side_r", (4.2, -2, H / 2), (0, 0, 0), (T, 9, H), wm, size=1.0)
    fk.prim("cube", "ceiling", (0, -2, H + 0.05), (0, 0, 0), (9, 9, 0.1), wm, size=1.0)
    fk.prim("cube", "skirting", (0, y - 0.012, 0.06), (0, 0, 0), (8.4, 0.024, 0.12), wood, size=1.0)
    # window frame, muntins, sill
    xm, zm = (W["x0"] + W["x1"]) / 2, (W["z0"] + W["z1"]) / 2
    ww, wh = W["x1"] - W["x0"], W["z1"] - W["z0"]
    f = 0.06
    for nm, loc, sc in (("fr_l", (W["x0"] + f / 2, yc, zm), (f, T + 0.03, wh)), ("fr_r", (W["x1"] - f / 2, yc, zm), (f, T + 0.03, wh)),
                        ("fr_t", (xm, yc, W["z1"] - f / 2), (ww, T + 0.03, f)), ("fr_b", (xm, yc, W["z0"] + f / 2), (ww, T + 0.03, f)),
                        ("mun_v", (xm, yc, zm), (0.032, 0.04, wh)), ("mun_h1", (xm, yc, W["z0"] + wh * 0.36), (ww, 0.04, 0.032)),
                        ("mun_h2", (xm, yc, W["z0"] + wh * 0.68), (ww, 0.04, 0.032)),
                        ("sill", (xm, y - 0.06, W["z0"] - 0.02), (ww + 0.16, 0.20, 0.04))):
        o = fk.prim("cube", "win_" + nm, loc, (0, 0, 0), sc, wood, size=1.0)
    gm = mat_glass()
    xs = [W["x0"] + f, xm - 0.016, xm + 0.016, W["x1"] - f]
    zs = [W["z0"] + f, W["z0"] + wh * 0.36 - 0.016, W["z0"] + wh * 0.36 + 0.016, W["z0"] + wh * 0.68 - 0.016,
          W["z0"] + wh * 0.68 + 0.016, W["z1"] - f]
    for i in range(2):
        for j in range(3):
            pane(f"pane{i}{j}", xs[2 * i], xs[2 * i + 1], zs[2 * j], zs[2 * j + 1], yc, gm)
    # snow piled on the outside sill
    snow = mat_simple("snow", (0.80, 0.86, 0.95), 0.6, sss=1.0, sss_scale=0.05)
    sp = tube_rings([(W["x0"], yc + 0.12, W["z0"] + 0.02), (xm - 0.2, yc + 0.12, W["z0"] + 0.05), (xm + 0.25, yc + 0.12, W["z0"] + 0.03),
                     (W["x1"], yc + 0.12, W["z0"] + 0.045)], [0.05, 0.075, 0.06, 0.07], 30, 12, up=(0, 0, 1))
    grid_object("sill_snow", sp, sp[0].mean(axis=0), sp[-1].mean(axis=0), mat=snow, subsurf=1)
    # outside: moonlit snow field and a few dark firs, seen through the glass
    osnow = mat_simple("snow_out", (0.7, 0.8, 0.95), 0.7, emit=(0.16, 0.26, 0.55), strength=0.22)
    fk.prim("plane", "snow_field", (xm, y + 21, 0.25), (4, 0, 0), 1.0, osnow, size=40.0)
    fir = mat_simple("fir_out", (0.01, 0.02, 0.03), 0.9, emit=(0.02, 0.04, 0.09), strength=0.15)
    for k, (fx, fy, fh) in enumerate(((-3.2, 9, 4.2), (-1.9, 12, 5.0), (-0.2, 10, 3.6), (0.9, 14, 5.5), (-4.6, 15, 6.0), (2.4, 11, 4.4))):
        fk.prim("cone", "fir%d" % k, (fx, y + fy, 0.6 + fh / 2), (0, 0, 0), 1.0, fir, r=fh * 0.26, d=fh, seg=12)
    # curtains
    vel = NT("velvet")
    vel.set("Base Color", (0.30, 0.025, 0.035))
    vel.set("Roughness", 0.9)
    vel.set("Sheen Weight", 1.0)
    vel.set("Sheen Tint", (1.0, 0.4, 0.4))
    for sx, x0 in ((-1, W["x0"] - 0.42), (1, W["x1"] + 0.04)):
        nx, nz = 60, 40
        u = np.linspace(0, 1, nx)
        zz = np.linspace(0.02, W["z1"] + 0.22, nz)
        U, Z = np.meshgrid(u, zz)
        gather = 1 - 0.35 * np.exp(-((Z - 1.15) / 0.25) ** 2)             # tied back
        X = x0 + 0.38 * U * gather + (0.38 * (1 - gather)) * (0.0 if sx < 0 else 1.0)
        Y = y - 0.07 - 0.035 * np.sin(U * math.tau * 4.5 + 0.8 * np.sin(Z * 2.0)) * (0.5 + 0.5 * gather)
        V = np.stack([X.ravel(), Y.ravel(), Z.ravel()], axis=1)
        idx = np.arange(nx * nz).reshape(nz, nx)
        Q = np.stack([idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()], axis=1)
        c = raw_mesh("curtain%d" % sx, V, Q, mat=vel.mat)
        so = c.modifiers.new("thick", "SOLIDIFY")
        so.thickness = 0.006
    rod = fk.prim("cyl", "curtain_rod", (xm, y - 0.07, W["z1"] + 0.2), (0, 90, 0), 1.0, mat_simple("brass", (0.6, 0.42, 0.16), 0.3),
                  r=0.014, d=ww + 1.1, seg=16)
    rod.data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1.0
    return dict(floor=fl, rug=rug)


def build_snow(n=260, seed=4):
    """Flakes outside the window: instances keyed in film.py. Returns [(obj, x, y, z0, speed, phase)]."""
    rng = np.random.default_rng(seed)
    m = mat_simple("flake", (0.9, 0.95, 1.0), 0.6, emit=(0.55, 0.72, 1.0), strength=0.9)
    src = fk.prim("ico", "flake_src", (0, 0, -40), (0, 0, 0), 1.0, m, sub=1, r=1.0)
    out = []
    W = WIN
    for i in range(n):
        x = rng.uniform(W["x0"] - 1.6, W["x1"] + 1.6)
        y = rng.uniform(W["y"] + 0.45, W["y"] + 4.5)
        o = fk.instance(src, "flake%03d" % i, (x, y, 0), scale=rng.uniform(0.006, 0.013))
        o.visible_shadow = False
        out.append((o, x, y, rng.uniform(0, 3.4), rng.uniform(0.35, 0.6), rng.uniform(0, math.tau)))
    return out

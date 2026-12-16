"""assets.py - every model + material for LITTLE LIGHT, generated from code (no external assets).

Units: Pip (the mushroom kid) is ~1.0 tall, faces -Y, stands on z = 0.
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector

import filmkit as fk

RNG = np.random.default_rng(11)


# =============================================================== node helper
class NT:
    """Tiny shader-graph builder so materials stay readable."""

    def __init__(self, name):
        self.mat = bpy.data.materials.new(name)
        self.mat.use_nodes = True
        self.t = self.mat.node_tree
        self.bsdf = self.t.nodes.get("Principled BSDF")
        self.bsdf.subsurface_method = "BURLEY"          # ~2x cheaper than random walk on the M2
        self.out = next(n for n in self.t.nodes if n.type == "OUTPUT_MATERIAL")

    def new(self, kind, **props):
        n = self.t.nodes.new(kind)
        for k, v in props.items():
            setattr(n, k, v)
        return n

    def _set(self, sock, v):
        if v is None:
            return
        if isinstance(v, bpy.types.NodeSocket):
            self.t.links.new(v, sock)
        elif isinstance(v, (tuple, list)) and sock.type == "RGBA" and len(v) == 3:
            sock.default_value = (*v, 1)
        elif isinstance(v, (int, float)) and sock.type == "RGBA":
            sock.default_value = (v, v, v, 1)
        else:
            sock.default_value = v

    def set(self, name, v):
        self._set(self.bsdf.inputs[name], v)

    def math(self, op, a, b=None, c=None, clamp=False):
        n = self.new("ShaderNodeMath", operation=op, use_clamp=clamp)
        self._set(n.inputs[0], a)
        self._set(n.inputs[1], b)
        if c is not None:
            self._set(n.inputs[2], c)
        return n.outputs[0]

    def vmath(self, op, a, b=None, scale=None):
        n = self.new("ShaderNodeVectorMath", operation=op)
        self._set(n.inputs[0], a)
        if b is not None:
            self._set(n.inputs[1], b)
        if scale is not None:
            self._set(n.inputs["Scale"], scale)
        return n.outputs["Value"] if op in ("LENGTH", "DOT_PRODUCT", "DISTANCE") else n.outputs[0]

    def mix(self, fac, a, b):
        n = self.new("ShaderNodeMix", data_type="RGBA")
        self._set(n.inputs[0], fac)
        self._set(n.inputs[6], a)
        self._set(n.inputs[7], b)
        return n.outputs[2]

    def smooth(self, x, lo, hi, out0=0.0, out1=1.0):
        n = self.new("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
        self._set(n.inputs[0], x)
        n.inputs[1].default_value, n.inputs[2].default_value = lo, hi
        n.inputs[3].default_value, n.inputs[4].default_value = out0, out1
        return n.outputs[0]

    def coord(self, which="Object"):
        if not hasattr(self, "_tc"):
            self._tc = self.new("ShaderNodeTexCoord")
        return self._tc.outputs[which]

    def scaled(self, vec, s):
        n = self.new("ShaderNodeMapping")
        self._set(n.inputs["Vector"], vec)
        n.inputs["Scale"].default_value = s
        return n.outputs[0]

    def noise(self, scale, detail=4.0, rough=0.55, vec=None, distortion=0.0):
        n = self.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = detail
        n.inputs["Roughness"].default_value = rough
        n.inputs["Distortion"].default_value = distortion
        self._set(n.inputs["Vector"], vec if vec is not None else self.coord())
        return n.outputs[0]

    def voronoi(self, scale, vec=None, feature="F1"):
        n = self.new("ShaderNodeTexVoronoi", feature=feature)
        n.inputs["Scale"].default_value = scale
        self._set(n.inputs["Vector"], vec if vec is not None else self.coord())
        return n.outputs[0]

    def ramp(self, fac, stops, interp="LINEAR"):
        n = self.new("ShaderNodeValToRGB")
        cr = n.color_ramp
        cr.interpolation = interp
        while len(cr.elements) < len(stops):
            cr.elements.new(0.5)
        for el, (p, c) in zip(cr.elements, stops):
            el.position = p
            el.color = (*c, 1) if len(c) == 3 else c
        self._set(n.inputs[0], fac)
        return n.outputs[0]

    def attr(self, name):
        n = self.new("ShaderNodeAttribute", attribute_name=name)
        return n

    def sep(self, vec):
        n = self.new("ShaderNodeSeparateXYZ")
        self._set(n.inputs[0], vec)
        return n.outputs

    def bump(self, height, strength=0.3, distance=0.01, normal=None):
        n = self.new("ShaderNodeBump")
        n.inputs["Strength"].default_value = strength
        n.inputs["Distance"].default_value = distance
        self._set(n.inputs["Height"], height)
        if normal is not None:
            self._set(n.inputs["Normal"], normal)
        return n.outputs[0]

    def sss(self, weight, radius, scale):
        self.set("Subsurface Weight", weight)
        self.bsdf.inputs["Subsurface Radius"].default_value = radius
        self.set("Subsurface Scale", scale)


# =============================================================== mesh helpers
def catmull(points, n):
    """Resample a polyline (k, d) to n smooth points, uniform in chord length."""
    P = np.asarray(points, dtype=float)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    Pe = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    s = np.linspace(0, d[-1], n)
    out = np.empty((n, P.shape[1]))
    for i, si in enumerate(s):
        j = min(np.searchsorted(d, si, side="right") - 1, len(P) - 2)
        t = (si - d[j]) / max(d[j + 1] - d[j], 1e-9)
        p0, p1, p2, p3 = Pe[j], Pe[j + 1], Pe[j + 2], Pe[j + 3]
        out[i] = 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                        + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)
    return out


def lathe_verts(profile, seg):
    """profile (n, 2) of (r, z), first and last on the axis -> rings (n-2, seg, 3) + poles."""
    pr = np.asarray(profile)
    th = np.linspace(0, math.tau, seg, endpoint=False)
    r, z = pr[1:-1, 0][:, None], pr[1:-1, 1][:, None]
    rings = np.stack([r * np.cos(th), r * np.sin(th), np.broadcast_to(z, (len(r), seg))], axis=-1)
    return rings, (0, 0, pr[0, 1]), (0, 0, pr[-1, 1])


def grid_object(name, rings, bottom, top, mat=None, parent=None, loc=(0, 0, 0), subsurf=1, flip=False, recalc=True):
    """rings (nr, seg, 3) closed around; bottom/top pole points (or None)."""
    nr, seg, _ = rings.shape
    verts = rings.reshape(-1, 3).tolist()
    faces = []
    for i in range(nr - 1):
        a = i * seg
        for j in range(seg):
            k = (j + 1) % seg
            faces.append((a + j, a + k, a + seg + k, a + seg + j))
    if bottom is not None:
        b = len(verts)
        verts.append(tuple(bottom))
        faces += [(b, (j + 1) % seg, j) for j in range(seg)]
    if top is not None:
        t = len(verts)
        verts.append(tuple(top))
        a = (nr - 1) * seg
        faces += [(t, a + j, a + (j + 1) % seg) for j in range(seg)]
    if flip:
        faces = [f[::-1] for f in faces]
    o = fk.mesh_from(name, verts, faces, mat=mat, parent=parent, loc=loc, smooth=True)
    if recalc:
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(o.data)
        bm.free()
        o.data.shade_smooth()
    if subsurf:
        m = o.modifiers.new("sub", "SUBSURF")
        m.levels = m.render_levels = subsurf
    return o


def lathe(name, profile, seg=96, n=64, **kw):
    rings, b, t = lathe_verts(catmull(profile, n), seg)
    return grid_object(name, rings, b, t, **kw)


def set_color_attr(obj, name, colors):
    """colors (nverts, 3 or 4) -> point-domain float color attribute."""
    me = obj.data
    c = np.ones((len(me.vertices), 4), dtype=np.float32)
    c[:, :colors.shape[1]] = colors
    a = me.color_attributes.new(name, "FLOAT_COLOR", "POINT")
    a.data.foreach_set("color", c.ravel())


def get_co(obj):
    me = obj.data
    co = np.empty(len(me.vertices) * 3, dtype=np.float32)
    me.vertices.foreach_get("co", co)
    return co.reshape(-1, 3)


def put_co(obj, co):
    obj.data.vertices.foreach_set("co", np.asarray(co, dtype=np.float32).ravel())
    obj.data.update()


def snoise(p, freq, seed=0.0):
    """Cheap smooth pseudo-noise from summed sines (vectorised, deterministic). p (n,3) -> (n,) in ~[-1,1]."""
    x, y, z = p[:, 0] * freq + seed, p[:, 1] * freq + seed * 1.7, p[:, 2] * freq + seed * 0.6
    return (np.sin(x * 1.0 + 1.3 * np.sin(y * 0.9 + 0.5)) * np.cos(y * 1.1 + 1.1 * np.sin(z * 1.2))
            + 0.5 * np.sin(z * 2.1 + x * 1.7 + 2.0) * np.cos(y * 2.3 - z * 0.7 + 0.3)
            + 0.25 * np.sin(x * 4.3 - y * 3.9 + z * 4.1)) / 1.75


def raw_mesh(name, verts, quads, mat=None, colors=None, smooth=True):
    """Fast all-quad mesh from numpy arrays."""
    me = bpy.data.meshes.new(name)
    nv, nq = len(verts), len(quads)
    me.vertices.add(nv)
    me.loops.add(nq * 4)
    me.polygons.add(nq)
    me.vertices.foreach_set("co", np.asarray(verts, dtype=np.float32).ravel())
    me.loops.foreach_set("vertex_index", np.asarray(quads, dtype=np.int32).ravel())
    me.polygons.foreach_set("loop_start", np.arange(0, nq * 4, 4, dtype=np.int32))
    me.polygons.foreach_set("loop_total", np.full(nq, 4, dtype=np.int32))
    me.update(calc_edges=True)
    me.validate()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    if mat:
        me.materials.append(mat)
    if smooth:
        me.shade_smooth()
    if colors is not None:
        set_color_attr(o, "tint", colors)
    return o


# =============================================================== ground shape
ACTION = np.array([0.15, -0.3])
LEAF = (0.42, -0.74, 0.045, 20.0)        # x, y, z, yaw deg: the fallen leaf the firefly lands on


def in_leaf(x, y, grow=1.0, L=0.23, W=0.125):
    a = math.radians(LEAF[3])
    u = (x - LEAF[0]) * math.cos(a) + (y - LEAF[1]) * math.sin(a)
    v = -(x - LEAF[0]) * math.sin(a) + (y - LEAF[1]) * math.cos(a)
    return (u / (L * grow)) ** 2 + (v / (W * grow)) ** 2 < 1.0


def ground_h(x, y):
    """Analytic terrain height: flat stage around the action, rolling hummocks beyond."""
    x, y = np.asarray(x, dtype=float), np.asarray(y, dtype=float)
    d = np.hypot(x - ACTION[0], y - ACTION[1])
    m = np.clip((d - 1.7) / 3.5, 0, 1)
    m = m * m * (3 - 2 * m)
    h = (0.32 * np.sin(0.41 * x + 1.3) * np.cos(0.37 * y + 0.4) + 0.14 * np.sin(1.1 * x + 2.0) * np.sin(0.9 * y + 1.0)
         + 0.05 * np.sin(2.7 * x + 0.3) * np.cos(2.3 * y + 1.9) + 0.12)
    far = np.clip((y - 4) / 14, 0, 1) * 0.9          # ground rises gently into the distance
    return m * (h + far)


# =============================================================== materials
def mat_skin(flat=False):
    """Pip's stem: cream, waxy, strong subsurface, blush cheeks, earth-stained base. flat = lids/arms (no body map)."""
    n = NT("pip_skin_flat" if flat else "pip_skin")
    P = n.coord("Object")
    x, y, z = n.sep(P)
    if flat:
        n.set("Base Color", n.mix(n.smooth(n.noise(34, 5, 0.6), 0.35, 0.7, 0, 0.15), (0.84, 0.69, 0.52), (0.66, 0.46, 0.30)))
        n.set("Roughness", 0.45)
        n.sss(1.0, (1.0, 0.45, 0.25), 0.05)
        n.set("Sheen Weight", 0.25)
        return n.mat
    base = n.ramp(n.smooth(z, 0.0, 0.5), [(0.0, (0.50, 0.33, 0.20)), (0.35, (0.80, 0.62, 0.44)), (1.0, (0.86, 0.72, 0.55))])
    mott = n.noise(7, 2, 0.45)
    base = n.mix(n.smooth(mott, 0.35, 0.75, 0, 0.14), base, (0.66, 0.46, 0.30))
    for sx in (-1, 1):                                   # blush
        d = n.vmath("DISTANCE", P, (sx * 0.185, -0.20, 0.30))
        base = n.mix(n.smooth(d, 0.035, 0.115, 0.62, 0.0), base, (0.95, 0.30, 0.22))
    n.set("Base Color", base)
    n.set("Roughness", n.smooth(mott, 0.2, 0.8, 0.38, 0.55))
    n.sss(1.0, (1.0, 0.45, 0.25), 0.09)
    n.set("Subsurface Anisotropy", 0.3)
    n.set("Sheen Weight", 0.25)
    n.set("Sheen Roughness", 0.4)
    # vertical fibres + pores
    fib = n.noise(60, 4, 0.6, vec=n.scaled(P, (1, 1, 0.12)))
    n.set("Normal", n.bump(fib, 0.07, 0.003))
    return n.mat


def mat_cap():
    """Amanita cap: deep red with paler rim, warty cream spots, radial gills underneath."""
    n = NT("pip_cap")
    a = n.attr("capmask")                 # R = spot, G = underside, B = rim gradient
    r, g, b = n.sep(a.outputs["Vector"])
    P = n.coord("Object")
    x, y, z = n.sep(P)
    var = n.noise(9, 5, 0.6)
    red = n.ramp(var, [(0.25, (0.50, 0.035, 0.02)), (0.6, (0.72, 0.07, 0.03)), (0.9, (0.80, 0.16, 0.04))])
    red = n.mix(n.smooth(b, 0.72, 1.0, 0, 0.55), red, (0.85, 0.30, 0.07))          # sun-faded rim
    streak = n.noise(40, 3, 0.5, vec=n.scaled(P, (1, 1, 6)))
    red = n.mix(n.smooth(streak, 0.5, 0.8, 0, 0.18), red, (0.35, 0.02, 0.02))
    spot = n.mix(n.noise(55, 3), (0.93, 0.86, 0.72), (0.78, 0.68, 0.52))
    top = n.mix(n.smooth(r, 0.35, 0.65), red, spot)
    ang = n.math("ARCTAN2", y, x)
    gill = n.math("ABSOLUTE", n.math("SINE", n.math("MULTIPLY", ang, 46.0)))
    under = n.mix(gill, (0.50, 0.38, 0.26), (0.88, 0.78, 0.62))
    n.set("Base Color", n.mix(g, top, under))
    rough = n.math("ADD", n.smooth(var, 0.3, 0.8, 0.22, 0.36), n.math("MULTIPLY", r, 0.45))
    n.set("Roughness", n.mix(g, rough, 0.7))
    n.sss(n.smooth(g, 0, 1, 0.55, 1.0), (1.0, 0.35, 0.2), 0.07)
    n.set("Coat Weight", n.math("MULTIPLY", n.math("SUBTRACT", 1.0, n.math("MAXIMUM", r, g)), 0.45))
    n.set("Coat Roughness", 0.18)
    wart = n.math("MULTIPLY", n.noise(160, 3), r)
    skinb = n.math("MULTIPLY", n.noise(70, 4), 0.25)
    h = n.math("ADD", n.math("ADD", wart, skinb), n.math("MULTIPLY", n.math("MULTIPLY", gill, g), 3.0))
    n.set("Normal", n.bump(h, 0.35, 0.006))
    return n.mat


def mat_eye():
    """Glossy toon eye: object-space iris + pupil (pupil size keyed through a Value node)."""
    n = NT("pip_eye")
    P = n.vmath("NORMALIZE", n.coord("Object"))
    x, y, z = n.sep(P)
    ang = n.math("ARCCOSINE", n.math("MULTIPLY", y, -1.0, clamp=True))     # 0 at the front pole (-Y)
    pup = n.new("ShaderNodeObjectInfo")           # pupil radius = the eye object's colour alpha (keyed per object;
    pass       # no shader re-sync, which went stale on long GPU sessions)
    fib = n.noise(3.0, 6, 0.7, vec=n.scaled(n.vmath("NORMALIZE", n.vmath("MULTIPLY", P, (1, 0, 1))), (9, 9, 9)))
    t = n.math("DIVIDE", ang, 0.72)
    iris = n.ramp(t, [(0.0, (0.55, 0.26, 0.05)), (0.55, (0.36, 0.15, 0.03)), (0.9, (0.14, 0.05, 0.015)), (1.0, (0.03, 0.012, 0.006))])
    iris = n.mix(n.smooth(fib, 0.35, 0.75, 0, 0.6), iris, (0.85, 0.50, 0.12))
    col = n.mix(n.smooth(ang, 0.70, 0.74), iris, (0.90, 0.88, 0.84))
    e0 = n.math("SUBTRACT", pup.outputs["Alpha"], 0.015)
    pm = n.new("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
    n._set(pm.inputs[0], ang)
    n._set(pm.inputs[1], e0)
    n._set(pm.inputs[2], n.math("ADD", pup.outputs["Alpha"], 0.015))
    pm.inputs[3].default_value, pm.inputs[4].default_value = 1.0, 0.0
    col = n.mix(pm.outputs[0], col, (0.004, 0.003, 0.004))
    n.set("Base Color", col)
    n.set("Roughness", 0.04)
    n.set("Coat Weight", 1.0)
    n.set("Coat Roughness", 0.02)
    n.set("IOR", 1.4)
    n.sss(n.smooth(ang, 0.70, 0.76, 0.0, 0.6), (1.0, 0.5, 0.4), 0.02)
    return n.mat


def mat_simple(name, color, rough=0.5, sss=0.0, sss_scale=0.03, coat=0.0, bump=None, emit=None, strength=0.0):
    n = NT(name)
    n.set("Base Color", color)
    n.set("Roughness", rough)
    if sss:
        n.sss(sss, (1.0, 0.45, 0.3), sss_scale)
    if coat:
        n.set("Coat Weight", coat)
    if bump:
        n.set("Normal", n.bump(n.noise(bump[0], 4), bump[1], bump[2]))
    if emit is not None:
        n.set("Emission Color", emit)
        n.set("Emission Strength", strength)
    return n.mat


def mat_blade(name, dark, light, tip):
    """Grass / moss blades: per-blade tint from the 'tint' attribute (R = hue variation, G = height 0..1)."""
    n = NT(name)
    a = n.attr("tint")
    r, g, b = n.sep(a.outputs["Vector"])
    col = n.mix(r, dark, light)
    col = n.mix(n.smooth(g, 0.55, 1.0), col, tip)
    col = n.mix(n.smooth(g, 0.0, 0.35, 0.75, 0.0), col, (0.012, 0.016, 0.008))     # dark roots = fake AO
    n.set("Base Color", col)
    n.set("Roughness", 0.5)
    n.sss(0.35, (0.5, 1.0, 0.3), 0.03)
    n.set("Sheen Weight", 0.15)
    return n.mat


def mat_ground():
    n = NT("ground")
    P = n.coord("Object")
    big = n.noise(0.9, 5, 0.6)
    fine = n.noise(22, 5, 0.65)
    soil = n.mix(fine, (0.020, 0.013, 0.008), (0.060, 0.040, 0.022))
    moss = n.mix(n.noise(5, 4), (0.016, 0.040, 0.010), (0.050, 0.085, 0.018))
    n.set("Base Color", n.mix(n.smooth(big, 0.30, 0.55), soil, moss))
    n.set("Roughness", 0.85)
    h = n.math("ADD", n.math("MULTIPLY", fine, 0.6), n.math("MULTIPLY", n.voronoi(60), 0.4))
    n.set("Normal", n.bump(h, 0.8, 0.03))
    return n.mat


def mat_bark():
    n = NT("bark")
    P = n.coord("Object")
    x, y, z = n.sep(P)
    ridg = n.noise(3.2, 6, 0.65, vec=n.scaled(P, (1, 1, 0.14)), distortion=0.6)
    fine = n.noise(30, 4, 0.6, vec=n.scaled(P, (1, 1, 0.3)))
    col = n.ramp(ridg, [(0.3, (0.008, 0.005, 0.004)), (0.6, (0.030, 0.019, 0.013)), (0.85, (0.065, 0.047, 0.034))])
    mossm = n.math("MULTIPLY", n.smooth(n.noise(1.2, 4), 0.42, 0.62), n.smooth(z, 0.2, 3.5, 1.0, 0.15))
    col = n.mix(mossm, col, n.mix(n.noise(14, 3), (0.014, 0.040, 0.008), (0.050, 0.090, 0.018)))
    n.set("Base Color", col)
    n.set("Roughness", 0.8)
    h = n.math("ADD", ridg, n.math("MULTIPLY", fine, 0.25))
    n.set("Normal", n.bump(h, 1.0, 0.25))
    return n.mat


def mat_stone():
    n = NT("stone")
    v = n.noise(6, 6, 0.7)
    col = n.ramp(v, [(0.25, (0.03, 0.032, 0.036)), (0.6, (0.10, 0.10, 0.105)), (0.9, (0.19, 0.185, 0.17))])
    col = n.mix(n.smooth(n.noise(2.5, 3), 0.5, 0.7), col, (0.03, 0.06, 0.015))       # lichen / moss
    n.set("Base Color", col)
    n.set("Roughness", n.smooth(v, 0.2, 0.9, 0.45, 0.8))
    n.set("Normal", n.bump(n.noise(40, 5, 0.7), 0.5, 0.01))
    return n.mat


def mat_leaf(name, c0, c1):
    """Thin foliage with real back-light translucency."""
    n = NT(name)
    a = n.attr("tint")
    r, g, b = n.sep(a.outputs["Vector"])
    col = n.mix(r, c0, c1)
    n.set("Base Color", col)
    n.set("Roughness", 0.45)
    tr = n.new("ShaderNodeBsdfTranslucent")
    n._set(tr.inputs["Color"], col)
    mx = n.new("ShaderNodeMixShader")
    mx.inputs[0].default_value = 0.4
    n.t.links.new(n.bsdf.outputs[0], mx.inputs[1])
    n.t.links.new(tr.outputs[0], mx.inputs[2])
    n.t.links.new(mx.outputs[0], n.out.inputs["Surface"])
    return n.mat


def mat_glow(name, color, value_name="glow", base=(0.9, 0.6, 0.15)):
    """Emissive abdomen: strength driven by a keyed Value node; warm waxy body when unlit."""
    n = NT(name)
    v = n.new("ShaderNodeObjectInfo")              # glow = object colour alpha * 15 (see mat_eye)
    n.set("Base Color", base)
    n.set("Roughness", 0.3)
    n.sss(0.8, (1.0, 0.6, 0.2), 0.02)
    n.set("Emission Color", color)
    n.set("Emission Strength", n.math("MULTIPLY", v.outputs["Alpha"], 15.0))
    return n.mat


def mat_swarm():
    """Background fireflies: one material, each object's brightness = its keyed object-color alpha."""
    n = NT("swarm")
    oi = n.new("ShaderNodeObjectInfo")
    em = n.new("ShaderNodeEmission")
    col = n.mix(oi.outputs["Random"], (1.0, 0.62, 0.16), (1.0, 0.80, 0.30))
    n._set(em.inputs["Color"], col)
    n._set(em.inputs["Strength"], n.math("MULTIPLY", oi.outputs["Alpha"], 60.0))
    tr = n.new("ShaderNodeBsdfTransparent")          # unlit bugs are invisible, not black dots
    mx = n.new("ShaderNodeMixShader")
    n._set(mx.inputs[0], n.math("MINIMUM", n.math("MULTIPLY", oi.outputs["Alpha"], 25.0), 1.0))
    n.t.links.new(tr.outputs[0], mx.inputs[1])
    n.t.links.new(em.outputs[0], mx.inputs[2])
    n.t.links.new(mx.outputs[0], n.out.inputs["Surface"])
    return n.mat


def mat_wing():
    n = NT("wing")
    n.set("Base Color", (0.75, 0.85, 0.9))
    n.set("Roughness", 0.2)
    n.set("Transmission Weight", 0.9)
    n.set("IOR", 1.2)
    n.set("Alpha", 0.55)
    n.set("Coat Weight", 0.5)
    return n.mat


def mat_haze(density=0.03, color=(0.55, 0.68, 1.0), aniso=0.55):
    m = bpy.data.materials.new("haze")
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    out = t.nodes.new("ShaderNodeOutputMaterial")
    v = t.nodes.new("ShaderNodeVolumePrincipled")
    v.inputs["Color"].default_value = (*color, 1)
    v.inputs["Density"].default_value = density
    v.inputs["Anisotropy"].default_value = aniso
    t.links.new(v.outputs[0], out.inputs["Volume"])
    return m


# =============================================================== Pip
BODY_PROFILE = [(0.0, 0.0), (0.16, 0.004), (0.262, 0.045), (0.300, 0.14), (0.296, 0.25), (0.268, 0.37),
                (0.240, 0.48), (0.215, 0.57), (0.16, 0.635), (0.0, 0.65)]
_BP = catmull(BODY_PROFILE, 200)


def body_r(z):
    """Stem radius at height z (front of the face etc. are placed with this)."""
    i = np.argsort(_BP[:, 1])
    return float(np.interp(z, _BP[i, 1], _BP[i, 0]))


EYE_R = 0.090
EYE_POS = [(-0.112, -0.196, 0.405), (0.112, -0.196, 0.405)]
CAP_Z = 0.575
SHOULDER = [(-0.262, -0.03, 0.325), (0.262, -0.03, 0.325)]
ARM_LEN = 0.25
CAP_TOP = (0.0, -0.20, 0.435)          # landing spot for the firefly, in cap space (front slope of the dome)


def build_cap(parent, mat):
    prof = catmull([(0.0, 0.445), (0.15, 0.432), (0.30, 0.375), (0.43, 0.27), (0.515, 0.14), (0.548, 0.04),
                    (0.535, -0.018), (0.495, -0.03), (0.44, 0.0), (0.33, 0.035), (0.20, 0.05), (0.0, 0.055)], 150)
    seg = 256
    rings, b, t = lathe_verts(prof, seg)
    co = rings.reshape(-1, 3).copy()
    # organic irregularity: lopsided dome + wavy brim (kept tiny near the axis so the top stays smooth)
    rr = np.hypot(co[:, 0], co[:, 1])
    th = np.arctan2(co[:, 1], co[:, 0])
    w = np.clip(rr / 0.55, 0, 1) ** 2
    co[:, 2] += w * (0.016 * np.sin(3 * th + 0.7) + 0.009 * np.sin(7 * th + 2.1) + 0.004 * np.sin(13 * th))
    s = 1 + w * (0.022 * np.sin(2 * th + 1.0) + 0.012 * np.sin(5 * th + 0.3))
    co[:, 0] *= s
    co[:, 1] *= s
    co[:, 2] += 0.012 * snoise(co, 5.0, 3.0) * (1 - 0.6 * w)
    # masks
    nr = len(prof) - 2
    ring_i = np.repeat(np.arange(nr), seg)
    brim_ring = int(np.argmax(prof[1:-1, 0]))
    under = np.clip((ring_i - brim_ring - 3) / 4.0, 0, 1)
    d = co / np.linalg.norm(co + [0, 0, 0.25], axis=1)[:, None]
    d = (co + [0, 0, 0.25]) / np.linalg.norm(co + [0, 0, 0.25], axis=1)[:, None]
    rs = random.Random(5)
    spot = np.zeros(len(co))
    centers = [(0.12, 0.3, 0.085), (1.9, 0.62, 0.11), (3.3, 0.45, 0.07), (4.6, 0.7, 0.10), (5.6, 0.36, 0.06),
               (0.9, 0.95, 0.10), (2.6, 1.0, 0.075), (3.9, 1.02, 0.095), (5.1, 1.08, 0.07), (0.2, 1.15, 0.065),
               (1.5, 1.2, 0.055), (3.1, 1.25, 0.05), (4.4, 1.27, 0.045), (5.9, 0.78, 0.05), (2.2, 0.2, 0.05)]
    wob = snoise(co, 26.0, 1.0)
    for az, pol, rad in centers:
        c = np.array([math.sin(pol) * math.cos(az), math.sin(pol) * math.sin(az), math.cos(pol)])
        ang = np.arccos(np.clip(d @ c, -1, 1)) * (1 + 0.16 * wob)
        m = np.clip((rad - ang) / (rad * 0.22), 0, 1)
        spot = np.maximum(spot, m * m * (3 - 2 * m))
    spot *= (1 - under)
    nrm = co - [0, 0, -0.1]
    nrm /= np.linalg.norm(nrm, axis=1)[:, None]
    co += nrm * (spot * 0.011)[:, None]                 # warts sit proud of the skin
    cap = grid_object("pip_cap", co.reshape(nr, seg, 3), b, t, mat=mat, parent=parent, subsurf=1)
    cols = np.stack([spot, under, np.clip(rr / 0.55, 0, 1)], axis=1)
    cols = np.vstack([cols, [0, 0, 0], [0, 1, 0]])       # poles: apex = skin, last = underside
    set_color_attr(cap, "capmask", cols)
    return cap


def lid_mesh(name, radius, upper, mat, parent, loc):
    """Hemisphere shell; its rim sweeps over the eye as the lid rotates about X."""
    n, seg = 24, 64
    ph = np.linspace(0.0, math.pi / 2, n + 1)[1:]        # from pole to rim
    th = np.linspace(0, math.tau, seg, endpoint=False)
    sgn = 1 if upper else -1
    rings = np.stack([radius * np.sin(ph)[:, None] * np.cos(th), radius * np.sin(ph)[:, None] * np.sin(th),
                      sgn * radius * np.cos(ph)[:, None] * np.ones(seg)], axis=-1)
    o = grid_object(name, rings, (0, 0, sgn * radius), None, mat=mat, parent=parent, loc=loc, subsurf=1, flip=upper, recalc=False)
    so = o.modifiers.new("thick", "SOLIDIFY")
    so.thickness = 0.007
    so.offset = -1
    o.modifiers.move(len(o.modifiers) - 1, 0)
    return o


def mouth_verts(smile=0.25, width=1.0, n=40, seg=10):
    """Tube lying on the stem surface. smile -1..1 bends the corners down/up."""
    z0, half = 0.262, 0.30 * width
    u = np.linspace(-1, 1, n)
    th = u * half
    z = z0 + smile * 0.042 * (u ** 2 - 0.35) + 0.004 * np.cos(u * math.pi)
    R = np.array([body_r(zz) for zz in z]) - 0.004
    cx, cy = R * np.sin(th), -R * np.cos(th)
    rad = 0.0105 * np.sqrt(np.clip(1 - u ** 2, 0, 1)) + 0.0006
    a = np.linspace(0, math.tau, seg, endpoint=False)
    # cross-section in the (radial-out, up) plane
    out = np.stack([np.sin(th), -np.cos(th), np.zeros(n)], axis=1)
    rings = (np.stack([cx, cy, z], axis=1)[:, None, :] + rad[:, None, None] *
             (np.cos(a)[None, :, None] * out[:, None, :] + np.sin(a)[None, :, None] * np.array([0, 0, 1.0])))
    return rings


def build_pip():
    """Returns dict of the rig: root -> body pivot -> (stem, eyes, lids, mouth, arm pivots, cap pivot); feet on root."""
    skin, capm, eyem = mat_skin(), mat_cap(), mat_eye()
    lidm = mat_skin(flat=True)
    dark = mat_simple("mouth", (0.10, 0.02, 0.02), 0.5, sss=0.4)
    foot_m = mat_simple("pip_foot", (0.62, 0.43, 0.28), 0.5, sss=1.0, sss_scale=0.06, bump=(60, 0.2, 0.004))
    R = {}
    R["root"] = fk.empty("pip_root")
    R["body"] = fk.empty("pip_body", parent=R["root"])
    R["stem"] = lathe("pip_stem", BODY_PROFILE, seg=128, n=90, mat=skin, parent=R["body"], subsurf=1)
    R["cap_piv"] = fk.empty("pip_cap_piv", (0, 0, CAP_Z), parent=R["body"])
    R["cap"] = build_cap(R["cap_piv"], capm)
    R["eyes"], R["lid_up"], R["lid_lo"] = [], [], []
    for i, p in enumerate(EYE_POS):
        e = fk.prim("sphere", f"pip_eye{i}", p, (0, 0, 0), 1.0, eyem, R["body"], r=EYE_R, seg=96, rings=48)
        e.rotation_mode = "ZXY"
        R["eyes"].append(e)
        R["lid_up"].append(lid_mesh(f"pip_lidU{i}", EYE_R * 1.05, True, lidm, R["body"], p))
        R["lid_lo"].append(lid_mesh(f"pip_lidL{i}", EYE_R * 1.03, False, lidm, R["body"], p))
    # mouth with shape keys
    base = mouth_verts(0.25)
    m = grid_object("pip_mouth", base, base[0].mean(axis=0), base[-1].mean(axis=0), mat=dark, parent=R["body"], subsurf=1)
    m.shape_key_add(name="Basis")
    for nm, kw in (("smile", dict(smile=1.0, width=1.12)), ("frown", dict(smile=-0.9, width=0.8)), ("tiny", dict(smile=0.0, width=0.25))):
        sk = m.shape_key_add(name=nm)
        rv = mouth_verts(**kw)
        pts = np.vstack([rv.reshape(-1, 3), rv[0].mean(axis=0), rv[-1].mean(axis=0)])
        sk.data.foreach_set("co", pts.astype(np.float32).ravel())
    R["mouth"] = m
    zo = 0.262
    R["mouth_o"] = fk.prim("sphere", "pip_mouth_o", (0, -body_r(zo) + 0.012, zo), (0, 0, 0), (0.001, 0.001, 0.001), dark,
                           R["body"], r=1.0, seg=48, rings=24)
    # arms: tapered stub + mitten, pivot at the shoulder (buried in the stem)
    R["arms"] = []
    for i, p in enumerate(SHOULDER):
        piv = fk.empty(f"pip_arm{i}", p, parent=R["body"])
        piv.rotation_mode = "YXZ"
        prof = [(0.0, 0.05), (0.036, 0.04), (0.047, 0.0), (0.050, -0.07), (0.054, -0.13), (0.059, -0.18),
                (0.062, -0.215), (0.050, -0.255), (0.0, -0.268)][::-1]
        arm = lathe(f"pip_arm_mesh{i}", prof, seg=48, n=40, mat=skin, parent=piv, subsurf=1)
        R["arms"].append(piv)
    R["feet"] = []
    for i, sx in enumerate((-1, 1)):
        piv = fk.empty(f"pip_foot{i}", (sx * 0.135, -0.07, 0.0), parent=R["root"])
        prof = [(0.0, 0.0), (0.07, 0.003), (0.098, 0.03), (0.092, 0.07), (0.055, 0.105), (0.0, 0.115)]
        f = lathe(f"pip_foot_mesh{i}", prof, seg=48, n=30, mat=foot_m, parent=piv, subsurf=1)
        f.scale = (1.0, 1.42, 1.0)
        f.rotation_euler = (0, 0, math.radians(-sx * 12))
        R["feet"].append(piv)
    return R


# =============================================================== firefly
def build_firefly(name="fly"):
    """Hero firefly ~0.13 long, flying toward -Y by default. Returns rig dict."""
    shell = mat_simple("fly_shell", (0.05, 0.022, 0.012), 0.3, coat=0.6, bump=(300, 0.15, 0.001))
    head_m = mat_simple("fly_head", (0.22, 0.07, 0.03), 0.35, sss=0.4, sss_scale=0.01, coat=0.3)
    eye_m = mat_simple("fly_eye", (0.003, 0.003, 0.004), 0.03, coat=1.0)
    glow = mat_glow("fly_glow", (1.0, 0.50, 0.07))
    F = {"glow_mat": glow}
    F["root"] = fk.empty(name + "_root")
    F["root"].rotation_mode = "ZXY"
    F["body"] = fk.empty(name + "_body", parent=F["root"])
    b = F["body"]
    fk.prim("sphere", name + "_thorax", (0, -0.012, 0), (0, 0, 0), (0.026, 0.030, 0.024), shell, b, seg=48, rings=24)
    fk.prim("sphere", name + "_head", (0, -0.048, 0.004), (0, 0, 0), (0.027, 0.025, 0.025), head_m, b, seg=48, rings=24)
    for sx in (-1, 1):
        fk.prim("sphere", name + "_eye", (sx * 0.0135, -0.064, 0.009), (0, 0, 0), 0.0095, eye_m, b, seg=32, rings=16)
        fk.curve_tube(name + "_ant", [(sx * 0.008, -0.066, 0.022), (sx * 0.016, -0.082, 0.040), (sx * 0.026, -0.088, 0.052)],
                      0.0016, shell, b)
    F["abdomen"] = fk.prim("sphere", name + "_abdomen", (0, 0.036, -0.004), (0, 0, 0), (0.027, 0.040, 0.026), glow, b, seg=48, rings=24)
    F["wings"] = []
    wm = mat_wing()
    for sx in (-1, 1):
        piv = fk.empty(name + f"_wing{sx}", (sx * 0.012, -0.004, 0.022), parent=b)
        w = fk.prim("sphere", name + "_wingm", (sx * 0.042, 0.012, 0), (0, 0, sx * -18), (0.044, 0.020, 0.0012), wm, piv, seg=32, rings=16)
        F["wings"].append(piv)
    F["light"] = fk.light("POINT", name + "_light", (0, 0.04, 0.0), 1.0, (1.0, 0.60, 0.20), size=0.03, parent=b)
    return F


# =============================================================== environment
def blades(name, pts, height, width, lean, mat, segs=3, seed=0, tint=None):
    """Thousands of curved tapered blades in one mesh. pts (n,3); height/width/lean arrays (n,)."""
    rng = np.random.default_rng(seed)
    n = len(pts)
    az = rng.uniform(0, math.tau, n)                       # facing
    bend = rng.uniform(0, math.tau, n)                     # lean direction
    t = np.linspace(0, 1, segs + 1)
    side = np.stack([np.cos(az), np.sin(az), np.zeros(n)], axis=1)
    bdir = np.stack([np.cos(bend), np.sin(bend), np.zeros(n)], axis=1)
    V = np.empty((n, segs + 1, 2, 3))
    for k, tk in enumerate(t):
        ctr = pts + bdir * (lean * height * tk * tk)[:, None] + np.array([0, 0, 1.0]) * (height * tk * (1 - 0.25 * lean * tk))[:, None]
        wk = width * (1 - tk) ** 0.7 * 0.5 + 0.0004
        V[:, k, 0] = ctr - side * wk[:, None]
        V[:, k, 1] = ctr + side * wk[:, None]
    verts = V.reshape(-1, 3)
    base = (np.arange(n) * (segs + 1) * 2)[:, None]
    q = []
    for k in range(segs):
        q.append(np.concatenate([base + 2 * k, base + 2 * k + 1, base + 2 * k + 3, base + 2 * k + 2], axis=1))
    quads = np.stack(q, axis=1).reshape(-1, 4)
    hue = rng.uniform(0, 1, n) if tint is None else tint
    cols = np.zeros((n, segs + 1, 2, 3), dtype=np.float32)
    cols[..., 0] = hue[:, None, None]
    cols[..., 1] = t[None, :, None]
    return raw_mesh(name, verts, quads, mat, cols.reshape(-1, 3))


def scatter(n, rmin, rmax, center=ACTION, power=1.0, seed=0, keep=None):
    rng = np.random.default_rng(seed)
    r = rmin + (rmax - rmin) * rng.uniform(0, 1, n * 3) ** power
    a = rng.uniform(0, math.tau, n * 3)
    x, y = center[0] + r * np.cos(a), center[1] + r * np.sin(a)
    if keep is not None:
        k = keep(x, y)
        x, y = x[k], y[k]
    x, y = x[:n], y[:n]
    return np.stack([x, y, ground_h(x, y)], axis=1)


def build_ground():
    n = 260
    xs = np.linspace(-26, 26, n)
    ys = np.linspace(-14, 38, n)
    X, Y = np.meshgrid(xs, ys)
    Z = ground_h(X, Y)
    verts = np.stack([X, Y, Z], axis=-1).reshape(-1, 3)
    i = np.arange(n * n).reshape(n, n)
    quads = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], axis=-1).reshape(-1, 4)
    return raw_mesh("ground", verts, quads, mat_ground())


def build_flora(light=False):
    """Moss carpet, grass clumps, ferns. `light` thins everything for fast previews."""
    k = 0.3 if light else 1.0
    rng = np.random.default_rng(3)
    moss_m = mat_blade("moss", (0.020, 0.055, 0.012), (0.075, 0.13, 0.022), (0.16, 0.20, 0.04))
    grass_m = mat_blade("grass", (0.018, 0.050, 0.014), (0.050, 0.105, 0.022), (0.12, 0.17, 0.05))
    # --- moss: dense short carpet over the stage, thinning outwards
    n = int(230000 * k)
    p = scatter(n, 0.0, 6.5, power=0.75, seed=1, keep=lambda x, y: ~in_leaf(x, y, 0.93))
    n = len(p)
    h = rng.uniform(0.018, 0.05, n) * (1 + 0.6 * snoise(p, 3.0, 2.0))
    blades("moss_near", p, h, rng.uniform(0.006, 0.012, n), rng.uniform(0.1, 0.9, n), moss_m, segs=2, seed=2)
    n = int(160000 * k)
    p = scatter(n, 5.5, 22, power=0.8, seed=4)
    blades("moss_far", p, rng.uniform(0.05, 0.14, n), rng.uniform(0.02, 0.04, n), rng.uniform(0.1, 0.9, n), moss_m, segs=2, seed=5)

    # --- grass clumps: ring around the stage; keep the camera corridor (-Y side) low
    def clear(x, y):
        corridor = (y < 0.35) & (np.abs(x - 0.3 + 0.12 * y) < 1.5 - 0.22 * y)
        stage = np.hypot(x - ACTION[0], y - ACTION[1]) < 1.25
        return ~(corridor | stage)

    nc = int(420 * k)
    cc = scatter(nc, 1.2, 15, power=0.9, seed=7, keep=clear)
    per = 46
    pts = np.repeat(cc, per, axis=0)
    pts[:, :2] += rng.normal(0, 0.085, (len(pts), 2)) * np.repeat(rng.uniform(0.6, 1.8, len(cc)), per)[:, None]
    pts[:, 2] = ground_h(pts[:, 0], pts[:, 1])
    ch = np.repeat(rng.uniform(0.22, 0.75, len(cc)), per) * rng.uniform(0.5, 1.15, len(pts))
    blades("grass", pts, ch, rng.uniform(0.014, 0.026, len(pts)), rng.uniform(0.15, 0.75, len(pts)), grass_m, segs=5, seed=8)
    # --- ferns
    fern_m = mat_leaf("fern", (0.018, 0.060, 0.014), (0.060, 0.14, 0.025))
    spots = [(-2.3, 1.2, 1.0), (2.6, 1.7, 1.2), (-1.5, 3.2, 1.3), (3.9, 4.2, 1.5), (-4.4, 2.6, 1.4), (1.2, 4.6, 1.2),
             (-3.2, -1.0, 0.9), (3.4, -0.6, 0.9), (-6.0, 6.0, 1.6), (6.5, 7.0, 1.7), (0.0, 7.5, 1.5), (-2.2, 9.0, 1.6)]
    for j, (x, y, s) in enumerate(spots):
        fern("fern%d" % j, (x, y, float(ground_h(x, y))), s, fern_m, seed=20 + j)


def fern(name, loc, size, mat, seed=0, fronds=9):
    rng = np.random.default_rng(seed)
    V, Q, C = [], [], []
    for f in range(fronds):
        az = f * math.tau / fronds + rng.uniform(-0.3, 0.3)
        L = size * rng.uniform(0.75, 1.1)
        droop = rng.uniform(0.9, 1.5)
        npair = 26
        u = np.linspace(0.06, 1, npair)
        # rachis arcs up and out, then droops
        rad = L * (0.15 + 0.85 * u) * np.cos(0.25 * droop * u)
        zz = L * (0.75 * np.sin(u * 1.5) - 0.32 * droop * u ** 2.2)
        ax = np.array([math.cos(az), math.sin(az), 0])
        perp = np.array([-math.sin(az), math.cos(az), 0])
        ctr = ax[None, :] * rad[:, None] + np.array([0, 0, 1.0])[None, :] * zz[:, None]
        lw = L * 0.22 * np.sin(np.clip(u, 0, 1) * math.pi) ** 0.6 * (1 - 0.3 * u) + 0.01
        hw = L * 0.022
        tan = np.gradient(ctr, axis=0)
        tan /= np.linalg.norm(tan, axis=1)[:, None]
        hue = rng.uniform(0, 1)
        for sgn in (-1, 1):
            for kk in range(npair):
                b0 = ctr[kk] - tan[kk] * hw
                b1 = ctr[kk] + tan[kk] * hw
                tip = ctr[kk] + sgn * perp * lw[kk] + tan[kk] * lw[kk] * 0.35 - np.array([0, 0, lw[kk] * 0.25])
                mid = (b0 + b1) / 2 + sgn * perp * lw[kk] * 0.5 + np.array([0, 0, lw[kk] * 0.06])
                i0 = len(V)
                V += [b0, mid + tan[kk] * hw * 0.9, tip, mid - tan[kk] * hw * 0.9]
                Q.append((i0, i0 + 1, i0 + 2, i0 + 3))
                C += [(hue, u[kk], 0)] * 4
    o = raw_mesh(name, np.array(V), np.array(Q), mat, np.array(C, dtype=np.float32), smooth=False)
    o.location = loc
    return o


def build_trees():
    """Huge mossy trunks with flared roots: the glade's walls. Only the bottom few metres ever show."""
    bark = mat_bark()
    spots = [(-5.2, 6.5, 1.5), (4.6, 8.5, 1.9), (-1.2, 14.0, 2.3), (9.5, 4.5, 1.6), (-10.5, 9.0, 2.0), (7.5, 16.0, 2.4),
             (-7.0, 18.0, 2.2), (1.5, 24.0, 2.8), (13.5, 12.0, 2.1), (-14.0, 15.0, 2.4), (-9.0, 1.5, 1.3), (11.0, -1.0, 1.4)]
    out = []
    for j, (x, y, r) in enumerate(spots):
        prof = catmull([(0.0, -0.6), (r * 2.3, -0.5), (r * 1.9, 0.1), (r * 1.35, 0.9), (r * 1.1, 2.2), (r * 1.0, 5.0),
                        (r * 0.94, 10.0), (r * 0.9, 20.0), (0.0, 20.5)], 110)
        seg = 360
        rings, b, t = lathe_verts(prof, seg)
        co = rings.reshape(-1, 3)
        th = np.arctan2(co[:, 1], co[:, 0])
        flare = np.clip(1 - co[:, 2] / 2.4, 0, 1) ** 2
        rs = np.random.default_rng(40 + j)
        k1, k2 = rs.integers(4, 7), rs.integers(8, 12)
        s = 1 + flare * (0.30 * np.sin(k1 * th + rs.uniform(0, 6)) + 0.14 * np.sin(k2 * th + rs.uniform(0, 6))) \
            + 0.030 * np.sin(17 * th + 0.5 * co[:, 2]) + 0.05 * snoise(co, 0.8, float(j)) \
            + 0.022 * np.sin(29 * th + 2.2 * np.sin(co[:, 2] * 0.35 + j)) * np.sin(41 * th + 0.6 * co[:, 2] + 1.0) \
            + 0.012 * np.abs(np.sin(47 * th + 1.5 * np.sin(co[:, 2] * 0.5)))
        co[:, 0] *= s
        co[:, 1] *= s
        o = grid_object("trunk%d" % j, co.reshape(len(prof) - 2, seg, 3), b, t, mat=bark, subsurf=0)
        o.location = (x, y, float(ground_h(x, y)))
        o.rotation_euler = (rs.uniform(-0.05, 0.05), rs.uniform(-0.05, 0.05), rs.uniform(0, 6))
        out.append(o)
    return out


def build_stones():
    st = mat_stone()
    rng = np.random.default_rng(9)
    spots = [(-0.95, 0.55, 0.20), (1.25, 0.75, 0.28), (-1.5, -0.7, 0.14), (1.75, -0.35, 0.12), (0.9, 1.6, 0.34),
             (-0.6, 1.9, 0.22), (2.6, 0.2, 0.3), (-2.4, 0.3, 0.26), (-0.15, 3.0, 0.4), (1.55, -1.5, 0.10), (-1.2, -1.9, 0.11)]
    for j, (x, y, r) in enumerate(spots):
        o = fk.prim("ico", "stone%d" % j, (x, y, float(ground_h(x, y)) + r * 0.22), (rng.uniform(0, 360),) * 3,
                    (r * rng.uniform(0.9, 1.4), r * rng.uniform(0.8, 1.2), r * rng.uniform(0.5, 0.75)), st, sub=5, r=1.0)
        co = get_co(o)
        d = 1 + 0.16 * snoise(co, 1.6, j * 3.1) + 0.05 * snoise(co, 5.0, j * 1.7)
        put_co(o, co * d[:, None])


def build_mushrooms():
    """Background toadstools - the neighbourhood Pip grew up in."""
    stem_m = mat_simple("bg_stem", (0.62, 0.52, 0.38), 0.55, sss=1.0, sss_scale=0.08, bump=(40, 0.25, 0.01))
    caps = [mat_simple("bg_cap%d" % i, c, 0.35, sss=0.6, sss_scale=0.06, coat=0.25, bump=(25, 0.2, 0.01))
            for i, c in enumerate([(0.32, 0.15, 0.06), (0.42, 0.24, 0.09), (0.20, 0.09, 0.05)])]
    spots = [(-1.9, 2.2, 1.5, 0), (-1.45, 2.5, 0.9, 1), (2.3, 2.9, 1.9, 1), (2.75, 2.5, 1.0, 2), (-3.4, 4.3, 2.4, 2),
             (0.6, 5.6, 2.2, 0), (4.6, 5.4, 2.6, 0), (-0.9, 6.9, 1.7, 1), (-2.9, 0.9, 0.7, 0), (3.3, 1.0, 0.75, 2),
             (1.9, 0.95, 0.45, 1), (-1.25, 1.15, 0.5, 2)]
    rs = np.random.default_rng(17)
    for j, (x, y, s, ci) in enumerate(spots):
        root = fk.empty("shroom%d" % j, (x, y, float(ground_h(x, y)) - 0.03), rot=(rs.uniform(-7, 7), rs.uniform(-7, 7), rs.uniform(0, 360)))
        root.scale = (s, s, s)
        hgt = rs.uniform(0.55, 1.0)
        lathe("shroom_stem%d" % j, [(0.0, 0.0), (0.11, 0.0), (0.085, 0.12), (0.062, hgt * 0.6), (0.055, hgt), (0.0, hgt + 0.02)],
              seg=48, n=40, mat=stem_m, parent=root, subsurf=1)
        w = rs.uniform(0.26, 0.42)
        dome = rs.uniform(0.14, 0.26)
        lathe("shroom_cap%d" % j, [(0.0, hgt + dome), (w * 0.45, hgt + dome * 0.86), (w * 0.85, hgt + dome * 0.4), (w, hgt + 0.02),
                                   (w * 0.93, hgt - 0.025), (w * 0.5, hgt + 0.01), (0.0, hgt + 0.015)][::-1],
              seg=64, n=50, mat=caps[ci], parent=root, subsurf=1)


def build_swarm(n=170, seed=21):
    """The glade's sleeping fireflies. Returns list of (object, base position, phase)."""
    rng = np.random.default_rng(seed)
    m = mat_swarm()
    src = fk.prim("sphere", "swarm_src", (0, 0, -50), (0, 0, 0), 1.0, m, seg=16, rings=8, r=1.0)
    out = []
    for i in range(n):
        if i < 26:      # a close ring that will halo Pip
            a, r = rng.uniform(0, math.tau), rng.uniform(1.0, 2.6)
            x, y, z = ACTION[0] + r * math.cos(a), ACTION[1] + 0.3 + r * math.sin(a), rng.uniform(0.25, 1.9)
        else:
            x, y = rng.uniform(-11, 11), rng.uniform(-2.0, 17)
            z = rng.uniform(0.3, 4.2) * (0.6 + 0.4 * rng.uniform())
        z += float(ground_h(x, y))
        o = fk.instance(src, "swarm%03d" % i, (x, y, z), scale=rng.uniform(0.012, 0.03))
        o.color = (1, 1, 1, 0)
        o.visible_shadow = False
        out.append((o, np.array([x, y, z]), rng.uniform(0, math.tau)))
    return out


def leaf_mesh(name, L, W, mat, seed=0, cup=0.035):
    """A fallen leaf: pointed oval, cupped, slightly twisted, with thickness."""
    rng = np.random.default_rng(seed)
    nu, nv = 48, 20
    u = np.linspace(-1, 1, nu)[:, None]
    v = np.linspace(-1, 1, nv)[None, :]
    w = W * (1 - u ** 2) ** 0.6 * (1 + 0.28 * u) + 0.0015
    x = u * L * np.ones_like(v)
    y = v * w
    z = cup * (y / W) ** 2 * (1 + 0.4 * u) + 0.02 * u ** 2 * L / 0.23 + 0.006 * np.sin(u * 5 + rng.uniform(0, 6)) * (v + 0.3)
    z -= 0.004 * np.exp(-(v * 6) ** 2)                      # midrib groove
    verts = np.stack([x, y, z], axis=-1).reshape(-1, 3)
    i = np.arange(nu * nv).reshape(nu, nv)
    quads = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], axis=-1).reshape(-1, 4)
    hue = np.clip(0.5 + 0.5 * snoise(verts, 14.0, seed) + 0.25 * np.abs(v + 0 * u).reshape(-1), 0, 1)
    cols = np.stack([hue, np.abs(v + 0 * u).reshape(-1), np.zeros(len(verts))], axis=1)
    o = raw_mesh(name, verts, quads, mat, cols.astype(np.float32))
    so = o.modifiers.new("thick", "SOLIDIFY")
    so.thickness = 0.004
    sub = o.modifiers.new("sub", "SUBSURF")
    sub.levels = sub.render_levels = 1
    return o


def build_leaves():
    m = mat_leaf("deadleaf", (0.22, 0.06, 0.015), (0.62, 0.30, 0.05))
    hero = leaf_mesh("leaf_hero", 0.23, 0.125, m, seed=1)
    hero.location = LEAF[:3]
    hero.rotation_euler = (0, 0, math.radians(LEAF[3]))
    rng = np.random.default_rng(31)
    spots = [(-0.75, -0.95), (1.25, -0.2), (-0.55, 0.75), (0.95, 0.9), (-1.35, 0.1), (1.8, 0.6), (-1.9, -1.3), (0.2, 1.7),
             (2.3, -1.2), (-2.6, 1.4), (1.3, 2.4), (-0.9, 2.6), (0.75, -1.75), (-1.6, -2.3), (3.0, 1.9), (-3.3, 0.2)]
    for j, (x, y) in enumerate(spots):
        s = rng.uniform(0.6, 1.2)
        o = leaf_mesh("leaf%d" % j, 0.23 * s, 0.125 * s * rng.uniform(0.8, 1.2), m, seed=40 + j, cup=rng.uniform(0.02, 0.06))
        o.location = (x, y, float(ground_h(x, y)) + 0.04)
        o.rotation_euler = (rng.uniform(-0.25, 0.25), rng.uniform(-0.25, 0.25), rng.uniform(0, 6.28))

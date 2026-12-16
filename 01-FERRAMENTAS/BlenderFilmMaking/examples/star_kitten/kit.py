"""kit.py - shared shader-graph + mesh helpers (copied from little_light so each film stays self-contained).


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



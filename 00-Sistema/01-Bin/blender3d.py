"""Objetos 3D de estúdio feitos 100% em código no Blender (ref. 103: render limpo, chanfro, luz suave, sombra de contato).
Roda DENTRO do Blender (um processo só para todos os objetos = sem custo de abrir o Blender a cada um):
  blender -b --factory-startup -P 00-Sistema/01-Bin/blender3d.py -- <pasta_saida> [motor=cycles|eevee] [amostras=24] [px=900] obj1 obj2 ...
Saída: <pasta>/<obj>.png (fundo transparente + sombra) e tempos no terminal.
Objeto novo = função em OBJ abaixo: blocos com chanfro + 1 cor de acento + 2–3 detalhes de escala (regra da BIBLIOTECA 103 §14)."""
import bpy, bmesh, math, sys, os, time, json
from mathutils import Vector

ARG = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
SAIDA = os.path.abspath(ARG[0] if ARG else ".")
OPC = {a.split("=")[0]: a.split("=")[1] for a in ARG[1:] if "=" in a}
NOMES = [a for a in ARG[1:] if "=" not in a]

# ---------- paleta medida na ref. 103 ----------
PAL = dict(branco=("#F2F0EA", .55, 0), ardosia=("#2B2D31", .45, 0), preto=("#151517", .4, 0), amarelo=("#E5B23A", .4, 0),
           papelao=("#C99F69", .85, 0), fita=("#D9B47A", .35, 0), metal=("#B9BDC3", .28, 1), aco=("#7E848C", .32, 1),
           ouro=("#D4A93C", .22, 1), vermelho=("#C8463C", .45, 0), azul=("#3F70CB", .4, 0), madeira=("#9A6A3C", .7, 0),
           cinza=("#9C9A95", .6, 0), vidro=("#CFE3F0", .05, 0), borracha=("#202022", .9, 0), etiqueta=("#FAF8F2", .7, 0))


def hexrgb(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


_MATS = {}
def mat(k, emis=None, forca=3.0):
    nome = f"{k}{emis or ''}"
    if nome in _MATS: return _MATS[nome]
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    c, r, me = (k, .5, 0) if k.startswith("#") else PAL.get(k, ("#F2F0EA", .5, 0))
    b.inputs["Base Color"].default_value = hexrgb(c); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = me
    if k == "vidro": b.inputs["Transmission Weight"].default_value = .9
    if k == "papelao":  # fibra do papelão: ruído fino no relevo
        nt = m.node_tree; nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 180
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .08
        nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    if emis:
        b.inputs["Emission Color"].default_value = hexrgb(emis); b.inputs["Emission Strength"].default_value = forca
    _MATS[nome] = m; return m


def _acabar(o, m, chanfro=0.0, seg=3, liso=True):
    o.data.materials.append(m)
    if chanfro > 0:
        bv = o.modifiers.new("chanfro", "BEVEL"); bv.width = chanfro; bv.segments = seg; bv.limit_method = "ANGLE"; bv.harden_normals = True
        o.modifiers.new("normais", "WEIGHTED_NORMAL").keep_sharp = True
    if liso:
        for p in o.data.polygons: p.use_smooth = True
    return o


def caixa(t, p, m, ch=.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=p, rotation=[math.radians(a) for a in rot]); o = bpy.context.object
    o.scale = (t[0] / 2, t[1] / 2, t[2] / 2); bpy.ops.object.transform_apply(scale=True)
    return _acabar(o, mat(m) if isinstance(m, str) else m, min(ch, min(t) * .3))


def cil(r, h, p, m, ch=.02, rot=(0, 0, 0), v=64, r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=p, vertices=v, rotation=[math.radians(a) for a in rot])
    else: bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, location=p, vertices=v, rotation=[math.radians(a) for a in rot])
    return _acabar(bpy.context.object, mat(m) if isinstance(m, str) else m, min(ch, h * .3, r * .3))


def esfera(r, p, m, esc=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=p, segments=64, ring_count=32); o = bpy.context.object; o.scale = esc
    return _acabar(o, mat(m) if isinstance(m, str) else m)


def toro(R, r, p, m, rot=(0, 0, 0), arco=360):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=p, rotation=[math.radians(a) for a in rot], major_segments=96, minor_segments=24)
    o = bpy.context.object
    if arco < 360:  # corta o arco: apaga vértices fora do ângulo
        bm = bmesh.new(); bm.from_mesh(o.data)
        fora = [v for v in bm.verts if math.degrees(math.atan2(v.co.y, v.co.x)) % 360 > arco]
        bmesh.ops.delete(bm, geom=fora, context="VERTS"); bm.to_mesh(o.data); bm.free()
    return _acabar(o, mat(m) if isinstance(m, str) else m)


def torno(perfil, p, m, v=96):
    """perfil [(raio, altura), ...] girado no eixo z: lâmpada, troféu, garrafa, foguete."""
    me = bpy.data.meshes.new("torno"); bm = bmesh.new()
    vs = [bm.verts.new((r, 0, h)) for r, h in perfil]
    for a, b in zip(vs, vs[1:]): bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], cent=(0, 0, 0), axis=(0, 0, 1), steps=v, angle=math.tau)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("torno", me); bpy.context.collection.objects.link(o); o.location = p
    o.modifiers.new("sub", "SUBSURF").levels = 1
    return _acabar(o, mat(m) if isinstance(m, str) else m)


def perfil_extrude(pts, prof, p, m, ch=.02, rot=(0, 0, 0), furo=None):
    me = bpy.data.meshes.new("ext"); bm = bmesh.new()
    vs = [bm.verts.new((x, y, 0)) for x, y in pts]; f = bm.faces.new(vs)
    r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, verts=[e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, prof))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("ext", me); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = [math.radians(a) for a in rot]
    if furo:
        bpy.ops.mesh.primitive_cylinder_add(radius=furo, depth=prof * 3, location=(0, 0, prof / 2), vertices=64); c = bpy.context.object
        bo = o.modifiers.new("furo", "BOOLEAN"); bo.object = c; bo.operation = "DIFFERENCE"
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier="furo"); bpy.data.objects.remove(c)
    return _acabar(o, mat(m) if isinstance(m, str) else m, ch)


# ---------- receitas (unidade ≈ metro; z para cima) ----------
def o_caixa():
    caixa((1.6, 1.15, 1.0), (0, 0, .5), "papelao", .025)
    caixa((1.62, .3, .012), (0, 0, 1.004), "fita", .003)                        # fita no topo
    caixa((.3, .012, .5), (0, -.578, .75), "fita", .003)                         # fita descendo na frente
    caixa((.012, 1.17, .004), (0, 0, 1.0), "#A98352", .001)                      # fresta das abas
    caixa((.5, .006, .3), (-.35, -.578, .42), "etiqueta", .004)                  # etiqueta
    for i in range(7): caixa((.025 if i % 2 else .045, .004, .14), (-.5 + i * .05, -.583, .44), "preto", .001)  # código de barras
    for i, s in enumerate((-1, 1)): caixa((.18, .004, .06), (.45 + i * .02, -.581, .18 + i * .09), "#7A5A34", .002)  # selo "este lado p/ cima"


def o_servidor():
    caixa((1.0, .9, 2.2), (0, 0, 1.1), "branco", .04)
    for i in range(8):
        z = .3 + i * .24
        caixa((.86, .02, .18), (0, -.455, z), "#E4E1D9", .01)                     # gaveta
        caixa((.42, .01, .035), (-.15, -.468, z), "ardosia", .005)               # ventilação
        cil(.018, .01, (.32, -.468, z), "branco", .002, rot=(90, 0, 0), v=24).data.materials[0] = mat("led" + str(i % 3), "#45E07A" if i % 3 else "#F2C14E", 6)
    caixa((1.02, .92, .06), (0, 0, 2.23), "ardosia", .02)


def o_lampada():
    b = torno([(0, 1.95), (.28, 1.92), (.48, 1.75), (.55, 1.5), (.5, 1.25), (.36, 1.02), (.27, .85), (0, .85)], (0, 0, 0), "amarelo")
    b.data.materials[0] = mat("amarelo", "#F2C14E", 1.2)
    for i in range(4): toro(.27, .035, (0, 0, .78 - i * .07), "aco")
    cil(.26, .3, (0, 0, .65), "aco", .02)
    cil(.12, .1, (0, 0, .46), "ardosia", .02)


def o_cadeado():
    caixa((1.2, .45, 1.0), (0, 0, .5), "amarelo", .09)
    toro(.36, .07, (0, 0, 1.0), "metal", rot=(90, 0, 0), arco=180)
    cil(.07, .2, (-.36, 0, 1.0 - .0), "metal", .01); cil(.07, .2, (.36, 0, 1.0), "metal", .01)
    cil(.09, .02, (0, -.23, .45), "ardosia", .005, rot=(90, 0, 0)); caixa((.05, .02, .16), (0, -.23, .35), "ardosia", .01)


def o_celular():
    caixa((.8, .08, 1.62), (0, 0, .81), "ardosia", .06, rot=(0, 0, 0))
    caixa((.72, .01, 1.5), (0, -.041, .81), mat("tela", "#1E3A6E", 1.4), .03)
    caixa((.18, .012, .03), (0, -.047, 1.5), "preto", .01)                       # ilha da câmera frontal
    caixa((.03, .05, .2), (.415, 0, 1.15), "aco", .01)                           # botão lateral
    for z in (1.25, 1.0):
        caixa((.6, .012, .16), (0, -.048, z), "#ECEFF6", .03)               # notificações na tela
    caixa((.25, .012, .25), (-.17, -.048, .55), "amarelo", .04); caixa((.25, .012, .25), (.17, -.048, .55), "azul", .04)


def o_casa():
    caixa((1.6, 1.3, 1.0), (0, 0, .5), "branco", .03)
    me = bpy.data.meshes.new("tel"); bm = bmesh.new()
    pts = [(-.9, -.75, .98), (.9, -.75, .98), (.9, .75, .98), (-.9, .75, .98), (-.9, 0, 1.75), (.9, 0, 1.75)]
    v = [bm.verts.new(p) for p in pts]
    for f in ((0, 1, 5, 4), (3, 4, 5, 2), (0, 4, 3), (1, 2, 5)): bm.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("tel", me); bpy.context.collection.objects.link(o)
    o.modifiers.new("esp", "SOLIDIFY").thickness = .06; _acabar(o, mat("ardosia"), .015, liso=False)
    me2 = bpy.data.meshes.new("oit"); bm = bmesh.new(); v = [bm.verts.new(p) for p in ((-.8, -.65, 1.0), (-.8, .65, 1.0), (-.8, 0, 1.62))]
    bm.faces.new(v); bm.to_mesh(me2); bm.free()
    for x in (-.8, .8):
        me3 = bpy.data.meshes.new("o"); bm = bmesh.new(); v = [bm.verts.new(p) for p in ((x, -.65, 1.0), (x, .65, 1.0), (x, 0, 1.62))]
        bm.faces.new(v); bm.to_mesh(me3); bm.free(); g = bpy.data.objects.new("o", me3); bpy.context.collection.objects.link(g)
        g.modifiers.new("esp", "SOLIDIFY").thickness = .1; _acabar(g, mat("branco"), .01, liso=False)
    caixa((.34, .04, .62), (-.35, -.66, .31), "madeira", .02); cil(.025, .02, (-.25, -.69, .3), "metal", .005, rot=(90, 0, 0))
    for x in (.3,):
        caixa((.42, .04, .36), (x, -.66, .58), "#F2C14E", .02); caixa((.46, .05, .04), (x, -.665, .58), "ardosia", .005); caixa((.04, .05, .4), (x, -.665, .58), "ardosia", .005)
    caixa((.22, .22, .5), (.45, .3, 1.55), "ardosia", .02)                         # chaminé


def o_engrenagem():
    n, re, ri = 12, 1.0, .8; pts = []
    for k in range(n):
        a0, d = k / n * math.tau, math.tau / n
        for f, r in ((0, ri), (.12, re), (.38, re), (.5, ri)): pts.append((math.cos(a0 + f * d) * r, math.sin(a0 + f * d) * r))
    perfil_extrude(pts, .28, (0, 0, 1.05), "amarelo", .025, rot=(90, 0, 0), furo=.25)
    cil(.32, .34, (0, -.14, 1.05), "aco", .02, rot=(90, 0, 0))


def o_trofeu():
    torno([(0, 2.0), (.7, 2.0), (.68, 1.7), (.55, 1.35), (.3, 1.1), (.09, .95), (.07, .55), (.25, .45), (.25, .42), (0, .42)], (0, 0, 0), "ouro")
    for s in (-1, 1): toro(.25, .045, (s * .66, 0, 1.6), "ouro", rot=(90, 0, 0))
    caixa((.9, .9, .42), (0, 0, .21), "ardosia", .03); caixa((.5, .01, .14), (0, -.455, .22), "ouro", .005)


def o_aviao():
    # fuselagem: perfil girado (cauda em h=0, nariz em h=4.5), deitado no eixo x (nariz para +x)
    fu = torno([(0, 0), (.1, .05), (.22, .35), (.34, .8), (.38, 1.3), (.38, 3.6), (.36, 3.95), (.3, 4.2), (.19, 4.4), (.07, 4.5), (0, 4.52)], (-2.25, 0, 1.0), "branco")
    fu.rotation_euler = (0, math.radians(90), 0)
    for lado in (-1, 1):
        for i in range(16): caixa((.075, .02, .1), (-1.0 + i * .19, lado * .372, 1.08), "ardosia", .025)            # janelas
        perfil_extrude([(.55, 0), (-.35, 0), (-1.05, lado * 2.3), (-.75, lado * 2.3)], .07, (0, lado * .2, .78), "branco", .02)   # asa enflechada
        caixa((.32, .05, .03), (-.85, lado * 2.28, .85), "amarelo", .01)                                           # ponta da asa
        perfil_extrude([(-1.65, 0), (-2.05, 0), (-2.4, lado * 1.0), (-2.2, lado * 1.0)], .05, (0, lado * .1, 1.1), "branco", .015)  # estabilizador
        y = lado * .95
        caixa((.35, .05, .16), (-.05, y, .73), "branco", .02)                                                      # pilone
        cil(.17, .7, (.05, y, .56), "ardosia", .02, rot=(0, 90, 0))                                                # motor
        cil(.15, .04, (.41, y, .56), "aco", .01, rot=(0, 90, 0))                                                   # entrada de ar
        cil(.06, .06, (.44, y, .56), "metal", .01, rot=(0, 90, 0))                                                 # cone do fan
    perfil_extrude([(-1.45, 0), (-2.25, 0), (-2.45, 1.05), (-2.08, 1.05)], .06, (0, .03, 1.25), "amarelo", .02, rot=(90, 0, 0))   # deriva (acento)
    for lado in (-1, 1): caixa((.14, .02, .07), (1.8, lado * .262, 1.13), "ardosia", .02)   # para-brisa


# ---------- TRADUTOR: receita do receitas3d.ts (peças three.js, y para cima) -> objetos do Blender com chanfro ----------
from mathutils import Matrix
_RX = Matrix.Rotation(math.radians(-90), 4, "X")   # eixo z do Blender -> eixo y do three (cilindro, cone)


def _mat_three(k, MAT):
    d = MAT.get(k or "branco") or {"c": k if (k or "").startswith("#") else "#F2F0EA", "r": .8}
    nome = "T_" + (k or "branco")
    if nome in _MATS: return _MATS[nome]
    m = bpy.data.materials.new(nome); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hexrgb(d["c"]); b.inputs["Roughness"].default_value = d.get("r", .8); b.inputs["Metallic"].default_value = d.get("m", 0)
    if d.get("e"): b.inputs["Emission Color"].default_value = hexrgb(d["e"]); b.inputs["Emission Strength"].default_value = .55
    if d.get("o") is not None: b.inputs["Alpha"].default_value = d["o"]; m.blend_method = "BLEND"
    _MATS[nome] = m; return m


def _malha(p):
    """geometria da peça no referencial do three (y para cima), centrada como o three.js faz."""
    t, f, seg = p.get("t") or [1, 1, 1], p["f"], p.get("seg") or 48
    bm = bmesh.new(); ch = 0.0
    if f == "caixa":
        bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(t[0], t[1], t[2]), verts=bm.verts)
        mn = min(t); ch = p["raio"] if p.get("raio") else min(.035, mn * .08)
    elif f in ("cilindro", "cone"):
        r1, r2, h = (t[0], t[1], t[2]) if (f == "cilindro" and len(t) >= 3) else (t[0], t[0], t[1]) if f == "cilindro" else (0, t[0], t[1])
        bmesh.ops.create_cone(bm, cap_ends=True, segments=max(seg, 32), radius1=r2, radius2=r1, depth=h)   # radius1 = base (-z)
        bmesh.ops.transform(bm, matrix=_RX, verts=bm.verts); ch = min(.02, h * .15, max(r1, r2) * .15)
    elif f == "esfera":
        bmesh.ops.create_uvsphere(bm, u_segments=max(seg, 48), v_segments=max(seg // 2, 24), radius=t[0])
    elif f == "toro":
        R, r, arco = t[0], t[1], math.radians(p.get("arco") or 360); n = max(seg, 64)
        cheio = arco >= math.tau - 1e-3; steps = n if cheio else max(8, int(n * arco / math.tau))
        anel = [bm.verts.new((R + r * math.cos(b2 / 16 * math.tau), 0, r * math.sin(b2 / 16 * math.tau))) for b2 in range(16)]
        es = [bm.edges.new((anel[i], anel[(i + 1) % 16])) for i in range(16)]
        bmesh.ops.spin(bm, geom=anel + es, cent=(0, 0, 0), axis=(0, 0, 1), steps=steps, angle=arco, use_duplicate=False)
        bmesh.ops.transform(bm, matrix=Matrix.Rotation(math.radians(90), 4, "X"), verts=bm.verts)   # anel no plano XY do three
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    elif f == "extrude":
        prof = p.get("prof") or .2
        def face(pts, z): return bm.faces.new([bm.verts.new((x, y, z)) for x, y in pts])
        fc = face(p.get("pts") or [], -prof / 2)
        r2 = bmesh.ops.extrude_face_region(bm, geom=[fc])
        bmesh.ops.translate(bm, verts=[e for e in r2["geom"] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, prof))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); ch = p.get("bisel") or min(.015, prof * .2)
    elif f == "torno":
        pts = p.get("pts") or []
        vs = [bm.verts.new((r, y, 0)) for r, y in pts]
        es = [bm.edges.new((a, b2)) for a, b2 in zip(vs, vs[1:])]
        bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 1, 0), steps=max(seg, 64), angle=math.tau, use_duplicate=False)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    elif f == "placa":
        bm.loops.layers.uv.new("UVMap"); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=.5, calc_uvs=True); bmesh.ops.scale(bm, vec=(t[0], t[1], 1), verts=bm.verts)
        uv = bm.loops.layers.uv.active
        for fc in bm.faces:
            for lp in fc.loops: lp[uv].uv = (lp[uv].uv.x, 1 - lp[uv].uv.y)   # texto em pé (sem isto sai girado 180°)
    me = bpy.data.meshes.new(f); bm.to_mesh(me); bm.free()
    if f == "tubo":   # curva suave pelos pontos, raio = p.raio
        cu = bpy.data.curves.new("tubo", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = p.get("raio") or .05; cu.bevel_resolution = 4
        sp = cu.splines.new("NURBS"); pts = p.get("pts") or [[0, 0, 0], [0, 1, 0]]
        sp.points.add(len(pts) - 1); sp.use_endpoint_u = True; sp.order_u = min(4, len(pts))
        for q, (x, y, z) in zip(sp.points, pts): q.co = (x, y, z, 1)
        cu.use_fill_caps = True
        o = bpy.data.objects.new("tubo", cu); bpy.context.collection.objects.link(o)
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target="MESH"); me = o.data; bpy.data.objects.remove(o)
    return me, ch


def construir_receita(rec, MAT):
    raiz = bpy.data.objects.new("raiz", None); bpy.context.collection.objects.link(raiz)
    raiz.rotation_euler = (math.radians(90), 0, 0)   # referencial do three (y para cima) dentro do Blender (z para cima)
    for i, p in enumerate(rec.get("pecas", [])):
        rad, rep = p.get("rad"), p.get("rep") or {}
        ns = rad["n"] if rad else rep.get("n", 1); n2 = 1 if rad else rep.get("n2", 1)
        me0, ch = _malha(p); mt = _mat_three(p.get("m"), MAT)
        if p.get("f") == "placa" and p.get("texto"): mt = _mat_three(p.get("m") or "#FFFFFF", MAT)
        x, y, z = p.get("p") or [0, 0, 0]; d, d2 = rep.get("d") or [0, 0, 0], rep.get("d2") or [0, 0, 0]
        rx, ry, rz = [math.radians(a) for a in (p.get("r") or [0, 0, 0])]
        for a in range(ns):
            for b2 in range(n2):
                o = bpy.data.objects.new(f"p{i}_{a}_{b2}", me0 if (a == 0 and b2 == 0) else me0.copy()); bpy.context.collection.objects.link(o)
                if rad:
                    an = math.radians(rad.get("de") or 0) + a / rad["n"] * math.tau
                    pos, ry2 = (x + math.cos(an) * rad["r"], y, z + math.sin(an) * rad["r"]), ry - an
                else:
                    pos, ry2 = (x + a * d[0] + b2 * d2[0], y + a * d[1] + b2 * d2[1], z + a * d[2] + b2 * d2[2]), ry
                R = Matrix.Rotation(ry2, 4, "Y") @ Matrix.Rotation(rx, 4, "X") @ Matrix.Rotation(rz, 4, "Z")   # ordem YXZ do three
                S = Matrix.Diagonal((*(p.get("esc") or [1, 1, 1]), 1))
                o.parent = raiz; o.matrix_parent_inverse = Matrix.Identity(4); o.matrix_basis = Matrix.Translation(pos) @ R @ S
                if not o.data.materials: o.data.materials.append(mt)
                for pl in o.data.polygons: pl.use_smooth = True
                if ch > 0 and not o.modifiers:
                    bv = o.modifiers.new("chanfro", "BEVEL"); bv.width = ch; bv.segments = 3; bv.limit_method = "ANGLE"; bv.angle_limit = math.radians(35); bv.harden_normals = True
                    o.modifiers.new("normais", "WEIGHTED_NORMAL").keep_sharp = True
                elif p["f"] in ("caixa", "extrude"):
                    pass
                else:
                    o.modifiers.new("normais", "WEIGHTED_NORMAL")
                o["anim"] = p.get("anim") or "sobe"; o["ordem"] = float(p["ordem"]) if p.get("ordem") is not None else i + (a + b2) * .15
                o["sombra"] = p.get("sombra") is not False
                if p.get("f") == "placa" and p.get("texto"):   # o Cena3D desenha o texto na placa (mesma textura de antes)
                    o["placa"] = json.dumps({k: p[k] for k in ("t", "texto", "corTexto", "tamTexto", "m") if k in p})


OBJ = {k[2:]: f for k, f in globals().items() if k.startswith("o_")}


# ---------- estúdio (luz, câmera, sombra) ----------
def estudio(motor, amostras, px):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES" if motor == "cycles" else "BLENDER_EEVEE_NEXT"
    if motor == "cycles":
        sc.cycles.device = "CPU"; sc.cycles.samples = amostras; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .05
        sc.cycles.use_denoising = True; sc.cycles.denoiser = "OPENIMAGEDENOISE"; sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 4
        sc.render.use_persistent_data = True
    else:
        sc.eevee.taa_render_samples = amostras; sc.eevee.use_shadows = True; sc.eevee.use_raytracing = True
    sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = px
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"; sc.view_settings.exposure = float(OPC.get("expo", 0))
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = hexrgb("#E9E6DF"); bg.inputs["Strength"].default_value = .75


def luz_camera(px):
    objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    ct, raio = (mn + mx) / 2, (mx - mn).length / 2
    bpy.ops.mesh.primitive_plane_add(size=raio * 30, location=(ct.x, ct.y, mn.z)); ch = bpy.context.object; ch.is_shadow_catcher = True
    az, el = math.radians(float(OPC.get("az", -35))), math.radians(float(OPC.get("el", 30)))          # câmera elevada 30°, girada 35° (ref. 103)
    d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); bpy.context.collection.objects.link(cam)
    cam.data.type = "ORTHO"; cam.data.ortho_scale = raio * 2.15 / float(OPC.get("zoom", 1)); cam.location = ct + d * raio * 6
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler(); bpy.context.scene.camera = cam
    sol = bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN")); bpy.context.collection.objects.link(sol)
    sol.data.energy = 3.2; sol.data.angle = math.radians(14); sol.data.color = (1, .98, .94)
    sol.rotation_euler = (math.radians(42), 0, math.radians(-75))      # alta, à esquerda da câmera: sombra p/ trás-direita
    ar = bpy.data.objects.new("rebate", bpy.data.lights.new("rebate", "AREA")); bpy.context.collection.objects.link(ar)
    ar.data.energy = 60 * raio ** 2; ar.data.size = raio * 3; ar.location = ct + Vector((raio * 3, -raio * 2, raio * 1.5))
    ar.rotation_euler = (ct - ar.location).to_track_quat("-Z", "Y").to_euler()


def limpar():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
    _MATS.clear()
    for m in list(bpy.data.materials): bpy.data.materials.remove(m)


def lote_json(arq):
    """modo do cache (obj3d.py): {MAT, itens:[{saida, receita|manual}]} -> 1 .glb por item, num processo só."""
    import json
    job = json.load(open(arq, encoding="utf8")); t00 = time.time()
    for it in job["itens"]:
        t0 = time.time(); limpar()
        if it.get("manual"): OBJ[it["manual"]]()
        else: construir_receita(it["receita"], job["MAT"])
        bpy.ops.export_scene.gltf(filepath=it["saida"], export_format="GLB", export_apply=True, export_cameras=False, export_lights=False, export_extras=True)
        print(f"BLENDER3D {os.path.basename(it['saida'])}: {time.time() - t0:.1f}s", flush=True)
    print(f"BLENDER3D total {time.time() - t00:.1f}s", flush=True)


if __name__ == "__main__" and OPC.get("lote"):
    lote_json(OPC["lote"]); sys.exit(0)

if __name__ == "__main__":
    motor, am, px = OPC.get("motor", "cycles"), int(OPC.get("amostras", 24)), int(OPC.get("px", 900))
    os.makedirs(SAIDA, exist_ok=True); t00 = time.time()
    for nome in NOMES or list(OBJ):
        t0 = time.time(); limpar(); estudio(motor, am, px); OBJ[nome]()
        if OPC.get("glb") == "1":   # só a forma: o three.js (Cena3D, modelo=) renderiza na hora = vídeo sem esperar o Blender
            bpy.ops.export_scene.gltf(filepath=os.path.join(SAIDA, f"{nome}.glb"), export_format="GLB", export_apply=True, export_cameras=False, export_lights=False)
            print(f"BLENDER3D {nome}.glb: {time.time() - t0:.1f}s", flush=True)
            if OPC.get("so_glb") == "1": continue
        luz_camera(px)
        bpy.context.scene.render.filepath = os.path.join(SAIDA, f"{nome}.png")
        bpy.ops.render.render(write_still=True)
        print(f"BLENDER3D {nome}: {time.time() - t0:.1f}s ({motor}, {am} amostras, {px}px)", flush=True)
    print(f"BLENDER3D total {time.time() - t00:.1f}s", flush=True)

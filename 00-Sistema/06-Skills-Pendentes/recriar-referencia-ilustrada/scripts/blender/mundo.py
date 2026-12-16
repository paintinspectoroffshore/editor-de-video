# Mundo "maquete aérea ao entardecer" (DNA da referência DgSLa9rh9Y3), feito por código no Blender 4.5.
# Uso: blender -b --factory-startup -P mundo.py -- --cena A --w 540 --h 960 --amostras 48 --saida caminho.png
# Universal: céu, terreno, mata, prédio herói e luzes são funções; troque o texto/forma do herói para outro tema.
import bpy, bmesh, math, random, sys, time
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
A = {k[2:]: v for k, v in zip(argv[::2], argv[1::2])}
CENA = A.get('cena', 'A'); W = int(A.get('w', 540)); H = int(A.get('h', 960)); AMO = int(A.get('amostras', 48))
SAIDA = A.get('saida', '//cena.png'); TEXTO = A.get('texto', 'MEMÓRIA')
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ------------------------------------------------------------------ util de nós
def mat(nome, cor=(0.5, 0.5, 0.5, 1), rug=0.7, met=0.0, emi=None, forca=0.0):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = cor; b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = met
    if emi: b.inputs['Emission Color'].default_value = emi; b.inputs['Emission Strength'].default_value = forca
    return m

def obj(nome, me, m=None):
    o = bpy.data.objects.new(nome, me); sc.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o

def cubo(nome, tam, pos, m, chanfro=0.0):
    me = bpy.data.meshes.new(nome); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * tam[0], v.co.y * tam[1], v.co.z * tam[2])) + Vector(pos)
    if chanfro > 0: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=chanfro, segments=2, affect='EDGES')
    bm.to_mesh(me); bm.free(); return obj(nome, me, m)

def link(nt, a, b): nt.links.new(a, b)

# ------------------------------------------------------------------ céu pintado (cúpula de emissão: degradê + nuvens de ruído)
def ceu():
    w = bpy.data.worlds.new('ceu'); sc.world = w; w.use_nodes = True; nt = w.node_tree; N = nt.nodes; N.clear()
    out = N.new('ShaderNodeOutputWorld'); bg = N.new('ShaderNodeBackground'); bg.inputs[1].default_value = 0.5
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ'); link(nt, tc.outputs['Generated'], sep.inputs[0])
    # altura do horizonte → degradê
    ramp = N.new('ShaderNodeValToRGB'); link(nt, sep.outputs['Z'], ramp.inputs[0])
    # Generated em mundo: z = direção (−1..1) mapeada? usa Normal do raio:
    geo = N.new('ShaderNodeNewGeometry'); sep2 = N.new('ShaderNodeSeparateXYZ'); link(nt, geo.outputs['Incoming'], sep2.inputs[0])
    neg = N.new('ShaderNodeMath'); neg.operation = 'MULTIPLY'; neg.inputs[1].default_value = 1; link(nt, sep.outputs['Z'], neg.inputs[0])
    link(nt, neg.outputs[0], ramp.inputs[0])
    e = ramp.color_ramp.elements
    e[0].position = 0.0; e[0].color = (0.32, 0.14, 0.12, 1)
    e[1].position = 0.45; e[1].color = (0.006, 0.008, 0.04, 1)
    for pos, c in [(0.008, (0.9, 0.35, 0.14, 1)), (0.025, (0.4, 0.12, 0.2, 1)), (0.06, (0.11, 0.05, 0.16, 1)), (0.16, (0.025, 0.03, 0.11, 1))]:
        x = e.new(pos); x.color = c
    # nuvens: ruído esticado, projetado no "teto" (x/z, y/z)
    div = N.new('ShaderNodeVectorMath'); div.operation = 'DIVIDE'
    cz = N.new('ShaderNodeCombineXYZ'); link(nt, neg.outputs[0], cz.inputs[0]); link(nt, neg.outputs[0], cz.inputs[1]); link(nt, neg.outputs[0], cz.inputs[2])
    mx = N.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; mx.inputs[1].default_value = 0.02; link(nt, neg.outputs[0], mx.inputs[0])
    czz = N.new('ShaderNodeCombineXYZ'); link(nt, mx.outputs[0], czz.inputs[0]); link(nt, mx.outputs[0], czz.inputs[1]); link(nt, mx.outputs[0], czz.inputs[2])
    inc = N.new('ShaderNodeVectorMath'); inc.operation = 'SCALE'; inc.inputs['Scale'].default_value = 1; link(nt, tc.outputs['Generated'], inc.inputs[0])
    link(nt, inc.outputs[0], div.inputs[0]); link(nt, czz.outputs[0], div.inputs[1])
    esc = N.new('ShaderNodeMapping'); esc.inputs['Scale'].default_value = (0.2, 0.34, 1); link(nt, div.outputs[0], esc.inputs[0])
    ru = N.new('ShaderNodeTexNoise'); ru.inputs['Scale'].default_value = 1.3; ru.inputs['Detail'].default_value = 8; ru.inputs['Roughness'].default_value = 0.6; ru.inputs['Distortion'].default_value = 0.35
    link(nt, esc.outputs[0], ru.inputs[0])
    rn = N.new('ShaderNodeValToRGB'); link(nt, ru.outputs[0], rn.inputs[0]); rn.color_ramp.elements[0].position = 0.47; rn.color_ramp.elements[1].position = 0.62
    # cor da nuvem: barriga quente perto do horizonte, roxa em cima
    rc = N.new('ShaderNodeValToRGB'); link(nt, neg.outputs[0], rc.inputs[0])
    ce = rc.color_ramp.elements; ce[0].position = 0.0; ce[0].color = (1.0, 0.45, 0.4, 1); ce[1].position = 0.3; ce[1].color = (0.1, 0.08, 0.24, 1)
    x = ce.new(0.07); x.color = (0.42, 0.2, 0.42, 1)
    faixa = N.new('ShaderNodeMapRange'); faixa.inputs['From Min'].default_value = 0.0; faixa.inputs['From Max'].default_value = 0.08; link(nt, neg.outputs[0], faixa.inputs[0])
    fm = N.new('ShaderNodeMath'); fm.operation = 'MULTIPLY'; fm.use_clamp = True; link(nt, rn.outputs[0], fm.inputs[0]); link(nt, faixa.outputs[0], fm.inputs[1])
    mixc = N.new('ShaderNodeMix'); mixc.data_type = 'RGBA'; link(nt, fm.outputs[0], mixc.inputs['Factor']); link(nt, ramp.outputs[0], mixc.inputs[6]); link(nt, rc.outputs[0], mixc.inputs[7])
    final = mixc.outputs[2]
    if A.get('hdri'):
        import os
        env = N.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(os.path.abspath(A['hdri']))
        mp = N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, math.radians(float(A.get('giro', 0)))); link(nt, tc.outputs['Generated'], mp.inputs[0]); link(nt, mp.outputs[0], env.inputs[0])
        hs = N.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = 1.5; hs.inputs['Value'].default_value = float(A.get('brilho', 1.0)); link(nt, env.outputs[0], hs.inputs['Color'])
        tint = N.new('ShaderNodeMix'); tint.data_type = 'RGBA'; tint.blend_type = 'MULTIPLY'; tint.inputs['Factor'].default_value = 0.9
        sobe = N.new('ShaderNodeVectorMath'); sobe.operation = 'SCALE'; sobe.inputs['Scale'].default_value = 4.0; link(nt, ramp.outputs[0], sobe.inputs[0])
        link(nt, hs.outputs[0], tint.inputs[6]); link(nt, sobe.outputs[0], tint.inputs[7])
        final = tint.outputs[2]
    link(nt, final, bg.inputs[0]); link(nt, bg.outputs[0], out.inputs[0])

# ------------------------------------------------------------------ terreno: colcha de campos (Voronoi) + mata (ruído) + sulcos
def terreno():
    bpy.ops.mesh.primitive_plane_add(size=9000); t = bpy.context.object; t.name = 'terreno'
    m = bpy.data.materials.new('campos'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']; b.inputs['Roughness'].default_value = 0.95
    tc = N.new('ShaderNodeTexCoord')
    mpc = N.new('ShaderNodeMapping'); mpc.inputs['Scale'].default_value = (0.8, 2.6, 1); link(nt, tc.outputs['Object'], mpc.inputs[0])
    vo = N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 0.06; vo.feature = 'F1'; vo.distance = 'CHEBYCHEV'; vo.inputs['Randomness'].default_value = 0.7; link(nt, mpc.outputs[0], vo.inputs[0])
    rr = N.new('ShaderNodeValToRGB'); link(nt, vo.outputs['Color'], rr.inputs[0])
    cs = [(0.0, (0.1, 0.13, 0.02, 1)), (0.25, (0.2, 0.15, 0.04, 1)), (0.5, (0.06, 0.1, 0.015, 1)), (0.75, (0.24, 0.18, 0.06, 1)), (1.0, (0.13, 0.15, 0.03, 1))]
    rr.color_ramp.elements[0].color = cs[0][1]; rr.color_ramp.elements[1].position = 1.0; rr.color_ramp.elements[1].color = cs[-1][1]
    for p, c in cs[1:-1]: x = rr.color_ramp.elements.new(p); x.color = c
    rr.color_ramp.interpolation = 'CONSTANT'
    # sulcos de plantio
    wv = N.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value = 0.8; link(nt, tc.outputs['Object'], wv.inputs[0])
    mxw = N.new('ShaderNodeMix'); mxw.data_type = 'RGBA'; mxw.blend_type = 'MULTIPLY'; mxw.inputs['Factor'].default_value = 0.18
    link(nt, rr.outputs[0], mxw.inputs[6]); link(nt, wv.outputs['Color'], mxw.inputs[7])
    # mata escura por ruído
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.012; nz.inputs['Detail'].default_value = 6; link(nt, tc.outputs['Object'], nz.inputs[0])
    rm = N.new('ShaderNodeValToRGB'); link(nt, nz.outputs[0], rm.inputs[0]); rm.color_ramp.elements[0].position = 0.54; rm.color_ramp.elements[1].position = 0.57
    mxm = N.new('ShaderNodeMix'); mxm.data_type = 'RGBA'; link(nt, rm.outputs[0], mxm.inputs['Factor']); link(nt, mxw.outputs[2], mxm.inputs[6]); mxm.inputs[7].default_value = (0.012, 0.022, 0.005, 1)
    # bordas de campo (Voronoi distância à borda)
    vb = N.new('ShaderNodeTexVoronoi'); vb.feature = 'DISTANCE_TO_EDGE'; vb.distance = 'CHEBYCHEV'; vb.inputs['Randomness'].default_value = 0.7; vb.inputs['Scale'].default_value = 0.06; link(nt, mpc.outputs[0], vb.inputs[0])
    rb = N.new('ShaderNodeValToRGB'); link(nt, vb.outputs['Distance'], rb.inputs[0]); rb.color_ramp.elements[0].position = 0.0; rb.color_ramp.elements[0].color = (0.6, 0.6, 0.55, 1); rb.color_ramp.elements[1].position = 0.02
    mxb = N.new('ShaderNodeMix'); mxb.data_type = 'RGBA'; mxb.blend_type = 'MULTIPLY'; mxb.inputs['Factor'].default_value = 1.0
    link(nt, mxm.outputs[2], mxb.inputs[6]); link(nt, rb.outputs[0], mxb.inputs[7])
    cd = N.new('ShaderNodeCameraData'); mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 900; mr.inputs['From Max'].default_value = 4200
    link(nt, cd.outputs['View Distance'], mr.inputs[0])
    nv = N.new('ShaderNodeMix'); nv.data_type = 'RGBA'; link(nt, mr.outputs[0], nv.inputs['Factor']); link(nt, mxb.outputs[2], nv.inputs[6]); nv.inputs[7].default_value = (0.0, 0.0, 0.0, 1)
    link(nt, nv.outputs[2], b.inputs['Base Color'])
    em = N.new('ShaderNodeMix'); em.data_type = 'RGBA'; link(nt, mr.outputs[0], em.inputs['Factor']); em.inputs[6].default_value = (0, 0, 0, 1); em.inputs[7].default_value = (0.05, 0.03, 0.06, 1)
    link(nt, em.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1.0
    t.data.materials.append(m)
    return t, nz

# ------------------------------------------------------------------ mata 3D: copas instanciadas por Geometry Nodes onde o ruído diz "mata"
def mata(terr, raio_livre=92):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1); copa = bpy.context.object; copa.name = 'copa'
    copa.data.materials.append(mat('folha', (0.02, 0.045, 0.01, 1), 0.9))
    copa.hide_render = True; copa.hide_viewport = True
    bpy.ops.mesh.primitive_plane_add(size=1600); base = bpy.context.object; base.name = 'base_mata'
    gn = base.modifiers.new('mata', 'NODES'); g = bpy.data.node_groups.new('mata', 'GeometryNodeTree'); gn.node_group = g
    g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    N = g.nodes; gi = N.new('NodeGroupInput'); go = N.new('NodeGroupOutput')
    sub = N.new('GeometryNodeSubdivideMesh'); sub.inputs['Level'].default_value = 5; link(g, gi.outputs[0], sub.inputs[0])
    pos = N.new('GeometryNodeInputPosition')
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.012 * 1; nz.inputs['Detail'].default_value = 6; link(g, pos.outputs[0], nz.inputs['Vector'])
    # mesmo ruído do material: o plano do terreno tem 1400 e o material usa coordenadas de objeto (iguais às do mundo aqui)
    cmp = N.new('FunctionNodeCompare'); cmp.data_type = 'FLOAT'; cmp.operation = 'GREATER_THAN'; cmp.inputs[1].default_value = 0.53; link(g, nz.outputs[0], cmp.inputs[0])
    dist = N.new('ShaderNodeVectorMath'); dist.operation = 'LENGTH'; link(g, pos.outputs[0], dist.inputs[0])
    lv = N.new('FunctionNodeCompare'); lv.data_type = 'FLOAT'; lv.operation = 'GREATER_THAN'; lv.inputs[1].default_value = raio_livre; link(g, dist.outputs['Value'], lv.inputs[0])
    e = N.new('FunctionNodeBooleanMath'); e.operation = 'AND'; link(g, cmp.outputs[0], e.inputs[0]); link(g, lv.outputs[0], e.inputs[1])
    dp = N.new('GeometryNodeDistributePointsOnFaces'); dp.distribute_method = 'POISSON'; dp.inputs['Distance Min'].default_value = 0.9; dp.inputs['Density Max'].default_value = 2.0
    link(g, sub.outputs[0], dp.inputs['Mesh']); link(g, e.outputs[0], dp.inputs['Selection'])
    io = N.new('GeometryNodeObjectInfo'); io.inputs[0].default_value = copa
    rv = N.new('FunctionNodeRandomValue'); rv.data_type = 'FLOAT_VECTOR'; rv.inputs['Min'].default_value = (0.7, 0.7, 0.6); rv.inputs['Max'].default_value = (1.15, 1.15, 1.2)
    ip = N.new('GeometryNodeInstanceOnPoints'); link(g, dp.outputs['Points'], ip.inputs['Points']); link(g, io.outputs['Geometry'], ip.inputs['Instance']); link(g, rv.outputs['Value'], ip.inputs['Scale'])
    tr = N.new('GeometryNodeTranslateInstances'); tr.inputs['Translation'].default_value = (0, 0, 1.0); link(g, ip.outputs[0], tr.inputs[0])
    link(g, tr.outputs[0], go.inputs[0])
    base.data.materials.append(bpy.data.materials['folha'])

# ------------------------------------------------------------------ prédio herói: galpão longo, telhado modular, letreiro, colar de luzes
def heroi():
    L, P, A = 140, 40, 7
    concreto = mat('concreto', (0.33, 0.33, 0.34, 1), 0.6); telha = mat('telha', (0.16, 0.17, 0.19, 1), 0.8, 0.1)
    vidro = mat('claraboia', (0.22, 0.23, 0.26, 1), 0.6, 0.2)
    janela = mat('faixa_luz', (0.1, 0.1, 0.1, 1), 0.5, 0, (1.0, 0.78, 0.45, 1), 1.2)
    terra = mat('terraplenagem', (0.5, 0.2, 0.09, 1), 0.95)
    # terraplenagem com crateras (deslocamento por ruído)
    bpy.ops.mesh.primitive_plane_add(size=1); pad = bpy.context.object; pad.scale = (176, 92, 1); pad.location.z = 0.05; pad.data.materials.append(terra)
    cubo('corpo', (L, P, A), (0, 0, A / 2), concreto, 0.2)
    cubo('platibanda', (L + 1, P + 1, 0.6), (0, 0, A + 0.3), mat('borda', (0.6, 0.6, 0.6, 1), 0.5), 0.1)
    # faixas de luz na fachada (2 andares)
    for z in (2.0, 4.6):
        cubo(f'faixa{z}', (L - 4, 0.2, 0.7), (0, -P / 2 - 0.1, z), janela)
        cubo(f'faixaL{z}', (0.2, P - 4, 0.7), (L / 2 + 0.1, 0, z), janela)
    # telhado: módulos dente-de-serra em grade (instâncias ligadas: rápido)
    me = bpy.data.meshes.new('modulo'); bm = bmesh.new()
    v = [bm.verts.new(c) for c in [(-6, -2.2, 0), (6, -2.2, 0), (6, 2.2, 0), (-6, 2.2, 0), (-6, 2.2, 1.6), (6, 2.2, 1.6)]]
    for f in [(0, 1, 2, 3), (3, 2, 5, 4), (0, 3, 4), (1, 5, 2), (0, 4, 5, 1)]: bm.faces.new([v[i] for i in f])
    bm.to_mesh(me); bm.free(); me.materials.append(telha); me.materials.append(vidro)
    for poly in me.polygons:
        if poly.normal.z > 0.2 and poly.normal.y < 0: poly.material_index = 1
    for i in range(11):
        for k in range(8):
            o = obj(f'mod{i}_{k}', me); o.location = (-65 + i * 13, -16 + k * 4.6, A + 0.6)
    resp = mat('respiro', (0.5, 0.5, 0.52, 1), 0.6, 0.3); linha = mat('linha', (0.55, 0.55, 0.56, 1), 0.6, 0.1)
    mr = bpy.data.meshes.new('resp'); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bm.to_mesh(mr); bm.free(); mr.materials.append(resp)
    for i in range(42):
        for k in range(15):
            if random.random() < 0.55:
                o = obj(f'r{i}_{k}', mr); o.location = (-57 + i * 3.25, -21 + k * 2.45, A + 2.4); o.scale = (0.5, 0.5, 0.35)
    for i in range(10): cubo(f'ln{i}', (0.3, P - 2, 0.25), (-58.5 + i * 13, 0, A + 0.75), linha)
    for k in range(3): cubo(f'lk{k}', (L - 2, 0.35, 0.3), (0, -P / 4 + k * P / 4, A + 0.8), linha)
    for i, cor in enumerate([(0.9, 0.7, 0.05, 1), (0.85, 0.1, 0.08, 1), (0.9, 0.7, 0.05, 1), (0.1, 0.6, 0.8, 1)]):
        cubo(f'mastro{i}', (0.35, 0.35, 6), (40 + i * 7, -P / 2 - 2, A + 3), mat(f'm{i}', cor, 0.4)); cubo(f'brac{i}', (3, 0.3, 0.3), (41.5 + i * 7, -P / 2 - 2, A + 6), mat(f'm{i}', cor, 0.4))
    cubo('verde', (22, 12, 0.3), (52, 8, A + 0.9), mat('verde', (0.12, 0.2, 0.05, 1), 0.9))
    for i in range(80): cubo(f'arb{i}', (0.9, 0.9, 0.9), (42 + random.random() * 20, 3 + random.random() * 10, A + 1.4), bpy.data.materials.get('folha') or mat('folha2', (0.05, 0.1, 0.02, 1)))
    # equipamentos e tubulação
    caixa = mat('equip', (0.55, 0.57, 0.6, 1), 0.35, 0.7)
    for i in range(26):
        x = random.uniform(-58, 58); y = random.choice([-21.5, 21.5]) + random.uniform(-1, 1)
        cubo(f'eq{i}', (random.uniform(1.5, 3.5), random.uniform(1.2, 2.5), random.uniform(0.8, 2.0)), (x, y, A + 1.2), caixa, 0.08)
    for i in range(4):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.25, depth=L - 6, location=(0, -20 + i * 13.3, A + 1.0), rotation=(0, math.pi / 2, 0)); bpy.context.object.data.materials.append(caixa)
    # letreiro em pé na borda do telhado
    bpy.ops.object.text_add(location=(-L / 2 + 8, -P / 2 + 1, A + 0.6), rotation=(math.pi / 2, 0, 0)); tx = bpy.context.object
    tx.data.body = TEXTO; tx.data.size = 12; tx.data.extrude = 0.5; tx.data.align_x = 'LEFT'; tx.data.space_character = 1.25
    tx.data.materials.append(mat('letreiro', (0.95, 0.95, 0.95, 1), 0.3, 0, (1, 0.97, 0.92, 1), 2.5))
    # colar de luzes do perímetro (pontos de emissão + luz pontual fraca a cada 4)
    luz = mat('lampada', (1, 1, 1, 1), 0.3, 0, (1.0, 0.82, 0.55, 1), 9.0)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.28, segments=10, ring_count=6); bola = bpy.context.object; bola.data.materials.append(luz); bola.hide_render = True
    pts = []
    for i in range(30): u = i / 29; pts += [(-82 + u * 164, -40, 1.2), (-82 + u * 164, 40, 1.2)]
    for i in range(1, 12): u = i / 12; pts += [(-82, -40 + u * 80, 1.2), (82, -40 + u * 80, 1.2)]
    for j, p in enumerate(pts):
        o = obj(f'l{j}', bola.data); o.location = p
        if j % 8 == 0:
            ld = bpy.data.lights.new(f'pl{j}', 'POINT'); ld.energy = 250; ld.color = (1, 0.72, 0.4); ld.shadow_soft_size = 0.5
            lo = bpy.data.objects.new(f'pl{j}', ld); sc.collection.objects.link(lo); lo.location = (p[0], p[1], 4)
    # cerca fina
    bpy.ops.mesh.primitive_cube_add(); c = bpy.context.object; c.scale = (83, 41, 0.4); c.location.z = 0.6
    bpy.ops.object.modifier_add(type='WIREFRAME'); c.modifiers[-1].thickness = 0.08; c.data.materials.append(mat('cerca', (0.2, 0.2, 0.2, 1), 0.5, 0.7))
    # caminhões/contêineres no pátio
    cores = [(0.6, 0.08, 0.06, 1), (0.1, 0.25, 0.5, 1), (0.6, 0.6, 0.6, 1), (0.15, 0.4, 0.2, 1)]
    for i in range(30):
        cubo(f'ct{i}', (5, 2, 2), (62 + (i % 3) * 2.4, -30 + (i // 3) * 6, 1.1), mat(f'ct{i}', random.choice(cores), 0.5, 0.3))

# ------------------------------------------------------------------ luz do entardecer + câmera + render
def luz_e_camera(cam_loc, alvo, lente=26):
    sol = bpy.data.lights.new('sol', 'SUN'); sol.energy = 1.8; sol.color = (1.0, 0.6, 0.38); sol.angle = math.radians(4)
    so = bpy.data.objects.new('sol', sol); sc.collection.objects.link(so); so.rotation_euler = (math.radians(78), 0, math.radians(-150))
    ceu2 = bpy.data.lights.new('ceu', 'SUN'); ceu2.energy = 0.9; ceu2.color = (0.5, 0.55, 1.0); ceu2.angle = math.radians(40)
    co2 = bpy.data.objects.new('ceu', ceu2); sc.collection.objects.link(co2); co2.rotation_euler = (math.radians(30), 0, math.radians(60))
    cd = bpy.data.cameras.new('cam'); cd.lens = lente; cd.sensor_fit = 'VERTICAL'; cd.clip_end = 5000
    co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co; co.location = cam_loc
    d = Vector(alvo) - Vector(cam_loc); co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

def render():
    r = sc.render; r.engine = 'CYCLES'; sc.cycles.device = 'GPU'
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'CUDA'; p.get_devices()
    for d in p.devices: d.use = d.type == 'CUDA'
    sc.cycles.samples = AMO; sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 2; sc.cycles.transmission_bounces = 2
    sc.cycles.light_sampling_threshold = 0.02
    r.resolution_x, r.resolution_y = W, H; r.resolution_percentage = 100
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = 1.5
    sc.world.mist_settings.start = 250; sc.world.mist_settings.depth = 2600
    # composição: brilho (glare) + pintura (Kuwahara) + névoa por profundidade
    sc.use_nodes = True; nt = sc.node_tree; N = nt.nodes; N.clear()
    rl = N.new('CompositorNodeRLayers'); comp = N.new('CompositorNodeComposite')
    gl = N.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'MEDIUM'; gl.threshold = 1.2; gl.size = 7
    kw = N.new('CompositorNodeKuwahara'); kw.variation = 'ANISOTROPIC'
    try: kw.inputs['Size'].default_value = 3
    except Exception: kw.size = 3
    link(nt, rl.outputs['Image'], gl.inputs['Image'])
    link(nt, gl.outputs['Image'], kw.inputs['Image']); link(nt, kw.outputs['Image'], comp.inputs['Image'])
    r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 92
    import os
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), SAIDA)
    if A.get('semcomp'): sc.use_nodes = False
    t0 = time.time(); bpy.ops.render.render(); bpy.data.images['Render Result'].save_render(destino); print('RENDER s', round(time.time() - t0, 1), destino)

ceu(); terr, _ = terreno(); mata(terr); heroi()
if CENA == 'A':
    luz_e_camera((-150, -255, 205), (-15, -40, 0), 40)
elif CENA == 'CEU':
    luz_e_camera((0, -600, 60), (0, 400, 210), 28)
render()

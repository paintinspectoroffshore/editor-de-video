import bpy, time
p = bpy.context.preferences.addons['cycles'].preferences
for t in ('OPTIX','CUDA'):
    try:
        p.compute_device_type = t; p.get_devices(); print(t, [(d.name, d.type) for d in p.devices]); break
    except Exception as e: print(t, 'erro', e)
s = bpy.context.scene; s.render.engine = 'BLENDER_EEVEE_NEXT'
s.render.resolution_x, s.render.resolution_y = 540, 960
s.render.filepath = '//teste.png'; t0 = time.time(); bpy.ops.render.render(write_still=True); print('eevee s', round(time.time()-t0,2))

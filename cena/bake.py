import bpy,os,sys,time,numpy as np
R=r'C:\Users\froma\Desktop\Posto 24h\trabalho';T0=time.time()
def log(*a):
    with open(R+r'\bake.log','a') as f: f.write('%.0f '%(time.time()-T0)+' '.join(map(str,a))+'\n')
open(R+r'\bake.log','w').close()
try:
    import ctypes;ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(),0x4000)
    p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='HIP';p.get_devices()
    for d in p.devices: d.use=d.type=='HIP'
    log([(d.name,d.use) for d in p.devices])
    sc=bpy.data.scenes['Posto 24h'];bpy.context.window.scene=sc;vl=sc.view_layers[0];c=sc.cycles;c.device='GPU'
    c.max_bounces=5;c.diffuse_bounces=4;c.glossy_bounces=1;c.sample_clamp_indirect=3;c.use_adaptive_sampling=False;c.caustics_reflective=False;c.caustics_refractive=False
    b=sc.render.bake;b.use_pass_direct=True;b.use_pass_indirect=True;b.use_pass_color=False;b.margin=3;b.use_clear=False;b.margin_type='EXTEND';b.use_selected_to_active=False
    import json;G=json.load(open(R+r'\geo.json'))
    obs=[o for o in sc.objects if o.type=='MESH'];BK=[o for o in obs if 'pg' in o and '*' not in o['pg']];BS=set(BK)|{o for o in obs if 'pg' not in o and 'nobake' not in o}
    for o in obs: o.hide_render=o not in BS
    sel_=[]
    for x in vl.objects: x.select_set(False)
    bg=[n for n in sc.world.node_tree.nodes if n.type=='BACKGROUND'][0];w0=bg.inputs[1].default_value
    for m in bpy.data.materials:
        if m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type=='BSDF_PRINCIPLED':
                    for k in('Metallic','Transmission Weight'):
                        for l in list(n.inputs[k].links): m.node_tree.links.remove(l)
                        n.inputs[k].default_value=0
    out={}
    for ps,gg in(('A',0),('B',1)):
        for o in sc.objects:
            if o.type=='LIGHT': o.hide_render=o['g']!=gg
        bg.inputs[1].default_value=w0 if gg==0 else 0
        for g,size in G['sizes'].items():
            im=bpy.data.images.new('LM_'+g+ps,size,size,float_buffer=True,alpha=False);sel=[o for o in BK if o['kind']=='L'+g]
            for o in sel:
                o.data.uv_layers['Luz'].active=True
                for m in o.data.materials:
                    n=m.node_tree.nodes.get('BAKE') or m.node_tree.nodes.new('ShaderNodeTexImage');n.name='BAKE';n.image=im;m.node_tree.nodes.active=n
            c.samples=(320 if g=='I' else 320) if gg==0 else 128
            for i,o in enumerate(sel):
                [x.select_set(False) for x in sel_];sel_[:]=[o]
                o.select_set(True);vl.objects.active=o;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},target='IMAGE_TEXTURES',margin=3,use_clear=False);log(ps,g,i+1,len(sel),o.name)
            a=np.empty(size*size*4,np.float32);im.pixels.foreach_get(a);np.save(R+rf'\lm_{g}{ps}.npy',a.reshape(size,size,4)[...,:3].astype(np.float16));log('salvo',g,ps,float(a.mean()))
        V=[o for o in BK if o['kind']=='V'];c.samples=384 if gg==0 else 160
        for i,o in enumerate(V):
            [x.select_set(False) for x in sel_];sel_[:]=[o]
            o.select_set(True);vl.objects.active=o;o.data.color_attributes.active_color=o.data.color_attributes['Lit'];a=np.zeros(len(o.data.vertices)*4,np.float32);o.data.color_attributes['Lit'].data.foreach_set('color',a)
            bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},target='VERTEX_COLORS');o.data.color_attributes['Lit'].data.foreach_get('color',a);out[o['pg']+'_'+ps]=a.reshape(-1,4)[:,:3].astype(np.float16);log(ps,'V',i+1,len(V),o.name)
        np.savez_compressed(R+r'\vert.npz',**out)
    log('FIM')
except Exception:
    import traceback;log('ERRO',traceback.format_exc())

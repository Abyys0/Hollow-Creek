import bpy,math,mathutils,glob
def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(n,img=None,col=(.8,.8,.8),rough=.6,nrm=None,alpha=False,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=rough;b.inputs['Base Color'].default_value=(*col,1);b.inputs['Metallic'].default_value=metal
    if img:
        t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);L.new(t.outputs[0],b.inputs['Base Color'])
        if alpha: L.new(t.outputs[1],b.inputs['Alpha'])
    if nrm:
        t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(nrm);t.image.colorspace_settings.name='Non-Color';k=N.new('ShaderNodeNormalMap');L.new(t.outputs[0],k.inputs['Color']);L.new(k.outputs[0],b.inputs['Normal'])
    return m
def scene(res=(700,900),spp=24):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=spp;s.cycles.use_denoising=True;s.render.resolution_x,s.render.resolution_y=res;s.view_settings.view_transform='AgX';w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.4,.45,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
    for p,e,sz in(((-2,-3,3.5),220,1.2),((3,-1,2.5),90,1.5),((1,3,3),160,1)):
        l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=sz;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(mathutils.Vector((0,0,1.2))-o.location).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
def shot(path,eye,at,lens=50):
    s=bpy.context.scene;c=bpy.data.cameras.get('c') or bpy.data.cameras.new('c');o=bpy.data.objects.get('c') or bpy.data.objects.new('c',c)
    if o.name not in s.collection.objects: s.collection.objects.link(o)
    c.lens=lens;o.location=eye;o.rotation_euler=(mathutils.Vector(at)-mathutils.Vector(eye)).to_track_quat('-Z','Y').to_euler();s.camera=o;s.render.filepath=path;s.render.image_settings.media_type='IMAGE' if hasattr(s.render.image_settings,'media_type') else None;s.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)

import sys;sys.path.insert(0,'/home/claude/npc');import rend,bpy,numpy as np,math
XF,XT,RP=1.46,-1.53,.372
def monta(npz='/home/claude/npc/out/carro.npz',porta=0,skip=()):
    D=np.load(npz);PR=dict(latai=(.35,0),lata=(.32,0),cromo=(.10,1),vidro=(.02,0),vidrop=(.02,0),pneu=(.8,0),rodabr=(.4,0),vinil=(.5,0),plas=(.4,0),borr=(.6,0),ferro=(.6,.5),espelho=(.02,1),farolr=(.12,1),farol=(.05,0),metal=(.35,.9),estampa=(.35,0));O={}
    for k in D.files:
        g,m=k.split('|');A=D[k];n=len(A)
        if m in skip: continue
        me=bpy.data.meshes.new(k);me.vertices.add(n);me.vertices.foreach_set('co',A[:,:3].ravel());me.loops.add(n);me.loops.foreach_set('vertex_index',np.arange(n));me.polygons.add(n//3);me.polygons.foreach_set('loop_start',np.arange(0,n,3));me.polygons.foreach_set('use_smooth',np.ones(n//3,bool));me.update(calc_edges=True)
        ca=me.color_attributes.new('cor','FLOAT_COLOR','CORNER');ca.data.foreach_set('color',np.hstack([A[:,8:11],np.ones((n,1))]).astype(np.float32).ravel());uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',A[:,6:8].ravel());me.normals_split_custom_set(A[:,3:6].tolist())
        M=bpy.data.materials.get(m)
        if not M:
            r,mt=PR.get(m,(.5,0));M=rend.mat(m,rough=r,metal=mt);N=M.node_tree.nodes;L=M.node_tree.links;b=N['Principled BSDF'];a=N.new('ShaderNodeVertexColor');a.layer_name='cor';L.new(a.outputs[0],b.inputs['Base Color'])
            if m=='lata':
                t=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');L.new(t.outputs['Position'],sp.inputs[0]);x=N.new('ShaderNodeMath');x.operation='COMPARE';L.new(sp.outputs[2],x.inputs[0]);x.inputs[1].default_value=.806;x.inputs[2].default_value=.092;y=N.new('ShaderNodeMath');y.operation='GREATER_THAN';L.new(sp.outputs[2],y.inputs[0]);y.inputs[1].default_value=1.70;q=N.new('ShaderNodeMath');q.operation='MAXIMUM';L.new(x.outputs[0],q.inputs[0]);L.new(y.outputs[0],q.inputs[1]);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';L.new(q.outputs[0],mx.inputs[0]);mx.inputs[6].default_value=(.10,.22,.30,1);mx.inputs[7].default_value=(.66,.60,.46,1);L.new(mx.outputs[2],b.inputs['Base Color']);b.inputs['Coat Weight'].default_value=.8;b.inputs['Coat Roughness'].default_value=.05
            if m=='latai': b.inputs['Base Color'].default_value=(.10,.22,.30,1);[L.remove(l) for l in list(b.inputs['Base Color'].links)]
            if m[:5]=='vidro' or m=='farol': b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.05 if m!='farol' else 1.15;b.inputs['Base Color'].default_value=(.9,.95,.93,1);[L.remove(l) for l in list(b.inputs['Base Color'].links)]
            if m[:6]=='painel' or m=='carro':
                t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load('/home/claude/npc/car/carro.png');L.new(t.outputs[0],b.inputs['Base Color']);
                if m!='carro': L.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=1.
        me.materials.append(M)
        if g=='roda':
            for i,(x,s) in enumerate(((XF,1),(XF,-1),(XT,1),(XT,-1))): o=bpy.data.objects.new(k+str(i),me);o.location=(x,s*.80,RP);o.rotation_euler=(0,0,0 if s>0 else math.pi);bpy.context.scene.collection.objects.link(o)
        else:
            o=bpy.data.objects.new(k,me);bpy.context.scene.collection.objects.link(o)
            if g=='porta' and porta: a=-porta;h=np.array([.925,.90]);c,s=math.cos(a),math.sin(a);o.rotation_euler=(0,0,a);o.location=(h[0]-(c*h[0]-s*h[1]),h[1]-(s*h[0]+c*h[1]),0)
        O[k]=o
    return O
if __name__=='__main__':
    rend.clean();monta(porta=float(sys.argv[1]) if len(sys.argv)>1 else 0);rend.scene((1000,600),20);w=bpy.context.scene.world.node_tree.nodes['Background'];w.inputs[1].default_value=.9
    for l in bpy.data.lights: l.energy*=2.2
    fl=bpy.data.meshes.new('f');fl.from_pydata([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[],[(0,1,2,3)]);o=bpy.data.objects.new('f',fl);bpy.context.scene.collection.objects.link(o);fl.materials.append(rend.mat('chao',col=(.12,.12,.12),rough=.3))
    V=dict(g=((-.15,.30,1.52),(.9,.22,.95),17),h=((3.6,2.6,1.5),(1.7,.5,.85),45),i=((.1,2.6,1.5),(.1,.3,.95),28),a=((4.6,4.6,1.6),(0,0,.75),40),b=((-5.0,4.2,2.2),(-.3,0,.7),40),c=((0.15,7.5,1.3),(-.1,0,.85),42),d=((5.2,.6,1.2),(2,0,.75),50),e=((-1.1,1.6,1.65),(.55,.0,1.0),24),f=((-3.0,2.2,1.35),(-.9,.9,.75),45))
    for k in (sys.argv[2] if len(sys.argv)>2 else 'abcdef'): rend.shot('/home/claude/npc/out/c_%s.png'%k,*V[k])

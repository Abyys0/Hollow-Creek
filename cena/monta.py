# monta a cena no Blender a partir de posto.py, faz UV de luz e salva o .blend
import bpy,sys,os,json,importlib,numpy as np,math
from mathutils import Vector,Matrix
R=r'C:\Users\froma\Desktop\Posto 24h\trabalho'
if R not in sys.path: sys.path.insert(0,R)
import lib3d,pecas,arruma,posto
for x_ in(lib3d,pecas,arruma,posto): importlib.reload(x_)
SKIPBAKE={'decal','emit','signE','mechE','strip','q_E'}
def pack(W,g,size):
    Q=[(k,i,q) for k,L in W.quads.items() for i,q in enumerate(L) if q[7]==g]
    s=1.35
    while True:
        sz=[(max(3,int(round(q[4]*q[6]*s))+1),max(3,int(round(q[5]*q[6]*s))+1)) for _,_,q in Q];rot=[h>w for w,h in sz];sr=[(h,w) if r else (w,h) for (w,h),r in zip(sz,rot)]
        P=lib3d.packrects(sr,size,3) if all(a[0]<size-8 for a in sr) else None
        if P: break
        s*=.97
    return Q,sr,rot,P,s
def arrays(W,sizes):
    """-> lista de objetos: nome, kind, P,N,UV,C,E,UV2, faces, matindex, mats"""
    out={}
    for g,size in sizes.items():
        Q,sr,rot,P,s=pack(W,g,size);print('lightmap',g,len(Q),'escala',round(s,3))
        for ((gr,mat),i,q),(w,h),r,(x,y) in zip(Q,sr,rot,P):
            a,b,c,d=(x+.5)/size,(y+.5)/size,(x+w-.5)/size,(y+h-.5)/size
            uv2=[(a,b),(c,b),(c,d),(a,d)] if not r else [(a,b),(a,d),(c,d),(c,b)]
            o=out.setdefault(('L'+g,gr),{});m=o.setdefault(mat,[]);v=np.zeros((4,15),np.float32);v[:,:3]=q[0];v[:,3:6]=q[1];v[:,6:8]=q[2];v[:,8:11]=q[3];v[:,13:15]=uv2;m.append(v)
    res=[]
    for (kind,gr),d in out.items():
        V=[];Fc=[];mi=[];n=0
        for j,(mat,L) in enumerate(d.items()):
            for v in L: V.append(v);Fc+=[(n,n+1,n+2),(n,n+2,n+3)];mi+=[j,j];n+=4
        res.append(dict(name=gr+(' (luz)' if kind[0]=='L' else ''),grp=gr,kind=kind,V=np.concatenate(V),F=np.array(Fc),mi=np.array(mi),mats=list(d)))
    g2={}
    for (gr,mat),L in W.tri.items(): g2.setdefault(gr,{})[mat]=np.concatenate(L)
    for gr,d in g2.items():
        V=[];Fc=[];mi=[];n=0
        for j,(mat,A) in enumerate(d.items()):
            K=np.round(A*np.array([5000]*3+[60]*3+[8000]*2+[255]*3+[50]*2+[4],np.float32)).astype(np.int32)
            _,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);f=inv.reshape(-1,3);ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);f=f[ok]
            v=np.zeros((len(ix),15),np.float32);v[:,:14]=A[ix];V.append(v);Fc.append(f+n);mi.append(np.full(len(f),j));n+=len(v)
        res.append(dict(name=gr,grp=gr,kind='V',V=np.concatenate(V),F=np.concatenate(Fc),mi=np.concatenate(mi),mats=list(d)))
    return res
TEX=dict(asphalt='asphalt_02',road='clean_asphalt',conc='concrete_floor_02',gar='garage_floor',brick='painted_worn_brick',floor='floor_tiles_06',wall='painted_plaster_wall',wall2='white_plaster_02',tilew='long_white_tiles',tilef='square_tiles',metalg='green_metal_rust',dirt='forest_ground_04',lam='laminate_floor_02',carpet='dirty_carpet',corr='box_profile_metal_sheet',dmet='metal_plate_02',cv='concrete_floor_02')
DESAT={'brick','metalg','lam','carpet','corr'}   # cor vem do vertice
PBR=dict(paint=(.5,0),gloss=(.2,0),metal=(.35,1),rub=(.7,0),fab=(.95,0),prod=(.4,0),signs=(.55,0),foil=(.25,.0),paper=(.6,0),plast=(.4,0),pet=(.08,0),pext=(.45,0),pnl=(.45,0),gelo=(.5,0),mech=(.5,0),q_box=(.4,0),q_pap=(.6,0),q_foil=(.25,0),q_sig=(.5,0))
def img(p,cs='sRGB'):
    n=os.path.basename(p);i=bpy.data.images.get(n) or bpy.data.images.load(p);i.name=n;i.colorspace_settings.name=cs;return i
def material(name,mats):
    m=bpy.data.materials.get('P '+name)
    if m: return m
    m=bpy.data.materials.new('P '+name);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;N.clear();L=nt.links;out=N.new('ShaderNodeOutputMaterial')
    uvn=N.new('ShaderNodeUVMap');uvn.uv_map='UV';col=N.new('ShaderNodeVertexColor');col.layer_name='Col'
    def tex(p,cs='sRGB'): t=N.new('ShaderNodeTexImage');t.image=img(p,cs);L.new(uvn.outputs[0],t.inputs[0]);return t
    if name.startswith('cctv'):
        e=N.new('ShaderNodeEmission');e.inputs[0].default_value=(.2,.35,.4,1);e.inputs[1].default_value=.6;L.new(e.outputs[0],out.inputs[0]);return m
    if name in('emit','signE','mechE','q_E'):
        e=N.new('ShaderNodeEmission');a=N.new('ShaderNodeAttribute');a.attribute_name='Emi';lp=N.new('ShaderNodeLightPath');sx=N.new('ShaderNodeSeparateColor');L.new(a.outputs['Color'],sx.inputs[0]);mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';L.new(sx.outputs[0],mu.inputs[0]);mx=N.new('ShaderNodeMath');mx.operation='MAXIMUM';L.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);L.new(lp.outputs['Is Glossy Ray'],mx.inputs[1]);L.new(mx.outputs[0],mu.inputs[1]);L.new(mu.outputs[0],e.inputs[1])
        if name=='emit': L.new(col.outputs[0],e.inputs[0])
        else: L.new(tex(R+('\\mech.png' if name=='mechE' else '\\q.png' if name=='q_E' else '\\signs.png')).outputs[0],e.inputs[0])
        L.new(e.outputs[0],out.inputs[0]);return m
    b=N.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],out.inputs[0]);b.inputs['Roughness'].default_value=.6
    if name in('decal','strip'):
        m.surface_render_method='BLENDED' if hasattr(m,'surface_render_method') else None
        if name=='decal': t=tex(R+r'\decal.png');L.new(t.outputs[0],b.inputs['Base Color']);L.new(t.outputs[1],b.inputs['Alpha'])
        else: b.inputs['Alpha'].default_value=.3
        return m
    p=None
    if name in TEX: p=(R+rf'\tex\{TEX[name]}_diff.jpg',R+rf'\tex\{TEX[name]}_nor.jpg',R+rf'\tex\{TEX[name]}_arm.jpg')
    elif name=='ceil': p=(R+r'\ceiling.png',R+r'\ceiln.png',None)
    elif name in('peg','perf'): p=(R+rf'\{name}.png',R+rf'\{name}n.png',None)
    elif name in('foil','paper'): p=(R+r'\prod.png',None,None)
    elif name[:2]=='q_': p=(R+r'\q.png',None,None)
    elif name in('prod','signs','mech'): p=(R+rf'\{name}.png',None,None)
    elif name.startswith('M:'):
        k=name[2:];d=(mats.get(k) or mats.get(k+'.001'))['imgs'];f=lambda s:os.path.join(R,d[s]) if d.get(s) else None;p=(f('Base Color'),f('Normal'),f('Roughness'))
    if p and p[0]:
        t=tex(p[0]);c=t.outputs[0]
        if name in DESAT: h=N.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=0;h.inputs['Value'].default_value={'brick':1.7,'metalg':4.,'lam':1.7,'carpet':3.,'corr':3.}[name];L.new(c,h.inputs['Color']);c=h.outputs[0]
        mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;L.new(c,mx.inputs[6]);L.new(col.outputs[0],mx.inputs[7]);L.new(mx.outputs[2],b.inputs['Base Color'])
        if p[1]: nm=N.new('ShaderNodeNormalMap');nm.uv_map='UV';L.new(tex(p[1],'Non-Color').outputs[0],nm.inputs[1]);L.new(nm.outputs[0],b.inputs['Normal'])
        if p[2]: s=N.new('ShaderNodeSeparateColor');L.new(tex(p[2],'Non-Color').outputs[0],s.inputs[0]);L.new(s.outputs[1],b.inputs['Roughness']);L.new(s.outputs[2],b.inputs['Metallic'])
    else:
        L.new(col.outputs[0],b.inputs['Base Color'])
        if name in('pext','pnl','paint','plast'):
            geo=N.new('ShaderNodeNewGeometry');nz=N.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=3.2;nz.inputs['Detail'].default_value=9;L.new(geo.outputs['Position'],nz.inputs['Vector']);rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.60 if name=='pext' else .68;rp.color_ramp.elements[1].position=rp.color_ramp.elements[0].position+.03;L.new(nz.outputs[0],rp.inputs[0]);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';L.new(rp.outputs[0],mx.inputs[0]);L.new(col.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.10,.035,.012,1) if name=='pext' else (.06,.055,.05,1);L.new(mx.outputs[2],b.inputs['Base Color'])
        if name=='pet': b.inputs['Transmission Weight'].default_value=.0
    if name in PBR: b.inputs['Roughness'].default_value,b.inputs['Metallic'].default_value=PBR[name]
    return m
def run(sizes={'I':4096,'E':2048}):
    atl={k:json.load(open(R+rf'\{k}.json')) for k in('prod','signs','decal','mech','q')};atl.update({x:atl['q'] for x in('q_box','q_pap','q_foil','q_sig','q_E')});atl['signE']=atl['signs'];atl['mechE']=atl['mech'];atl['foil']=atl['paper']=atl['prod'];lib=np.load(R+r'\lib.npz');mats=json.load(open(R+r'\mats.json'))
    W,M=posto.build(atl,lib);OB=arrays(W,sizes)
    sc=bpy.data.scenes.get('Posto 24h') or bpy.data.scenes.new('Posto 24h');bpy.context.window.scene=sc
    for o in list(sc.objects): bpy.data.objects.remove(o,do_unlink=True)
    for c in list(sc.collection.children): bpy.data.collections.remove(c)
    for b in (bpy.data.meshes,bpy.data.lights,bpy.data.materials):
        for x in list(b):
            if x.users==0: b.remove(x)
    for x in list(bpy.data.materials):
        if x.name.startswith('P '): bpy.data.materials.remove(x)
    col={};geo={}
    def coll(n):
        if n not in col: col[n]=bpy.data.collections.new(n);sc.collection.children.link(col[n])
        return col[n]
    EXT={'Terreno','Calcada','Fachada','Cobertura das bombas','Bombas','Luz da cobertura','Totem','Postes','Frente da loja','Carro coberto','Lateral e fundos','Telefone publico'};BOH={'Corredor','Camara fria','Quadro de luz','Estoque','Banheiro','Escritorio'}
    idx=[]
    for j,o in enumerate(OB):
        # decalques / emissivos / tiras em objetos separados (fora do calculo de luz)
        nob=np.array([m in SKIPBAKE or m.startswith('cctv') for m in o['mats']]);sel=nob[o['mi']]
        for part,mask in(('',~sel),('*',sel)):
            if not mask.any(): continue
            f=o['F'][mask];mi=o['mi'][mask];u,inv=np.unique(f,return_inverse=True);V=o['V'][u];f=inv.reshape(-1,3);nm=f'{j:03d}{part}'
            me=bpy.data.meshes.new(nm);me.vertices.add(len(V));me.vertices.foreach_set('co',V[:,:3].ravel());me.loops.add(len(f)*3);me.loops.foreach_set('vertex_index',f.ravel());me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(0,len(f)*3,3));me.polygons.foreach_set('loop_total',np.full(len(f),3))
            um=np.unique(mi);
            for k in um: me.materials.append(material(o['mats'][k],mats))
            me.polygons.foreach_set('material_index',np.searchsorted(um,mi));me.update()
            uv=me.uv_layers.new(name='UV');uv.data.foreach_set('uv',V[f.ravel(),6:8].ravel())
            if o['kind'][0]=='L': u2=me.uv_layers.new(name='Luz');u2.data.foreach_set('uv',V[f.ravel(),13:15].ravel())
            a=me.color_attributes.new('Col','BYTE_COLOR','POINT');a.data.foreach_set('color_srgb',np.hstack([V[:,8:11],np.ones((len(V),1))]).astype(np.float32).ravel())
            if part=='' and o['kind']=='V': me.color_attributes.new('Lit','FLOAT_COLOR','POINT')
            if part=='*': a=me.color_attributes.new('Emi','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.hstack([V[:,11:13],np.zeros((len(V),1)),np.ones((len(V),1))]).astype(np.float32).ravel())
            me.normals_split_custom_set_from_vertices(V[:,3:6]);me.validate()
            assert len(me.vertices)==len(V)
            ob=bpy.data.objects.new(o['name']+(' - extras' if part else ''),me);g=o['grp'];coll('Portas' if g.startswith('dyn:') else 'Exterior' if g in EXT else 'Fundos da loja' if g in BOH else 'Loja').objects.link(ob)
            ob['kind']=o['kind'];ob['pg']=nm
            geo[nm+'_V']=V;geo[nm+'_F']=f.astype(np.int32);geo[nm+'_M']=np.searchsorted(um,mi).astype(np.int16);idx.append(dict(id=nm,grp=o['grp'],kind=o['kind'],mats=[o['mats'][k] for k in um],bake=part==''))
    # copias: cada modelo e uma malha, repetida como objeto ligado
    tpl={};cp=coll('Produtos (copias)');T_=W.templates
    for k in {q[0] for q in W.insts}:
        d={m:np.concatenate(L) for (_,m),L in T_[k].tri.items()};V=[];Fc=[];mi=[];n=0
        for j,(mat,A) in enumerate(d.items()):
            K=np.round(A*np.array([20000]*3+[60]*3+[8000]*2+[255]*3+[50]*2+[4],np.float32)).astype(np.int32);_,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);f=inv.reshape(-1,3);ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);f=f[ok];V.append(A[ix]);Fc.append(f+n);mi.append(np.full(len(f),j));n+=len(ix)
        V=np.concatenate(V);f=np.concatenate(Fc);mi=np.concatenate(mi);me=bpy.data.meshes.new('mod '+k);me.vertices.add(len(V));me.vertices.foreach_set('co',V[:,:3].ravel());me.loops.add(len(f)*3);me.loops.foreach_set('vertex_index',f.ravel());me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(0,len(f)*3,3));me.polygons.foreach_set('loop_total',np.full(len(f),3));[me.materials.append(material(m,mats)) for m in d];me.polygons.foreach_set('material_index',mi);me.update()
        uv=me.uv_layers.new(name='UV');uv.data.foreach_set('uv',V[f.ravel(),6:8].ravel());a=me.color_attributes.new('Col','BYTE_COLOR','POINT');a.data.foreach_set('color_srgb',np.hstack([V[:,8:11],np.ones((len(V),1))]).astype(np.float32).ravel());me.normals_split_custom_set_from_vertices(V[:,3:6]);tpl[k]=me
        geo['T_'+k+'_V']=V.astype(np.float32);geo['T_'+k+'_F']=f.astype(np.int32);geo['T_'+k+'_M']=mi.astype(np.int16)
    tm={k:[m for (_,m) in T_[k].tri] for k in tpl};names=sorted(tpl)
    geo['I_M']=np.stack([q[1] for q in W.insts]);geo['I_T']=np.array([names.index(q[0]) for q in W.insts],np.int16)
    for n,(k,M_,g) in enumerate(W.insts):
        ob=bpy.data.objects.new(k,tpl[k]);A=np.eye(4);A[:3]=M_;ob.matrix_world=Matrix(A.tolist());cp.objects.link(ob)
    # vidros
    gm=bpy.data.materials.new('P vidro');gm.use_nodes=True;b=gm.node_tree.nodes['Principled BSDF'];b.inputs['Alpha'].default_value=.08;b.inputs['Roughness'].default_value=.05
    P=[];f=[]
    for g in M['glass']:
        o,u,v=[np.array(g[k]) for k in'ouv'];n=len(P);P+=[o,o+u,o+u+v,o+v];f.append((n,n+1,n+2,n+3))
    me=bpy.data.meshes.new('vidros');me.from_pydata([tuple(map(float,p)) for p in P],[],f);me.materials.append(gm);ob=bpy.data.objects.new('Vidros',me);coll('Loja').objects.link(ob);ob['nobake']=1
    for i,l in enumerate(M['lights']):
        k={'area':'AREA','point':'POINT','spot':'SPOT'}[l['k']];d=bpy.data.lights.new(f"luz {i:02d}{' pisca' if l['g'] else ''}",k);d.energy=l['P'];d.color=l['c']
        if k=='AREA': d.shape='RECTANGLE';d.size,d.size_y=max(.02,l['s'][0]),max(.02,l['s'][1]);d.spread=math.radians(min(179.9,l['sp']))
        else: d.shadow_soft_size=l['s'][0]
        if k=='SPOT': d.spot_size=math.radians(l['sp']);d.spot_blend=.6
        ob=bpy.data.objects.new(d.name,d);coll('Luzes').objects.link(ob);z=Vector(l['d']).normalized()
        if k=='AREA':
            # size=x local, size_y=y local; pra luz vertical y local ~ eixo z
            up=Vector((0,0,1)) if abs(z.z)<.9 else Vector((0,1,0));x=z.cross(up).normalized();y=x.cross(z).normalized();ob.matrix_world=Matrix.Translation(l['p'])@Matrix((( x.x,y.x,-z.x),(x.y,y.y,-z.y),(x.z,y.z,-z.z))).to_4x4()
        else: ob.matrix_world=Matrix.Translation(l['p'])@z.to_track_quat('-Z','Y').to_matrix().to_4x4()
        ob['g']=l['g']
    w=bpy.data.worlds.get('Noite') or bpy.data.worlds.new('Noite');w.use_nodes=True;bg=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0];bg.inputs[0].default_value=(.10,.17,.30,1);bg.inputs[1].default_value=.09;sc.world=w
    ca=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));sc.collection.objects.link(ca);ca.data.lens=24;ca.location=(9,-23.5,1.7);ca.rotation_euler=Vector((-8,22,1.2)).to_track_quat('-Z','Y').to_euler();sc.camera=ca
    sc.render.engine='CYCLES';sc.cycles.device='GPU';sc.view_settings.view_transform='AgX';sc.view_settings.exposure=1.2
    np.savez_compressed(R+r'\geo.npz',**geo);json.dump(dict(objs=idx,meta=M,sizes=sizes,tpl=names,tplm=tm,igrp=[q[2] for q in W.insts]),open(R+r'\geo.json','w'))
    return OB,M

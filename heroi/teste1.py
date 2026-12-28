import sys;import rend;rend.clean();import bpy,numpy as np,glob,corpo as C
A=C.A;g=lambda p:glob.glob(A+p)[0]
def mk(n,V,T,F,FT,mat,sub=1):
    use=sorted({v for f in F for v in f});mp={v:i for i,v in enumerate(use)};me=bpy.data.meshes.new(n);me.from_pydata(C.cv(V[use]).tolist(),[],[[mp[v] for v in f] for f in F]);uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',np.array([T[t] for f in FT for t in f],np.float32).ravel());me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(mat);o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
    if sub: m=o.modifiers.new('s','SUBSURF');m.levels=m.render_levels=sub
    return o
suit=sys.argv[1];su=C.clo('clothes/'+suit);sh=C.clo('clothes/'+sys.argv[2]);d=su[5]|sh[5]
bf=[(f,t) for f,t,gg in zip(C.BF,C.BFT,C.BG) if gg=='body' and not all(v in d for v in f)]
mk('pele',C.BV,C.BT,[f for f,_ in bf],[t for _,t in bf],rend.mat('p',g(sys.argv[3]),rough=.5))
for n,p,df,nr in((suit,su,f'clothes/{suit}/*diffuse.png',f'clothes/{suit}/*normal.png'),(sys.argv[2],sh,f'clothes/{sys.argv[2]}/*diffuse.png',None)): mk(n,p[0],p[1],p[2],p[3],rend.mat(n,g(df),rough=.8,nrm=g(nr) if nr else None))
for n,c,t in(('olho','eyes/high-poly','eyes/materials/brown_eye.png'),('sob','eyebrows/eyebrow010','eyebrows/eyebrow010/*.png'),('cil','eyelashes/eyelashes01','eyelashes/eyelashes01/*.png')): p=C.clo(c);mk(n,p[0],p[1],p[2],p[3],rend.mat(n,g(t),rough=.1 if n=='olho' else .7,alpha=True))
rend.scene((640,900),20);rend.shot('out/t1.png',(1.1,-3.6,1.3),(0,0,.90),52);bpy.context.scene.render.resolution_x=900;rend.shot('out/t2.png',(.28,-.80,1.66),(0,-.05,1.60),60)
print({n:(len(p[0]),len(p[2])) for n,p in((suit,su),(sys.argv[2],sh))})

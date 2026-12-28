# polo do uniforme: parte da malha base, pose de braco abaixado, simulacao de tecido, volta pra pose de repouso, gola e carcela modeladas
import sys;import rend;rend.clean();import bpy,bmesh,numpy as np,corpo as C,json
D={'names':np.array(C.names),'par':np.array(C.par),'head':C.head,'tail':C.tail};np.savez('out/base.npz',**D)
from esq import *
from scipy.spatial import cKDTree
import scipy.sparse as sp
from scipy.sparse.csgraph import connected_components
def st0(ab=.0):
    H=HD;return dict(pel=np.array([0,H[BI['pelvis']][1],H[BI['pelvis']][2]]),Rp=np.eye(3),esp=(0,0,0),cab=np.eye(3),mao={q:(np.array([(.285 if q=='l' else -.285),-.06,.80]),np.array([.0,-.16,-1]),np.array([-1.,0,0]) if q=='l' else np.array([1.,0,0]),np.array([.35 if q=='l' else -.35,1,0.]),MAO['solta']) for q in'lr'},pe={q:(np.array([.11 if q=='l' else -.11,HD[BI['foot_l']][1],ANK]),rot([0,0,1],.12 if q=='l' else -.12),0,FW0) for q in'lr'})
if __name__=='__main__':
    P,T,F,FT,W,de=C.clo('clothes/male_casualsuit06');V=C.cv(P);n=len(V)
    e=np.array([(f[i],f[(i+1)%len(f)]) for f in F for i in range(len(f))]);nc,lab=connected_components(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)),False);z=[(V[lab==k][:,2].min(),V[lab==k][:,2].max(),(lab==k).sum()) for k in range(nc)];print('partes',[(k,round(a,2),round(b,2),c) for k,(a,b,c) in enumerate(z)])
    ks=[k for k in range(nc) if z[k][1]>1.15];sel=np.isin(lab,ks);Fc=[(f,t) for f,t in zip(F,FT) if sel[f[0]]];use=sorted({v for f,_ in Fc for v in f});mp={v:i for i,v in enumerate(use)};print('camisa',len(use),len(Fc))
    # subdivide 2x (simples+suave) guardando pesos e uv
    me=bpy.data.meshes.new('camisa');me.from_pydata(V[use].tolist(),[],[[mp[v] for v in f] for f,_ in Fc]);uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',np.array([T[t] for _,f in Fc for t in f],np.float32).ravel());o=bpy.data.objects.new('camisa',me);bpy.context.scene.collection.objects.link(o)
    for j,b in enumerate(C.names):
        w=W[use][:,j];ix=np.nonzero(w>.002)[0]
        if len(ix):
            g=o.vertex_groups.new(name=b)
            for i in ix: g.add([int(i)],float(w[i]),'REPLACE')
    m=o.modifiers.new('s','SUBSURF');m.levels=2;bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.modifier_apply(modifier='s');me=o.data;nv=len(me.vertices);X=np.zeros(nv*3);me.vertices.foreach_get('co',X);X=X.reshape(-1,3);gn=[C.bi[g.name] for g in o.vertex_groups];WW=np.zeros((nv,NB))
    for i,v in enumerate(me.vertices):
        for g in v.groups: WW[i,gn[g.group]]=g.weight
    WW/=WW.sum(1,keepdims=True)
    # corpo (colisor) e camisa na pose de descanso
    R,Pj=pose(st0());MB=np.concatenate([R,(Pj-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2);lbs=lambda V_,W_:(lambda Tm:np.einsum('nij,nj->ni',Tm[:,:,:3],V_)+Tm[:,:,3])(np.einsum('nb,bij->nij',W_,MB))
    bF=[f for f,g in zip(C.BF,C.BG) if g=='body'];ub=sorted({v for f in bF for v in f});mb={v:i for i,v in enumerate(ub)};B=lbs(C.cv(C.BV[ub]),C.BW[ub]);cm=bpy.data.meshes.new('corpo');cm.from_pydata(B.tolist(),[],[[mb[v] for v in f] for f in bF]);co=bpy.data.objects.new('corpo',cm);bpy.context.scene.collection.objects.link(co);sm=co.modifiers.new('s','SUBSURF');sm.levels=1;cl=co.modifiers.new('c','COLLISION');co.collision.thickness_outer=.004;co.collision.cloth_friction=8
    me.calc_loop_triangles();no=np.array([v.normal for v in me.vertices]);Y=lbs(X+no*.004,WW)
    # caimento: mais solta na barriga e na barra
    zc=np.clip((X[:,2]-.90)/.45,0,1);Y+=np.einsum('nb,bij,nj->ni',WW,R,no)*(.012*(1-zc))[:,None];me.vertices.foreach_set('co',Y.astype(np.float32).ravel());me.update()
    # prende gola e ombros de leve
    neck=np.linalg.norm((X-HD[BI['neck_01']])*[1,1,.8],axis=1);pin=np.clip((.135-neck)/.05,0,1);g=o.vertex_groups.new(name='PIN')
    for i in range(nv): g.add([i],float(pin[i]),'REPLACE')
    cmod=o.modifiers.new('t','CLOTH');s=cmod.settings;s.quality=5;s.mass=.22;s.tension_stiffness=45;s.compression_stiffness=25;s.shear_stiffness=15;s.bending_stiffness=float(sys.argv[2]);s.tension_damping=5;s.compression_damping=5;s.shear_damping=5;s.air_damping=1.5;s.vertex_group_mass='PIN';s.pin_stiffness=1;s.shrink_min=-.012;s.shrink_max=-.012
    c=cmod.collision_settings;c.collision_quality=2;c.distance_min=.003;c.use_self_collision=False;c.self_distance_min=.0025;sc=bpy.context.scene;N=int(sys.argv[1]);cmod.point_cache.frame_start=1;cmod.point_cache.frame_end=N;sc.frame_start=1;sc.frame_end=N
    import time;t=time.time()
    for f in range(1,N+1): sc.frame_set(f);print(f,round(time.time()-t,1),flush=True)
    dg=bpy.context.evaluated_depsgraph_get();ev=o.evaluated_get(dg).to_mesh();Z=np.zeros(nv*3);ev.vertices.foreach_get('co',Z);Z=Z.reshape(-1,3);print('sim',round(time.time()-t,1),'s desloc max',np.abs(Z-Y).max().round(3),'z',Z[:,2].min().round(3),Y[:,2].min().round(3))
    Tm=np.einsum('nb,bij->nij',WW,MB);Q=np.linalg.solve(Tm[:,:,:3],(Z-Tm[:,:,3])[:,:,None])[:,:,0]
    qf=np.array([list(p.vertices) for p in me.polygons]);lu=np.zeros(len(me.loops)*2);me.uv_layers[0].data.foreach_get('uv',lu);np.savez(sys.argv[3],rest=Q,posed=Z,W=WW,F=qf,UV=lu.reshape(-1,4,2),corpo=B,corpoF=np.array([[mb[v] for v in f] for f in bF]))

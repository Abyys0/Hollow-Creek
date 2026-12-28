# malhas finais do motorista (subdivididas) com pesos: out/homem.npz
import rend;rend.clean();import homem,numpy as np,bpy
O=homem.build();D={};dg=bpy.context.evaluated_depsgraph_get();M=np.load('out/masc.npy')
for n,o in O.items():
    e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();nl=len(me.loops);uv=np.zeros(nl*2,np.float32);me.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);vi=np.zeros(nl,np.int32);me.loops.foreach_get('vertex_index',vi);co=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3);no=np.array([v.normal for v in me.vertices],np.float32);T=np.array([t.loops for t in me.loop_triangles],np.int32)
    gn=[g.name for g in o.vertex_groups];W=np.zeros((len(co),len(homem.names)),np.float32)
    for i,v in enumerate(me.vertices):
        for g in v.groups: W[i,homem.bi[gn[g.group]]]=g.weight
    key=np.hstack([vi[:,None],np.round(uv*16384).astype(np.int32)]);_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);v=vi[ix];w=W[v];k=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,k,1);ww/=ww.sum(1,keepdims=True)+1e-9
    D[n+'_V']=co[v];D[n+'_N']=no[v];D[n+'_U']=uv[ix];D[n+'_F']=inv.reshape(-1)[T].astype(np.uint32);D[n+'_K']=k.astype(np.uint8);D[n+'_W']=ww.astype(np.float32);print(n,len(v),len(T))
D['names']=np.array(homem.names);D['par']=np.array(homem.par);D['head']=homem.head;D['tail']=homem.tail;np.savez_compressed('out/homem.npz',**D)
i=homem.bi;H=homem.head
for a,b in(('thigh_l','calf_l'),('calf_l','foot_l'),('foot_l','ball_l'),('upperarm_l','lowerarm_l'),('lowerarm_l','hand_l'),('hand_l','middle_01_l'),('pelvis','spine_01'),('neck_01','head')): print(a,np.round(H[i[a]],3),round(float(np.linalg.norm(H[i[a]]-H[i[b]])),3))

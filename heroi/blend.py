# personagem.blend: protagonista com esqueleto, materiais e as tres animacoes
from cena import *;import os,mathutils,glob
s=bpy.context.scene;s.render.fps=30;c=bpy.data.collections.new('PROTAGONISTA');s.collection.children.link(c);cl=bpy.data.collections.new('LUZ E CAMERA');s.collection.children.link(cl)
F=np.load('out/final.npz');hd,par,nm=HD,PAR,NM;tl=TL
ar=bpy.data.armatures.new('Esqueleto');ao=bpy.data.objects.new('Protagonista',ar);c.objects.link(ao);bpy.context.view_layer.objects.active=ao;ao.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
for i,n in enumerate(nm):
    b=ar.edit_bones.new(n);b.head=hd[i];t=tl[i] if np.linalg.norm(tl[i]-hd[i])>.005 else hd[i]+[0,0,.05];b.tail=t
    if par[i]>=0: b.parent=ar.edit_bones[nm[par[i]]]
bpy.ops.object.mode_set(mode='OBJECT');B0=np.array([np.array(ar.bones[n].matrix_local)[:3,:3] for n in nm]);ar.display_type='STICK'
NO=dict(camisa='Polo do uniforme',jeans='Calca jeans',tenis='Tenis',cadarco='Cadarcos',gola='Gola e carcela',botoes='Botoes',logo='Bordado',cracha='Cracha',cracha_b='Cracha (borda)',visor='Visor do relogio',relogio='Relogio',lanterna='Lanterna',refletor='Refletor da lanterna',cab='Cabeca e pescoco',mao='Bracos e maos',olho='Olhos',cil='Cilios',cabelo='Cabelo',sobr='Sobrancelhas')
for n,o in O.items():
    ob=cria(n,o);s.collection.objects.unlink(ob);c.objects.link(ob);ob.name=NO[n];ob.data.name=NO[n];ob.parent=ao;K,Wt=o['K'].astype(int),o['W']
    for b in np.unique(K[Wt>.003]):
        g=ob.vertex_groups.new(name=nm[b]);w=(Wt*(K==b)).sum(1)
        for i in np.nonzero(w>.003)[0]: g.add([int(i)],float(w[i]),'REPLACE')
    x=ob.modifiers.new('Esqueleto','ARMATURE');x.object=ao
Cc=np.load('out/ciclos.npz');ao.animation_data_create();ip=BI['pelvis']
for n,(no_,dur,rep) in dict(parado=('Parado',200,1),anda=('Andando',25.4,4),corre=('Correndo',17,5)).items():
    Q,P=Cc[n+'_Q'],Cc[n+'_P'];N=len(Q);ix=np.arange(N*rep+1)%N;fr=1+np.arange(N*rep+1)*dur/N;R=Ro.from_quat(Q.reshape(-1,4)).as_matrix().reshape(N,NB,3,3);ac=bpy.data.actions.new(no_);ac.use_fake_user=True;ao.animation_data.action=ac
    def curva(path,arr,grp):
        for i in range(arr.shape[1]): fc=ac.fcurve_ensure_for_datablock(ao,path,index=i);fc.keyframe_points.add(len(fr));fc.keyframe_points.foreach_set('co',np.stack([fr,arr[:,i]],1).astype(np.float32).ravel());fc.keyframe_points.foreach_set('interpolation',[1]*len(fr));fc.update()
    for j,b in enumerate(nm):
        ao.pose.bones[b].rotation_mode='QUATERNION';D=R[:,j] if par[j]<0 else np.einsum('fji,fjk->fik',R[:,par[j]],R[:,j]);L=np.einsum('ji,fjk,kl->fil',B0[j],D,B0[j]);q=Ro.from_matrix(L).as_quat()[:,[3,0,1,2]][ix].copy()
        for i in range(1,len(q)):
            if q[i]@q[i-1]<0: q[i]*=-1
        curva('pose.bones["%s"].rotation_quaternion'%b,q,b)
    P0=P-np.einsum('fij,j->fi',R[:,0],hd[ip]-hd[0]);curva('pose.bones["%s"].location'%nm[0],((P0-hd[0])@B0[0])[ix],nm[0])
ao.animation_data.action=bpy.data.actions['Parado']
if hasattr(ao.animation_data,'action_slot') and bpy.data.actions['Parado'].slots: ao.animation_data.action_slot=bpy.data.actions['Parado'].slots[0]
me=bpy.data.meshes.new('Chao');me.from_pydata([(-6,-6,-.016),(6,-6,-.016),(6,4,-.016),(-6,4,-.016)],[],[(0,1,2,3)]);m=rend.mat('Piso',col=(.05,.055,.055),rough=.32);me.materials.append(m);o=bpy.data.objects.new('Chao',me);cl.objects.link(o)
w=bpy.data.worlds.new('Noite');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.045,.065,.075,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
for no_,p,e,z,col in(('Fluorescente',(-1.6,-1.9,2.7),95,1.2,(.90,1.,.86)),('Letreiro vermelho',(2.4,.9,1.9),70,.8,(1,.16,.10)),('Preenchimento',(1.4,-2.8,1.3),14,1.6,(.62,.78,1.)),('Recorte frio',(-1.5,2.2,2.5),80,.8,(.55,.72,1.))):
    l=bpy.data.lights.new(no_,'AREA');l.energy=e;l.size=z;l.color=col;o=bpy.data.objects.new(no_,l);o.location=p;o.rotation_euler=(mathutils.Vector((0,0,1.25))-o.location).to_track_quat('-Z','Y').to_euler();cl.objects.link(o)
def cam(n,p,a,le): k=bpy.data.cameras.new(n);k.lens=le;o=bpy.data.objects.new(n,k);o.location=p;o.rotation_euler=(mathutils.Vector(a)-o.location).to_track_quat('-Z','Y').to_euler();cl.objects.link(o);return o
c1=cam('Camera corpo',(.85,-3.9,1.15),(0,0,.87),58);c2=cam('Camera rosto',(.30,-1.15,1.66),(0,-.03,1.56),70);s.camera=c1;s.frame_start=1;s.frame_end=200;s.frame_set(40)
s.render.engine='CYCLES';s.cycles.samples=64;s.cycles.use_denoising=True;s.cycles.transparent_max_bounces=24;s.view_settings.view_transform='AgX'
for im in bpy.data.images:
    if im.filepath: im.pack()
bpy.ops.wm.save_as_mainfile(filepath='/mnt/user-data/outputs/Posto 24h/personagem.blend',compress=True);print('BLEND',os.path.getsize('/mnt/user-data/outputs/Posto 24h/personagem.blend')/1e6)
s.render.resolution_x=700;s.render.resolution_y=900;s.cycles.samples=40;s.render.image_settings.file_format='PNG'
for k,o,f in(('b1',c1,40),('b2',c2,40)): s.camera=o;s.frame_set(f);s.render.filepath='/home/claude/heroi/out/%s.png'%k;bpy.ops.render.render(write_still=True)

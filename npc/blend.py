# cliente.blend: picape montada + motorista com esqueleto + animacao da visita
import sys;sys.path.insert(0,'/home/claude/npc/car');import numpy as np,bpy,math,mathutils,glob,os
import rend;rend.clean();import ver
from scipy.spatial.transform import Rotation as Ro
A=np.load('out/anim.npz');H=np.load('out/homem_final.npz');s=bpy.context.scene;s.render.fps=30;ST=3
for d in('PICAPE COLTER','MOTORISTA','CHAO E LUZ'): c=bpy.data.collections.new(d);s.collection.children.link(c)
C=bpy.data.collections;O=ver.monta('out/carro.npz')
def vazio(n,p=(0,0,0),pai=None): e=bpy.data.objects.new(n,None);e.location=p;e.empty_display_size=.2;C['PICAPE COLTER'].objects.link(e);e.parent=pai;return e
chao=vazio('Picape (chao)');corpo=vazio('Carroceria (suspensao)',pai=chao);PV=dict(porta=(.925,.900,0),tampa=(-.712,.972,0),volante=(.455,.36,1.035));G={k:vazio('Eixo '+k,p,corpo) for k,p in PV.items()};RO=[]
for i,(x,y) in enumerate(((1.46,.8),(1.46,-.8),(-1.53,.8),(-1.53,-.8))): e=vazio('Roda %s %s'%('dianteira' if i<2 else 'traseira','esq' if y>0 else 'dir'),(x,y,.372),chao);e.rotation_mode='ZYX';RO.append(e)
for o in list(s.collection.objects):
    s.collection.objects.unlink(o);C['PICAPE COLTER'].objects.link(o);g=o.name.split('|')[0]
    if g=='roda': i=int(o.name.split('|')[1][-1:]) if o.name[-1].isdigit() else 0;o.parent=RO[i];o.location=(0,0,0)
    elif g in G: o.parent=G[g];o.location=tuple(-v for v in PV[g])
    else: o.parent=corpo
# armadura
nm=[str(x) for x in H['names']];hd,tl,par=H['head'],H['tail'],H['par'];ar=bpy.data.armatures.new('Esqueleto');ao=bpy.data.objects.new('Motorista',ar);C['MOTORISTA'].objects.link(ao);bpy.context.view_layer.objects.active=ao;bpy.ops.object.mode_set(mode='EDIT')
for i,n in enumerate(nm):
    b=ar.edit_bones.new(n);b.head=hd[i];t=tl[i] if np.linalg.norm(tl[i]-hd[i])>.005 else hd[i]+[0,0,.05];b.tail=t
    if par[i]>=0: b.parent=ar.edit_bones[nm[par[i]]]
bpy.ops.object.mode_set(mode='OBJECT');B0=np.array([np.array(ar.bones[n].matrix_local)[:3,:3] for n in nm])
g=lambda p:glob.glob('/home/claude/npc/mh/'+p)[0];P=lambda n:'/home/claude/npc/out/'+n
MT=dict(pele=rend.mat('Pele',P('pele.png'),rough=.5),roupa=rend.mat('Roupa',P('roupa.png'),rough=.85,nrm=g('clothes/male_casualsuit05/*normal.png')),bone=rend.mat('Bone',P('bone.png'),rough=.9),bota=rend.mat('Bota',P('bota.png'),rough=.6),olho=rend.mat('Olho',g('eyes/materials/grey_eye.png'),rough=.08,alpha=True),sobranc=rend.mat('Sobrancelha',g('eyebrows/eyebrow009/*.png'),alpha=True),cilio=rend.mat('Cilio',g('eyelashes/eyelashes01/*.png'),alpha=True))
for p,m in MT.items():
    V,F,U,K,Wt=[H[p+'_'+q] for q in'VFUKW'];me=bpy.data.meshes.new(p);me.from_pydata(V.tolist(),[],F.tolist());uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',U[F.ravel()].astype(np.float32).ravel());me.polygons.foreach_set('use_smooth',[True]*len(F));me.normals_split_custom_set_from_vertices(H[p+'_N'].tolist());me.materials.append(m);o=bpy.data.objects.new('Motorista - '+p,me);C['MOTORISTA'].objects.link(o);o.parent=ao;gr={}
    for i in range(len(V)):
        for k,w in zip(K[i],Wt[i]):
            if w>.003:
                n=nm[k]
                if n not in gr: gr[n]=o.vertex_groups.new(name=n)
                gr[n].add([i],float(w),'REPLACE')
    x=o.modifiers.new('Esqueleto','ARMATURE');x.object=ao
# animacao
fr=np.arange(0,len(A['P']),ST)
def curva(ob,path,arr,grupo=None):
    if not ob.animation_data: ob.animation_data_create()
    if not ob.animation_data.action: ob.animation_data.action=bpy.data.actions.new(ob.name)
    ac=ob.animation_data.action
    for i in range(arr.shape[1]):
        fc=ac.fcurve_ensure_for_datablock(ob,path,index=i);fc.keyframe_points.add(len(fr));fc.keyframe_points.foreach_set('co',np.stack([fr+1,arr[:,i]],1).astype(np.float32).ravel());fc.keyframe_points.foreach_set('interpolation',[1]*len(fr));fc.update()
h=A['h'][fr];ba=np.stack([A['BX'][fr],A['BY'][fr],0*h],1);curva(chao,'location',ba);curva(chao,'rotation_euler',np.stack([0*h,0*h,h],1))
Rz=Ro.from_euler('z',h[:,None]);Rb=Ro.from_quat(A['TQ'][fr]);Rl=Rz.inv()*Rb;corpo.rotation_mode='QUATERNION';q=Rl.as_quat()[:,[3,0,1,2]];curva(corpo,'rotation_quaternion',q);curva(corpo,'location',Rz.inv().apply(A['TR'][fr]-ba))
z=0*h;curva(G['porta'],'rotation_euler',np.stack([z,z,-np.radians(A['porta'][fr])],1));curva(G['tampa'],'rotation_euler',np.stack([z,z,-np.radians(A['tampa'][fr])],1));ax=np.array([.86,0,-.5]);ax/=np.linalg.norm(ax);G['volante'].rotation_mode='QUATERNION';curva(G['volante'],'rotation_quaternion',Ro.from_rotvec(-A['vol'][fr][:,None]*ax).as_quat()[:,[3,0,1,2]])
for i,e in enumerate(RO): curva(e,'rotation_euler',np.stack([z,A['dist'][fr]/.3725,A['ester'][fr] if i<2 else z],1))
R=Ro.from_quat(A['R'][fr].reshape(-1,4)).as_matrix().reshape(len(fr),len(nm),3,3);ip=nm.index('pelvis')
for j,n in enumerate(nm):
    ao.pose.bones[n].rotation_mode='QUATERNION';D=R[:,j] if par[j]<0 else np.einsum('fji,fjk->fik',R[:,par[j]],R[:,j]);L=np.einsum('ji,fjk,kl->fil',B0[j],D,B0[j]);q=Ro.from_matrix(L).as_quat()[:,[3,0,1,2]]
    for i in range(1,len(q)):
        if q[i]@q[i-1]<0: q[i]*=-1
    curva(ao,'pose.bones["%s"].rotation_quaternion'%n,q)
P0=A['P'][fr]-np.einsum('fij,j->fi',R[:,0],hd[ip]-hd[0]);curva(ao,'pose.bones["%s"].location'%nm[0],(P0-hd[0])@B0[0])
# chao, luz e camera
me=bpy.data.meshes.new('Chao');me.from_pydata([(-60,-60,0),(60,-60,0),(60,20,0),(-60,20,0)],[],[(0,1,2,3)]);me.materials.append(rend.mat('Asfalto',col=(.05,.05,.055),rough=.35));o=bpy.data.objects.new('Chao',me);C['CHAO E LUZ'].objects.link(o)
for x,y,e in((8,-10,500),(-8,-10,500),(0,-14.3,400)): l=bpy.data.lights.new('Luminaria','AREA');l.energy=e;l.size=.6;l.color=(.85,1,.9);o=bpy.data.objects.new('Luminaria',l);o.location=(x,y,5);C['CHAO E LUZ'].objects.link(o)
w=bpy.data.worlds.new('Noite');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.07,.10,1)
c=bpy.data.cameras.new('Camera');c.lens=28;o=bpy.data.objects.new('Camera',c);o.location=(3.2,-14.2,2.3);o.rotation_euler=(mathutils.Vector((8.2,-9.6,1.0))-o.location).to_track_quat('-Z','Y').to_euler();C['CHAO E LUZ'].objects.link(o);s.camera=o
s.frame_start=1;s.frame_end=int(fr[-1]);s.render.engine='CYCLES';s.cycles.samples=32;TS=float(A['TS'])
for t,n in((0,'chega na estrada'),(TS,'para na bomba'),(TS+2.2,'desliga'),(TS+3.7,'abre a porta'),(TS+12.7,'abre a tampa'),(TS+18,'pega o bico'),(TS+22.7,'abastece'),(TS+37.3,'tira o bico'),(TS+50.3,'paga'),(TS+58.7,'entra'),(TS+66.3,'liga'),(TS+70,'vai embora')): s.timeline_markers.new(n,frame=int(t*30)+1)
s.frame_set(int((TS+29)*30))
for im in bpy.data.images:
    if im.filepath: im.pack()
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/npc/out/cliente.blend',compress=True);print('BLEND',os.path.getsize('out/cliente.blend')/1e6)
s.render.resolution_x=900;s.render.resolution_y=500;s.render.filepath='/home/claude/npc/out/bl.png';s.render.image_settings.file_format='PNG';s.cycles.use_denoising=True;bpy.ops.render.render(write_still=True)

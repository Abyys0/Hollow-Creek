# monta o personagem no blender com materiais (previa e arquivo final)
import sys,rend;rend.clean();import bpy,numpy as np,pickle
from esq import *
d=pickle.load(open('out/m0.pkl','rb'));O=d['O'];H_,S_=pickle.load(open('out/cab.pkl','rb'));A='/home/claude/npc/mh/'
def no(m,img,sock,nc=False,uvs=None):
    N=m.node_tree.nodes;t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img,check_existing=True)
    if nc: t.image.colorspace_settings.name='Non-Color'
    return t
def mat(n,img=None,col=(.8,.8,.8),rough=.6,nrm=None,til=1,alpha=False,metal=0,spec=.5,forca=1.,sss=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec;vc=N.new('ShaderNodeVertexColor');vc.layer_name='cor'
    if img:
        t=no(m,img,0);L.new(t.outputs[0],b.inputs['Base Color'])
        if alpha: L.new(t.outputs[1],b.inputs['Alpha'])
    else: L.new(vc.outputs[0],b.inputs['Base Color'])
    if nrm:
        t=no(m,nrm,0,True);uv=N.new('ShaderNodeUVMap');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(til if hasattr(til,'__len__') else (til,til,til));L.new(uv.outputs[0],mp.inputs[0]);L.new(mp.outputs[0],t.inputs[0]);k=N.new('ShaderNodeNormalMap');k.inputs['Strength'].default_value=forca;L.new(t.outputs[0],k.inputs['Color']);L.new(k.outputs[0],b.inputs['Normal'])
    if sss: b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(1,.35,.2);b.inputs['Subsurface Scale'].default_value=.0045
    return m
def mcab():
    m=bpy.data.materials.new('cabelo');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];t=no(m,'/home/claude/heroi/out/h_fios.png',0,True);r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.010,.0055,.0032,1);r.color_ramp.elements[1].color=(.085,.044,.022,1);s=N.new('ShaderNodeSeparateColor');L.new(t.outputs[0],s.inputs[0]);vc=N.new('ShaderNodeVertexColor');vc.layer_name='cor';s2=N.new('ShaderNodeSeparateColor');L.new(vc.outputs[0],s2.inputs[0]);mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';L.new(s.outputs[0],mu.inputs[0]);L.new(s2.outputs[1],mu.inputs[1]);L.new(mu.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color']);L.new(t.outputs[1],b.inputs['Alpha']);b.inputs['Roughness'].default_value=.42;b.inputs['Anisotropic'].default_value=.7;return m
o_='/home/claude/heroi/out/';uc=np.load('out/uvcam.npy');uj=np.load('out/uvjea.npy')
MT=dict(cab=mat('pele',o_+'h_pele.png',rough=.47,nrm=o_+'h_poros.png',til=16,forca=.45,sss=.18),camisa=mat('polo',o_+'h_camisa.png',rough=.88,nrm=o_+'h_pique.png',til=(30,14,1),forca=.35,spec=.25),jeans=mat('jeans',o_+'h_jeans.png',rough=.9,nrm=o_+'h_jeansn.png',spec=.2),tenis=mat('tenis',o_+'h_tenis.png',rough=.6),gola=mat('acess',o_+'h_acess.png',rough=.7,alpha=True,spec=.3),botoes=mat('cor',rough=.35),lanterna=mat('aluminio',rough=.38,metal=.6),refletor=mat('refletor',rough=.1,metal=1),olho=mat('olho',o_+'h_olho.png',rough=.08,alpha=True),cil=mat('cilio',__import__('glob').glob(A+'eyelashes/eyelashes01/*.png')[0],rough=.7,alpha=True),cabelo=mcab())
MT.update(mao=MT['cab'],logo=MT['gola'],cracha=MT['gola'],cracha_b=MT['gola'],visor=MT['gola'],relogio=MT['botoes'],cadarco=MT['botoes'],sobr=MT['cabelo'])
def cabeca(o): n=len(o['V']);K=np.zeros((n,4),np.uint8);K[:,0]=BI['head'];W=np.zeros((n,4),np.float32);W[:,0]=1;o['K']=K;o['W']=W;return o
O.pop('sob',0);O['cabelo']=cabeca(H_);O['sobr']=cabeca(S_)
def posar(o,MB): T=(MB[o['K']]*o['W'][:,:,None,None]).sum(1);return np.einsum('nij,nj->ni',T[:,:,:3],o['V'])+T[:,:,3],un(np.einsum('nij,nj->ni',T[:,:,:3],o['N']))
def cria(n,o,V=None,N_=None):
    V=o['V'] if V is None else V;N_=o['N'] if N_ is None else N_;F=o['F'].astype(int);me=bpy.data.meshes.new(n);me.from_pydata(V.tolist(),[],F.tolist());uv=me.uv_layers.new(name='uv');U=o['U'].copy()
    if n=='camisa': U=(U-uc[:2])/uc[2:]
    if n=='jeans': U=(U-uj[:2])/uj[2:]
    uv.data.foreach_set('uv',U[F.ravel()].astype(np.float32).ravel());ca=me.color_attributes.new('cor','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.hstack([o['C'],np.ones((len(V),1))]).astype(np.float32).ravel());me.polygons.foreach_set('use_smooth',[True]*len(F));me.normals_split_custom_set_from_vertices(un(N_).tolist());me.materials.append(MT[n]);ob=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(ob);return ob
if __name__=='__main__':
    import camisa_pose as cp

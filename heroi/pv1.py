import sys;from cena import *
from pose0 import st0
from mathutils import Vector
R,P=pose(st0());MB=np.concatenate([R,(P-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2)
for n,o in O.items(): cria(n,o,*posar(o,MB))
import rend;v=sys.argv[1];spp=int(sys.argv[2])
rend.scene((700,800),spp);bpy.context.scene.cycles.transparent_max_bounces=24
VS=dict(rosto=((.16,-.92,1.66),(0,-.05,1.60),75),perfil=((-.75,-.60,1.68),(0,-.05,1.61),70),cima=((.35,-.62,2.05),(0,-.06,1.66),65),tras=((.4,.95,1.72),(0,-.05,1.60),65),busto=((.35,-1.35,1.5),(0,0,1.38),62),corpo=((1.0,-3.6,1.2),(0,0,.88),88),mao=((-.75,-.75,.95),(-.28,-.08,.86),80),pe=((.75,-1.0,.55),(0,-.08,.06),70),pe2=((.50,-.62,.42),(.13,-.10,.05),75),mao2=((.95,-.5,1.0),(.30,-.08,.92),75))
for k in v.split(','): rend.shot('out/pv_%s.png'%k,*VS[k])
from PIL import Image
I=[Image.open('out/pv_%s.png'%k).convert('RGB') for k in v.split(',')];S=Image.new('RGB',(700*len(I),800));[S.paste(i,(700*j,0)) for j,i in enumerate(I)];S.save('/home/claude/pv.jpg',quality=92)

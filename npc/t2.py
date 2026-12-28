import numpy as np
from esq import *
from ver_ras import *
#print('polo cotovelo',ELB0,'palma',PN,'F0',F0,'ANK',ANK,'BALL',BALL,LAR,LAF)
def st0(**k):
    s=dict(pel=np.array([0,0,1.0]),Rp=np.eye(3),esp=(0,0,0),cab=np.eye(3),mao={q:(np.array([(.30 if q=='l' else -.30),-.03,.86]),np.array([.0,-.12,-1]),np.array([-1.,0,0]) if q=='l' else np.array([1.,0,0]),np.array([.3 if q=='l' else -.3,1,0.]),MAO['solta']) for q in'lr'},pe={q:(np.array([.11 if q=='l' else -.11,0,ANK]),rot([0,0,1],.12 if q=='l' else -.12),0,FW0) for q in'lr'});s.update(k);return s
CO=dict(pele=(.75,.5,.4),roupa=(.35,.28,.2),bone=(.3,.35,.3),bota=(.2,.12,.08),olho=(1,1,1))
def des(st,M,W=420,H_=560,t=None):
    I=Img(W,H_,M)
    for p,V,F in pele(*pose(st)): I.tri(V[F],CO[p])
    return I.pil(t)
if __name__=='__main__':
    A=[];a=st0();b=st0();b['mao']=dict(a['mao']);b['mao']['r']=(np.array([-.25,-.55,1.3]),np.array([0,-1.,0]),np.array([1.,0,0]),np.array([-.6,.2,-1.]),MAO['punho']);b['mao']['l']=(np.array([.15,-.40,1.15]),np.array([0,-1.,.1]),np.array([0,0,-1.]),np.array([.8,.2,-.6]),MAO['aponta']);b['pel']=np.array([0,.05,.82]);b['esp']=(-.4,.3,0);b['esp']=(.35,.3,0)
    for s in(a,b): A+=[des(s,cam((.0,-3,1.2),(0,0,.95),38,560)),des(s,cam((2.6,-1.2,1.4),(0,0,.95),38,560)),des(s,cam((-.9,-1.2,1.5),(-.2,-.3,1.15),38,560)),des(s,cam((.3,2.8,1.5),(0,0,.95),38,560))]
    S=Image.new('RGB',(420*4,560*2));[S.paste(i,(k%4*420,k//4*560)) for k,i in enumerate(A)];S.save('out/p.jpg')

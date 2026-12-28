# sombra propria do corpo em pose natural + piscar + camadas de barba/cabelo -> out/homem_final.npz
import numpy as np,embreex.rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from esq import *
from t2 import st0
D0=np.load('out/homem.npz');M=np.load('out/masc.npy');R,P=pose(st0());PA=('pele','roupa','bone','bota','olho');S=pele(R,P,PA);T=np.concatenate([V[F] for _,V,F in S if _!='olho']).astype(np.float32);sc=rs.EmbreeScene();TriangleMesh(sc,T)
n=96;i=np.arange(n)+.5;ph=i*np.pi*(3-5**.5);r=np.sqrt(i/n);Hm=np.stack([r*np.cos(ph),r*np.sin(ph),np.sqrt(1-i/n)],1);O={}
def ao(P_,N):
    a=np.where(np.abs(N[:,2:3])<.9,[[0,0,1.]],[[1.,0,0]]);t=un(np.cross(a,N));b=np.cross(N,t);o=np.zeros(len(P_))
    for h in Hm:
        d=(t*h[0]+b*h[1]+N*h[2]).astype(np.float32);x=sc.run((P_+N*.003).astype(np.float32),d,dists=np.full(len(P_),1.2,np.float32),query='DISTANCE');o+=np.where(x<1.19,.10+.5*np.clip(x/1.2,0,1),1.)
    return o/n
MB=np.concatenate([R,(P-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2)
for p,V,F in S:
    K,Wt=D0[p+'_K'],D0[p+'_W'];Tm=(MB[K]*Wt[:,:,None,None]).sum(1);N=un(np.einsum('nij,nj->ni',Tm[:,:,:3],D0[p+'_N']));a=ao(V,N) if p!='olho' else np.full(len(V),.8)
    for q in('V','N','U','F','K','W'): O[p+'_'+q]=D0[p+'_'+q]
    O[p+'_A']=a.astype(np.float32)
for p in('sobranc','cilio'):
    for q in('V','N','U','F','K','W'): O[p+'_'+q]=D0[p+'_'+q]
    O[p+'_A']=np.full(len(D0[p+'_V']),.75,np.float32)
# piscar: deslocamento das palpebras
import homem
d=np.zeros_like(homem.BV)
for s in('left','right'):
    for l in open('ext/makehuman/makehuman/data/targets/expression/units/caucasian/eye-%s-closure.target'%s):
        q=l.split()
        if len(q)==4 and q[0][0]!='#': d[int(q[0])]+=[float(x) for x in q[1:]]
use=sorted({v for f in homem.PARTS['pele'][2] for v in f});B=homem.cv(homem.BV[use]);dd=np.stack([d[use][:,0],-d[use][:,2],d[use][:,1]],1)*homem.S
from scipy.spatial import cKDTree
dist,ix=cKDTree(B).query(O['pele_V']);assert dist.max()<2e-4,dist.max();O['pele_B']=dd[ix].astype(np.float32);print('piscar verts',(np.abs(O['pele_B']).sum(1)>1e-5).sum(),'max mm',np.abs(O['pele_B']).max()*1000)
b2,i2=cKDTree(B).query(homem.cv(homem.PARTS['cilio'][0])[sorted({v for f in homem.PARTS['cilio'][2] for v in f})]);_,i3=cKDTree(B).query(O['cilio_V']);O['cilio_B']=dd[i3].astype(np.float32)
# camadas de fio
U=O['pele_U'];px=np.clip((U*2048).astype(int),0,2047);m=M[2047-px[:,1],px[:,0]];ba,ca=m[:,0],m[:,1];V,N,F=O['pele_V'],O['pele_N'],O['pele_F'];mm=np.maximum(ba,ca*.9)
ff=F[(mm[F]>.06).any(1)];us,inv=np.unique(ff,return_inverse=True);inv=inv.reshape(-1,3);NL=9;L={k:[] for k in'VNUKWABF'};o=0
for k in range(1,NL+1):
    h=k/NL;len_=np.where(ba[us]>ca[us],.0085,.0060)*np.clip(mm[us]*1.5,0,1);dr=N[us]*(1-.45*h)+np.array([0,.0,-1.])*.62*h;L['V'].append(V[us]+un(dr)*(len_*h)[:,None]);L['N'].append(un(N[us]*.8+np.array([0,0,.30])));L['U'].append(U[us]);L['K'].append(O['pele_K'][us]);L['W'].append(O['pele_W'][us]);L['A'].append(O['pele_A'][us]*(.72+.28*h));L['B'].append(np.stack([np.full(len(us),h),mm[us],(ca[us]>ba[us]).astype(float)],1));L['F'].append(inv+o);o+=len(us)
for k in L: O['fios_'+k]=np.concatenate(L[k]).astype(np.uint32 if k=='F' else np.uint8 if k=='K' else np.float32)
for k in('names','par','head','tail'): O[k]=D0[k]
np.savez_compressed('out/homem_final.npz',**O);print({p:(len(O[p+'_V']),len(O[p+'_F'])) for p in(*PA,'sobranc','cilio','fios')})

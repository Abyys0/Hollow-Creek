# junta vertices, calcula visibilidade do ceu por raios (embree) e grava compacto
import numpy as np,json,embreex.rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
XF,XT,RP=1.46,-1.53,.372
D=np.load('/home/claude/npc/out/carro.npz');G=[];ig={'vidro','vidrop','farol'}
for k in D.files:
    g,m=k.split('|')
    if m in ig: continue
    P=D[k][:,:3]
    if g=='roda':
        for x,s in((XF,1),(XF,-1),(XT,1),(XT,-1)): G.append(P*np.array([s,s,1])+[x,s*.8,RP])
    else: G.append(P)
T=np.concatenate(G).reshape(-1,3,3).astype(np.float32);sc=rs.EmbreeScene();TriangleMesh(sc,T)
fl=np.float32([[[-9,-9,0],[9,-9,0],[9,9,0]],[[-9,-9,0],[9,9,0],[-9,9,0]]]);TriangleMesh(sc,fl)
n=80;i=np.arange(n)+.5;ph=i*np.pi*(3-5**.5);r=np.sqrt(i/n);H=np.stack([r*np.cos(ph),r*np.sin(ph),np.sqrt(1-i/n)],1)
def ao(P,N):
    a=np.where(np.abs(N[:,2:3])<.9,[[0,0,1.]],[[1.,0,0]]);t=np.cross(a,N);t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9;b=np.cross(N,t);o=np.zeros(len(P))
    for h in H:
        d=(t*h[0]+b*h[1]+N*h[2]).astype(np.float32);x=sc.run((P+N*.004).astype(np.float32),d,dists=np.full(len(P),6.,np.float32),query='DISTANCE');hit=x<5.9;up=.5+.5*d[:,2];o+=np.where(hit,.13*np.clip(x/1.2,0,1),.30+.70*up)
    return o/n/.62
O={};nv=0
for k in D.files:
    g,m=k.split('|');A=D[k];q=np.round(np.hstack([A[:,:3]*2e4,A[:,3:6]*60,A[:,6:8]*(2000 if m in('carro','painelE','espelho') else 0),A[:,8:11]*200])).astype(np.int32);_,ix,inv=np.unique(q,axis=0,return_index=True,return_inverse=True);V=A[ix][:,:11].copy()
    P=V[:,:3].copy();N=V[:,3:6]
    if g=='roda': P=P+[XF,.8,RP]
    o=ao(P,N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9));O[k+'|V']=np.hstack([V,np.clip(o,0,1)[:,None]]).astype(np.float32);O[k+'|I']=inv.reshape(-1).astype(np.uint32);nv+=len(V)
np.savez_compressed('/home/claude/npc/out/carro_ao.npz',**O);print('vertices',nv)

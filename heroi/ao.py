# sombra propria (embree), piscar, juncao por material -> out/final.npz
import numpy as np,pickle,embreex.rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from esq import *;from pose0 import st0;import corpo as C;from scipy.spatial import cKDTree
d=pickle.load(open('out/m0.pkl','rb'));O=d['O'];H_,S_=pickle.load(open('out/cab.pkl','rb'));O.pop('sob')
for o in(H_,S_): n=len(o['V']);o['K']=np.zeros((n,4),np.uint8);o['K'][:,0]=BI['head'];o['W']=np.zeros((n,4),np.float32);o['W'][:,0]=1
st=st0();ph=HD[BI['pelvis']]
for q in'lr': g=1 if q=='l' else -1;st['mao'][q]=(np.array([g*.285,-.06,.82]),un(np.array([0,-.16,-1.])),np.array([-g,0,0.]),np.array([g*.35,1,0.]),MAO['solta'])
R,P=pose(st);MB=np.concatenate([R,(P-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2)
def ps(o): T=(MB[o['K'].astype(int)]*o['W'][:,:,None,None]).sum(1);return np.einsum('nij,nj->ni',T[:,:,:3],o['V'])+T[:,:,3],un(np.einsum('nij,nj->ni',T[:,:,:3],o['N']))
oc=('jeans','camisa','gola','cab','mao','tenis');X={k:ps(o) for k,o in O.items()};T=np.concatenate([X[k][0][O[k]['F'].astype(int)] for k in oc]+[np.array([[[-3,-3,0],[3,-3,0],[3,3,0]],[[-3,-3,0],[3,3,0],[-3,3,0]]],float)]).astype(np.float32);sc=rs.EmbreeScene();TriangleMesh(sc,T)
n=128;i=np.arange(n)+.5;ph_=i*np.pi*(3-5**.5);r=np.sqrt(i/n);Hm=np.stack([r*np.cos(ph_),r*np.sin(ph_),np.sqrt(1-i/n)],1)
def ao(P_,N):
    a=np.where(np.abs(N[:,2:3])<.9,[[0,0,1.]],[[1.,0,0]]);t=un(np.cross(a,N));b=np.cross(N,t);o=np.zeros(len(P_))
    for h in Hm: q=(t*h[0]+b*h[1]+N*h[2]).astype(np.float32);x=sc.run((P_+N*.0025).astype(np.float32),q,dists=np.full(len(P_),.8,np.float32),query='DISTANCE');o+=np.where(x<.79,.12+.45*np.clip(x/.8,0,1),1.)
    return o/n
for k,o in O.items(): v,N=X[k];o['A']=ao(v,N) if k!='olho' else .95-.40*np.clip((o['V'][:,2]-1.6385)/.0065,0,1)
hv=cKDTree(H_['V']);dd=hv.query_ball_point(O['cab']['V'],.012,return_length=True);O['cab']['A']*=1-.45*np.clip(dd/60.,0,1)
H_['A']=H_['C'][:,1];S_['A']=np.full(len(S_['V']),.9)
# piscar
dv=np.zeros_like(C.BV)
for s in('left','right'):
    for l in open('/home/claude/npc/ext/makehuman/makehuman/data/targets/expression/units/caucasian/eye-%s-closure.target'%s):
        q=l.split()
        if len(q)==4 and q[0][0]!='#': dv[int(q[0])]+=[float(x) for x in q[1:]]
use=sorted({v for f,g in zip(C.BF,C.BG) if g=='body' for v in f});B=C.cv(C.BV[use]);D_=np.stack([dv[use][:,0],-dv[use][:,2],dv[use][:,1]],1)*C.S;t=cKDTree(B)
def pisca(V,k=4): q,ix=t.query(V,k=k);w=1/(q**2+1e-9);w/=w.sum(1,keepdims=True);return (D_[ix]*w[:,:,None]).sum(1)
for k,o in O.items(): o['B']=np.zeros_like(o['V'])
O['cab']['B']=pisca(O['cab']['V']);O['cil']['B']=pisca(O['cil']['V'],2);print('piscar mm',np.abs(O['cab']['B']).max()*1000)
H_['B']=H_['T'];S_['B']=S_['T'];O['cabelo']=H_;O['sobr']=S_
# uv recortado
uc=np.load('out/uvcam.npy');uj=np.load('out/uvjea.npy');O['camisa']['U']=(O['camisa']['U']-uc[:2])/uc[2:];O['jeans']['U']=(O['jeans']['U']-uj[:2])/uj[2:];O['camisa']['C']=np.ones_like(O['camisa']['C'])
def corta(o,m):
    F=o['F'].astype(int);F=F[m[F].all(1)] if m.dtype==bool else F;u,iv=np.unique(F,return_inverse=True);return {k:(iv.reshape(-1,3) if k=='F' else o[k][u]) for k in('V','N','U','F','K','W','C','A','B')}
def junta(L):
    r={k:[] for k in('V','N','U','F','K','W','C','A','B')};o=0
    for q in L:
        for k in r: r[k].append(q[k]+o if k=='F' else q[k])
        o+=len(q['V'])
    return {k:np.concatenate(v) for k,v in r.items()}
c=O['cab'];z=c['V'][:,2];zf=z[c['F'].astype(int)].max(1);F=c['F'].astype(int)
def porF(o,F): u,iv=np.unique(F,return_inverse=True);return {k:(iv.reshape(-1,3) if k=='F' else o[k][u]) for k in('V','N','U','F','K','W','C','A','B')}
E=dict(camisa=O['camisa'],jeans=O['jeans'],tenis=O['tenis'],mao=junta([O['mao'],porF(c,F[zf<=1.47])]),acess=junta([O[k] for k in('gola','logo','cracha','cracha_b','visor')]),cor=junta([O['botoes'],O['relogio'],O['cadarco']]),lanterna=O['lanterna'],refletor=O['refletor'],cab=porF(c,F[zf>1.47]),olho=O['olho'],cil=O['cil'],cabelo=O['cabelo'],sobr=O['sobr'])
S={}
for k,o in E.items():
    for q in('V','N','U','F','K','W','C','A','B'): S[k+'|'+q]=np.asarray(o[q]).astype(np.uint32 if q=='F' else np.uint8 if q=='K' else np.float32)
np.savez_compressed('out/final.npz',**S,par=np.array(PAR),head=HD,names=np.array(NM),lc=d['LANT']['c'],ld=d['LANT']['dir'],lp=d['LANT']['pn']);print({k:(len(o['V']),len(o['F'])) for k,o in E.items()},'tri',sum(len(o['F']) for o in E.values()))

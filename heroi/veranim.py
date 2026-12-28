import pickle,numpy as np,sys;from esq import *;from ver import *
d=pickle.load(open('out/m0.pkl','rb'));O=d['O'];H_,S_=pickle.load(open('out/cab.pkl','rb'));C_=np.load('out/ciclos.npz')
CB=dict(jeans=(.12,.2,.35),camisa=(.36,.05,.07),gola=(.45,.1,.1),logo=(.8,.7,.4),cracha=(.9,.9,.9),tenis=(.7,.7,.7),cab=(.75,.5,.4),mao=(.75,.5,.4),lanterna=(.1,.1,.1),relogio=(.1,.1,.1),refletor=(.9,.9,.8),cabelo=(.08,.05,.03))
for o in(H_,): n=len(o['V']);o['K']=np.full((n,4),BI['head']);o['W']=np.tile([1.,0,0,0],(n,1))
O['cabelo']=H_
def fk(Q,pel):
    R=Ro.from_quat(Q).as_matrix();P=np.zeros((NB,3));ip=BI['pelvis'];P[ip]=pel
    for j in range(NB):
        if j==ip: continue
        p=PAR[j];P[j]=(P[ip]+R[j]@(HD[j]-HD[ip])) if p<0 else P[p]+R[p]@(HD[j]-HD[p])
    return R,P
def quadro(R,P):
    MB=np.concatenate([R,(P-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2);ms=[]
    for n,c in CB.items(): o=O[n];T=(MB[o['K'].astype(int)]*o['W'][:,:,None,None]).sum(1);ms.append((np.einsum('nij,nj->ni',T[:,:,:3],o['V'])+T[:,:,3],o['F'].astype(int),c))
    return ms
if __name__=='__main__':
    L=[]
    for n,k in(('parado',2),('anda',6),('corre',6)):
        Q,P=C_[n+'_Q'],C_[n+'_P']
        for f in range(0,len(Q),len(Q)//k)[:k]:
            ms=quadro(*fk(Q[f],P[f]));a=vista(ms,(2.9,-1.4,1.1),(0,0,.88),34,250,420);b=vista(ms,(-.6,-3.1,1.1),(0,0,.88),34,250,420);L.append(np.vstack([a,b]))
    Image.fromarray(np.hstack(L[:8])).save('/home/claude/pv.jpg');Image.fromarray(np.hstack(L[8:])).save('/home/claude/pv2.jpg')

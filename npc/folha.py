import sys,numpy as np
from ver_ras import *
from esq import *
from t2 import CO
A=np.load('out/anim.npz');K=np.load('out/carro.npz');GG=np.load('/home/claude/assets/geo.npz');TS=float(A['TS']);XF,XT,RP=1.46,-1.53,.372
CC=dict(lata=(.16,.32,.42),latai=(.16,.32,.42),cromo=(.6,.6,.62),pneu=(.05,.05,.05),rodabr=(.6,.58,.5),vinil=(.25,.16,.11),plas=(.06,.06,.06),borr=(.04,.04,.04))
CAR={k:K[k][:,:3].reshape(-1,3,3) for k in K.files if k.split('|')[1] not in('vidro','vidrop')}
def bomba():
    O=[]
    for q in('011','042'):
        V=GG[q+'_V'][:,:3];F=GG[q+'_F'];T=V[F];c=T.mean(1);m=(c[:,0]>5.7)&(c[:,0]<10.4)&(c[:,1]>-12.1)&(c[:,2]<2.4);O.append(T[m])
    return np.concatenate(O)
BO=bomba();CH=np.float32([[[0,-14,0],[14,-14,0],[14,-3,0]],[[0,-14,0],[14,-3,0],[0,-3,0]]])
def RZ(a): return rot([0,0,1],a)
def quadro(ts,M,W,H_,txt=None,carro=True,skip=()):
    i=min(len(A['P'])-1,max(0,int(round((TS+ts)*30))));I=Img(W,H_,M);I.tri(CH,(.18,.19,.2));I.tri(BO,(.5,.42,.35));R=Ro.from_quat(A['TQ'][i]).as_matrix();p=A['TR'][i]
    if carro:
        for k,T in CAR.items():
            g,m=k.split('|');X=T.reshape(-1,3)
            if g in skip: continue
            if g=='porta': Q=RZ(-np.radians(A['porta'][i]));h=np.array([.925,.9,0]);X=(X-h)@Q.T+h
            elif g=='tampa': Q=RZ(-np.radians(A['tampa'][i]));h=np.array([-.712,.972,0]);X=(X-h)@Q.T+h
            elif g=='roda': 
                for x,s in((XF,1),(XT,1),(XF,-1),(XT,-1)): Y=X*[s,s,1]; Y=(Y@RZ(A['ester'][i]).T if x>0 else Y)+[x,s*.8,RP];I.tri((Y@R.T+p).reshape(-1,3,3),CC.get(m,(.3,.3,.3)))
                continue
            I.tri((X@R.T+p).reshape(-1,3,3),CC.get(m,(.35,.3,.28)))
    r=Ro.from_quat(A['R'][i]).as_matrix();P=np.zeros((NB,3));j=BI['pelvis'];P[j]=A['P'][i];P[0]=P[j]-r[0]@(HD[j]-HD[0])
    for b in range(NB):
        if b not in(0,j): q=PAR[b];P[b]=P[q]+r[q]@(HD[b]-HD[q])
    for a,V,F in pele(r,P): I.tri(V[F],CO[a])
    # bico simplificado
    n=Ro.from_quat(A['NQ'][i]).as_matrix();q=A['NP'][i];
    def cx(a,b,c): a=np.array(a);b=np.array(b);v=np.array([[x,y,z] for x in(a[0],b[0]) for y in(a[1],b[1]) for z in(a[2],b[2])]);f=[(0,1,3),(0,3,2),(4,6,7),(4,7,5),(0,4,5),(0,5,1),(2,3,7),(2,7,6),(0,2,6),(0,6,4),(1,5,7),(1,7,3)];I.tri(((v@n.T)+q)[np.array(f)],c)
    cx((-.12,-.017,-.017),(.07,.017,.017),(.1,.1,.1));cx((.07,-.03,-.04),(.15,.03,.03),(.1,.1,.1));cx((.15,-.01,-.03),(.26,.01,-.01),(.7,.7,.7));cx((.26,-.01,-.09),(.35,.01,-.05),(.7,.7,.7));cx((-.10,-.008,-.07),(.07,.008,-.06),(.5,.5,.5))
    return I.pil(txt or '%.2f'%ts)
def folhac(out,tempos,eye,at,fov,skip=(),W=330,cols=6):
    S=Image.new('RGB',(W*cols,W*-(-len(tempos)//cols)))
    for a,t in enumerate(tempos):
        i=min(len(A['P'])-1,max(0,int(round((TS+t)*30))));R=Ro.from_quat(A['TQ'][i]).as_matrix();p=A['TR'][i];S.paste(quadro(t,cam(R@np.array(eye)+p,R@np.array(at)+p,fov,W),W,W,skip=skip),(a%cols*W,a//cols*W))
    S.save(out,quality=88)
def folha(out,tempos,M,W=330,H_=330,cols=6,**k):
    S=Image.new('RGB',(W*cols,H_*-(-len(tempos)//cols)))
    for a,t in enumerate(tempos): S.paste(quadro(t,M,W,H_,**k),(a%cols*W,a//cols*H_))
    S.save(out,quality=88)
if __name__=='__main__':
    a,b,n=float(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);v=dict(tras=((11.8,-11.6,2.0),(8.0,-10.2,.95),42),frente=((4.6,-11.2,2.0),(7.6,-10.0,.95),45),cima=((8.2,-10.4,6.5),(8.0,-10.2,.5),40),bomba=((10.9,-10.1,1.85),(8.4,-10.55,1.05),46),lado=((6.6,-10.55,1.8),(8.6,-10.45,1.05),52),bico=((10.0,-10.9,1.7),(8.6,-10.4,1.1),40),pag=((5.9,-10.1,1.9),(7.6,-10.8,1.2),45),porta=((9.6,-12.0,2.2),(7.6,-9.8,1.0),40))[sys.argv[5]]
    folha(sys.argv[1],np.linspace(a,b,n),cam(v[0],v[1],v[2],330))

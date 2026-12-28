# esqueleto + cinematica inversa do motorista
import numpy as np
from scipy.spatial.transform import Rotation as Ro
D=np.load('/home/claude/heroi/out/base.npz');NM=[str(x) for x in D['names']];BI={n:i for i,n in enumerate(NM)};PAR=D['par'];HD=D['head'].astype(float);TL=D['tail'].astype(float);NB=len(NM)
un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def fr(d,p):
    d=un(np.asarray(d,float));y=un(p-(p@d)*d);return np.stack([d,y,np.cross(d,y)],1)
def rot(ax,a): return Ro.from_rotvec(np.asarray(ax,float)*a).as_matrix()
H=lambda n:HD[BI[n]]
FW0=np.array([0,-1.,0])                     # frente em repouso
LAR={s:np.linalg.norm(H('upperarm_'+s)-H('lowerarm_'+s)) for s in'lr'};LAF={s:np.linalg.norm(H('lowerarm_'+s)-H('hand_'+s)) for s in'lr'}
LTH={s:np.linalg.norm(H('thigh_'+s)-H('calf_'+s)) for s in'lr'};LCA={s:np.linalg.norm(H('calf_'+s)-H('foot_'+s)) for s in'lr'}
ANK=H('foot_l')[2];BALL=H('ball_l')-H('foot_l')
F0={s:un(H('middle_01_'+s)-H('hand_'+s)) for s in'lr'};PN={}
for s in'lr':
    n=un(np.cross(F0[s],H('index_01_'+s)-H('pinky_01_'+s)));PN[s]=n if n[2]<0 else -n
# polo de repouso do cotovelo (pra tras) e do joelho (pra frente)
ELB0={}
for s in'lr':
    a,b,c=H('upperarm_'+s),H('lowerarm_'+s),H('hand_'+s);d=un(c-a);v=(b-a)-((b-a)@d)*d;ELB0[s]=un(v)
KNE0={}
for s in'lr':
    a,b,c=H('thigh_'+s),H('calf_'+s),H('foot_'+s);d=un(c-a);v=(b-a)-((b-a)@d)*d;KNE0[s]=un(v) if np.linalg.norm(v)>.004 else FW0.copy();KNE0[s]=un(FW0+0*KNE0[s])
def dois(a,t,l1,l2,pole):
    """junta do meio dado inicio a, alvo t"""
    d=t-a;L=np.linalg.norm(d);L2=min(L,(l1+l2)*.9985);d=d/(L+1e-9);x=(l1*l1-l2*l2+L2*L2)/(2*L2);h=np.sqrt(max(l1*l1-x*x,0));p=un(pole-(pole@d)*d);return a+d*x+p*h,a+d*L2
CURL={}
for s in'lr':
    for f in('index','middle','ring','pinky'): CURL[f+s]=un(np.cross(F0[s],PN[s]))
    CURL['thumb'+s]=None
MAO=dict(solta=(.18,.22,.28,.34,.40),aberta=(.05,.05,.05,.06,.08),punho=(.75,.95,.98,1,1),segura=(.55,.62,.68,.72,.76),fino=(.55,.45,.55,.70,.80),aponta=(.6,.08,.85,.9,.95),apoio=(.05,.12,.12,.14,.16),porta=(.35,.55,.58,.60,.62),gatilho=(.45,.70,.74,.78,.80),plana=(.02,.03,.03,.03,.04))
def pose(st):
    """st: pel(3) Rp(3x3) espinha(pitch,twist,side) olhar(3x3 ou None) mao{l,r}:(pulso,f,n,polo,curl5) pe{l,r}:(tornozelo,yawR,pitch,polo) ombro{l,r}
    devolve R[NB,3,3] global (delta do repouso) e P[NB,3]"""
    R=np.tile(np.eye(3),(NB,1,1));P=np.zeros((NB,3));Rp=st['Rp'];
    def setp(n): i=BI[n];q=PAR[i];P[i]=P[q]+R[q]@(HD[i]-HD[q])
    i=BI['pelvis'];R[i]=Rp;P[i]=st['pel'];R[0]=Rp;P[0]=P[i]-Rp@(HD[i]-HD[0])
    pit,tw,sd=st['esp'];
    for n,k,kt in(('spine_01',.30,.22),('spine_02',.65,.58),('spine_03',1.,1.)):
        setp(n);j=BI[n];R[j]=Rp@rot([0,0,1],tw*kt)@rot([1,0,0],pit*k)@rot([0,1,0],sd*k)
    ch=R[BI['spine_03']]
    setp('neck_01');cab=st['cab'];rel=Ro.from_matrix(ch.T@cab).as_rotvec();R[BI['neck_01']]=ch@Ro.from_rotvec(rel*.45).as_matrix();setp('head');R[BI['head']]=cab
    for s in'lr':
        sg=1 if s=='l' else -1
        # clavicula sobe/avanca com o braco
        c='clavicle_'+s;R[BI[c]]=ch;setp(c);w,f,n,pol,cu=st['mao'][s];sh0=P[BI[c]]+ch@(H('upperarm_'+s)-H(c));v=ch.T@(w-sh0);e=np.clip(v[2]/.5+.25,-.1,1)*.30;fw=np.clip(-v[1]/.5,-.6,1)*.26-np.clip(-v[0]*sg/.35,0,1)*-.12
        R[BI[c]]=ch@rot([0,0,1],-sg*fw)@rot([0,1,0],-sg*e);u='upperarm_'+s;setp(u);a=P[BI[u]];el,w2=dois(a,w,LAR[s],LAF[s],pol)
        nrm=un(np.cross(w2-a,pol));nr0=un(np.cross(H('hand_'+s)-H(u),ELB0[s]));d0=H('lowerarm_'+s)-H(u);d1=H('hand_'+s)-H('lowerarm_'+s)
        R[BI[u]]=fr(el-a,nrm)@fr(d0,nr0).T;l='lowerarm_'+s;P[BI[l]]=el;R[BI[l]]=fr(w2-el,nrm)@fr(d1,nr0).T
        h='hand_'+s;Rh=fr(f,n)@fr(F0[s],PN[s]).T;ax=un(w2-el);q=Ro.from_matrix(Rh@R[BI[l]].T).as_quat();tq=q[:3]@ax;ang=2*np.arctan2(tq,q[3]);ang=(ang+np.pi)%(2*np.pi)-np.pi;R[BI[l]]=rot(ax,ang*.55)@R[BI[l]];P[BI[h]]=w2;R[BI[h]]=Rh
        for fi,(fn,cv) in enumerate(zip(('thumb','index','middle','ring','pinky'),cu)):
            for k in(1,2,3):
                b='%s_0%d_%s'%(fn,k,s);setp(b);i=BI[b];pr=R[PAR[i]]
                if fn=='thumb':
                    ax_=un(np.cross(un(H('thumb_02_'+s)-H('thumb_01_'+s)),un(PN[s]*.55+un(H('pinky_01_'+s)-H('index_01_'+s))*.85)));am=cv[k-1] if hasattr(cv,'__len__') else cv*(.55,.55,.7)[k-1]
                    if k==1 and hasattr(cv,'__len__'): pr=pr@rot(F0[s],cv[3])
                else: ax_=CURL[fn+s];am=cv[k-1] if hasattr(cv,'__len__') else cv*(1.35,1.60,1.05)[k-1]
                R[i]=pr@rot(ax_,am)
        # perna
        t='thigh_'+s;setp(t);an,yR,tp,kp=st['pe'][s];kn,an2=dois(P[BI[t]],an,LTH[s],LCA[s],kp);nk=un(np.cross(an2-P[BI[t]],kp));nk0=un(np.cross(H('foot_'+s)-H(t),FW0));R[BI[t]]=fr(kn-P[BI[t]],nk)@fr(H('calf_'+s)-H(t),nk0).T;c='calf_'+s;P[BI[c]]=kn;R[BI[c]]=fr(an2-kn,nk)@fr(H('foot_'+s)-H(c),nk0).T
        f='foot_'+s;P[BI[f]]=an2;R[BI[f]]=yR;b='ball_'+s;setp(b);R[BI[b]]=yR@rot([1,0,0],-tp)
    return R,P
def pele(R,P,partes=('pele','roupa','bone','bota','olho')):
    O=[]
    M=np.concatenate([R,(P-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2)
    for p in partes:
        V=D[p+'_V'];K=D[p+'_K'];W=D[p+'_W'];T=(M[K]*W[:,:,None,None]).sum(1);O.append((p,np.einsum('nij,nj->ni',T[:,:,:3],V)+T[:,:,3],D[p+'_F']))
    return O

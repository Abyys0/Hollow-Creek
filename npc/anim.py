# coreografia completa do cliente. saida: out/anim.npz (30 qps)
import numpy as np,json
from esq import *
import rota
from scipy.ndimage import gaussian_filter1d as g1
from scipy.interpolate import PchipInterpolator as PC
FPS=30;TS=rota.TA;TP=70.0;TT=TS+TP+rota.TB;N=int(TT*FPS);T=np.arange(N)/FPS;RNG=np.random.default_rng(3)
mj=lambda u:(lambda u:u*u*u*(10-15*u+6*u*u))(np.clip(u,0,1))
ses=lambda a,b,t:mj((t-a)/(b-a))
def quina(P,t): # curva por chaves (t,v) monotona
    P=np.array(P,float);return PC(P[:,0],P[:,1:] if P.shape[1]>2 else P[:,1],extrapolate=False)(np.clip(t,P[0,0],P[-1,0]))
# ---------- picape ----------
E=np.zeros((N,4))
for i,t in enumerate(T):
    if t<TS: E[i]=rota.EA[min(len(rota.EA)-1,int(t*240))]
    elif t<TS+TP: E[i]=rota.EA[-1]
    else: E[i]=rota.EB[min(len(rota.EB)-1,int((t-TS-TP)*240))]
E[T>=TS]+=0;E[:,2]=np.unwrap(E[:,2]);E[:,3]=g1(E[:,3],2);E[(T>TS)&(T<TS+TP),3]=0
dist=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(E[:,:2],axis=0),axis=1))]);V=g1(np.gradient(dist)*FPS,1.2);AC=g1(np.gradient(V)*FPS,1.5);yr=np.gradient(E[:,2])*FPS;AL=g1(V*yr,2)
ts=T-TS
porta=np.zeros(N);AB=50.
porta+=quina([(-1e3,0),(3.75,0),(4.55,30),(4.9,33),(5.8,AB-2),(6.6,AB),(8.2,AB),(9.35,39),(9.7,36),(10.2,17),(10.5,0),(58.75,0),(59.35,22),(60.1,AB-3),(60.8,AB),(64.95,AB),(65.45,36),(65.82,10),(65.95,0),(1e3,0)],ts)
def mola(F,w,z):
    x=v=0;o=np.zeros(N)
    for i in range(N):
        for _ in range(4): a=w*w*(F[i]-x)-2*z*w*v;v+=a/(FPS*4);x+=v/(FPS*4)
        o[i]=x
    return o
dentro=1-quina([(-1e3,0),(5.7,0),(6.9,1),(62.0,1),(63.6,0),(1e3,0)],ts);bate=np.zeros(N)
for a,k in((10.5,-.25),(65.95,-.22)): bate[int((TS+a)*FPS):int((TS+a)*FPS)+3]+=k
rug=g1(RNG.normal(size=N),1.2)*np.clip(V/12,0,1);rug2=g1(RNG.normal(size=N),1.5)*np.clip(V/12,0,1);motor=((ts<2.2)|(ts>67.0)).astype(float)
pit=mola(-AC*.0105,8.2,.32)+rug*.0032;rol=mola(-AL*.017*-1+dentro*.0095+bate*.03,7.5,.30)+rug2*.0040;hv=mola(-.010*dentro-.0*AC,9,.35)+rug*.010
tre=motor*.0006*np.sin(T*2*np.pi*11.3)*(V<1.5);rol+=tre
def matT(i):
    h=E[i,2];R=rot([0,0,1],h)@rot([0,1,0],-pit[i]*-1*-1)@rot([1,0,0],rol[i]);c=np.array([np.cos(h),np.sin(h)]);p=np.array([E[i,0]-c[0]*rota.XT,E[i,1]-c[1]*rota.XT,hv[i]]);q=np.array([0,0,.45]);return R,p+q-R@q+0*p
MT=[matT(i) for i in range(N)]
# volante
vol=np.clip(E[:,3]*15.5,-9,9);C0=np.array([.455,.36,1.035]);AX=np.array([.86,0,-.50]);AX/=np.linalg.norm(AX);E1=np.array([0,1.,0]);E2=np.cross(AX,E1);aro=lambda a:C0+.198*(np.cos(a)*E1+np.sin(a)*E2)
DOB=np.array([.925,.900,0])
tampa=quina([(-1e3,0),(12.75,0),(13.3,150),(46.15,150),(46.8,4),(46.95,0),(1e3,0)],ts);DOBT=np.array([-.712,.972,0])
marcha=quina([(-1e3,1),(.75,1),(1.2,0),(67.95,0),(68.4,1),(1e3,1)],ts);chave=quina([(-1e3,1),(2.0,1),(2.2,0),(66.05,0),(66.3,1.6),(67.0,1.6),(67.12,1),(1e3,1)],ts)
# ---------- espacos ----------
def esp(sp,i,B=None):
    if sp=='W': return np.eye(3),np.zeros(3)
    R,p=MT[i]
    if sp=='T': return R,p
    if sp=='P': Q=rot([0,0,1],-np.radians(porta[i]));return R@Q,p+R@(DOB-Q@DOB)
    if sp=='F': Q=rot([0,0,1],-np.radians(tampa[i]));return R@Q,p+R@(DOBT-Q@DOBT)
    if sp=='V': Q=rot(AX,-vol[i]);return R@Q,p+R@(C0-Q@C0)
    if sp=='B': return B
W2L=lambda x,y,z=0:(rota.CX-x,rota.CY-y,z)
# ---------- pes ----------
# (pe, t_sai, t_chega, x,y,z, giro graus, via/altura)   coordenadas da picape parada
G=0.
Pd=[('l',-99,-98,(.655,.535,.47),4,None,-.22),('r',-99,-98,(.655,.225,.50),-4,None,-.42),
('l',4.60,5.70,(.06,1.24,G),86,(.34,.84,.70),0),('r',5.95,6.95,(.32,1.20,G),92,(.52,.84,.72),0),
('l',7.65,8.20,(-.22,1.56,G),62,None,0),('r',8.25,8.85,(-.20,1.28,G),24,None,0),('l',8.92,9.42,(-.44,1.53,G),6,None,0),('r',9.46,9.88,(-.40,1.27,G),-2,None,0),
('r',10.85,11.38,(-.70,1.42,G),-48,None,0),('l',11.42,11.98,(-.64,1.58,G),-82,None,0),('r',12.02,12.45,(-.90,1.53,G),-94,None,0),
('l',15.95,16.52,(-.66,1.70,G),-12,None,0),('r',16.56,17.12,(-.60,1.60,G),38,None,0),('l',17.16,17.62,(-.89,1.84,G),62,None,0),('r',17.66,18.0,(-.66,1.69,G),56,None,0),
('r',19.15,19.72,(-.74,1.62,G),2,None,0),('l',19.76,20.34,(-.57,1.76,G),-58,None,0),('r',20.38,20.90,(-.88,1.68,G),-92,None,0),('l',20.95,21.35,(-.62,1.68,G),-86,None,0),
('l',24.05,24.60,(-.92,1.86,G),-10,None,0),('r',24.66,25.25,(-1.22,1.50,G),20,None,0),('l',25.30,25.85,(-1.16,1.80,G),38,None,0),
('r',34.75,35.25,(-.98,1.52,G),-40,None,0),('l',35.30,35.85,(-.62,1.68,G),-86,None,0),('r',35.90,36.25,(-.88,1.68,G),-93,None,0),
('l',37.95,38.52,(-.66,1.72,G),-10,None,0),('r',38.56,39.10,(-.60,1.60,G),40,None,0),('l',39.14,39.62,(-.89,1.84,G),62,None,0),('r',39.66,40.0,(-.66,1.69,G),56,None,0),
('r',41.25,41.80,(-.74,1.58,G),2,None,0),('l',41.84,42.40,(-.60,1.68,G),-58,None,0),('r',42.44,42.95,(-.90,1.56,G),-94,None,0),('l',43.0,43.35,(-.64,1.58,G),-86,None,0),
('l',47.15,47.72,(-.38,1.72,G),-22,None,0),('r',47.74,48.32,(.08,1.50,G),8,None,0),('l',48.34,48.92,(.38,1.76,G),52,None,0),('r',48.95,49.45,(.62,1.65,G),86,None,0),('l',49.50,49.88,(.36,1.67,G),93,None,0),
('l',55.65,56.20,(.20,1.60,G),160,None,0),('r',56.22,56.80,(-.12,1.86,G),190,None,0),('l',56.82,57.40,(-.46,1.62,G),238,None,0),('r',57.44,57.95,(-.64,1.40,G),286,None,0),('l',58.0,58.42,(-.43,1.52,G),300,None,0),
('l',60.25,60.82,(-.10,1.46,G),332,None,0),('r',60.86,61.36,(-.04,1.18,G),350,None,0),('l',61.40,61.85,(.12,1.30,G),352,None,0),
('r',62.05,62.95,(.60,.235,.47),355,(.30,.86,.78),-.1),('l',63.55,64.50,(.655,.535,.47),364,(.42,.88,.74),-.22),('r',66.9,67.4,(.655,.225,.50),356,None,-.42)]
feet={s:[p for p in Pd if p[0]==s] for s in'lr'}
yz=lambda g:rot([0,0,1],np.radians(g)+np.pi/2)   # olhando para +x da picape quando g=0
def sola(x,g,pt):
    R=yz(g)@rot([1,0,0],pt);return R
def pe(s,t,i):
    """tornozelo e rotacao no espaco da picape; devolve (pos,R,toe,apoio 0..1,giro)"""
    L=feet[s];k=max(j for j,p in enumerate(L) if p[1]<=t) if t>=L[0][1] else 0;p=L[k];q=L[k-1] if k else p;prox=L[k+1] if k+1<len(L) else None
    def base(p,pt,piv='ball'):
        R=sola(0,p[4],p[6]);
        if pt==0: return np.array(p[3])+R@np.array([0,0,ANK]),R
        R2=yz(p[4])@rot([1,0,0],p[6]+pt);o=np.array(p[3])+R@np.array([0,0,ANK]);b=(BALL if pt>0 else np.array([0,.045,-ANK]));return o+R@b-R2@b,R2
    d=np.linalg.norm(np.array(p[3])-np.array(q[3]));am=np.clip(d/.55,.15,1)*(1 if p[5] is None else .5)
    if t>=p[2]:
        pt=0
        if prox:
            dn=np.clip(np.linalg.norm(np.array(prox[3])-np.array(p[3]))/.55,.15,1)*(1 if prox[5] is None else .6);u=(t-(prox[1]-.20))/.20
            if u>0: pt=.62*dn*np.clip(u,0,1)**1.6
        u=(t-p[2])/.11
        if u<1 and p[5] is None and k: pt=-.26*am*(1-np.clip(u,0,1))
        o,R=base(p,pt);return o,R,max(pt,0)*.9,1.,p[4]
    u=(t-p[1])/(p[2]-p[1]);e=mj(u*.96+.02*u);a,Ra=base(q,.62*am);b,Rb=base(p,-.26*am if p[5] is None else 0)
    if p[5] is None: o=a+(b-a)*e;o[2]+=(.035+.075*am)*np.sin(np.pi*np.clip(u,0,1)**.85)**1.25
    else: c=2*np.array(p[5])-(a+b)/2;o=(1-e)**2*a+2*e*(1-e)*c+e*e*b
    g=q[4]+(p[4]-q[4])*mj(u);pq=q[6]+.62*am;pp=p[6]+(-.26*am if p[5] is None else 0);pt=pq+(pp-pq)*mj(np.clip(u*1.15,0,1));return o,yz(g)@rot([1,0,0],pt),.4*am*(1-mj(u*2.5)),0.,g
# ---------- quadril ----------
c_=np.zeros((N,2));gy=np.zeros(N);pesoA=quina([(-1e3,0),(7.0,0),(7.9,1),(61.35,1),(62.2,0),(1e3,0)],ts)
PE=[{s:pe(s,t,0) for s in'lr'} for t in ts]
for i in range(N):
    l,r=PE[i]['l'],PE[i]['r'];wl,wr=l[3],r[3]
    if wl+wr==0: wl=wr=1
    f=yz((l[4]+r[4])/2)@np.array([0,-1.,0]);A={}
    for s,q in(('l',l),('r',r)): A[s]=q[0][:2]+(q[1]@np.array([0,-.045,0]))[:2]
    if wl==wr: c=(A['l']+A['r'])/2
    else: c=(A['l']*(.72 if wl>wr else .28)+A['r']*(.28 if wl>wr else .72))
    c_[i]=c;gy[i]=(l[4]+r[4])/2
# deslocamento de peso parado
wsh=quina([(-1e3,0),(25.8,0),(26.6,.035),(29.6,.035),(30.4,-.03),(33.6,-.03),(34.4,0),(1e3,0)],ts)
c_=g1(c_,FPS*.17,axis=0);gy_=g1(gy,FPS*.16)
zq=np.full(N,1.018-.022);
man=[(-1e3,-.055,.37,.905,0,-.16),(3.3,-.055,.37,.905,0,-.16),(4.4,-.01,.40,.905,28,-.06),(5.15,.04,.50,.905,60,.06),(5.8,.10,.66,.885,82,.32),(6.35,.14,.88,.850,88,.52),(6.95,.17,1.08,.915,91,.34),(7.7,.18,1.20,.985,92,.08),(8.2,.12,1.28,.99,88,.0),
 (61.2,.02,1.24,.99,352,.0),(61.9,.05,1.20,.985,350,.06),(62.45,.03,1.03,.985,338,.24),(63.0,.02,.78,.965,340,.44),(63.45,-.01,.55,.935,350,.30),(63.95,-.05,.385,.900,358,.02),(64.6,-.055,.37,.905,360,-.12),(66,-.055,.37,.905,360,-.16),(1e3,-.055,.37,.905,360,-.16)]
Mq=quina(man,ts)
passo=np.zeros(N)
for p in Pd:
    if p[1]>0 and p[5] is None: d=1.;passo+=np.exp(-((ts-(p[1]+p[2])/2)/.16)**2)*.012-np.exp(-((ts-p[2]-.02)/.10)**2)*.014
QP=np.zeros((N,3));QG=np.zeros(N);QI=np.zeros(N)
for i in range(N):
    w=mj(pesoA[i]);f=yz(gy_[i])@np.array([1.,0,0]);a=np.array([*(c_[i]+f[:2]*wsh[i]*-1),zq[i]+passo[i]-abs(wsh[i])*.25]);a[:2]-=(yz(gy_[i])@np.array([0,-1.,0]))[:2]*.035
    QP[i]=a*w+Mq[i,:3]*(1-w);gm=Mq[i,3];QG[i]=gy_[i]*w+gm*(1-w);QI[i]=.02*w+Mq[i,4]*(1-w)
# altura respeitando as pernas
for s in'lr':
    o=H('thigh_'+s)-H('pelvis');
for it in range(3):
    ex=np.zeros(N)
    for i in range(N):
        Rp=yz(QG[i])@rot([1,0,0],QI[i])
        for s in'lr':
            hip=QP[i]+Rp@(H('thigh_'+s)-H('pelvis'));d=hip-PE[i][s][0];L=np.linalg.norm(d);mx=(LTH[s]+LCA[s])*.990
            if L>mx: ex[i]=max(ex[i],hip[2]-(PE[i][s][0][2]+np.sqrt(max(mx*mx-d[0]**2-d[1]**2,.05))))
    from scipy.ndimage import maximum_filter1d as mf;QP[:,2]-=g1(mf(ex,5),2.2)
# ---------- bico da bomba ----------  eixos do bico: X frente, Z cima
def base(x,z): x=un(np.array(x,float));y=un(np.cross(np.array(z,float),x));return np.stack([x,y,np.cross(x,y)],1)
PEND=(np.array([8.375,-11.232,1.365]),base((-.77,0,-.64),(-.64,0,.77)))
TIP=np.array([.355,0,-.098]);Rin=base((0,-.985,-.17),(0,-.17,.985));Gin=np.array([-.805,.805,.912])-Rin@TIP
wl=lambda p:np.array(W2L(*p));RT0=rot([0,0,1],np.pi)
NZ=[(-1e3,18.35,'W',*PEND),(18.72,18.74,'W',PEND[0]+[.20,.03,.03],base((-.86,.15,-.35),(-.3,0,.9))),(19.35,20.7,'B',np.array([.27,-.34,.13]),base((-.12,-.93,-.35),(0,-.3,.9))),(21.55,21.65,'T',Gin+[0.02,.21,.075],base((0,-.95,-.32),(0,-.3,.95))),(22.25,37.25,'T',Gin,Rin),(37.62,37.72,'T',Gin+[.02,.19,.10],base((0,-.96,-.28),(0,-.28,.96))),(38.4,39.2,'B',np.array([.27,-.34,.16]),base((-.12,-.95,-.20),(0,-.2,.95))),(40.15,40.2,'W',PEND[0]+[.15,.02,.10],base((-.84,.10,-.40),(-.35,0,.9))),(40.72,1e3,'W',*PEND)]
from scipy.spatial.transform import Slerp
def mix(Ra,Rb,u): q=Ro.from_matrix(np.stack([Ra,Rb]));return Slerp([0,1],q)(np.clip(u,0,1)).as_matrix()
def trilha(K,t,i,B,arco=None):
    k=max(j for j,x in enumerate(K) if x[0]<=t);a=K[k]
    def ab(x): R,p=esp(x[2],i,B);return p+R@x[3],R@x[4]
    if t<=a[1] or k+1==len(K): return ab(a)
    b=K[k+1];u=mj((t-a[1])/(b[0]-a[1]));pa,Ra=ab(a);pb,Rb=ab(b);return pa+(pb-pa)*u,mix(Ra,Rb,u)
# ---------- maos ----------  (chega, sai, espaco, ponto de pega, f dedos, t polegar, polo no corpo, forma)
def HB(s,f,t): f=un(np.array(f,float));t=np.array(t,float);t=un(t-(t@f)*f);n=np.cross(t,f) if s=='r' else np.cross(f,t);return f,n
BX=lambda s,x,y,z,**k:(np.array([x,y,z]),)
def solta(s,sw=0):
    g=1 if s=='l' else -1;return ('B',np.array([g*.285,-.045,-.090]),HB(s,(g*.02,-.16,-1),(-g*.10,-1,0)),np.array([g*.35,1,.0]),'solta')
colo=lambda s:('B',np.array([.17 if s=='l' else -.17,-.30,.13]),HB(s,(0,-1,-.15),(-1 if s=='l' else 1,-.3,.3)),np.array([.8 if s=='l' else -.8,.5,-.4]),'apoio')
vola=lambda s,a:('V',a,None,np.array([.9 if s=='l' else -.9,.25,-1.]),'punho')
KH={'l':[],'r':[]}
def k(s,a,b,d): KH[s].append((a,b,*d))
def kT(s,a,b,sp,g,f,t,pol,cu): KH[s].append((a,b,sp,np.array(g,float),HB(s,f,t),np.array(pol,float),cu))
S_L=(.9,.4,-.8);S_R=(-.9,.4,-.8)
PG=np.array([-.015,0,0])

def kN(s,a,b,cu='gatilho'):
    g=1 if s=='l' else -1;KH[s].append((a,b,'N',PG,HB(s,(.35,-.30*g,-.88),(.88,-.05*g,.42)),np.array([.75*g,.5,-.8]),cu))
# --- esquerda
k('l',-1e3,2.75,('VOL',)) 
kT('l',3.35,3.75,'P',(.165,.772,.985),(.75,.62,-.2),(0,.3,1),S_L,'porta');kT('l',4.05,5.0,'P',(.02,.768,.96),(.25,.95,.25),(1,-.2,.5),S_L,'plana');k('l',6.1,17.2,solta('l'));kN('l',17.98,23.55);k('l',24.4,26.2,solta('l'))
kT('l',26.75,26.95,'B',(.035,-.20,.60),(-.45,.55,.68),(-.2,-.3,.9),(1.,-.1,-.9),'fino');kT('l',27.25,27.4,'B',(.045,-.195,.565),(-.45,.60,.62),(-.2,-.3,.9),(1.,-.1,-.9),'fino');kT('l',27.75,27.95,'B',(.030,-.20,.545),(-.45,.55,.65),(-.2,-.3,.9),(1.,-.1,-.9),'fino')
k('l',28.8,35.7,solta('l'));kN('l',36.55,40.95);k('l',41.7,52.2,solta('l'))
TEC={'1':(7.499,1.393),'2':(7.465,1.393),'4':(7.499,1.368),'9':(7.431,1.344),'E':(7.429,1.319)}
for a,ky in((52.72,'1'),(53.0,'9'),(53.28,'4'),(53.56,'2'),(53.9,'E')):
    x,z=TEC[ky];yk={1.393:-11.099,1.368:-11.094,1.344:-11.089,1.319:-11.084}[z];kT('l',a,a+.05,'W',(x,yk,z),(-.12,-.97,-.18),(-.9,.1,.5),(.9,.2,-1),'aponta');kT('l',a+.15,a+.16,'W',(x,yk+.035,z+.006),(-.12,-.97,-.18),(-.9,.1,.5),(.9,.2,-1),'aponta')
k('l',54.65,60.6,solta('l'));kT('l',61.35,63.1,'P',(.25,1.003,1.08),(.1,0,1),(1,-.2,.2),S_L,'plana');kT('l',64.35,65.65,'P',(.37,.762,.93),(.3,.9,-.3),(.8,-.2,.5),S_L,'porta');k('l',66.5,1e3,('VOL',))
# --- direita
k('r',-1e3,.15,('VOL',));cam_=C0+AX*.05+np.array([-.01,-.215,.048]);kT('r',.62,1.35,'T',cam_+[0,0,.012],(.55,.8,-.2),(-.4,.2,.8),S_R,'segura');chv=C0+AX*.10+np.array([0,-.072,0]);kT('r',1.8,2.4,'T',chv,(.55,.83,-.1),(-.3,.2,.9),S_R,'fino');kT('r',3.0,3.9,'T',(.12,.23,.965),(1,.15,-.1),(-.2,1,.2),S_R,'apoio')
kT('r',4.35,5.1,'T',aro(1.75)+[-.01,0,.01],(.85,.35,.1),(-.4,.75,.5),(-.8,.3,-.8),'punho');k('r',6.1,8.0,solta('r'))
kT('r',8.75,8.8,'P',(-.15,1.06,1.06),(-.1,0,1),(-1,-.2,.2),S_R,'plana');kT('r',9.15,10.30,'P',(-.15,1.003,1.06),(-.1,0,1),(-1,-.2,.2),S_R,'plana');k('r',11.2,11.95,solta('r'))
kT('r',12.55,12.85,'F',(-.886,1.004,.975),(-.05,-1,-.1),(1,0,.35),S_R,'fino');kT('r',13.2,13.21,'F',(-.86,1.012,.985),(.5,-.9,0),(1,0,.6),S_R,'fino')
for j in range(4):
    a=13.62+j*.42;q=.62;kT('r',a,a+.02,'T',(-.805,.955,.990),(0,-.94,-.34),(np.cos(-.5),.0,np.sin(1.4)*.8),S_R,'fino')
    if j<3: kT('r',a+.21,a+.22,'T',(-.805,.955,.990),(0,-.94,-.34),(.25,.0,1.25),S_R,'fino')
kT('r',15.25,15.45,'F',(-.805,.905,.975),(0,.95,-.2),(1,0,.6),S_R,'fino') ;k('r',16.15,17.1,solta('r'))

kT('r',26.1,34.3,'T',(-1.06,.945,1.172),(.35,-.92,-.12),(.85,.35,.1),(-.8,.6,-.4),'apoio');k('r',41.7,42.85,solta('r'))
kT('r',43.5,43.75,'F',(-.805,.905,.975),(0,.95,-.2),(1,0,.6),S_R,'fino')
for j in range(4):
    a=44.35+j*.40;kT('r',a,a+.02,'T',(-.805,.955,.990),(0,-.94,-.34),(.25,.0,1.25),S_R,'fino')
    if j<3: kT('r',a+.21,a+.22,'T',(-.805,.955,.990),(0,-.94,-.34),(np.cos(-.5),.0,np.sin(1.4)*.8),S_R,'fino')
kT('r',46.1,46.12,'F',(-.86,.930,.985),(.55,.8,0),(.5,-.2,.9),S_R,'plana');kT('r',46.85,47.05,'F',(-.83,.992,.985),(.1,-1,.15),(.9,0,.5),S_R,'plana');k('r',47.7,49.6,solta('r'))
BOL=(-.165,-.118,-.015);kT('r',50.2,50.7,'B',BOL,(.05,-.12,-1),(0,-1,.1),S_R,'fino');kT('r',51.3,51.45,'B',(-.12,-.34,.26),(.45,-.85,.15),(0,.1,1),S_R,'fino')
FEN=np.array([7.465,-11.048,1.455]);kT('r',51.85,51.95,'W',FEN+[0,.075,.004],(0,-1,-.03),(0,0,1),(-.7,.3,-1.5),'fino');kT('r',52.18,52.30,'W',FEN,(0,-1,-.03),(0,0,1),(-.7,.3,-1.5),'fino');kT('r',52.42,52.43,'W',FEN+[.01,.045,-.03],(0,-1,-.03),(0,0,1),(-.7,.3,-1.5),'solta')
k('r',53.0,53.9,solta('r'));kT('r',54.35,54.45,'W',FEN,(0,-1,-.03),(0,0,1),(-.7,.3,-1.5),'fino');kT('r',54.72,54.74,'W',FEN+[0,.08,.0],(0,-1,-.03),(0,0,1),(-.7,.3,-1.5),'fino');kT('r',55.05,55.45,'B',BOL,(.05,-.12,-1),(0,-1,.1),S_R,'fino')
k('r',56.0,57.6,solta('r'));kT('r',58.38,59.12,'P',(-.165,1.012,1.045),(.35,-.9,-.1),(.15,.1,1),S_R,'porta');k('r',59.85,61.55,solta('r'));kT('r',62.75,64.6,'T',aro(1.75)+[-.01,0,.01],(.85,.35,.1),(-.4,.75,.5),(-.8,.3,-.8),'punho');kT('r',65.6,67.15,'T',chv,(.55,.83,-.1),(-.3,.2,.9),S_R,'fino');kT('r',67.65,68.55,'T',cam_+[0,0,.012],(.55,.8,-.2),(-.4,.2,.8),S_R,'segura');k('r',69.2,1e3,('VOL',))
# maos no volante: reposicionam quando passam do limite
AV={'l':np.zeros(N),'r':np.zeros(N)};LV={'l':np.zeros(N),'r':np.zeros(N)}
def volante():
    rep={'l':.35,'r':np.pi-.35};fx={s:rep[s] for s in'lr'};mov=dict(l=None,r=None)
    for i in range(N):
        for s in'lr':
            if mov[s]:
                t0,a0,a1=mov[s];u=(T[i]-t0)/.36;AV[s][i]=a0+(a1-a0)*mj(u);LV[s][i]=np.sin(np.pi*np.clip(u,0,1))
                if u>=1: fx[s]=a1+vol[i]*-1*-1;mov[s]=None;fx[s]=a1-(-vol[i])
            else:
                a=fx[s]-vol[i];AV[s][i]=a;d=a-rep[s]
                o='r' if s=='l' else 'l'
                if abs(d)>.62 and mov[o] is None: mov[s]=(T[i],a,rep[s]-np.sign(d)*.50*(1 if abs(np.gradient(vol)[i])>.01 else 0))
volante()
def mao(s,t,i,B,NZi):
    L=KH[s];j=max(q for q,x in enumerate(L) if x[0]<=t)
    def ab(x):
        if x[2]=='VOL':
            a=AV[s][i];R,p=MT[i];g=1 if s=='l' else -1;rad=np.cos(a)*E1+np.sin(a)*E2;tg=(-np.sin(a)*E1+np.cos(a)*E2)*g;q=C0+.198*rad-AX*(.0+.05*LV[s][i]);f=un(AX*.80-rad*.55*1);f_,n_=HB(s,f,tg);pol=np.array([g*.9,.25,-1.]);w=q-f_*.082-n_*.030;return p+R@w,R@fr(f_,n_),pol,np.array(MAO['punho'])*(1-.6*LV[s][i])
        _,_,sp,g,(f,n),pol,cu=x
        if sp=='N': p,R=NZi
        else: R,p=esp(sp,i,B)
        c=np.array(MAO[cu]);dd=.150 if cu=='aponta' else .118 if cu=='fino' else .10 if cu in('plana','apoio') else .082;nn=.018 if cu=='fino' else .030 if cu!='aponta' else .0
        if cu=='apoio': dd,nn=.07,.022
        w=g-f*dd-n*nn;o=p+R@w
        if sp=='B' and cu=='solta' and abs(g[2]+.090)<1e-6:
            sw=SW[i]*(1 if s=='l' else -1);o=o+B[0]@np.array([0,-.20*sw,.045*abs(sw)])
        return o,R@fr(f,n),pol,c
    a=L[j]
    if t<=a[1] or j+1==len(L): return ab(a)
    b=L[j+1];u=mj((t-a[1])/(b[0]-a[1]));A,Bb=ab(a),ab(b);d=np.linalg.norm(Bb[0]-A[0]);p=A[0]+(Bb[0]-A[0])*u
    # desvia do corpo: arco para fora
    c=B[1]+np.array([0,0,.25]);m=(A[0]+Bb[0])/2-c;m[2]*=.3;p=p+un(m)*np.sin(np.pi*u)*min(.10,d*.16)
    return p,mix(A[1],Bb[1],u),A[2]+(Bb[2]-A[2])*u,A[3]+(Bb[3]-A[3])*u
# balanco dos bracos: fase pela diferenca dos pes no sentido do corpo
SW=np.zeros(N)
for i in range(N):
    f=(yz(QG[i])@np.array([0,-1.,0]));SW[i]=((PE[i]['r'][0]-PE[i]['l'][0])@f)*pesoA[i]
SW=g1(np.clip(SW/.45,-1,1),3)
# ---------- olhar ----------
OL=[(-1e3,'T',(12,.36,1.2)),(-9.6,'T',(9,-5,1.0)),(-6.8,'T',(8,1.5,1)),(-5.2,'T',(6,5.5,.9)),(-2.6,'T',(4,2.6,.9)),(.1,'T',(.48,.15,1.1)),(1.7,'T',(.55,.28,.98)),(2.75,'P',(.17,.9,1.0)),(3.9,'T',(.7,2.5,1.0)),(4.7,'T',(.10,1.35,.1)),(6.0,'T',(.25,2.4,.9)),(7.0,'T',(-.3,3.2,1.6)),(7.9,'P',(-.26,.92,1.2)),(10.5,'T',(-.7,.95,1.0)),(12.2,'T',(-.82,.95,.98)),(15.7,'W',(8.37,-11.2,1.36)),(18.7,'T',(-.8,1.0,1.0)),(23.6,'T',(-.8,.9,1.0)),(24.7,'W',(7.75,-11.1,1.62)),(27.9,'W',(2.,4.,1.5)),(29.7,'W',(7.75,-11.1,1.62)),(30.9,'W',(16,-24,1.5)),(32.8,'W',(7.75,-11.1,1.62)),(34.8,'T',(-.8,.95,1.0)),(37.8,'W',(8.4,-11.2,1.36)),(41.1,'T',(-.82,.95,.98)),(47.0,'T',(.8,2.1,1.2)),(48.6,'W',(7.55,-11.1,1.60)),(50.2,'W',(7.6,-11.1,1.5)),(51.0,'W',(7.465,-11.1,1.46)),(52.45,'W',(7.465,-11.09,1.37)),(54.1,'W',(7.465,-11.1,1.46)),(54.8,'W',(7.75,-11.1,1.62)),(55.4,'T',(-1.2,1.6,.9)),(56.9,'T',(-.18,.98,1.04)),(59.6,'T',(.1,.9,.75)),(61.3,'T',(.5,.55,.8)),(62.9,'T',(.7,.35,1.05)),(64.2,'P',(.1,.85,1.0)),(65.9,'T',(.55,.28,.98)),(67.6,'T',(.42,.15,1.08)),(68.6,'W',(20,3,1.6)),(69.6,'T',(9,.4,1.)),(73.5,'T',(7,5,1.)),(77.5,'T',(5,6,1.1)),(79.5,'T',(6,-3.,1.)),(81.3,'T',(12,.4,1.1))]
def olhos(t,i):
    j=max(q for q,x in enumerate(OL) if x[0]<=t)
    def ab(x): R,p=esp(x[1],i);return p+R@np.array(x[2],float)
    b=ab(OL[j])
    if j==0: return b
    return ab(OL[j-1]),b,mj((t-OL[j][0])/.55)
# ---------- resolve ----------
OR=np.zeros((N,NB,4),np.float32);OP=np.zeros((N,3));NP=np.zeros((N,3));NQ=np.zeros((N,4));INC=np.zeros((N,3))
rui=[g1(RNG.normal(size=N),FPS*s_)*np.sqrt(FPS*s_*3.5) for s_ in(.5,.6,.7,.9,1.1,.45)]
def monta(i,inc,so=False):
    t=ts[i];RT,pT=MT[i];Rp=RT@yz(QG[i])@rot([1,0,0],QI[i]);pel=pT+RT@QP[i];B=(rot([0,0,1],np.arctan2((RT@yz(QG[i]))[1,0],(RT@yz(QG[i]))[0,0])),pel);NZi=trilha(NZ,t,i,B)
    res=np.sin(T[i]*2*np.pi*.27)*.012;st=dict(pel=pel,Rp=Rp,esp=(inc[0]+res+rui[0][i]*.006+(.05 if pesoA[i]>.5 else .02),inc[1]-SW[i]*.13+rui[1][i]*.008,inc[2]+rui[2][i]*.004))
    # cabeca
    o=olhos(t,i);cabeca=pel+Rp@(rot([1,0,0],inc[0]))@np.array([0,-.03,.72])
    def dirc(q):
        d=(Rp.T@(un(q-cabeca)));y=np.arctan2(d[0],-d[1]);p_=np.arcsin(np.clip(d[2],-1,1));return np.array([np.clip(y,-1.25,1.25),np.clip(p_,-.75,.5)])
    v=dirc(o) if isinstance(o,np.ndarray) else dirc(o[0])+(dirc(o[1])-dirc(o[0]))*o[2]
    st['cab']=Rp@rot([1,0,0],-QI[i]*.85)@rot([0,0,1],v[0]*.86+rui[3][i]*.012)@rot([1,0,0],-v[1]*.86+rui[4][i]*.010+.02);st['v']=v
    st['mao']={};
    for s in'lr':
        p,R,pol,c=mao(s,t,i,B,NZi);st['mao'][s]=(p,R[:,0],R[:,1],B[0]@pol,c)
    st['pe']={}
    for s in'lr': q=PE[i][s];g=1 if s=='l' else -1;kp=RT@(yz(q[4]*.6+QG[i]*.4)@np.array([g*(.10+.30*(1-pesoA[i])),-1.,.0]))+np.array([0,0,.35*(1-pesoA[i])]);st['pe'][s]=(pT+RT@q[0],RT@q[1],q[2],kp)
    return st,NZi
def alcance(i,inc):
    st,_=monta(i,inc);R,P=pose(st);e=np.zeros(3);
    for s in'lr':
        a=P[BI['upperarm_'+s]];w=st['mao'][s][0];d=w-a;L=np.linalg.norm(d);mx=(LAR[s]+LAF[s])*.955
        if L>mx: e+=un(d)*(L-mx)
    return e,st['Rp']
for it in range(4):
    for i in range(N):
        e,Rp=alcance(i,INC[i]);q=Rp.T@e;INC[i]+=np.array([-q[1]/.42*.8,0,q[0]/.46*.7]);INC[i,1]+=np.clip(q[0],-.2,.2)*.6;INC[i]=np.clip(INC[i],[-.25,-.6,-.35],[.85,.6,.35])
    INC=g1(mf(np.maximum(INC,0),7,axis=0)-mf(np.maximum(-INC,0),7,axis=0),FPS*.13,axis=0)
# ponta do indicador exatamente na tecla: corrige o alvo de cada toque pela ponta real do dedo
ALV={}
for e in KH['l']+KH['r']:
    if len(e)>=7 and e[6]=='aponta' and e[2]=='W': ALV[id(e)]=e[3].copy()
for it in range(5):
    mx=0
    for s_ in 'lr':
        for e in KH[s_]:
            if id(e) not in ALV: continue
            i=int(round((TS+(e[0]+e[1])/2)*FPS));st,_=monta(i,INC[i]);R,P=pose(st);j=BI['index_03_'+s_];tip=P[j]+R[j]@(TL[j]-HD[j]);err=ALV[id(e)]-tip
            e[3][:]=e[3]+err*.9;mx=max(mx,np.linalg.norm(err))
    print('dedo erro max cm',round(mx*100,2))
FALTA=np.zeros((N,2));LK=np.zeros((N,2))
for i in range(N):
    st,NZi=monta(i,INC[i]);R,P=pose(st);RT,pT=MT[i];OP[i]=P[1+0] if False else P[BI['pelvis']];OR[i]=Ro.from_matrix(R).as_quat();NP[i]=NZi[0];NQ[i]=Ro.from_matrix(NZi[1]).as_quat();LK[i]=st['v']
    for j,s in enumerate('lr'): FALTA[i,j]=np.linalg.norm(P[BI['hand_'+s]]-st['mao'][s][0])
if __name__=='__main__':
    print('quadros',N,'segundos %.1f'%TT,'falta mao max cm',(FALTA.max(0)*100).round(1));
    for j in(0,1):
        b=np.nonzero(FALTA[:,j]>.03)[0]
        if len(b): print('lr'[j],[round(float(ts[x]),1) for x in b[::6]])
    TR=np.array([m[1] for m in MT]);TQ=Ro.from_matrix(np.array([m[0] for m in MT])).as_quat()
    np.savez_compressed('out/anim.npz',R=OR,P=OP,TR=TR,TQ=TQ,porta=porta,tampa=tampa,vol=vol,ester=E[:,3],dist=dist,V=V,AC=AC,marcha=marcha,chave=chave,NP=NP,NQ=NQ,TS=TS,TP=TP,PE=np.array([[PE[i][s][3] for s in'lr'] for i in range(N)]),h=E[:,2],BX=E[:,0]-np.cos(E[:,2])*rota.XT,BY=E[:,1]-np.sin(E[:,2])*rota.XT,passos=np.array([[TS+p[2],0 if p[0]=='l' else 1,*W2L(*p[3])] for p in Pd if p[2]>0 and p[3][2]<.1]))

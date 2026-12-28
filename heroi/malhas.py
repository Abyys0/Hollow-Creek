# protagonista: todas as malhas em pose de repouso -> out/m0.npz
import rend;rend.clean();import bpy,numpy as np,corpo as C
from camisa import st0
from esq import *
from scipy.spatial import cKDTree
rgb=lambda r,g,b:(np.array([r,g,b])/255.)**2.2
R,Pj=pose(st0());MB=np.concatenate([R,(Pj-np.einsum('nij,nj->ni',R,HD))[:,:,None]],2)
lbs=lambda V,W:(lambda T:np.einsum('nij,nj->ni',T[:,:,:3],V)+T[:,:,3])(np.einsum('nb,bij->nij',W,MB))
def inv(V,W): T=np.einsum('nb,bij->nij',W,MB);return np.linalg.solve(T[:,:,:3],(V-T[:,:,3])[:,:,None])[:,:,0]
O={}
def finaliza(n,co,no,uv,vi,tris,W,col=None):
    """vertices por canto -> soldados por (vertice,uv)"""
    key=np.hstack([vi[:,None],np.round(uv*16384).astype(np.int64)]);_,ix,iv=np.unique(key,axis=0,return_index=True,return_inverse=True);v=vi[ix];w=W[v];k=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,k,1);ww/=ww.sum(1,keepdims=True)+1e-12
    O[n]=dict(V=co[v].astype(np.float32),N=no[v].astype(np.float32),U=uv[ix].astype(np.float32),F=iv.reshape(-1)[tris].astype(np.uint32),K=k.astype(np.uint8),W=ww.astype(np.float32),C=(np.ones((len(v),3)) if col is None else col[v]).astype(np.float32),I=v);print(n,len(v),len(tris))
def malha(n,V,F,W,UV=None,sub=0,col=None,suave=True,dec=0):
    """V,F(listas),W denso; UV por canto na ordem das faces"""
    V=np.asarray(V,float);me=bpy.data.meshes.new(n);me.from_pydata(V.tolist(),[],[list(map(int,f)) for f in F]);uv=me.uv_layers.new(name='uv')
    if UV is not None: uv.data.foreach_set('uv',np.asarray(UV,np.float32).ravel())
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o);A=np.asarray(W)
    if sub or dec:
        ks=[j for j in range(NB) if A[:,j].max()>.002]
        for j in ks:
            g=o.vertex_groups.new(name=str(j))
            for i in np.nonzero(A[:,j]>.001)[0]: g.add([int(i)],float(A[i,j]),'REPLACE')
        if col is not None:
            for c in range(3):
                g=o.vertex_groups.new(name='c%d'%c)
                for i in range(len(V)): g.add([i],float(col[i,c]),'REPLACE')
        
        if sub: m=o.modifiers.new('s','SUBSURF');m.levels=sub;m.boundary_smooth='PRESERVE_CORNERS'
        if dec: m=o.modifiers.new('d','DECIMATE');m.ratio=dec
        me2=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));gn=[g.name for g in o.vertex_groups];nv=len(me2.vertices);W2=np.zeros((nv,NB));c2=np.zeros((nv,3))
        for i,v in enumerate(me2.vertices):
            for g in v.groups:
                q=gn[g.group]
                if q[0]=='c': c2[i,int(q[1])]=g.weight
                else: W2[i,int(q)]=g.weight
        A=W2/(W2.sum(1,keepdims=True)+1e-12);col=c2 if col is not None else None;me=me2
    me.polygons.foreach_set('use_smooth',[suave]*len(me.polygons));me.calc_loop_triangles();nl=len(me.loops);u=np.zeros(nl*2,np.float32);me.uv_layers[0].data.foreach_get('uv',u);vi=np.zeros(nl,np.int32);me.loops.foreach_get('vertex_index',vi);co=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)
    if suave: no=np.array([v.normal for v in me.vertices]);finaliza(n,co,no,u.reshape(-1,2).astype(np.float64),vi,np.array([t.loops for t in me.loop_triangles]),A,col)
    else:
        cn=np.array([list(c.vector) for c in me.corner_normals]);T=np.array([t.loops for t in me.loop_triangles]);w=A[vi];finaliza(n,co[vi],cn,u.reshape(-1,2).astype(np.float64),np.arange(nl),T,w,None if col is None else col[vi])
    return co,A
def junta(n,L):
    o=0;D={k:[] for k in'VNUFKWC'}
    for p in L:
        q=O.pop(p)
        for k in D: D[k].append(q[k]+o if k=='F' else q[k])
        o+=len(q['V'])
    O[n]={k:np.concatenate(v) for k,v in D.items()}
rig=lambda n,b:np.eye(NB)[np.full(n,BI[b])]
# ---------------------------------------------------------------- camisa (tecido simulado)
d=np.load('out/cs_b.npz');Z=d['posed'].astype(float);WS=d['W'];SF=d['F'];SUV=d['UV'];nS=len(Z)
def nrm(V,F):
    F=np.asarray(F);n=np.zeros_like(V);a=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]) if F.shape[1]==4 else np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for i in range(F.shape[1]): np.add.at(n,F[:,i],a)
    return un(n)
ed=np.unique(np.sort(np.concatenate([SF[:,[i,(i+1)%4]] for i in range(4)]),1),axis=0);import scipy.sparse as sp
Ad=sp.coo_matrix((np.ones(2*len(ed)),(np.r_[ed[:,0],ed[:,1]],np.r_[ed[:,1],ed[:,0]])),(nS,nS)).tocsr();dg=np.asarray(Ad.sum(1)).ravel();lap=lambda X:Ad@X/dg[:,None]
eb,ec=np.unique(np.sort(np.concatenate([SF[:,[i,(i+1)%4]] for i in range(4)]),1),axis=0,return_counts=True);bd=eb[ec==1];Bd=sp.coo_matrix((np.ones(2*len(bd)),(np.r_[bd[:,0],bd[:,1]],np.r_[bd[:,1],bd[:,0]])),(nS,nS)).tocsr();isb=np.asarray(Bd.sum(1)).ravel()>0
def liso(X,it,l=.5):
    for _ in range(it):
        Y=X+l*(lap(X)-X);b=Bd@X/2;Y[isb]=(X+l*(b-X))[isb];X=Y
    return X
Z=Z+0;Z2=liso(liso(Z,14),14,-.51);Z=.12*Z+.88*Z2   # tira ruido fino da simulacao, mantem as dobras

from scipy.sparse.csgraph import connected_components as cc
su=C.clo('clothes/male_casualsuit06');SV=C.cv(su[0]);n=len(SV);e=np.array([(f[i],f[(i+1)%len(f)]) for f in su[2] for i in range(len(f))]);nc,lab=cc(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)),False);jk=[k for k in range(nc) if SV[lab==k][:,2].max()<1.15][0]
def sel(V,T,F,FT,W,ok):
    L=[(f,t) for f,t in zip(F,FT) if ok(f)];use=np.unique(np.concatenate([f for f,_ in L]));mp={v:i for i,v in enumerate(use)};return V[use],[[mp[v] for v in f] for f,_ in L],W[use],np.array([T[t] for _,ft in L for t in ft]),use
JV,JF,JW,JU,_=sel(SV,su[1],su[2],su[3],su[4],lambda f:lab[f[0]]==jk and SV[f][:,2].min()<.955)
jco,jA=malha('jeans',JV,JF,JW,JU,sub=1);jp=lbs(jco,jA);jn=nrm(jp,O['jeans']['I'][O['jeans']['F'].astype(int)])
SN=nrm(Z,SF)
def fora(P,Q,Qn,g,it=6,m=None):
    """afasta P da superficie Q ate folga g"""
    t=cKDTree(Q);P=P.copy()
    for _ in range(it):
        ds,ix=t.query(P,k=4);w=1/(ds+1e-4);w/=w.sum(1,keepdims=True);nn=un((Qn[ix]*w[:,:,None]).sum(1));h=((P-(Q[ix]*w[:,:,None]).sum(1))*nn).sum(1);a=np.clip(g-h,0,.02)*(ds[:,0]<.035);P+=nn*a[:,None]
    return P
rk=np.clip((1.06-Z[:,2])/.06,0,1)[:,None]
for _ in range(4):
    Y=fora(Z,jp,jn,.0065,it=3);Z=Z+(Y-Z)*rk;Y=liso(Z,8);Z=Z+(Y-Z)*rk*.9
Y=fora(Z,jp,jn,.004,it=3);Z=Z+(Y-Z)*rk
# ---------------------------------------------------------------- abertura da gola (botao de cima solto) e recorte
xc=0.;ztop=1.4655;zv=1.405;hw=lambda z:np.interp(z,[zv,ztop,1.5],[.0,.017,.019])
fc=Z[SF].mean(1);cut=(fc[:,1]<-.02)&(fc[:,2]>zv)&(np.abs(fc[:,0]-xc)<hw(fc[:,2])+.0045)
SF2=SF[~cut];SUV2=SUV[~cut];bodyS=[Z,SF2]
# atributo: distancia ate a barra e ate o punho (para faixas e costura)
sc,sl=cc(Bd,False);loops={}
for g in np.unique(sl[isb]):
    i=np.nonzero((sl==g)&isb)[0];loops['gola' if Z[i][:,2].min()>1.4 else 'barra' if len(i)>200 else ('punho_l' if Z[i][:,0].mean()>0 else 'punho_r')]=i
from scipy.sparse.csgraph import dijkstra
ew=np.linalg.norm(Z[ed[:,0]]-Z[ed[:,1]],axis=1);We=sp.coo_matrix((np.r_[ew,ew],(np.r_[ed[:,0],ed[:,1]],np.r_[ed[:,1],ed[:,0]])),(nS,nS)).tocsr()
DB={k:dijkstra(We,indices=v,min_only=True) for k,v in loops.items()};dpun=np.minimum(DB['punho_l'],DB['punho_r']);_z=[dpun,DB['barra'].copy()]
for _q in _z:
    for _ in range(30): _n=lap(_q[:,None])[:,0];_n[isb]=_q[isb];_q[:]=_q+.6*(_n-_q)
DB['barra']=_z[1]
Q=inv(Z,WS);malha('camisa',Q,SF2,WS,SUV2.reshape(-1,2),col=np.stack([np.clip(dpun/.05,0,1),np.clip(DB['barra']/.05,0,1),np.clip(DB['gola']/.05,0,1)],1),dec=.42)
# ---------------------------------------------------------------- superficie da camisa (consulta)
SN=nrm(Z,SF);T_=cKDTree(Z)
def proj(P):
    ds,ix=T_.query(P,k=6);w=1/(ds**2+1e-6);w/=w.sum(-1,keepdims=True);return (Z[ix]*w[...,None]).sum(-2),un((SN[ix]*w[...,None]).sum(-2)),(WS[ix]*w[...,None]).sum(-2)
def grade(nu,nv,fecha=False): return [[i*nv+j,((i+1)%nu)*nv+j,((i+1)%nu)*nv+j+1,i*nv+j+1] for i in range(nu if fecha else nu-1) for j in range(nv-1)]
def placa(n,P,Nn,F,W,esp,col,colb=None,UV=None):
    """da espessura: frente P, verso P-N*esp, bordas"""
    F=np.asarray(F);N_=len(P);e=np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]);s=set(map(tuple,e));br=[(a,b) for a,b in s if (b,a) not in s];FF=[list(f) for f in F]+[[f[3]+N_,f[2]+N_,f[1]+N_,f[0]+N_] for f in F]+[[b,a,a+N_,b+N_] for a,b in br];c=np.r_[col,col if colb is None else colb]
    malha(n,inv(np.r_[P,P-Nn*esp],np.r_[W,W]),FF,np.r_[W,W],np.array([UV[i] for f in FF for i in f]),col=c)
GU=(.70,.02,.28,.96);VINHO=rgb(98,20,28);CREME=rgb(222,208,176);BRANCO=np.ones(3)
# gola: pe + folha dobrada
gi=loops['gola'];gp=Z[gi];ax0=np.array([0,gp[:,1].mean()+.004]);ang=np.arctan2(gp[:,0]-ax0[0],-(gp[:,1]-ax0[1]));o=np.argsort(ang)
def aro(a): a=(a+np.pi)%(2*np.pi)-np.pi;k=np.r_[ang[o]-2*np.pi,ang[o],ang[o]+2*np.pi];return np.stack([np.interp(a,k,np.tile(gp[o][:,c],3)) for c in range(3)],-1)
nu=151;a0=np.radians(14.5);_t=np.linspace(-1,1,4001);_c=np.cumsum(1+7*np.exp(-(1-np.abs(_t))/.045));th=np.interp(np.linspace(0,1,nu),(_c-_c[0])/(_c[-1]-_c[0]),a0+(_t+1)/2*(2*np.pi-2*a0));A=aro(th);t_=(th-np.pi)/(np.pi-a0);fr=np.abs(t_)**2.2          # 0 atras, 1 na frente
from scipy.ndimage import gaussian_filter1d as g1
A=g1(A,2.5,axis=0,mode='nearest');rad=un(np.stack([np.sin(th),-np.cos(th),0*th],1))
alt=.041*(1-fr)+.026*fr;Bt=A.copy();Bt[:,2]+=alt;rN=np.stack([.0605*np.sin(th)*1.0,-.0605*np.cos(th)-.0],1);cN=np.array([0,-.018+.004])
B2=cN+np.stack([np.sin(th)*.0655,-np.cos(th)*np.where(np.abs(th-np.pi)<np.pi/2,.050,.066)],1);Bt[:,:2]=B2*.78+A[:,:2]*.22;Bt[:,:2]=np.where((np.abs(t_)>.93)[:,None],Bt[:,:2],Bt[:,:2]);Bt=g1(Bt,3,axis=0,mode='nearest')
Lf=.043+.027*np.clip((np.abs(t_)-.62)/.38,0,1)**1.5
# caminho geodesico para fora sobre a camisa
ns=26;P=A.copy();P[:,2]-=.002;d0=rad.copy();d0[:,2]-=.35;d0+=np.stack([np.sign(np.sin(th))*np.clip((np.abs(t_)-.75)/.25,0,1)*.95,0*th,0*th],1);dirr=un(d0);M=[P];st=Lf/(ns-1)
for k in range(ns-1):
    q,nn,_=proj(P);dd=un(dirr-(dirr*nn).sum(1,keepdims=True)*nn);P=P+dd*st[:,None];q,nn,_=proj(P);P=P+nn*((q-P)*nn).sum(1,keepdims=True);P=g1(P,1.2,axis=0,mode='nearest');dirr=dd;M.append(P)
M=np.stack(M,1);_,Mn,_=proj(M.reshape(-1,3));Mn=Mn.reshape(M.shape);s=np.linspace(0,1,ns)[None,:,None]
pe=np.stack([A+(Bt-A)*k-rad*(.0035*np.sin(k*np.pi)) for k in np.linspace(-.18,1,7)],1)
alvo=M+Mn*(.0050+.0015*np.sin(s*np.pi));topo=Bt[:,None]+rad[:,None]*.0052;k=np.clip(s/.72,0,1);k=k*k*(3-2*k);lin=topo+(M[:,-1:]+Mn[:,-1:]*.005-topo)*s;fol=lin*(1-k)+alvo*k
rol=np.stack([Bt+rad*(.0026-.0026*np.cos(a))+np.array([0,0,1.])*.0026*np.sin(a) for a in np.linspace(.35,2.7,4)],1);G=np.concatenate([pe,rol,fol[:,1:]],1);nv=G.shape[1]
for _ in range(3):
    G[:,7:-1]=G[:,7:-1]*.5+.25*(G[:,6:-2]+G[:,8:]);H_=G[:,12:].reshape(-1,3);q,nn,_=proj(H_);h=((H_-q)*nn).sum(1);H_+=nn*np.clip(.0042-h,0,.01)[:,None];G[:,12:]=H_.reshape(nu,-1,3)
F=[f[::-1] for f in grade(nu,nv)];G_=G.reshape(-1,3);Gn=nrm(G_,F)
if (Gn.reshape(nu,nv,3)[nu//2,-1]@Mn[nu//2,-1])<0: F=grade(nu,nv);Gn=nrm(G_,F)
dist=np.zeros((nu,nv));dist[:,::-1][:,1:]=np.cumsum(np.linalg.norm(np.diff(G[:,::-1],axis=1),axis=2),1);arc=np.r_[0,np.cumsum(np.linalg.norm(np.diff(G[:,-6],axis=0),axis=1))]
lado=lambda k:np.linalg.norm(G-G[k][None],axis=2);dend=np.minimum(dist,np.minimum(np.where(np.arange(nv)[None]>11,lado(0),1),np.where(np.arange(nv)[None]>11,lado(-1),1)))
ug=lambda d_,a_:np.stack([GU[0]+GU[2]*np.clip(d_/.05,.02,.98),GU[1]+GU[3]*np.clip(a_,.01,.99)],-1)
UVg=ug(dend,np.tile((arc/arc[-1])[:,None],(1,nv))).reshape(-1,2);UVb=ug(np.full(nu*nv,.045),np.tile(np.arange(nv)/nv,nu))
_,_,wn=proj(G_);nk=np.eye(NB)[BI['neck_01']];kk=(np.clip(1-np.arange(nv)/14.,0,1)[None]*.55+0*dist).reshape(-1,1);wg=wn*(1-kk)+nk*kk;placa('gola',G_,Gn,F,wg,.0017,np.ones((len(G_),3)),None,np.r_[UVg,UVb])
# carcela: vista abotoada + abas abertas
def tira(n,cx,z0_,z1,w,off,lift,cor,nx=9,nz=22):
    z=np.linspace(z0_,z1,nz);wz=w if callable(w) else (lambda z_:w);w=wz(z1);x=np.linspace(-w/2,w/2,nx);P=np.stack([np.stack([cx(z_)+x*wz(z_)/w,np.full(nx,-.3),np.full(nx,z_)],1) for z_ in z]);q=P.reshape(-1,3)
    fm=(SN[:,1]<-.15);tf=cKDTree(Z[fm][:,[0,2]]);ds,ix=tf.query(q[:,[0,2]],k=5);w_=1/(ds**2+1e-6);w_/=w_.sum(1,keepdims=True);y=(Z[fm][ix][:,:,1]*w_).sum(1);nn=un((SN[fm][ix]*w_[:,:,None]).sum(1));q=np.stack([q[:,0],y,q[:,2]],1)+nn*off+nn*(np.tile(lift(x),nz))[:,None];W_=(WS[fm][ix]*w_[:,:,None]).sum(1);F=grade(nz,nx);n2=nrm(q,F)
    if n2[0,1]>0: F=[f[::-1] for f in F];n2=nrm(q,F)
    bx=np.tile(w/2-np.abs(x),nz)*wz(z_ if False else z1)/w;UV_=ug(.030+np.clip(bx,0,.015),np.repeat(np.linspace(0,1,nz),nx)*.2);placa(n,q,n2,F,W_,.0016,np.ones((len(q),3)),None,np.r_[UV_,UV_]);return q,nn,W_
wf=lambda z:float(np.interp(z,[zv,ztop],[.0158,.029]))
q0=tira('carc1',lambda z:0*z+0.,1.318,zv+.004,.031,.0026,lambda x:0*x,VINHO*1.02);
tira('carc2',lambda z:-(hw(z)+wf(z)/2),zv-.002,ztop+.004,wf,.0026,lambda x:.002*np.clip((x+.0)/.015,0,1),VINHO*1.02);tira('carc3',lambda z:(hw(z)+wf(z)/2),zv-.002,ztop+.004,wf,.0026,lambda x:.002*np.clip(-(x)/.015,0,1),VINHO*1.02)
def disco(n,cen,nn,W_,r,h,cor,seg=20,furos=True,rep=True):
    t=un(np.cross([0,0,1.],nn));b=np.cross(nn,t);P=[];c=[];pr=[(0,h*.55),(r*.55,h*.55),(r*.70,h*.95),(r*.90,h),(r,h*.7),(r,0)]
    for rr,hh in pr:
        for i in range(seg): a=i/seg*2*np.pi;P.append(cen+nn*hh+(t*np.cos(a)+b*np.sin(a))*rr);k=1.;c.append(cor*k)
    F=[]
    for j in range(len(pr)-1):
        for i in range(seg): F.append([j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i])
    P=np.array(P);W2=np.tile(W_,(len(P),1));q=nrm(P,F)
    if (q[-1]@(P[-1]-cen))<0: F=[f[::-1] for f in F]
    malha(n,inv(P,W2) if furos else P,F,W2,np.zeros((len(F)*4,2)),col=np.array(c))
    for m in range(4 if furos else 0):
        a=m*np.pi/2+np.pi/4;ce=cen+nn*(h*.56)+(t*np.cos(a)+b*np.sin(a))*r*.27;P=np.array([ce+nn*.0002+(t*np.cos(x)+b*np.sin(x))*r*.11 for x in np.arange(8)/8*2*np.pi]);F=[[0,1,2,3],[0,3,4,7],[4,5,6,7]];q=nrm(P,F)
        if q[0]@nn<0: F=[f[::-1] for f in F]
        malha(n+'f%d'%m,inv(P,np.tile(W_,(8,1))),F,np.tile(W_,(8,1)),np.zeros((12,2)),col=np.tile(np.array([.02,.015,.012]),(8,1)))
bot=[]
for i,(x,z_) in enumerate(((0,1.388),(0,1.341),(-.028,1.444))):
    q=np.array([[x,-.25,z_]]);fm=SN[:,1]<-.15;ds,ix=cKDTree(Z[fm][:,[0,2]]).query(q[:,[0,2]],k=6);w_=1/(ds**2+1e-6);w_/=w_.sum();nn=un((SN[fm][ix[0]]*w_[0][:,None]).sum(0));ce=np.array([x,(Z[fm][ix[0]][:,1]*w_[0]).sum(),z_])+nn*.0030;disco('bot%d'%i,ce,nn,(WS[fm][ix[0]]*w_[0][:,None]).sum(0),.0056,.0024,CREME*.92);bot+=['bot%d'%i]+['bot%df%d'%(i,m) for m in range(4)]
junta('gola',['gola','carc1','carc2','carc3']);junta('botoes',bot)
# bordado e cracha
def cola(n,cx,cz,w,h,off,uv,nx=24,ny=12,rig_=False,esp=None):
    x=np.linspace(-w/2,w/2,nx);z=np.linspace(-h/2,h/2,ny);X_,Z_=np.meshgrid(x,z);q=np.stack([cx+X_.ravel(),0*X_.ravel(),cz+Z_.ravel()],1);fm=SN[:,1]<-.15;ds,ix=cKDTree(Z[fm][:,[0,2]]).query(q[:,[0,2]],k=6);w_=1/(ds**2+1e-6);w_/=w_.sum(1,keepdims=True);q[:,1]=(Z[fm][ix][:,:,1]*w_).sum(1);nn=un((SN[fm][ix]*w_[:,:,None]).sum(1));W_=(WS[fm][ix]*w_[:,:,None]).sum(1)
    U=np.stack([uv[0]+(X_.ravel()/w+.5)*uv[2],uv[1]+(Z_.ravel()/h+.5)*uv[3]],1)
    if rig_: # placa rigida: plano ajustado, apoiada nos pontos mais altos
        c0=q.mean(0);nm=un(nn.mean(0));ux=un(np.array([1,0,0])-nm*nm[0]);uz=np.cross(ux,nm);uz=uz if uz[2]>0 else -uz;h_=((q-c0)@nm).max();q=c0+nm*(h_+off)+X_.ravel()[:,None]*ux+Z_.ravel()[:,None]*uz;nn=np.tile(nm,(len(q),1))  # pesos de cada ponto iguais aos da camisa embaixo: dobra junto e nunca atravessa
    else: q=q+nn*off
    F=grade(ny,nx);n2=nrm(q,F)
    if n2[0,1]>0: F=[f[::-1] for f in F]
    return q,nn,F,W_,U
q,nn,F,W_,U=cola('logo',.088,1.352,.078,.039,.0011,(.02,.52,.60,.30));malha('logo',inv(q,W_),F,W_,U[np.array(F)].reshape(-1,2))
q,nn,F,W_,U=cola('cracha',-.090,1.350,.074,.027,.0032,(.02,.02,.60,.219),nx=16,ny=8,rig_=True);malha('cracha',inv(q,W_),F,W_,U[np.array(F)].reshape(-1,2));N_=len(q);F=np.array(F);e=np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]);s_=set(map(tuple,e));br=[(a,b) for a,b in s_ if (b,a) not in s_];q2=np.r_[q,q-nn*.0022];W2=np.r_[W_,W_];malha('cracha_b',inv(q2,W2),[[b,a,a+N_,b+N_] for a,b in br]+[[f[3]+N_,f[2]+N_,f[1]+N_,f[0]+N_] for f in F],W2,np.full(((len(br)+len(F))*4,2),.985))
# ---------------------------------------------------------------- relogio digital no pulso esquerdo
bV=C.cv(C.BV);lb=np.unique(np.concatenate([f for f,g in zip(C.BF,C.BG) if g=='body']));LB=bV[lb]
def anel(cen,ax,x0,y0,ang_,raio=.06):
    """raio do antebraco em cada angulo"""
    d=LB-cen;h=d@ax;m=(np.abs(h)<.012)&(np.linalg.norm(d,axis=1)<raio);p=d[m];a=np.arctan2(p@y0,p@x0);r=np.hypot(p@x0,p@y0);o=np.argsort(a);a=a[o];r=r[o];return np.interp(ang_,np.r_[a-2*np.pi,a,a+2*np.pi],np.tile(r,3))
def caixa(n,cen,X,Y,Z_,sx,sy,sz,ch,cor,b,uvtopo=None):
    """caixa chanfrada; Z_ para fora"""
    P=[];c=[]
    for z,k in((-sz/2,0),(sz/2-ch,0),(sz/2,ch)):
        for x,y in((-1,-1+.28),(-1+.28,-1),(1-.28,-1),(1,-1+.28),(1,1-.28),(1-.28,1),(-1+.28,1),(-1,1-.28)): P.append(cen+X*(x*(sx/2-k))+Y*(y*(sy/2-k))+Z_*z)
    F=[[j*8+i,j*8+(i+1)%8,j*8+8+(i+1)%8,j*8+8+i] for j in(0,1) for i in range(8)]+[[16,17,18,19],[16,19,20,23],[20,21,22,23]];P=np.array(P);q=nrm(P,F)
    if q[0]@(P[0]-cen)<0: F=[f[::-1] for f in F]
    malha(n,P,F,rig(len(P),b),np.zeros((len(F)*4,2)),col=np.tile(cor,(len(P),1)),suave=False)
h0,e0=H('hand_l'),H('lowerarm_l');axw=un(h0-e0);dors=-PN['l'];dors=un(dors-(dors@axw)*axw);lat=np.cross(axw,dors);cw=h0-axw*.030
an=np.linspace(0,2*np.pi,41)[:-1];r=np.maximum(anel(cw,axw,dors,lat,an),.020);r=np.convolve(np.r_[r[-4:],r,r[:4]],np.ones(5)/5,'same')[4:-4]+.0012
preto=rgb(26,26,28);aco=rgb(120,122,124);P=[];pf=((-.0088,0),(-.0088,.0024),(-.0070,.0030),(.0070,.0030),(.0088,.0024),(.0088,0))
for i,a in enumerate(an):
    for t,h in pf: k=.80+.20*np.clip(abs(((a+np.pi)%(2*np.pi))-np.pi)/1.2,0,1)*1.; P.append(cw+(dors*np.cos(a)+lat*np.sin(a))*(r[i]+h)+axw*t*k*1.05)
P=np.array(P);F=grade(40,6,True);q=nrm(P,F)
if q[3]@(P[3]-cw)<0: F=[f[::-1] for f in F]
malha('rel_p',P,F,rig(len(P),'lowerarm_l'),np.zeros((len(F)*4,2)),col=np.tile(preto,(len(P),1)))
rt=r[0];ct=cw+dors*(rt+.0050);caixa('rel_c',ct,axw,lat,dors,.036,.034,.0095,.0022,preto*1.15,'lowerarm_l');caixa('rel_m',ct+dors*.0045,axw,lat,dors,.0295,.0275,.0024,.0008,aco,'lowerarm_l')
for k,(x,y) in enumerate(((.0185,.009),(.0185,-.009),(-.0185,.009),(-.0185,-.009))): caixa('rel_b%d'%k,ct+lat*np.sign(x)*.0172+axw*y*1.0,axw,lat*np.sign(x),dors,.0045,.003,.003,.0006,aco,'lowerarm_l')
# visor: quem le e o dono: 'para cima' do visor aponta para o lado do polegar
P=np.array([ct+dors*.00578+axw*x+lat*y for y in(-.0112,.0112) for x in(-.0122,.0122)]);thumb=un(H('thumb_01_l')-H('pinky_01_l'));up=lat if lat@thumb>0 else -lat;dir_=np.cross(up,dors);VU=(.02,.27,.30,.24);U=np.stack([VU[0]+VU[2]*(((P-ct)@dir_)/.0244+.5),VU[1]+VU[3]*(((P-ct)@up)/.0224+.5)],1);F=[[0,1,3,2]];q=np.cross(P[1]-P[0],P[3]-P[0])
if q@dors<0: F=[[2,3,1,0]]
malha('visor',P,F,rig(4,'lowerarm_l'),U[np.array(F)].reshape(-1,2));junta('relogio',['rel_p','rel_c','rel_m']+['rel_b%d'%k for k in range(4)])
# ---------------------------------------------------------------- lanterna de aluminio na mao direita
f0,pn=F0['r'],PN['r'];gx=un(H('index_01_r')-H('pinky_01_r'));gx=un(gx-(gx@pn)*pn);TILT=.42;gx=un(gx*np.cos(TILT)+un(f0-(f0@gx)*gx)*np.sin(TILT));RL=.0155
cl=(H('index_01_r')+H('pinky_01_r')+2*H('middle_01_r'))/4-f0*.004+pn*(RL+.0125);_g=np.load('out/garra.npz');cl=_g['cl'];gx=_g['gx'];LANT=dict(c=cl,dir=gx,pn=pn)
al=rgb(44,45,48);al2=rgb(30,30,33);perf=[(-.098,.0,0),(-.098,.0125,0),(-.096,.0160,0),(-.082,.0162,0),(-.0805,.0150,1),(-.0790,.0150,1),(-.0775,.0155,2),(.040,.0155,2),(.0415,.0150,1),(.043,.0150,1),(.0445,.0160,0),(.060,.0160,0),(.074,.0225,0),(.090,.0262,0),(.0905,.0250,1),(.0925,.0250,1),(.093,.0265,0),(.106,.0268,0),(.108,.0260,0),(.108,.0232,1)]
g2=un(np.cross(gx,pn));sg_=40;P=[];c=[]
for x,rr,t in perf:
    for i in range(sg_): a=i/sg_*2*np.pi;P.append(cl+gx*(x+.012)+(pn*np.cos(a)+g2*np.sin(a))*max(rr,.0002));c.append((al,al2*.6,al*.9)[t])
P=np.array(P);F=[[j*sg_+i,j*sg_+(i+1)%sg_,(j+1)*sg_+(i+1)%sg_,(j+1)*sg_+i] for j in range(len(perf)-1) for i in range(sg_)];q=nrm(P,F);i=sg_*7
if q[i]@(P[i]-cl-gx*((P[i]-cl)@gx))<0: F=[f[::-1] for f in F]
u_=np.array([[ (k//sg_), (k%sg_)/sg_ ] for k in range(len(P))],float);uvl=[]
for f in F:
    j=min(v//sg_ for v in f);i=[v%sg_ for v in f];w0=(0 in i and sg_-1 in i)
    for v in f: a_=v%sg_;uvl.append([(perf[v//sg_][0])/.0975,((a_ if not(w0 and a_==0) else sg_)/sg_)] if perf[j][2]==2 else [0.031,0.031])
malha('lanterna',P,F,rig(len(P),'hand_r'),np.array(uvl),col=np.array(c))
o_=O['lanterna'];rel=(o_['V']-cl)@gx-.012;o_['C'][(rel>-.079)&(rel<.041)]*=.85
caixa('lbot',cl+gx*.062-pn*.0165,gx,g2,-pn,.013,.011,.004,.0014,rgb(20,20,21),'hand_r')
# refletor + lente
P=[];c=[];pr=[(.108,.0232),(.100,.0190),(.093,.0120),(.089,.0040),(.090,.0002)]
for x,rr in pr:
    for i in range(sg_): a=i/sg_*2*np.pi;P.append(cl+gx*(x+.012)+(pn*np.cos(a)+g2*np.sin(a))*rr);c.append([rr/.0232,0,0])
F=[[j*sg_+i,j*sg_+(i+1)%sg_,(j+1)*sg_+(i+1)%sg_,(j+1)*sg_+i] for j in range(len(pr)-1) for i in range(sg_)];P=np.array(P);q=nrm(P,F)
if q[sg_]@gx<0: F=[f[::-1] for f in F]
malha('refletor',P,F,rig(len(P),'hand_r'),np.array([[c[v][0],0] for f in F for v in f]),col=np.tile(rgb(210,210,205),(len(P),1)));junta('lanterna',['lanterna','lbot'])
# ---------------------------------------------------------------- tenis
sh=C.clo('clothes/shoes05');malha('tenis',C.cv(sh[0]),sh[2],sh[4],np.array([sh[1][t] for ft in sh[3] for t in ft]),sub=1)
o_=O['tenis'];V=o_['V'].astype(float);N=o_['N'].astype(float);sx=np.sign(V[:,0]);tT=(.2240-(-V[:,1]*1.))/-.2766+1;hs=.0125+.004*np.clip((tT-.85)/.15,0,1)+.004*np.clip((.12-tT)/.12,0,1)
hn=N*[1,1,0];hn=hn/(np.linalg.norm(hn,axis=1,keepdims=True)+.15);k=np.clip((hs-V[:,2])/.0035,0,1);V2=V+hn*(.0034*k)[:,None];V2[:,2]=np.where((V[:,2]<-.004)&(k>0),np.minimum(V[:,2],-.0159*np.clip((V[:,2]+.004)/-.006,0,1)-.004*(1-np.clip((V[:,2]+.004)/-.006,0,1))),V2[:,2])
F_=o_['F'].astype(int);_,iv=np.unique(np.round(V,6),axis=0,return_inverse=True);iv=iv.reshape(-1);nn_=np.zeros((iv.max()+1,3));fnn=np.cross(V2[F_[:,1]]-V2[F_[:,0]],V2[F_[:,2]]-V2[F_[:,0]])
for i in range(3): np.add.at(nn_,iv[F_[:,i]],fnn)
o_['V']=V2.astype(np.float32);o_['N']=un(nn_)[iv].astype(np.float32)
def tubo(n,pts,W_,rx,ry,cor,seg=6,nref=None):
    """fita arredondada ao longo de pts; nref = normal da superficie por ponto"""
    P_=np.asarray(pts,float);T=un(np.gradient(P_,axis=0));N_=nref-(nref*T).sum(1,keepdims=True)*T;N_=un(N_);B=np.cross(T,N_);a=np.arange(seg)/seg*2*np.pi;V=(P_[:,None]+B[:,None]*(rx*np.cos(a))[None,:,None]+N_[:,None]*(ry*np.sin(a))[None,:,None]).reshape(-1,3);m=len(P_);F=[[i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j] for i in range(m-1) for j in range(seg)];q=nrm(V,F)
    if q[seg]@(V[seg]-P_[1])<0: F=[f[::-1] for f in F]
    W2=np.repeat(W_,seg,0) if W_.shape[0]==m else np.repeat(W_[None],len(V),0);malha(n,V,F,W2,np.zeros((len(F)*4,2)),col=np.tile(cor,(len(V),1)))
import scipy.interpolate as si
Vt=o_['V'].astype(float);Nt=o_['N'].astype(float);Wt=np.zeros((len(Vt),NB));np.put_along_axis(Wt,o_['K'].astype(int),o_['W'].astype(float),1);up=(Nt[:,2]>.15);lac=[];CAD=rgb(214,206,186);TAMP=CAD
for sd in(1,-1):
    m=up&(np.sign(Vt[:,0])==sd)&(Vt[:,2]<.13);tk=cKDTree(Vt[m][:,:2]);ce=.1975*sd
    def sobre(x,y,h):
        q=np.stack([ce+x*sd,y],1);d_,ix=tk.query(q,k=6);w_=1/(d_**2+1e-7);w_/=w_.sum(1,keepdims=True);z=(Vt[m][ix][:,:,2]*w_).sum(1);n_=un((Nt[m][ix]*w_[:,:,None]).sum(1));return np.stack([q[:,0],q[:,1],z],1)+n_*np.asarray(h).reshape(-1,1),n_,(Wt[m][ix]*w_[:,:,None]).sum(1)
    yk=lambda t:.0526-t*.2766
    ts=[.505,.545,.585,.625,.665];u_=np.linspace(-1,1,13)
    for k,t0 in enumerate(ts):
        w0=.0195-.0015*k
        P_,n_,w_=sobre(u_*w0,np.full(13,yk(t0)),.0016+.0012*(1-u_**2));tubo('lac',P_,w_,.0024,.0009,CAD,nref=n_);nm_='lac%d_%d'%(k,sd);O[nm_]=O.pop('lac');lac.append(nm_)
        if k<len(ts)-1:
            for g_ in(-1,1):
                P_,n_,w_=sobre(u_*w0*g_*.96,yk(t0)+(yk(ts[k+1])-yk(t0))*(u_+1)/2,.0030+.0016*(1-u_**2)+.0007*(g_>0));tubo('lac',P_,w_,.0023,.0009,CAD,nref=n_);nm_='lax%d_%d_%d'%(k,sd,g_);O[nm_]=O.pop('lac');lac.append(nm_)
        for g_ in(-1,1):
            P_,n_,w_=sobre(np.array([g_*(w0+.0012)]),np.array([yk(t0)]),[.0008]);disco('ilh',P_[0],n_[0],w_[0],.0034,.0012,rgb(120,118,112),seg=10,furos=False);q_=O.pop('ilh');nm_='ilh%d_%d_%d'%(k,sd,g_);q_['V']=(q_['V']);O[nm_]=q_;lac.append(nm_)
    # laco
    y0=yk(.49)
    for g_ in(-1,1):
        a=np.linspace(0,2*np.pi,21);r=.021;x=g_*(.002+r*(1-np.cos(a))*.5*1.25);y=y0-.004*g_*0+.0085*np.sin(a)-.006*(1-np.cos(a))*.5;P_,n_,w_=sobre(x,y,.0050+.0045*np.sin(a/2)**2);tubo('lac',P_,w_,.0021,.0009,CAD,nref=n_);nm_='lo%d_%d'%(sd,g_);O[nm_]=O.pop('lac');lac.append(nm_)
        t_=np.linspace(0,1,14);P_,n_,w_=sobre(g_*(.002+.021*t_**.8),y0-.004-.026*t_+.004*np.sin(t_*5),.0052-.0026*t_);tubo('lac',P_,w_,.0020,.0009,CAD,nref=n_);nm_='pt%d_%d'%(sd,g_);O[nm_]=O.pop('lac');lac.append(nm_)
    P_,n_,w_=sobre(np.linspace(-.005,.005,7),np.full(7,y0),np.full(7,.0062));tubo('lac',P_,w_,.0042,.0026,CAD*.93,nref=n_);nm_='no%d'%sd;O[nm_]=O.pop('lac');lac.append(nm_)
junta('cadarco',lac)

# ---------------------------------------------------------------- pele
bV=C.cv(C.BV);bp=lbs(bV,C.BW);bd_g=Z[loops['gola']];tg=cKDTree(bd_g);tp=cKDTree(np.r_[Z[loops['punho_l']],Z[loops['punho_r']]]);dgola=tg.query(bp)[0];dp=tp.query(bp)[0];hd=np.abs(bV[:,0])>.40;dcam=T_.query(bp)[0]
kb=C.BW[:,[BI[x] for x in NM if x.startswith(('hand','index','middle','ring','pinky','thumb','lowerarm'))]].sum(1);kc=C.BW[:,[BI['head'],BI['neck_01']]].sum(1)
ok=(kb>.3)|(kc>.15)|(dgola<.055)|((dp<.075))|(np.abs(bV[:,0])>.27)|((np.abs(bp[:,0])<.07)&(bp[:,1]<-.03)&(bp[:,2]>1.33));ok&=(bV[:,2]>1.02)|(np.abs(bV[:,0])>.30)
pb=[(f,t) for f,t,g in zip(C.BF,C.BFT,C.BG) if g=='body' and all(ok[v] for v in f)]
nn_=T_.query(bp)[1];dop=np.minimum(dgola,dp);amt=.0035*np.clip(dop/.02,0,1)*((dcam<.03)&~isb[nn_]&(kc<.5)&(bp[:,2]>1.1));bN=nrm(bV,np.array([f for f,_ in pb]));bN=un(bN+1e-9)
def faz(n,fl):
    use=np.unique(np.concatenate([f for f,_ in fl]));mp={v:i for i,v in enumerate(use)};malha(n,bV[use]-bN[use]*amt[use][:,None],[[mp[v] for v in f] for f,_ in fl],C.BW[use],np.array([C.BT[t] for _,ft in fl for t in ft]),sub=1)
arm=np.abs(bp[:,0])>.13
faz('cab',[x for x in pb if not all(arm[v] for v in x[0])]);faz('mao',[x for x in pb if all(arm[v] for v in x[0])])
for n,c in(('olho','eyes/high-poly'),('sob','eyebrows/eyebrow010'),('cil','eyelashes/eyelashes01')): p=C.clo(c);malha(n,C.cv(p[0]),p[2],p[4],np.array([p[1][t] for ft in p[3] for t in ft]),sub=1 if n!='cil' else 1)
import pickle;pickle.dump(dict(O=O,R=R,P=Pj,Z=Z,SF=SF,loops=loops,bp=bp,LANT=LANT),open('out/m0.pkl','wb'));print({k:(len(v['V']),len(v['F'])) for k,v in O.items()},'tri',sum(len(v['F']) for v in O.values()))

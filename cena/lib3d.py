import numpy as np, math, json
from collections import defaultdict
def rotz(a): c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1.]])
def rotx(a): c,s=math.cos(a),math.sin(a);return np.array([[1.,0,0],[0,c,-s],[0,s,c]])
def roty(a): c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1.,0],[-s,0,c]])
TILE=dict(asphalt=4.0,road=5.0,conc=2.5,gar=3.5,brick=2.4,floor=2.6,wall=2.6,wall2=2.6,ceil=2.44,tilew=1.4,tilef=1.2,metalg=2.0,dirt=5.0,lam=2.2,carpet=2.0,corr=1.6,dmet=1.6,peg=.2,perf=.12,pnl=1.0,cv=1.6)
class Build:
    """tri: V-lit triangles; quad: L-lit quads (lightmap)."""
    def __init__(s,atl=None): s.tri=defaultdict(list);s.quads=defaultdict(list);s.grp='x';s.atl=atl;s.insts=[];s.stack=[(np.eye(3),np.zeros(3))]
    # transform
    def push(s,p=(0,0,0),rz=0,rx=0,ry=0,sc=1):
        R,t=s.stack[-1];R2=rotz(rz)@rotx(rx)@roty(ry)*sc;s.stack.append((R@R2,R@np.array(p,float)+t))
    def pop(s): s.stack.pop()
    def X(s,P): R,t=s.stack[-1];return np.asarray(P,float)@R.T+t
    def Xn(s,N): R,t=s.stack[-1];n=np.asarray(N,float)@R.T;return n/(np.linalg.norm(n,axis=-1,keepdims=True)+1e-12)
    def uvr(s,mat,name,sub=(0,0,1,1)):
        a=s.atl[mat];W,H=a['size'];x,y,w,h=a['r'][name];x0=x+w*sub[0];x1=x+w*sub[2];y0=y+h*sub[1];y1=y+h*sub[3]
        return (x0/W,1-y1/H,x1/W,1-y0/H)
    def put(s,mat,P,N,UV,C,E=(0,0)):
        P=s.X(P);N=s.Xn(N);n=len(P)
        C=np.broadcast_to(np.asarray(C,float),(n,3));E=np.asarray(E,float)
        if E.shape[-1]==2: E=np.concatenate([np.broadcast_to(E,(n,2)),np.zeros((n,1))],1)
        s.tri[(s.grp,mat)].append(np.hstack([P,N,np.asarray(UV,float),C,np.broadcast_to(E,(n,3))]).astype(np.float32))
    def quad(s,mat,o,u,v,uv=None,col=(1,1,1),L=0,g='I',e=(0,0),div=(1,1)):
        """o + u + v ; normal = u x v ; L>0 => lightmap density (px/m)"""
        o=np.array(o,float);u=np.array(u,float);v=np.array(v,float);n=np.cross(u,v);n/=np.linalg.norm(n)
        if L:
            w=s.X([o,o+u,o+u+v,o+v]);nn=s.Xn([n])[0]
            if uv is None:
                t=TILE.get(mat,1.0);a=np.argmax(np.abs(nn));ax=[i for i in range(3) if i!=a]
                U=w[:,ax]/t
                if a!=2 and ax[1]!=2: U=U[:,::-1]
            else: U=np.array([[uv[0],uv[1]],[uv[2],uv[1]],[uv[2],uv[3]],[uv[0],uv[3]]])
            s.quads[(s.grp,mat)].append((w,nn,U,np.array(col,float),np.linalg.norm(w[1]-w[0]),np.linalg.norm(w[3]-w[0]),L,g));return
        nu,nv=div
        if uv is None:
            t=TILE.get(mat,1.0);lu=np.linalg.norm(u)/t;lv=np.linalg.norm(v)/t;uv=(0,0,lu,lv)
        P=[];UV=[]
        for i in range(nu):
            for j in range(nv):
                q=[(i/nu,j/nv),((i+1)/nu,j/nv),((i+1)/nu,(j+1)/nv),(i/nu,(j+1)/nv)]
                for k in(0,1,2,0,2,3): a,b=q[k];P.append(o+u*a+v*b);UV.append((uv[0]+(uv[2]-uv[0])*a,uv[1]+(uv[3]-uv[1])*b))
        s.put(mat,P,np.tile(n,(len(P),1)),UV,col,e)
    def box(s,mat,a,b,col=(1,1,1),faces='FBLRTD',L=0,g='I',uv={},e=(0,0),div=0,bev=0):
        """faces: Front(-y) Back(+y) Left(-x) Right(+x) Top Down. uv: face->(atlas uv)"""
        x0,y0,z0=a;x1,y1,z1=b;dx,dy,dz=x1-x0,y1-y0,z1-z0
        if bev and not L: return s.bbox(mat,a,b,col,bev,faces)
        D={'F':((x0,y0,z0),(dx,0,0),(0,0,dz)),'B':((x1,y1,z0),(-dx,0,0),(0,0,dz)),'L':((x0,y1,z0),(0,-dy,0),(0,0,dz)),'R':((x1,y0,z0),(0,dy,0),(0,0,dz)),'T':((x0,y0,z1),(dx,0,0),(0,dy,0)),'D':((x0,y1,z0),(dx,0,0),(0,-dy,0))}
        for f in faces:
            o,u,v=D[f];dv=(1,1)
            if div: dv=(max(1,int(np.linalg.norm(u)/div)),max(1,int(np.linalg.norm(v)/div)))
            s.quad(mat,o,u,v,uv.get(f,uv.get('*')),col,L,g,e,dv)
    def bbox(s,mat,a,b,col,r,faces='FBLRTD',div=.45,e=(0,0),ov=None):
        """caixa chanfrada e subdividida; quinas marcadas p/ desgaste. ov(face,u,v)->cor opcional por vertice"""
        a=np.array(a,float);b=np.array(b,float);r=min(r,*(b-a)*.45);c=(a+b)/2;h=(b-a)/2;P=[];N=[];E=[];UV=[];t=TILE.get(mat,1.0)
        fm={(1,-1):'F',(1,1):'B',(0,-1):'L',(0,1):'R',(2,1):'T',(2,-1):'D'};ns=[max(1,int(math.ceil(2*(h[k]-r)/div))) for k in range(3)]
        def quad(q,n,ed):
            q=[np.array(x) for x in q]
            if np.dot(np.cross(q[1]-q[0],q[2]-q[0]),np.sum(n,0) if np.ndim(n[0]) else n)<0: q=q[::-1];n=n[::-1] if np.ndim(n[0]) else n
            nn=n if np.ndim(n[0]) else [n]*4
            for k in(0,1,2,0,2,3): P.append(q[k]);N.append(nn[k]);E.append(ed)
        for ax in range(3):
            i,j=[k for k in range(3) if k!=ax]
            for sg in(-1,1):
                if fm[(ax,sg)] not in faces: continue
                n=np.zeros(3);n[ax]=sg;gi=np.linspace(-(h[i]-r),h[i]-r,ns[i]+1);gj=np.linspace(-(h[j]-r),h[j]-r,ns[j]+1)
                for u in range(ns[i]):
                    for v in range(ns[j]):
                        q=[]
                        for x,y in((gi[u],gj[v]),(gi[u+1],gj[v]),(gi[u+1],gj[v+1]),(gi[u],gj[v+1])): p=c.copy();p[ax]+=sg*h[ax];p[i]+=x;p[j]+=y;q.append(p)
                        quad(q,n,0.)
        for ax in range(3):
            i,j=[k for k in range(3) if k!=ax];g=np.linspace(-(h[ax]-r),h[ax]-r,ns[ax]+1)
            for si in(-1,1):
                for sj in(-1,1):
                    if fm[(i,si)] not in faces and fm[(j,sj)] not in faces: continue
                    ni=np.zeros(3);nj=np.zeros(3);ni[i]=si;nj[j]=sj
                    for u in range(ns[ax]):
                        q=[];qn=[]
                        for sa,w in((g[u],0),(g[u+1],0),(g[u+1],1),(g[u],1)):
                            p=c.copy();p[ax]+=sa
                            if w==0: p[i]+=si*h[i];p[j]+=sj*(h[j]-r);qn.append(ni)
                            else: p[i]+=si*(h[i]-r);p[j]+=sj*h[j];qn.append(nj)
                            q.append(p)
                        quad(q,qn,1.)
        for sx in(-1,1):
            for sy in(-1,1):
                for sz in(-1,1):
                    S=np.array([sx,sy,sz]);q=[];qn=[]
                    for ax in range(3): p=c+S*(h-r);p[ax]=c[ax]+S[ax]*h[ax];n=np.zeros(3);n[ax]=S[ax];q.append(p);qn.append(n)
                    if np.dot(np.cross(q[1]-q[0],q[2]-q[0]),S)<0: q=q[::-1];qn=qn[::-1]
                    P+=q;N+=qn;E+=[1.]*3
        P=np.array(P);N=np.array(N);UV=np.where(np.abs(N[:,2:3])>.7,P[:,:2],np.where(np.abs(N[:,1:2])>.7,P[:,[0,2]],P[:,1:3]))/t
        if mat in('prod','signs','mech') or mat[:2]=='q_': UV=np.tile(np.array(s.uvr(mat,'plain' if mat=='prod' or mat[:2]=='q_' else 'white',(.4,.4,.6,.6))[:2]),(len(P),1))
        C=col if ov is None else np.array([ov(p) for p in P]);s.put(mat,P,N,UV,C,np.column_stack([np.full(len(P),e[0]),np.full(len(P),e[1]),np.array(E)]))
    def extr(s,mat,prof,x0,x1,col=(1,1,1),smooth=False,div=.6,edge=(),uv=None,e=(0,0)):
        """perfil [(y,z)] extrudado em x; normal a esquerda do percurso"""
        n=max(1,int(math.ceil((x1-x0)/div)));X=np.linspace(x0,x1,n+1);pr=np.array(prof,float);d=np.diff(pr,axis=0);nr=np.stack([-d[:,1],d[:,0]],1);nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12;P=[];N=[];UV=[];E=[];acc=0
        vn=np.array([nr[max(0,k-1)]+nr[min(len(nr)-1,k)] for k in range(len(pr))]);vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12;t=TILE.get(mat,1.)
        for k in range(len(d)):
            l=np.hypot(*d[k]);na,nb=(vn[k],vn[k+1]) if smooth else (nr[k],nr[k])
            for u in range(n):
                q=[(X[u],pr[k],na,acc),(X[u+1],pr[k],na,acc),(X[u+1],pr[k+1],nb,acc+l),(X[u],pr[k+1],nb,acc+l)];A=np.array([(x,p[0],p[1]) for x,p,_,_ in q]);nn=np.array([0,nr[k][0],nr[k][1]]);o=(0,1,2,0,2,3) if np.dot(np.cross(A[1]-A[0],A[2]-A[0]),nn)>0 else (0,2,1,0,3,2)
                for j in o: P.append(A[j]);N.append((0,q[j][2][0],q[j][2][1]));UV.append((q[j][0]/t,q[j][3]/t));E.append((e[0],e[1],1. if k in edge else 0.))
            acc+=l
        s.put(mat,P,N,UV,col,np.array(E))
    def grid(s,mat,F,nu,nv,uv,col=(1,1,1),flip=False,e=(0,0),edge=None):
        """superficie F(a,b)->xyz com normais suaves"""
        G=np.array([[F(i/nu,j/nv) for j in range(nv+1)] for i in range(nu+1)],float);du=np.gradient(G,axis=0);dv=np.gradient(G,axis=1);n=np.cross(du,dv);n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-12;n=-n if flip else n;P=[];N=[];UV=[];E=[]
        for i in range(nu):
            for j in range(nv):
                q=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)];q=q[::-1] if flip else q
                for k in(0,1,2,0,2,3): a,b=q[k];P.append(G[a,b]);N.append(n[a,b]);UV.append((uv[0]+(uv[2]-uv[0])*a/nu,uv[1]+(uv[3]-uv[1])*b/nv));E.append((e[0],e[1],edge(a/nu,b/nv) if edge else 0.))
        s.put(mat,P,N,UV,col,np.array(E))
    def ins(s,name,p=(0,0,0),rz=0,rx=0,ry=0,sc=1):
        s.push(p,rz,rx,ry,sc);R,o=s.stack[-1];s.insts.append((name,np.hstack([R,o[:,None]]).astype(np.float32),s.grp));s.pop()
    def lathe(s,mat,prof,seg=10,col=(1,1,1),uv=None,cap=True,e=(0,0),smooth=True,cols=None):
        """prof [(r,z),...] bottom->top. uv rect wraps around x, z->v"""
        A=np.linspace(0,2*math.pi,seg+1);P=[];N=[];UV=[];C=[];z0=prof[0][1];z1=prof[-1][1]
        w=uv is not None;uv=uv or (0,0,1,1)
        m_=len(prof)-1;nk=[]
        for k in range(m_): (r0,a),(r1,b)=prof[k],prof[k+1];l_=math.hypot(r0-r1,b-a)+1e-12;nk.append((((b-a)/l_),(r0-r1)/l_,l_))
        def vn(k,o):
            q=nk[k]
            if 0<=o<m_ and q[0]*nk[o][0]+q[1]*nk[o][1]>.72:
                x=q[0]*q[2]+nk[o][0]*nk[o][2] if 0 else q[0]+nk[o][0];y=q[1]+nk[o][1];l=math.hypot(x,y);return(x/l,y/l)
            return q[:2]
        for k in range(m_):
            (r0,a),(r1,b)=prof[k],prof[k+1];na,nb=vn(k,k-1),vn(k,k+1)
            for i in range(seg):
                a0,a1=A[i],A[i+1];am=(a0+a1)/2
                q=[(r0,a,a0,na),(r0,a,a1,na),(r1,b,a1,nb),(r1,b,a0,nb)]
                for j in(0,1,2,0,2,3):
                    r,z,t,n_=q[j];t2=t if smooth else am;P.append((r*math.cos(t),r*math.sin(t),z));N.append((n_[0]*math.cos(t2),n_[0]*math.sin(t2),n_[1]));UV.append((uv[0]+(uv[2]-uv[0])*t/(2*math.pi),uv[1]+(uv[3]-uv[1])*(z-z0)/(z1-z0+1e-9)));C.append(cols[k] if cols else col)
        if cap:
            for (r,z),d in((prof[0],-1),(prof[-1],1)):
                if r<1e-4: continue
                for i in range(1,seg-1):
                    t=[A[0],A[i],A[i+1]] if d>0 else [A[0],A[i+1],A[i]]
                    for q in t: P.append((r*math.cos(q),r*math.sin(q),z));N.append((0,0,d));UV.append((uv[0]+.01,uv[1]+.002));C.append(cols[0 if d<0 else -1] if cols else col)
        s.put(mat,P,N,UV,np.array(C),e)
    def cyl(s,mat,p,r,h,axis='z',seg=12,col=(1,1,1),uv=None,cap=True,e=(0,0),r1=None):
        s.push(p,rx=-math.pi/2 if axis=='y' else 0,ry=math.pi/2 if axis=='x' else 0);s.lathe(mat,[(r,0),(r if r1 is None else r1,h)],seg,col,uv,cap,e);s.pop()
    def tube(s,mat,pts,r,seg=6,col=(1,1,1),e=(0,0)):
        pts=[np.array(p,float) for p in pts];P=[];N=[];pr=None;rings=[]
        for i,p in enumerate(pts):
            d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d)+1e-9
            u=np.cross(d,(0,0,1) if abs(d[2])<.95 else (1,0,0)) if pr is None else pr-d*np.dot(pr,d);u/=np.linalg.norm(u);pr=u;v=np.cross(d,u)
            rings.append([(p+r*(math.cos(t)*u+math.sin(t)*v),math.cos(t)*u+math.sin(t)*v) for t in np.linspace(0,2*math.pi,seg+1)])
        for a,b in zip(rings,rings[1:]):
            for i in range(seg):
                for q,j in((a,i),(a,i+1),(b,i+1),(a,i),(b,i+1),(b,i)): P.append(q[j][0]);N.append(q[j][1])
        s.put(mat,P,N,np.zeros((len(P),2)),col,e)
    def ball(s,mat,c,r,col,seg=10,rows=6,sc=(1,1,1)):
        s.stack.append((s.stack[-1][0]@np.diag(np.array(sc,float)),s.X([c])[0]));s.lathe(mat,[(max(1e-5,r*math.sin(math.pi*i/rows)),-r*math.cos(math.pi*i/rows)) for i in range(rows+1)],seg,col,cap=False);s.pop()
    def add(s,t,p=(0,0,0),rz=0,rx=0,ry=0,sc=1):
        s.push(p,rz,rx,ry,sc);R,o=s.stack[-1]
        for (g,m),L in t.tri.items():
            A=np.concatenate(L).copy();A[:,:3]=A[:,:3]@R.T+o;n=A[:,3:6]@R.T;A[:,3:6]=n/np.linalg.norm(n,axis=1,keepdims=True);s.tri[(s.grp,m)].append(A.astype(np.float32))
        s.pop()
    def done(s):
        for k in list(s.tri): s.tri[k]=[np.concatenate(s.tri[k])]
        return s
def superp(c,p): return math.copysign(abs(c)**p,c)
def _loft(s,mat,secs,nu=32,col=(1,1,1),caps=(True,True),e=(0,0),uv=None,cols=None,sub=1,a0=0.,a1=2*math.pi):
    """secs: [(cx,cy,cz,rx,ry,p)] aneis horizontais superelipticos; interpola com catmull e normais lisas (fechado)"""
    S=np.array([list(q)+[1.]*(6-len(q)) for q in secs],float);K=np.array(cols if cols is not None else [col]*len(S),float)
    if sub>1:
        n=len(S);T=[];C=[]
        for i in range(n-1):
            p0,p1,p2,p3=S[max(i-1,0)],S[i],S[i+1],S[min(i+2,n-1)]
            for k in range(sub): t=k/sub;T.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3));C.append(K[i]*(1-t)+K[i+1]*t)
        T.append(S[-1]);C.append(K[-1]);S=np.array(T);K=np.array(C)
    full=abs(a1-a0-2*math.pi)<1e-6;A=np.linspace(a0,a1,nu+1);G=np.zeros((len(S),nu+1,3))
    for i,(x,y,z,rx,ry,p) in enumerate(S): G[i,:,0]=x+rx*np.sign(np.cos(A))*np.abs(np.cos(A))**p;G[i,:,1]=y+ry*np.sign(np.sin(A))*np.abs(np.sin(A))**p;G[i,:,2]=z
    du=np.empty_like(G);du[:,1:-1]=G[:,2:]-G[:,:-2]
    if full: du[:,0]=du[:,-1]=G[:,1]-G[:,-2]
    else: du[:,0]=G[:,1]-G[:,0];du[:,-1]=G[:,-1]-G[:,-2]
    dv=np.gradient(G,axis=0);N=np.cross(du,dv);l=np.linalg.norm(N,axis=2,keepdims=True)
    bad=(l[...,0]<1e-12)
    N=N/(l+1e-15)
    for i,j in zip(*np.nonzero(bad)): N[i,j]=N[min(i+1,len(S)-2),j] if i==0 else N[max(i-1,1),j]
    P=[];Q=[];U=[];C=[];u0=uv or (0,0,1,1);m=len(S)
    for i in range(m-1):
        for j in range(nu):
            for a,b in((i,j),(i,j+1),(i+1,j+1),(i,j),(i+1,j+1),(i+1,j)): P.append(G[a,b]);Q.append(N[a,b]);C.append(K[a]);U.append((u0[0]+(u0[2]-u0[0])*b/nu,u0[1]+(u0[3]-u0[1])*a/(m-1)))
    s.put(mat,P,Q,U,np.array(C),e)
    for i,d,on in((0,-1,caps[0]),(m-1,1,caps[1])):
        if not on: continue
        c=G[i,:nu].mean(0);P=[]
        for j in range(nu): P+=[c,G[i,j],G[i,j+1]] if d>0 else [c,G[i,j+1],G[i,j]]
        s.put(mat,P,[(0,0,d)]*len(P),[(u0[0],u0[1])]*len(P),K[i],e)
def _prism(s,mat,prof,x0,x1,col=(1,1,1),r=.0,smooth=False,div=9,e=(0,0),capmat=None):
    """poligono (y,z) anti-horario visto de +x... extrudado em x, com tampas"""
    p=[tuple(q) for q in prof];ar=sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))
    if ar<0: p=p[::-1]
    if r:
        o=[]
        for i in range(len(p)):
            a,b,c=[np.array(p[k%len(p)],float) for k in(i-1,i,i+1)];u=a-b;v=c-b;lu,lv=np.linalg.norm(u),np.linalg.norm(v);q=min(r,lu*.45,lv*.45);A_=b+u/lu*q;B_=b+v/lv*q
            for t in np.linspace(0,1,5): o.append(tuple((1-t)**2*A_+2*t*(1-t)*b+t*t*B_))
        p=o
    n=len(p);s.extr(mat,(p+[p[0]])[::-1],x0,x1,col,smooth=bool(r) or smooth,div=div,e=e)
    ix=list(range(n));tri=[];cr=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);gd=0
    while len(ix)>3 and gd<5000:
        gd+=1
        for k in range(len(ix)):
            a,b,c=ix[k-1],ix[k],ix[(k+1)%len(ix)]
            if cr(p[a],p[b],p[c])<=1e-14: continue
            if any(cr(p[a],p[b],p[z])>1e-12 and cr(p[b],p[c],p[z])>1e-12 and cr(p[c],p[a],p[z])>1e-12 for z in ix if z not in(a,b,c)): continue
            tri.append((a,b,c));ix.pop(k);break
        else: break
    tri.append(tuple(ix[:3]));t=TILE.get(mat,1.)
    for x,d in((x0,-1),(x1,1)):
        P=[(x,*p[k]) for q in tri for k in(q if d>0 else q[::-1])];s.put(capmat or mat,P,[(d,0,0)]*len(P),[(a[1]/t,a[2]/t) for a in P],col,e)
def _pipe(s,mat,pts,r,seg=10,col=(1,1,1),sub=6,e=(0,0)):
    """tubo com curva suave (catmull) passando pelos pontos"""
    S=np.array(pts,float);n=len(S);T=[]
    for i in range(n-1):
        p0,p1,p2,p3=S[max(i-1,0)],S[i],S[i+1],S[min(i+2,n-1)]
        for k in range(sub): t=k/sub;T.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    T.append(S[-1]);s.tube(mat,T,r,seg,col,e)
Build.loft=_loft;Build.prism=_prism;Build.pipe=_pipe
def packrects(sz,W,pad=2):
    """shelf pack; returns pos or None"""
    o=sorted(range(len(sz)),key=lambda i:-sz[i][1]);x=y=pad;rh=0;R=[None]*len(sz)
    for i in o:
        w,h=sz[i]
        if x+w+pad>W: x=pad;y+=rh+pad;rh=0
        if y+h+pad>W: return None
        R[i]=(x,y);x+=w+pad;rh=max(rh,h)
    return R

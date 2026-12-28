import numpy as np, math, json
from collections import defaultdict
def rotz(a): c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1.]])
def rotx(a): c,s=math.cos(a),math.sin(a);return np.array([[1.,0,0],[0,c,-s],[0,s,c]])
def roty(a): c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1.,0],[-s,0,c]])
TILE=dict(asphalt=4.0,road=5.0,conc=2.5,gar=3.5,brick=2.4,floor=2.6,wall=2.6,wall2=2.6,ceil=2.44,tilew=1.4,tilef=1.2,metalg=2.0,dirt=5.0,lam=2.2,carpet=2.0,corr=1.6,dmet=1.6)
class Build:
    """tri: V-lit triangles; quad: L-lit quads (lightmap)."""
    def __init__(s,atl=None): s.tri=defaultdict(list);s.quads=defaultdict(list);s.grp='x';s.atl=atl;s.stack=[(np.eye(3),np.zeros(3))]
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
        C=np.broadcast_to(np.asarray(C,float),(n,3));E=np.broadcast_to(np.asarray(E,float),(n,2))
        s.tri[(s.grp,mat)].append(np.hstack([P,N,np.asarray(UV,float),C,E]).astype(np.float32))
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
    def bbox(s,mat,a,b,col,r,faces='FBLRTD'):
        a=np.array(a,float);b=np.array(b,float);r=min(r,*(b-a)*.45);c=(a+b)/2;h=(b-a)/2;P=[];N=[]
        for ax in range(3):
            for sg in(-1,1):
                i,j=[k for k in range(3) if k!=ax];n=np.zeros(3);n[ax]=sg;q=[]
                for si,sj in((-1,-1),(1,-1),(1,1),(-1,1)):
                    p=c.copy();p[ax]+=sg*h[ax];p[i]+=si*(h[i]-r);p[j]+=sj*(h[j]-r);q.append(p)
                if np.dot(np.cross(q[1]-q[0],q[2]-q[0]),n)<0: q=q[::-1]
                for k in(0,1,2,0,2,3): P.append(q[k]);N.append(n)
        for ax in range(3):
            i,j=[k for k in range(3) if k!=ax]
            for si in(-1,1):
                for sj in(-1,1):
                    ni=np.zeros(3);nj=np.zeros(3);ni[i]=si;nj[j]=sj;q=[];qn=[]
                    for sa,w in((-1,0),(1,0),(1,1),(-1,1)):
                        p=c.copy();p[ax]+=sa*(h[ax]-r)
                        if w==0: p[i]+=si*h[i];p[j]+=sj*(h[j]-r);qn.append(ni)
                        else: p[i]+=si*(h[i]-r);p[j]+=sj*h[j];qn.append(nj)
                        q.append(p)
                    if np.dot(np.cross(q[1]-q[0],q[2]-q[0]),ni+nj)<0: q=q[::-1];qn=qn[::-1]
                    for k in(0,1,2,0,2,3): P.append(q[k]);N.append(qn[k])
        for sx in(-1,1):
            for sy in(-1,1):
                for sz in(-1,1):
                    S=np.array([sx,sy,sz]);q=[];qn=[]
                    for ax in range(3): p=c+S*(h-r);p[ax]=c[ax]+S[ax]*h[ax];n=np.zeros(3);n[ax]=S[ax];q.append(p);qn.append(n)
                    if np.dot(np.cross(q[1]-q[0],q[2]-q[0]),S)<0: q=q[::-1];qn=qn[::-1]
                    P+=q;N+=qn
        P=np.array(P);N=np.array(N);t=TILE.get(mat,1.0);UV=np.where(np.abs(N[:,2:3])>.7,P[:,:2],np.where(np.abs(N[:,1:2])>.7,P[:,[0,2]],P[:,1:3]))/t
        if mat in('prod','signs'): UV=np.tile(np.array(s.uvr(mat,'plain' if mat=='prod' else 'white',(.4,.4,.6,.6))[:2]),(len(P),1))
        s.put(mat,P,N,UV,col)
    def lathe(s,mat,prof,seg=10,col=(1,1,1),uv=None,cap=True,e=(0,0),smooth=True,cols=None):
        """prof [(r,z),...] bottom->top. uv rect wraps around x, z->v"""
        A=np.linspace(0,2*math.pi,seg+1);P=[];N=[];UV=[];C=[];z0=prof[0][1];z1=prof[-1][1]
        w=uv is not None;uv=uv or (0,0,1,1)
        for k in range(len(prof)-1):
            (r0,a),(r1,b)=prof[k],prof[k+1];sl=(r0-r1);ln=math.hypot(sl,b-a)+1e-9
            for i in range(seg):
                a0,a1=A[i],A[i+1];am=(a0+a1)/2
                def pt(r,z,t): return (r*math.cos(t),r*math.sin(t),z)
                def nn(t): return ((b-a)/ln*math.cos(t),(b-a)/ln*math.sin(t),sl/ln)
                q=[(r0,a,a0),(r0,a,a1),(r1,b,a1),(r1,b,a0)]
                for j in(0,1,2,0,2,3):
                    r,z,t=q[j];P.append(pt(r,z,t));N.append(nn(t if smooth else am));UV.append((uv[0]+(uv[2]-uv[0])*t/(2*math.pi),uv[1]+(uv[3]-uv[1])*(z-z0)/(z1-z0+1e-9)));C.append(cols[k] if cols else col)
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
def packrects(sz,W,pad=2):
    """shelf pack; returns pos or None"""
    o=sorted(range(len(sz)),key=lambda i:-sz[i][1]);x=y=pad;rh=0;R=[None]*len(sz)
    for i in o:
        w,h=sz[i]
        if x+w+pad>W: x=pad;y+=rh+pad;rh=0
        if y+h+pad>W: return None
        R[i]=(x,y);x+=w+pad;rh=max(rh,h)
    return R

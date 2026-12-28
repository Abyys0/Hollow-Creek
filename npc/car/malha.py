import sys;sys.path.insert(0,'/home/claude/cena')
import numpy as np,math,triangle as tr
from shapely.geometry import Polygon,Point,box as sbox
from shapely import affinity
from shapely.ops import unary_union
from lib3d import Build,rotz,rotx,roty
def arred(p,r): return p.buffer(-r,join_style=2).buffer(2*r).buffer(-r) if r else p
def cantos(P,r,n=6):
    """poligono com quinas arredondadas por raio (escalar ou lista)"""
    P=[np.array(p,float) for p in P];O=[];N=len(P)
    for i,p in enumerate(P):
        ri=r[i] if hasattr(r,'__len__') else r;a=P[i-1]-p;b=P[(i+1)%N]-p;la,lb=np.linalg.norm(a),np.linalg.norm(b);a/=la;b/=lb;c=np.clip(a@b,-1,1);th=math.acos(c)
        if ri<=0 or th>3.1: O.append(p);continue
        d=min(ri/math.tan(th/2),la*.48,lb*.48);p0=p+a*d;p1=p+b*d
        for k in range(n+1): t=k/n;O.append((1-t)**2*p0+2*t*(1-t)*p+t*t*p1)
    return Polygon(O)
def dens(c,h):
    c=np.array(c)[:-1];O=[]
    for a,b in zip(c,np.roll(c,-1,0)):
        n=max(1,int(math.ceil(np.linalg.norm(b-a)/h)));O+=[a+(b-a)*k/n for k in range(n)]
    return np.array(O)
class Geo(Build):
    def espelho(s): R,t=s.stack[-1];s.stack.append((R@np.diag([1,-1,1.]),t))
    def tris(s,mat,V,N,F,col=(1,1,1),uv=None,e=(0,0)):
        F=np.asarray(F).ravel();V=np.asarray(V,float)[F];N=np.asarray(N,float)[F];s.put(mat,V,N,np.zeros((len(F),2)) if uv is None else np.asarray(uv,float)[F],np.asarray(col,float)[F] if np.ndim(col)==2 else col,e)
    def painel(s,mat,pol,S,h=.04,r=.006,flange=.016,col=(1,1,1),fl_mat=None,rows=(),uvf=None,e=(0,0),lado=1):
        """chapa: poligono 2D (metros) sobre a superficie S(u,v)->xyz, borda dobrada de raio r e aba para dentro"""
        for g in(pol.geoms if hasattr(pol,'geoms') else [pol]):
            if g.area<1e-5: continue
            def ev(U):
                U=np.asarray(U,float);d=2e-4;P=S(U[:,0],U[:,1]);a=(S(U[:,0]+d,U[:,1])-S(U[:,0]-d,U[:,1]))/(2*d);b=(S(U[:,0],U[:,1]+d)-S(U[:,0],U[:,1]-d))/(2*d);n=np.cross(a,b);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;return P,n*lado,a,b
            ins=g.buffer(-r,join_style=1) if r else g
            for q in(ins.geoms if hasattr(ins,'geoms') else [ins]):
                if q.is_empty: continue
                loops=[dens(np.array(q.exterior.coords),h)]+[dens(np.array(i.coords),h) for i in q.interiors];V=[];E=[];HO=[]
                for k,l in enumerate(loops):
                    o=len(V);V+=l.tolist();E+=[(o+i,o+(i+1)%len(l)) for i in range(len(l))]
                    if k: HO.append(Polygon(l).representative_point().coords[0])
                x0,y0,x1,y1=q.bounds;gx=np.arange(x0+h/2,x1,h);rw=np.array([y for y in rows if y0<y<y1]);gy=np.arange(y0+h/2,y1,h);gy=gy[np.abs(gy[:,None]-rw[None]).min(1)>h*.38] if len(rw) else gy;qi=q.buffer(-h*.45)
                from shapely import contains_xy
                X,Y=np.meshgrid(gx,gy);X=X+(np.arange(len(gy))%2)[:,None]*h*.5;m=contains_xy(qi,X.ravel(),Y.ravel());V+=np.stack([X.ravel(),Y.ravel()],1)[m].tolist();gr=np.arange(x0+h*.2,x1,h*.5);X,Y=np.meshgrid(gr,rw);X=X.ravel();Y=Y.ravel();m=contains_xy(q.buffer(-h*.16),X,Y) if len(rw) else np.zeros(0,bool);V+=np.stack([X,Y],1)[m].tolist() if len(rw) else []
                d=dict(vertices=np.array(V),segments=np.array(E));
                if HO: d['holes']=np.array(HO)
                T=tr.triangulate(d,'pQ');U=T['vertices'];P,n,_,_=ev(U);s.tris(mat,P,n,T['triangles'],col,None if uvf is None else uvf(U),e)
                if not r: continue
                for k,l in enumerate(loops):
                    c=l if Polygon(l).exterior.is_ccw else l[::-1];P,n,a,b=ev(c);tg=(np.roll(c,-1,0)-np.roll(c,1,0));T3=a*tg[:,:1]+b*tg[:,1:];T3/=np.linalg.norm(T3,axis=1,keepdims=True)+1e-12;ou=np.cross(T3,n*lado)
                    if k: ou=-ou
                    R=[];M=[];A=[0,.4,.8,1.2,math.pi/2]
                    for t in A: R.append(P+ou*r*math.sin(t)-n*r*(1-math.cos(t)));M.append(n*math.cos(t)+ou*math.sin(t))
                    R.append(R[-1]-n*flange);M.append(M[-1]);L=len(c)
                    for j in range(len(R)-1):
                        i=np.arange(L);i2=(i+1)%L;VV=np.concatenate([R[j],R[j+1]]);NN=np.concatenate([M[j],M[j+1]]);F=np.stack([i,i2,i2+L,i,i2+L,i+L],1);s.tris((fl_mat or mat) if j==len(R)-2 else mat,VV,NN,F,col,None,e)
    def fita(s,mat,P,N,w,t,col=(1,1,1)):
        """friso: tira de largura w e espessura t seguindo pontos P com normal N"""
        P=np.array(P,float);N=np.array(N,float);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-12;B=np.cross(N,T);pr=[(-w/2,0,-1,.0),(-w/2,t*.6,-.8,.6),(-w*.32,t,-.35,.94),(0,t*1.18,0,1),(w*.32,t,.35,.94),(w/2,t*.6,.8,.6),(w/2,0,1,.0)];V=[];M=[]
        for b,n,nb,nn in pr: V.append(P+B*b+N*n);q=B*nb+N*nn;M.append(q/np.linalg.norm(q,axis=1,keepdims=True))
        L=len(P);i=np.arange(L-1)
        for k in range(len(pr)-1): s.tris(mat,np.concatenate([V[k],V[k+1]]),np.concatenate([M[k],M[k+1]]),np.stack([i,i+1,i+1+L,i,i+1+L,i+L],1),col)
        for z in(0,-1): s.tris(mat,[V[k][z] for k in range(len(pr))],[T[z]*(1 if z else -1)]*len(pr),[(0,k,k+1) for k in range(1,len(pr)-1)],col)
    def tubof(s,mat,P,r,seg=8,col=(1,1,1),e=(0,0)):
        P=np.array(P,float);P=np.concatenate([P,P[:1]]);s.tube(mat,P,r,seg,col,e)
    def texto(s,mat,t,font,size,o,u,v,ext=.004,col=(1,1,1),esp=1.0,larg=None):
        import bpy
        c=bpy.data.curves.new('t','FONT');c.body=t;c.font=bpy.data.fonts.load(font,check_existing=True);c.size=size;c.extrude=ext/2;c.bevel_depth=ext*.35;c.bevel_resolution=1;c.align_x='CENTER';c.align_y='CENTER';c.space_character=esp;c.resolution_u=5;ob=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(ob);bpy.context.view_layer.update();m=ob.to_mesh() if False else bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()));m.calc_loop_triangles()
        V=np.array([x.co for x in m.vertices]);F=np.array([x.vertices for x in m.loop_triangles]);bpy.data.objects.remove(ob)
        if larg: V[:,0]*=larg/(np.ptp(V[:,0]))
        u=np.array(u,float);v=np.array(v,float);n=np.cross(u,v);W=np.array(o)+V[:,:1]*u+V[:,1:2]*v+(V[:,2:3]+ext/2)*n;Q=W[F];N=np.cross(Q[:,1]-Q[:,0],Q[:,2]-Q[:,0]);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12;s.put(mat,Q.reshape(-1,3),np.repeat(N,3,0),np.zeros((len(Q)*3,2)),col)
def cr(P,n=6,fecha=False):
    P=[np.array(p,float) for p in P];Q=[P[-1]]+P+P[:2] if fecha else [P[0]]+P+[P[-1]];O=[]
    for k in range(1,len(Q)-2):
        a,b,c,d=Q[k-1:k+3]
        for q in np.linspace(0,1,n+1)[:-1]: O.append(.5*((2*b)+(-a+c)*q+(2*a-5*b+4*c-d)*q*q+(-a+3*b-3*c+d)*q**3))
    if not fecha: O.append(P[-1])
    return np.array(O)

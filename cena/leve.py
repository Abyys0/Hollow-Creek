# versao leve de cada produto (para longe e para reflexo): mesmos construtores, com menos lados e sem chanfro
import json,numpy as np,pickle,math,lib3d
B=lib3d.Build;ok=lambda s:s.grp=='t'
def rdp(P,e):
    P=[tuple(q) for q in P]
    if len(P)<3: return P
    a,b=np.array(P[0]),np.array(P[-1]);d=b-a;l=np.hypot(*d)+1e-12;D=[abs(d[0]*(a[1]-p[1])-d[1]*(a[0]-p[0]))/l for p in P[1:-1]];i=int(np.argmax(D))
    if D[i]<e: return [P[0],P[-1]]
    return rdp(P[:i+2],e)[:-1]+rdp(P[i+1:],e)
def ativa():
    O={k:getattr(B,k) for k in('lathe','grid','bbox','tube','ball','pipe','loft','quad')}
    def lathe(s,mat,prof,seg=10,col=(1,1,1),uv=None,cap=True,e=(0,0),smooth=True,cols=None):
        if ok(s) and cols is None:
            prof=[tuple(p) for p in prof];ext=max(abs(prof[-1][1]-prof[0][1]),max(p[0] for p in prof)-min(p[0] for p in prof))
            if max(p[0] for p in prof)<.008 and ext<.02: return
            prof=rdp(prof,.0026);seg=max(6,int(round(seg*.5)))
        return O['lathe'](s,mat,prof,seg,col,uv,cap,e,smooth,cols)
    def grid(s,mat,F,nu,nv,uv,col=(1,1,1),flip=False,e=(0,0),edge=None):
        if ok(s): nu,nv=max(1,int(math.ceil(nu/2.7))),max(1,int(math.ceil(nv/2.7)))
        return O['grid'](s,mat,F,nu,nv,uv,col,flip,e,edge)
    def bbox(s,mat,a,b,col,r,faces='FBLRTD',div=.45,e=(0,0),ov=None):
        if ok(s):
            if max(abs(np.array(b)-np.array(a)))<.022: return
            return s.box(mat,a,b,col,faces,e=e)
        return O['bbox'](s,mat,a,b,col,r,faces,div,e,ov)
    def tube(s,mat,pts,r,seg=6,col=(1,1,1),e=(0,0)):
        if ok(s):
            pts=list(pts);seg=4;pts=pts if len(pts)<4 else pts[:-1:2]+[pts[-1]]
            if r<.0025: return
        return O['tube'](s,mat,pts,r,seg,col,e)
    def ball(s,mat,c,r,col,seg=10,rows=6,sc=(1,1,1)):
        if ok(s):
            if r<.006: return
            seg,rows=max(6,seg//2),max(4,rows//2)
        return O['ball'](s,mat,c,r,col,seg,rows,sc)
    def pipe(s,mat,pts,r,seg=10,col=(1,1,1),sub=6,e=(0,0)):
        if ok(s):
            if r<.004: return
            seg,sub=5,1
        return O['pipe'](s,mat,pts,r,seg,col,sub,e)
    def loft(s,mat,secs,nu=32,col=(1,1,1),caps=(True,True),e=(0,0),uv=None,cols=None,sub=1,a0=0.,a1=2*math.pi):
        if ok(s): nu,sub=max(8,nu//3),1
        return O['loft'](s,mat,secs,nu,col,caps,e,uv,cols,sub,a0,a1)
    for k,f in dict(lathe=lathe,grid=grid,bbox=bbox,tube=tube,ball=ball,pipe=pipe,loft=loft).items(): setattr(B,k,f)
    return O
def gera(usados):
    AT='/home/claude/art';atl={k:json.load(open(AT+'/%s.json'%k)) for k in('prod','signs','decal','mech','q')};atl.update({x:atl['q'] for x in('q_box','q_pap','q_foil','q_sig','q_E')});atl['signE']=atl['signs'];atl['mechE']=atl['mech'];atl['foil']=atl['paper']=atl['prod'];lib=np.load('/mnt/user-data/uploads/Posto 24h/trabalho/lib.npz')
    O=ativa();import posto;W,_=posto.build(atl,lib);R={}
    for k,f in O.items(): setattr(B,k,f)
    for k in usados:
        d={m:np.concatenate(L) for (_,m),L in W.templates[k].tri.items()};R[k]={}
        for m,A in d.items():
            K=np.round(A*np.array([20000]*3+[60]*3+[8000]*2+[255]*3+[50]*2+[4],np.float32)).astype(np.int32);_,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);f=inv.reshape(-1,3);g=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);R[k][m]=(A[ix],f[g])
    return R
if __name__=='__main__':
    tri,q,ins,tpl,M=pickle.load(open('/home/claude/v16/w.pkl','rb'));import collections;C=collections.Counter(i[0] for i in ins);R=gera(sorted(C));full={k:sum(len(a) for L in tpl[k].tri.values() for a in L)//3 for k in C};lo={k:sum(len(f) for _,f in R[k].values()) for k in C}
    print('cheio',sum(full[k]*c for k,c in C.items()),'leve',sum(lo[k]*c for k,c in C.items()));print(sorted([(lo[k]*C[k],k,full[k],lo[k],C[k]) for k in C])[::-1][:25])
    class W: insts=[];quads={};templates={}
    W.tri={};x=0
    for i,k in enumerate(['g_cola','g_alpine','g_trovao','d_cola','la0','can6','la12','ketchup','sa0_0','bag0_0','cb0','exp3_0','re0','milk','urso0','cxA','sacola0','gelo10','picles','bleach_bottle']):
        for z,D in((0,{m:L for (_,m),L in tpl[k].tri.items()}),(1,{m:[V[f.reshape(-1)]] for m,(V,f) in R[k].items()})):
            for m,L in D.items():
                for A in L: A=A[:,:14].copy();A[:,0]+=(i%10)*.36;A[:,1]+=-z*.45-(i//10)*1.;W.tri.setdefault(('t',m),[]).append(A)
    import sys;sys.path.insert(0,'/home/claude/v16');import pre;pre.dump(W,'/home/claude/v16/pre/leve.bin')

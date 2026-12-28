# cabelo do protagonista: mechas em cartoes, castanho-escuro, curto e baguncado, jogado pra esquerda dele
import numpy as np
YL=np.array([-.170,-.150,-.140,-.125,-.112,-.098,-.088,-.080,-.070,-.0585,-.054,-.046,-.036,-.028,-.018,-.004,.012,.05,.08]);ZL=np.array([1.706,1.7060,1.7065,1.708,1.7010,1.6800,1.6640,1.6480,1.6160,1.6130,1.638,1.6500,1.6480,1.6300,1.600,1.568,1.553,1.547,1.547])
def couro(p):
    """mascara 0..1 do couro cabeludo (repouso)"""
    x=np.abs(p[...,0]);y=p[...,1];z=p[...,2];rec=.006*np.exp(-((x-.045)/.014)**2)*(y<-.10);h=z-np.interp(y,YL,ZL)-rec;o=np.clip(h/.006+.5,0,1);o=np.where((x>.079)&(y<-.026)&(y>-.062)&(z<1.648),0,o);return o*(z>1.5)*(x<.12)
SB=np.array([[.0125,1.6502],[.018,1.6520],[.026,1.6540],[.034,1.6556],[.042,1.6554],[.050,1.6525],[.0555,1.6490]])
def sobr(p):
    x=np.abs(p[...,0]);z=p[...,2];c=np.interp(x,SB[:,0],SB[:,1]);w=np.interp(x,[.011,.016,.03,.045,.056],[.0020,.0032,.0030,.0021,.0007]);return np.clip((w-np.abs(z-c))/.0016+.3,0,1)*(x>.0105)*(x<.057)*(p[...,1]<-.10)*(z>1.638)
def textura(fn='out/h_fios.png'):
    """8 colunas de mechas (512x512): r tom, g profundidade, a fio"""
    import cv2;from PIL import Image
    r=np.random.default_rng(7);W,H=512,512;k=3;rgbv=np.zeros((H*k,W*k,2),np.float32);al=np.zeros((H*k,W*k),np.float32)
    for c in range(8):
        n=(26,24,22,20,16,14,9,5)[c]
        for i in range(n):
            x0=r.uniform(.10,.90) if n>6 else r.uniform(.25,.75);x1=.5+(x0-.5)*r.uniform(.25,.95)+r.normal(0,.05);b=r.normal(0,.10);L=r.uniform(.62,1.) if i>2 else 1.;t=np.linspace(0,1,40);x=x0+(x1-x0)*t**1.4+b*np.sin(t*np.pi*r.uniform(.7,1.6))*.6;x=np.clip(x,.04,.96);y=t*L;th=r.uniform(.9,1.7)*(1.15 if n>10 else 1.0);tom=r.uniform(.25,1.);pr=r.uniform(.45,1)
            P=np.stack([(c+x)*W/8*k,(1-y)*(H-4)*k+2*k],1)
            m=np.zeros((H*k,W*k),np.uint8)
            for j in range(39): cv2.line(m,tuple((P[j]*16).astype(int)),tuple((P[j+1]*16).astype(int)),255,max(1,int(round(th*k*(1-.55*t[j]**2)))),cv2.LINE_AA,4)
            m=m.astype(np.float32)/255;rgbv[...,0]=np.where(m>.3,tom,rgbv[...,0]);rgbv[...,1]=np.where(m>.3,pr,rgbv[...,1]);al=np.maximum(al,m)
    a=cv2.resize(al,(W,H),interpolation=cv2.INTER_AREA);q=cv2.resize(rgbv*(al>.3)[...,None],(W,H),interpolation=cv2.INTER_AREA);w=cv2.resize((al>.3).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)
    f=lambda z:cv2.GaussianBlur(z,(0,0),4);q=np.where(w[...,None]>.05,q/np.maximum(w,.05)[...,None],f(q)/np.maximum(f(w),1e-3)[...,None]);Image.fromarray((np.clip(np.dstack([q[...,0],q[...,1],np.zeros((H,W)),a]),0,1)*255).astype(np.uint8),'RGBA').save(fn)
def gera(cab):
    from scipy.spatial import cKDTree
    r=np.random.default_rng(23);un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-9);V=cab['V'].astype(float);N=un(cab['N'].astype(float));F=cab['F'].astype(int);T=cKDTree(V);m=V[F].mean(1);s=couro(m);A=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1)*.5
    CEN=np.array([0,-.055,1.650])
    ph=r.uniform(0,9,(6,3));fr=r.uniform(20,55,(6,3))
    def ruido(p,f=1.): return np.stack([np.sin(p@(fr[2*i]*f)+ph[i,0])+np.sin(p@(fr[2*i+1]*f)+ph[i,1]) for i in range(3)],1)*.5
    def raiz(n,filt):
        w=A*s*filt(m);w/=w.sum();f=r.choice(len(F),n,p=w);a=r.random((n,2));a=np.where(a.sum(1,keepdims=True)>1,1-a,a);t=V[F[f]];p=t[:,0]+(t[:,1]-t[:,0])*a[:,:1]+(t[:,2]-t[:,0])*a[:,1:];nn=un(N[F[f]].mean(1));return p,nn
    def sup(p):
        d,i=T.query(p,k=5);w=1/(d*d+1e-7);w/=w.sum(1,keepdims=True);n=un((N[i]*w[...,None]).sum(1));q=(V[i]*w[...,None]).sum(1);return ((p-q)*n).sum(1),n
    REM=np.array([.012,-.006,1.742])  # redemoinho
    K=[];VP=[];NP=[];UP=[];FP=[];CP=[];TP=[];o=0;nseg=8
    def mechas(n,filt,comp,lift,larg,alt,var,gr,cols,ordem,var2=.5,tw=.5):
        nonlocal o
        p,nn=raiz(n,filt);x,y,z=p.T;topo=np.clip((z-1.690)/.030,0,1);fren=np.clip((-.085-y)/.05,0,1);L=comp(p)*r.uniform(.72,1.15,n)
        f=un(p-REM+1e-4);f-= (f*nn).sum(1,keepdims=True)*nn;f=un(f);risca=np.where(x<-.034,-1.,1.)          # risca do lado direito dele
        lado=np.stack([risca*(.25+.95*fren)*topo,-.15*topo,0*x],1);d0=f*(1-.35*topo)[:,None]+lado;d0-=(d0*nn).sum(1,keepdims=True)*nn;d0=un(d0);d0=un(d0+ruido(p)*var+r.normal(0,var2*.35,(n,3)))
        lf=lift(p);d=un(d0*(1-lf*.55)[:,None]+nn*lf[:,None]);P=[p-nn*.0015];dd=d;h=L/nseg;ND=[nn];tgt=alt(p)*r.uniform(.5,1.3,n)
        for k in range(nseg):
            t=(k+1)/nseg;_,ns=sup(P[-1]);flo=d0-(d0*ns).sum(1,keepdims=True)*ns;fw=f-(f*ns).sum(1,keepdims=True)*ns;dd=un(dd+un(flo)*.34+un(fw)*.10*t+np.array([0,0,-1.])*gr*t+ruido(P[-1]+p*.4,1.6)*var*.55);q=P[-1]+dd*h[:,None];hh,ns=sup(q);mi=.0022+tgt*np.minimum(1,t*2.2)*.45;ma=.003+tgt*(1+.4*t)
            q=q+ns*(np.clip(mi-hh,0,1)-np.clip(hh-ma,0,1)*.55)[:,None];dd=un(q-P[-1]);P.append(q);ND.append(ns)
        P=np.stack(P,1);ND=np.stack(ND,1);ta=np.gradient(P,axis=1);ta=un(ta);rl=r.normal(0,tw,(n,1,1));wv=un(np.cross(ta,ND));up=np.cross(wv,ta);wv=wv*np.cos(rl)+up*np.sin(rl);t=np.linspace(0,1,nseg+1);w=larg*r.uniform(.75,1.25,n)[:,None]*(1-.45*t**2)[None];c=r.choice(cols,n);tn=r.random(n)
        flip=r.random(n)<.5
        for sg,u in((-1,.03),(1,.97)):
            VP.append((P+wv*(sg*w/2)[:,:,None]).reshape(-1,3));nb=un(un(P-CEN)*.45+ND*.75+wv*sg*.30);NP.append(nb.reshape(-1,3));uu=np.where(flip,1-u,u);UP.append(np.stack([np.repeat((c+uu)/8,nseg+1),np.tile(t,n)],1));TP.append(ta.reshape(-1,3));pr=np.clip((np.stack([sup(P[:,k])[0] for k in range(nseg+1)],1))/.016,0,1);CP.append(np.stack([np.repeat(tn,nseg+1),(.35+.65*pr*np.linspace(.6,1,nseg+1)[None]).ravel(),np.full(n*(nseg+1),ordem)],1))
        a=np.arange(n)[:,None]*(nseg+1)+np.arange(nseg)[None];b=a+n*(nseg+1);q=np.stack([a,b,b+1,a,b+1,a+1],-1).reshape(-1,3)+o;FP.append(q);o+=2*n*(nseg+1)
    tz=lambda p:np.clip((p[:,2]-1.690)/.030,0,1);fz=lambda p:np.clip((-.085-p[:,1])/.05,0,1);lz=lambda p:np.clip((p[:,2]-1.58)/.09,0,1)
    # base curta colada, laterais, topo, franja, fios soltos
    mechas(900,lambda p:1+0*p[:,2],lambda p:.012+.014*lz(p)+.014*tz(p),lambda p:.25+0*p[:,2],.0072,lambda p:.0025+.003*lz(p),.12,.08,[0,1,2],0.)
    mechas(620,lambda p:(p[:,2]<1.712)*1.,lambda p:.013+.024*lz(p),lambda p:.38+.1*lz(p),.0062,lambda p:.0035+.0060*lz(p),.20,.14,[0,1,2,3],.4)
    mechas(900,lambda p:tz(p)+.02,lambda p:.050+.022*fz(p),lambda p:.62+.18*fz(p),.0066,lambda p:.012+.010*fz(p),.32,.12,[0,1,2,3,4],.7)
    mechas(210,lambda p:(p[:,1]<-.118)*tz(p)+1e-6,lambda p:.066+0*p[:,2],lambda p:.95+0*p[:,2],.0060,lambda p:.017+0*p[:,2],.36,.20,[1,2,3,4,5],.9)
    mechas(230,lambda p:.3+tz(p),lambda p:.030+.030*tz(p),lambda p:.8+0*p[:,2],.0050,lambda p:.012+.012*tz(p),.62,.05,[5,6,7],1.,.9,.9)
    cat=lambda L:np.concatenate(L);nv=len(cat(VP));H=dict(V=cat(VP),N=cat(NP),U=cat(UP),F=cat(FP),T=cat(TP),C=cat(CP))
    # sobrancelhas: pelinhos curtos
    VP.clear();NP.clear();UP.clear();FP.clear();TP.clear();CP.clear();fc=m;sm=sobr(m);w=A*sm;w/=w.sum();n=330;f=r.choice(len(F),n,p=w);a=r.random((n,2));a=np.where(a.sum(1,keepdims=True)>1,1-a,a);t=V[F[f]];p=t[:,0]+(t[:,1]-t[:,0])*a[:,:1]+(t[:,2]-t[:,0])*a[:,1:];nn=un(N[F[f]].mean(1));x=np.abs(p[:,0]);sx=np.sign(p[:,0]);k=np.clip((x-.012)/.040,0,1);c=np.interp(x,SB[:,0],SB[:,1]);ab=np.clip((c-p[:,2])/.004,-1,1)
    d=np.stack([sx*(.25+1.0*k),0*x,.95*(1-k)**1.5-.55*k**2+.35*ab],1);d-=(d*nn).sum(1,keepdims=True)*nn;d=un(un(d)+r.normal(0,.13,(n,3)));L=(.0056-.0012*k)*r.uniform(.75,1.2,n);wv=un(np.cross(d,nn));t=np.linspace(0,1,4);P=p[:,None]+d[:,None]*(L[:,None]*t)[:,:,None]+nn[:,None]*(.0003+.0013*np.sin(t*2.6))[None,:,None]*1.;cc_=r.choice([2,3,4,5],n);tn=r.random(n);w=.0016*(1-.4*t)
    for sg,u in((-1,.04),(1,.96)): VP.append((P+wv[:,None]*(sg*w/2)[None,:,None]).reshape(-1,3));NP.append(np.repeat(nn,4,0));UP.append(np.stack([np.repeat((cc_+u)/8,4),np.tile(t,n)],1));TP.append(np.repeat(d,4,0));CP.append(np.stack([np.repeat(tn*.5+.5,4),np.full(n*4,.95),np.full(n*4,.2)],1))
    a=np.arange(n)[:,None]*4+np.arange(3)[None];b=a+n*4;q=np.stack([a,b,b+1,a,b+1,a+1],-1).reshape(-1,3);S=dict(V=cat(VP),N=cat(NP),U=cat(UP),F=q,T=cat(TP),C=cat(CP));return H,S
if __name__=='__main__':
    import pickle;O=pickle.load(open('out/m0.pkl','rb'))['O'];textura();H,S=gera(O['cab']);pickle.dump((H,S),open('out/cab.pkl','wb'));print(len(H['V']),len(H['F']),len(S['F']))

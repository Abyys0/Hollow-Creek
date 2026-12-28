# floresta de verdade: coniferas modeladas (tronco com casca, galhos curvos), mato, samambaias, tocos, troncos caidos, pedras
import numpy as np,math,random,json,cv2
from PIL import Image
D='/home/claude/v16/flo/';PI=math.pi
def atlas():
    """alfa: 4096x2048 folhas + casca. retorna PIL e retangulos uv (x0,y0,x1,y1) com v pra cima"""
    W,H=4096,2048;A=np.zeros((H,W,4),np.uint8);R={}
    def poe(n,im,x,y):
        im=np.asarray(im.convert('RGBA')).copy();h,w=im.shape[:2]
        a=im[...,3:].astype(np.float32)/255
        if a.min()<.99:
            rgb=im[...,:3].astype(np.float32);acc=np.zeros_like(rgb);wt=np.zeros((h,w,1),np.float32)
            for s in(2,6,18,60): k=cv2.GaussianBlur(np.repeat(a,3,2),(0,0),s);c=cv2.GaussianBlur(rgb*a,(0,0),s);f=np.clip(1-wt,0,1);q=(k[...,:1]>.02);acc=np.where((wt<.5)&q,c/(k+1e-4),acc);wt=np.where(q,1,wt)
            im[...,:3]=np.where(a>.6,rgb,np.where(wt>0,acc,rgb[a[...,0]>.5].mean(0))).clip(0,255)
        A[y:y+h,x:x+w]=im;R[n]=((x+1.5)/W,1-(y+h-1.5)/H,(x+w-1.5)/W,1-(y+1.5)/H)
    def calma(im,sat,mul):
        a=np.asarray(im.convert('RGBA')).astype(np.float32).copy();g=a[...,:3].mean(2,keepdims=True);a[...,:3]=(g*(1-sat)+a[...,:3]*sat)*np.array(mul);return Image.fromarray(a.clip(0,255).astype(np.uint8))
    for i in range(3): poe('galho%d'%i,calma(Image.open(D+'galho%d.png'%i),.56,(.92,.88,.80)),i*1032,0)
    poe('galho3',Image.open(D+'galho3.png'),0,776);poe('capim0',calma(Image.open(D+'capim0.png'),.75,(1,.95,.9)),1032,776);poe('capim1',calma(Image.open(D+'capim1.png'),.75,(1,.95,.9)),1032,1296)
    b=Image.open(D+'pine_bark_diff.jpg').convert('RGB');b=np.asarray(b).astype(np.float32);g=b.mean(2,keepdims=True);b=(g*.72+b*.28)*np.array([.80,.76,.72]);poe('casca',Image.fromarray(b.clip(0,255).astype(np.uint8)),3072,1024)
    b2=np.asarray(Image.open(D+'bark_brown_02_diff.jpg').convert('RGB').resize((1024,1024)));poe('casca2',Image.fromarray((b2*.8).astype(np.uint8)),2048,1024) if 1 else None
    poe('sam',calma(Image.open(D+'fern_02/textures/fern_02_diff_1k.jpg').resize((480,480)),.55,(.78,.72,.62)),0,1560)
    return Image.fromarray(A),R
def solido():
    L=['dead_tree_trunk','dead_tree_trunk_02','tree_stump_01','tree_stump_02','rock_moss_set_01','dry_branches_medium_01'];S=768;A=np.zeros((2*S,3*S,3),np.uint8);R={}
    for i,n in enumerate(L):
        im=np.asarray(Image.open(D+f'{n}/textures/{n}_diff_1k.jpg').convert('RGB').resize((S,S),Image.LANCZOS));x,y=i%3*S,i//3*S;A[y:y+S,x:x+S]=im;R[n]=(x/(3*S),1-(y+S)/(2*S),(x+S)/(3*S),1-y/(2*S))
    return Image.fromarray(A),R
class M:
    def __init__(s): s.V=[]
    def tri(s,P,N,UV,C): s.V.append(np.hstack([np.asarray(P,np.float32),np.asarray(N,np.float32),np.asarray(UV,np.float32),np.asarray(C,np.float32)]))
    def grade(s,G,N,UV,C):
        """malhas em grade [i][j]"""
        G,N,UV,C=[np.asarray(q,np.float32) for q in(G,N,UV,C)];a=np.concatenate([G,N,UV,C],2);n,m=a.shape[:2];q=[]
        q=np.stack([a[:-1,:-1],a[1:,:-1],a[1:,1:],a[:-1,:-1],a[1:,1:],a[:-1,1:]],2).reshape(-1,a.shape[2]);s.V.append(q)
    def pronto(s): return np.concatenate(s.V).astype(np.float32)
# cor: r=sombra propria(ao), g=balanco, b=tipo(0 casca 1 folha)
def arvore(seed,R_,h=14.,lod=0,seca=False,casca='casca'):
    r=random.Random(seed);m=M();r0=h*.0135+r.uniform(0,.03);cu=(r.uniform(-.25,.25),r.uniform(-.25,.25));ph=r.uniform(0,6)
    eixo=lambda z:np.array([cu[0]*(z/h)**2+.05*math.sin(z*.6+ph)*(z/h),cu[1]*(z/h)**2+.05*math.cos(z*.7+ph)*(z/h),z])
    rad=lambda z:max(.010,r0*(1-.96*(z/h))**.92+r0*.62*math.exp(-max(z,-.1)*3.8))
    sd=(9,5)[lod];Z=[-.25,0,.14,.34,.65,1.1]+[1.1+1.25*i for i in range(1,int((h-1.4)/1.25)+1)]+[h] if lod==0 else [-.25,.35,h*.3,h*.65,h];b=R_[casca];fr=[1+.13*math.sin(3*i*2*PI/sd+ph)*1 for i in range(sd)]
    for k in range(len(Z)-1):
        z0,z1=Z[k],Z[k+1];v0,v1=(k*.37)%.5,(k*.37)%.5+min(.5,(z1-z0)/2.4 if lod==0 else .5)
        for i in range(sd):
            q=[];
            for (z,vv) in((z0,v0),(z1,v1)):
                for j in(i,i+1):
                    a=2*PI*(j%sd)/sd;c=eixo(z);rr=rad(z)*(1+(fr[j%sd]-1)*math.exp(-max(z,0)*1.6)*2.2);u=(i%3)/3+(j-i)/3;q.append((c+[rr*math.cos(a),rr*math.sin(a),0],(math.cos(a),math.sin(a),.05),(b[0]+(b[2]-b[0])*u,b[1]+(b[3]-b[1])*vv),(.30+.55*min(1,1-min(z,h*.5)/h*1.4),0.,0.)))
            for t in((0,1,3),(0,3,2)): m.tri(*[[q[j][c_] for j in t] for c_ in range(4)])
    n=(128,46)[lod];z0=h*r.uniform(.12,.19);Lm=h*r.uniform(.19,.225);ga=r.uniform(0,6)
    def galho(z,az,L,el,roll,tex,ns,queda,ao0,ao1,f=.62,meia=2):
        d=np.array([math.cos(az),math.sin(az),0]);sd_=np.array([-math.sin(az),math.cos(az),0]);o=eixo(z);u=R_[tex];G=[];
        esp=1 if r.random()<.5 else -1
        for lado in((-1,1) if meia==2 else (0,)):
            P=[];N=[];T=[];C=[]
            for i in range(ns+1):
                s=i/ns;c=o+d*(L*s*math.cos(el))+np.array([0,0,L*s*math.sin(el)-queda*L*s*s]);linhaP=[];linhaN=[];linhaT=[];linhaC=[]
                for w in((0,1) if meia==2 else (-1,1)):
                    lat=(w*lado if meia==2 else w)*L*f*.5;up=math.cos(roll)*0;p=c+sd_*lat*math.cos(roll)+np.array([0,0,-abs(lat)*math.sin(.55) if meia==2 else lat*math.sin(roll)])
                    linhaP.append(p);nn=(p-eixo(z)*np.array([1,1,1]))*np.array([1,1,.5])+np.array([0,0,.55*L]);nn/=np.linalg.norm(nn)+1e-6;linhaN.append(nn)
                    vv=.5+.5*(w*lado if meia==2 else w)*esp;linhaT.append((u[0]+(u[2]-u[0])*s,u[1]+(u[3]-u[1])*vv));linhaC.append((ao0+(ao1-ao0)*min(1,s*1.15),s*L*.055,1.))
                P.append(linhaP);N.append(linhaN);T.append(linhaT);C.append(linhaC)
            m.grade(P,N,T,C)
    if not seca:
        for i in range(n):
            t=(i+r.random()*.6)/n;t=t**1.12;z=z0+(h*.985-z0)*t;L=max(.55-.20*t,Lm*(1-t)**.80*r.uniform(.74,1.10)*min(1,.62+t*4));az=ga+i*2.399+r.uniform(-.3,.3);el=-.26+t*1.02+r.uniform(-.09,.09);hh=.50+.5*t
            galho(z,az,L*(1 if lod==0 else 1.18),el,0,'galho%d'%r.choice((0,2,2,1)),(3,1)[lod],.16*(1-t),.20*hh+.05,(.62+.38*t)*r.uniform(.8,1.),f=.72 if lod==0 else .86)
        galho(h*.955,ga,h*.05,1.45,0,'galho1',1,0,.8,1.,f=.55)
    # galhos secos embaixo
    for i in range((9 if not seca else 26) if lod==0 else (0 if not seca else 9)):
        t=r.random();z=r.uniform(1.0,z0*1.25) if not seca else h*(.2+.75*t);galho(z,r.uniform(0,6.28),(r.uniform(.5,1.15) if not seca else Lm*(1.05-t)*.8),r.uniform(-.25,.35),r.uniform(0,3),'galho3',1,.05,.5,.75,f=.75,meia=1)
    return m.pronto(),r0*1.25
def tufo(seed,R_,n=4):
    r=random.Random(seed);m=M()
    for i in range(n):
        a=i*PI/n+r.uniform(-.2,.2);d=np.array([math.cos(a),math.sin(a),0]);w=r.uniform(.40,.55);h=r.uniform(.42,.62);nn=np.array([-d[1],d[0],0]);u=R_['capim%d'%r.randint(0,1)];inc=nn*r.uniform(-.12,.12);o=np.array([r.uniform(-.1,.1),r.uniform(-.1,.1),-.02])
        G=[[o+d*w*s+(inc+[0,0,h])*q for q in(0,1)] for s in(-1,0,1)];m.grade(G,[[(.0,.0,1.)]*2]*3,[[(u[0]+(u[2]-u[0])*(s+1)/2,u[1]+(u[3]-u[1])*q) for q in(0,1)] for s in(-1,0,1)],[[(.28+.62*q,q*.05,1.) for q in(0,1)]]*3)
    return m.pronto()
def modelo(arq,ch,u,ao=1.):
    a=np.load(D+arq+'.npz')[ch].astype(np.float32);P=a[:,:3].copy();c=(P.min(0)+P.max(0))/2;P[:,:2]-=c[:2];uv=a[:,6:8].copy();uv=uv-np.floor(uv.min(0)) if (uv.min()<-.01 or uv.max()>1.01) else uv
    uv=np.clip(uv,0,1);uv=np.stack([u[0]+(u[2]-u[0])*uv[:,0],u[1]+(u[3]-u[1])*uv[:,1]],1);z=P[:,2];k=np.clip(.45+(z-z.min())/(np.ptp(z)+1e-6)*.9,0,1)*ao
    return np.hstack([P,a[:,3:6],uv,np.stack([k,k*0,k*0],1)]).astype(np.float32)
def planta(seed=11):
    """posicoes; lote livre |x|<24.6,-24.2<y<29.2; estrada -36.6<y<-24.2 livre em todo x"""
    r=random.Random(seed);T=[];cel={}
    def dist(x,y): return math.hypot(max(abs(x)-24.6,0),max(y-29.2,-24.2-y,0)) # ate o lote
    def livre(x,y,q): 
        if abs(x)<24.6+q and -24.2<y<29.2+q: return False
        if -37.2-q*.4<y<-23.6: return False
        return True
    for k in range(60000):
        x=r.uniform(-84,84);y=r.uniform(-62,54);d=dist(x,y)
        if not livre(x,y,1.0): continue
        est=min(abs(y+37),abs(y+23.8)) if abs(x)>24 else 99
        pr=abs(x)<48 and -60<y<52
        if d>25 and not(est<13): continue
        if d>25 and y>-24 and est>11: continue
        e=1.75+.030*min(d,30)+(r.random()**3)*1.2
        i,j=int(x//4),int(y//4)
        if any((x-a)**2+(y-b)**2<e*e for di in(-1,0,1) for dj in(-1,0,1) for a,b in cel.get((i+di,j+dj),())): continue
        cel.setdefault((i,j),[]).append((x,y));T.append((x,y))
        if len(T)>1500: break
    return T,dist,livre,r
def gera():
    fa,RA=atlas();so,RS=solido();MESH=[];INST=[];CIR=[]
    def mesh(V,t,lod): 
        K=np.round(V*np.array([2000]*3+[40]*3+[8000]*2+[60]*3,np.float32)).astype(np.int32);_,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);MESH.append(dict(V=V[ix],I=inv.reshape(-1).astype(np.uint32),t=t,lod=lod));return len(MESH)-1
    ARV=[];
    for s,(h,sec,ca) in enumerate(((14.5,0,'casca'),(12.2,0,'casca'),(16.5,0,'casca'),(9.0,0,'casca2'),(11.5,1,'casca2'))):
        v0,r0=arvore(40+s,RA,h,0,bool(sec),ca);v1,_=arvore(40+s,RA,h,1,bool(sec),ca);ARV.append((mesh(v0,'a',0),mesh(v1,'a',1),r0));print('arvore',s,len(v0)//3,len(v1)//3)
    T,dist,livre,r=planta();print('arvores',len(T))
    for x,y in T:
        s=r.choices(range(5),(30,26,20,16,8))[0];sc=r.uniform(.82,1.18);a=r.uniform(0,6.28);INST.append((ARV[s][0],ARV[s][1],x,y,-.05,a,sc,r.uniform(.72,1.12),r.uniform(-.03,.03),r.uniform(-.03,.03)))
        if abs(x)<34 and abs(y)<37: CIR.append((x,y,ARV[s][2]*sc*1.05))
    tu=[mesh(tufo(i,RA),'a',0) for i in range(3)];n=0
    for k in range(9000):
        x=r.uniform(-37,37);y=r.uniform(-41,41);d=dist(x,y)
        if r.random()<.45: # beirada do lote e da estrada
            q=r.random();x,y=((r.choice((-1,1))*(24.3+r.random()**1.6*4),r.uniform(-23.5,30)) if q<.45 else (r.uniform(-26,26),28.6+r.random()**1.6*4) if q<.65 else (r.uniform(-60,60),-33.9-r.random()**1.5*4) if q<.9 else (r.choice((-1,1))*r.uniform(25,60),-24.6+r.random()*2))
            d=dist(x,y)
        if (abs(x)<24.15 and -25<y<28.2) or -33.7<y<-25.1: continue
        if d>11 and not(-39<y<-22): continue
        INST.append((tu[k%3],-1,x,y,-.03,r.uniform(0,6.28),r.uniform(.6,1.35),r.uniform(.6,1.05),0,0));n+=1
        if n>1900: break
    print('tufos',n);sam=[mesh(modelo('fern_02','fern_02_'+c,RA['sam']),'a',0) for c in 'ad'];n=0
    for k in range(4000):
        x=r.uniform(-36,36);y=r.uniform(-24,40);d=dist(x,y)
        if not livre(x,y,.3) or d>10: continue
        if any((x-a)**2+(y-b)**2<(c+.3)**2 for a,b,c in CIR): continue
        INST.append((sam[k%2],-1,x,y,0,r.uniform(0,6.28),r.uniform(1.3,2.6),r.uniform(.6,1.),0,0));n+=1
        if n>210: break
    print('samambaias',n);grandes=[]
    def solto(arq,ch,u,qtd,sc,col,rmin,zo=0,dm=9):
        idm=mesh(modelo(arq,ch,RS[u]),'s',0);V=MESH[idm]['V'][:,:3];c=0
        for k in range(3000):
            x=r.uniform(-35,35);y=r.uniform(-23,38);d=dist(x,y)
            if not livre(x,y,.9) or d>dm or any((x-a)**2+(y-b)**2<(rmin+q)**2 for a,b,q in grandes): continue
            if any((x-a)**2+(y-b)**2<(rmin*.75+c_)**2 for a,b,c_ in CIR if abs(a-x)<4): continue
            s=r.uniform(*sc);a=r.uniform(0,6.28);INST.append((idm,-1,x,y,zo*s,a,s,r.uniform(.8,1.),0,0));grandes.append((x,y,rmin))
            for cx,cy,cr in col: CIR.append((x+(cx*math.cos(a)-cy*math.sin(a))*s,y+(cx*math.sin(a)+cy*math.cos(a))*s,cr*s))
            c+=1
            if c>=qtd: break
    solto('dead_tree_trunk','dead_tree_trunk','dead_tree_trunk',7,(1.3,1.9),[(-1.1+.55*i,0,.12) for i in range(5)],1.7);solto('dead_tree_trunk_02','dead_tree_trunk_02','dead_tree_trunk_02',7,(1.1,1.5),[(-1.4+.55*i,0,.26) for i in range(6)],1.9,.10)
    solto('tree_stump_01','tree_stump_01','tree_stump_01',8,(.8,1.2),[(0,0,.42)],.9);solto('tree_stump_02','tree_stump_02','tree_stump_02',8,(.8,1.2),[(0,0,.42)],.9)
    for i,q in((1,3),(2,3),(4,4),(6,3)): solto('rock_moss_set_01','rock_moss_set_01_rock%02d'%i,'rock_moss_set_01',q,(.35,.75),[(0,0,.85)],1.2,.1)
    for c in 'abc': solto('dry_branches_medium_01','dry_branches_medium_01_'+c,'dry_branches_medium_01',14,(1.2,2.4),[],.5)
    return fa,so,MESH,INST,CIR
if __name__=='__main__':
    fa,so,ME,IN,CI=gera();print(len(ME),len(IN),len(CI),fa.size,so.size,'tris total lod1',sum(len(ME[i[1] if i[1]>=0 else i[0]]['I'])//3 for i in IN));fa.save('/home/claude/v16/fa.png')

# Posto Hollow Creek 24h - cenario 1.0 (medidas em metros, z pra cima, fachada em y=0)
import math, random, json, numpy as np
from lib3d import *
import pecas as PC, arruma as AR, os
PI=math.pi; F=.15; CEIL=3.35; ZC=F+CEIL
def build(atl,lib):
    W=Build(atl); R=random.Random(909)
    LI=[];SOL=[];GL=[];DOORS=[];SPOT={};CAMS=[];EM=[]
    U=lambda n,sub=(0,0,1,1):W.uvr('signs',n,sub)
    def light(kind,p,d,size,P,c,grp=0,spread=180): LI.append(dict(k=kind,p=list(map(float,p)),d=list(map(float,d)),s=list(map(float,size)),P=float(P),c=list(c),g=grp,sp=spread))
    def solid(x0,y0,x1,y1,h=9): SOL.append([min(x0,x1),min(y0,y1),max(x0,x1),max(y0,y1),h])
    def glass(kind,o,u,v): GL.append(dict(k=kind,o=[float(q) for q in W.X([o])[0]],u=[float(q) for q in np.array(u,float)@W.stack[-1][0].T],v=[float(q) for q in np.array(v,float)@W.stack[-1][0].T]))
    # ---------- modelos CC0 ----------
    MT={}
    MU=lambda n,sub=(0,0,1,1):W.uvr('mech',n,sub)
    CAR=lambda n:((lambda R2:R2)(random.Random(n)))
    def model(c,parts=None,skip=()):
        k=(c,str(parts),str(skip))
        if k in MT: return MT[k]
        t=Build(atl);t.grp='t'
        for key in lib.files:
            a,o,m=key.split('|')
            if a!=c or (parts and not any(o.startswith(p) for p in parts)) or any(q in o or q in m for q in skip): continue
            A=lib[key];n=len(A);t.tri[('t','M:'+m)].append(np.hstack([A,np.ones((n,3),np.float32),np.zeros((n,3),np.float32)]))
        MT[k]=t.done();assert t.tri,c;return MT[k]
    def put(c,p,rz=0,sc=1,parts=None,rx=0,ry=0,skip=(),off=(0,0,0)):
        t=model(c,parts,skip);W.push(p,rz,rx,ry,sc);W.add(t,off);W.pop()
    # ---------- produtos (modelos de alta, usados como copias) ----------
    TPL={}
    def T(): t=Build(atl);t.grp='t';return t
    PU=lambda n,sub=(0,0,1,1):W.uvr('prod',n,sub)
    WH=PU('plain',(.4,.4,.6,.6))
    def tbox(n,w,h,d,side=None,r=.0028,mat='prod'):
        PU=lambda n,sub=(0,0,1,1):W.uvr(mat,n,sub)
        t=T();t.bbox(mat,(-w/2,0,0),(w/2,d,h),(.93,.92,.90),r,div=9);u=PU(n);sd=PU(side) if side else PU(n,(.02,.0,.16,1));o=.0004;k=r*.9;bu=lambda a,b:.0022*math.sin(math.pi*a)*math.sin(math.pi*b)
        t.grid(mat,lambda a,b:(-w/2+k+(w-2*k)*a,-o-bu(a,b),k+(h-2*k)*b),3,3,u,flip=False);t.grid(mat,lambda a,b:(w/2-k-(w-2*k)*a,d+o+bu(a,b),k+(h-2*k)*b),2,2,u)
        t.grid(mat,lambda a,b:(w/2+o,k+(d-2*k)*a,k+(h-2*k)*b),1,1,sd);t.grid(mat,lambda a,b:(-w/2-o,d-k-(d-2*k)*a,k+(h-2*k)*b),1,1,sd)
        e=PU(n,(.06,.02,.94,.09));t.quad(mat,(-w/2+k,k,h+o),(w-2*k,0,0),(0,(d-2*k)*.5-.0006,0),uv=e);t.quad(mat,(-w/2+k,d/2+.0006,h+o),(w-2*k,0,0),(0,(d-2*k)*.5-.0006,0),uv=e);return t.done()
    def tbag(n,w=.2,h=.27,d=.085,nu=12,nv=15,seed=0,back=None,mat='foil'):
        PU=lambda n,sub=(0,0,1,1):W.uvr(mat,n,sub);t=T();u=PU(n);ub=PU(back or n+'b');q=random.Random(seed);ph=[q.uniform(0,6.3) for _ in range(12)];fr=[q.uniform(16,30) for _ in range(4)]
        def env(a,b):
            e=(max(0,1-(2*a-1)**2)**.5)*(max(0,1-abs(2*b-1)**3.2)**.75);return e
        def F(sg):
            def f(a,b):
                e=env(a,b);nb=1-min(1,min(b,1-b)/.30);na=1-min(1,min(a,1-a)/.22)
                wr=.0065*nb*math.sin(a*fr[0]+ph[0]+2*math.sin(b*5+ph[1]))+.0045*nb*math.sin(a*fr[1]*1.7+ph[2])+.0055*na*math.sin(b*fr[2]*.8+ph[3])+.0040*math.sin(a*7+b*9+ph[4])*math.sin(b*8-a*5+ph[5])+.0022*math.sin(a*23+ph[6])*math.sin(b*19+ph[7])
                y=(d/2*e*(1.12-.22*b)+wr*min(1,e*3.2)) if .055<b<.945 else .0012+.0007*math.sin(b*h*2600)
                ww=w*(1-.085*e*(1 if .03<b<.97 else 0));sag=.004*math.sin(a*3.1+ph[8]);return ((a-.5)*ww*sg*-1,d/2+sg*max(.0008,y),b*(h-.012*e*0)+sag*(b if b>.9 else 0)*.8)
            return f
        t.grid(mat,F(-1),nu,nv,u,flip=False);t.grid(mat,F(1),nu,max(6,nv//2),ub,flip=False);return t.done()
    def fixn(t):
        # garante normais pra fora do centro
        for k,L in t.tri.items():
            for A in L:
                c=A[:,:3].mean(0);P=A[:,:3].reshape(-1,3,3);N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);
        return t
    MTL=(.78,.78,.79)
    def tcan(n,r=.0375,h=.112,seg=16,soda=False):
        t=T();u=PU(n);t.push((0,r*1.03,0),rz=-PI/2-.17*2*PI+PU.__code__.co_argcount*0)
        if soda:
            t.lathe('metal',[(r*.70,.004),(r*.80,0),(r*.86,.002),(r*.985,.011)],seg,MTL,cap=False);t.lathe('prod',[(r*.985,.011),(r,.016),(r,h-.021),(r*.96,h-.014),(r*.845,h-.005)],seg,uv=u,cap=False)
            t.lathe('metal',[(r*.845,h-.005),(r*.855,h-.002),(r*.84,h),(r*.80,h-.001),(r*.775,h-.005),(r*.74,h-.0045),(1e-4,h-.0045)],seg,MTL,cap=False);t.bbox('metal',(-.004,-.013,h-.0044),(.004,.006,h-.0032),MTL,.0008,div=9);t.cyl('metal',(0,-.0135,h-.0044),.0065,.0012,seg=8,col=MTL)
        else:
            t.lathe('metal',[(r*.90,.002),(r*.97,0),(r*1.025,.001),(r*1.025,.004),(r*.985,.006)],seg,MTL,cap=False)
            pr=[(r*.985,.006)];nr=9
            for i in range(nr): z=.02+(h-.04)*i/(nr-1);pr+= [(r*(.985 if i%2 else 1.0),z)] if 2<=i<=6 else [(r*.992,z)]
            pr+=[(r*.985,h-.006)];t.lathe('paper',pr,seg,uv=u,cap=False);t.lathe('metal',[(r*.985,h-.006),(r*1.025,h-.004),(r*1.025,h-.001),(r*.985,h),(r*.95,h-.001),(r*.94,h-.0045),(r*.80,h-.0045),(r*.78,h-.003),(r*.62,h-.003),(r*.60,h-.0045),(1e-4,h-.0045)],seg,MTL,cap=False)
        t.pop();return t.done()
    def tbot(n,liq,capc,r=.0345,h=.235,seg=14):
        t=T();u=PU(n);t.push((0,r,0),rz=-PI/2-.17*2*PI);dk=tuple(q*.9 for q in liq)
        t.lathe('pet',[(r*.55,.004),(r*.80,0),(r*.97,.007),(r,.016),(r*.965,.030),(r,.040),(r*.97,h*.27),(r*.995,h*.29)],seg,liq,cap=False);t.lathe('prod',[(r*.990,h*.29),(r*.990,h*.60)],seg,uv=u,cap=False)
        t.lathe('pet',[(r*.995,h*.60),(r*.975,h*.63),(r*.92,h*.70),(r*.78,h*.78),(r*.56,h*.855),(r*.42,h*.895),(r*.39,h*.915)],seg,liq,cap=False);t.lathe('pet',[(r*.39,h*.915),(r*.50,h*.918),(r*.50,h*.926),(r*.38,h*.93)],seg,(.85,.87,.88),cap=False)
        cp=[(r*.44,h*.932),(r*.46,h*.936),(r*.46,h*.992),(r*.42,h),(1e-4,h)];t.lathe('plast',cp,seg,capc,cap=False);t.pop();return t.done()
    def tbeer(n):
        t=T();r=.031;h=.23;g=(.26,.12,.035);t.push((0,r,0),rz=-PI/2-.17*2*PI);t.lathe('pet',[(r*.6,.003),(r*.9,0),(r,.008),(r,h*.20)],16,g,cap=False);t.lathe('paper',[(r*1.008,h*.20),(r*1.008,h*.50)],16,uv=PU(n),cap=False);t.lathe('pet',[(r,h*.50),(r,h*.545),(r*.93,h*.61),(r*.66,h*.70),(r*.46,h*.79),(r*.41,h*.94)],16,g,cap=False);t.lathe('paper',[(r*.60,h*.735),(r*.445,h*.82)],16,uv=PU(n,(0,.05,.34,.5)),cap=False);t.lathe('metal',[(r*.44,h*.94),(r*.50,h*.955),(r*.47,h*.985),(r*.36,h),(1e-4,h)],16,(.82,.70,.32),cap=False);t.pop();return t.done()
    def tliq(n,col,r=.042,h=.3):
        t=T();t.push((0,r,0),rz=-PI/2-.17*2*PI);t.lathe('pet',[(r*.9,0),(r,.008),(r,h*.18)],16,col,cap=False);t.lathe('paper',[(r*1.006,h*.18),(r*1.006,h*.48)],16,uv=PU(n),cap=False);t.lathe('pet',[(r,h*.48),(r,h*.58),(r*.92,h*.64),(r*.5,h*.73),(r*.36,h*.78),(r*.34,h*.90)],16,col,cap=False);t.lathe('plast',[(r*.38,h*.86),(r*.40,h*.87),(r*.40,h*.99),(r*.36,h),(1e-4,h)],14,(.08,.07,.07),cap=False);t.pop();return t.done()
    def tmilk():
        t=T();w=.096;h=.185;hh=.242;o=.0006;t.bbox('prod',(-w/2,0,0),(w/2,w,h),(.94,.94,.93),.004,faces='FBLRD',div=9)
        for f_,n in(((lambda a,b:(-w/2+w*a,-o,h*b)),'milk0'),((lambda a,b:(w/2-w*a,w+o,h*b)),'milk0'),((lambda a,b:(w/2+o,w*a,h*b)),'milk1'),((lambda a,b:(-w/2-o,w-w*a,h*b)),'milk1')): t.grid('prod',f_,1,1,PU(n,(.0,.17,1,1)))
        s0=PU('milk0',(.0,.0,1,.17))
        for sg in(-1,1): t.grid('prod',lambda a,b:((a-.5)*w*-sg,w/2+sg*w/2*(1-b)+sg*.0006,h+(hh-h)*b),2,3,s0)
        for sg in(-1,1): t.grid('prod',lambda a,b:(sg*(w/2-.030*math.sin(b*PI/2)*(1-abs(2*a-1))),w/2+(a-.5)*w*(1-b)*sg,h+(hh-h)*b),4,3,s0)
        t.bbox('prod',(-w/2,w/2-.002,hh-.003),(w/2,w/2+.002,hh+.021),(.90,.91,.92),.0008,div=9);t.lathe('plast',[(.0001,0)],3) if 0 else None;return t.done()
    def toil():
        t=T();t.bbox('plast',(-.055,0,0),(.055,.062,.19),(.05,.05,.055),.012,div=9);u=PU('oil');t.quad('prod',(-.046,-.0006,.025),(.092,0,0),(0,0,.125),uv=u);t.push((.022,.031,.188));t.lathe('plast',[(.024,0),(.018,.012),(.016,.020)],14,(.05,.05,.055),cap=False);t.lathe('plast',[(.019,.018),(.019,.044),(1e-4,.044)],14,(.70,.06,.05),cap=False);t.pop();t.tube('plast',[(-.04,.031,.185),(-.034,.031,.206),(-.006,.031,.208),(.004,.031,.196)],.008,8,(.05,.05,.055));return t.done()
    PR={};DOFF={}
    def reg(k,t,w,d): TPL[k]=t;PR[k]=(k,w);DOFF[k]=d
    for i in range(8):
        for v in range(3): TPL['bag%d_%d'%(i,v)]=tbag('bag%d'%i,seed=i*7+v)
        PR['bag%d'%i]=('bag%d'%i,.196);DOFF['bag%d'%i]=.088
    for i in range(4): reg('box%d'%i,tbox('box%d'%i,.19,.28,.06,'box%ds'%i),.196,.066)
    reg('box4',tbox('box4',.15,.21,.06,'box4s'),.156,.066);reg('box5',tbox('box5',.095,.18,.04,'box5s'),.1,.045);reg('box6',tbox('box6',.2,.27,.09,'box6s'),.208,.1)
    for i in(7,8,9): reg('box%d'%i,tbox('box%d'%i,.2,.115,.14,'box%ds'%i),.206,.15)
    for i in range(6): reg('can%d'%i,tcan('can%d'%i,.033,.122,14,True),.0705,.071)
    for i in range(6,10): reg('can%d'%i,tcan('can%d'%i),.080,.081)
    for i,(l,c) in enumerate([((.085,.030,.012),(.72,.04,.04)),((.16,.52,.20),(.86,.86,.16)),((.66,.78,.84),(.88,.93,1)),((.90,.42,.05),(1,.48,.08)),((.08,.20,.50),(.86,.40,.05)),((.14,.055,.02),(.28,.14,.05))]): reg('bot%d'%i,tbot('lab%d'%i,l,c),.0725,.074)
    reg('beer',tbeer('lab6'),.066,.067);reg('milk',tmilk(),.1,.1);reg('oil',toil(),.118,.07);reg('coffee',tbox('coffee',.12,.19,.08,None,.007),.128,.09);reg('news',tbox('news',.3,.02,.25),.32,.26)
    TPL['bread']=tbag('bread',.25,.125,.115,12,9,5,back='bread');PR['bread']=('bread',.25);DOFF['bread']=.12
    for i in range(3): reg('ice%d'%i,tbox('ice%d'%i,.19,.145,.075,None,.003),.2,.08)
    t=T();t.push((0,.062,0),rz=-PI/2-.5*2*PI*0-2.2);t.lathe('paper',[(.030,.002),(.058,0),(.062,.005),(.062,.245),(.058,.25),(.022,.25)],22,uv=PU('towel'),cap=False);t.lathe('prod',[(.022,.25),(.021,.24)],14,(.5,.38,.25),uv=WH,cap=False);t.pop();reg('towel',t.done(),.128,.127)
    CLEAN=[('all_purpose_cleaner',.17),('bleach_bottle',.1),('drain_cleaner',.19),('leather_cleaner_can',.09),('multi_cleaner_bottle',.1),('lubricant_spray',.08)]
    for c,w in CLEAN: reg(c,model(c),w,.09)
    for i in range(6): reg('cig%d'%i,tbox('cig%d'%i,.057,.09,.024,None,.0015),.0605,.03)
    for i in range(6): reg('mag%d'%i,tbox('mag%d'%i,.21,.275,.008,None,.001),.22,.012)
    for k_,(n_,c_) in enumerate((('can0',(.62,.04,.05)),('can3',(.82,.76,.62)),('can5',(.30,.40,.62)))):
        t=T();t.bbox('prod',(-.2,-.135,0),(.2,.135,.13),c_,.006,div=9)
        for sg in(-1,1): t.quad('prod',(-.192*-sg*-1 if 0 else (-.192 if sg<0 else .192),sg*.1356,.006),((.384 if sg<0 else -.384),0,0),(0,0,.118),uv=PU(n_,(.0,.03,.335,.97)));t.quad('prod',(sg*.2006,-.128*sg,.006),(0,.256*sg,0),(0,0,.118),uv=PU(n_,(.5,.03,.835,.97)))
        t.quad('paint',(-.05,-.0085,.1306),(.1,0,0),(0,.017,0),col=(.03,.03,.03));TPL['doze%d'%k_]=t.done()
    TPL['caixa']=model('cardboard_box_01');TPL['engr1']=model('plastic_crate_01');TPL['engr3']=model('plastic_crate_03');TPL['gas']=model('propane_tank');TPL['saco']=model('trashbag')
    DIM={};AR.registra(TPL,DIM,T,tbag,tbox,W);VAR=random.Random(4)
    def vk(k): return '%s_%d'%(k,VAR.randint(0,2)) if k[:3]=='bag' else '%s_%d'%(k,VAR.randint(0,1)) if k[:2]=='sa' and k[2:].isdigit() or k[:3]=='exp' else k
    def pi_(k,p,rz=0,rx=0,ry=0,sc=1): W.ins(vk(k),p,rz,rx,ry,sc)
    def row(L,z,kinds,full=.8,H=.3,D=.4,fundo=3,face=(2,4),tags=None,y=.012,empilha=True): return AR.fileira(W,DIM,R,L,z,kinds,H,D,full,face,tags,fundo,vk,y,empilha)
    def peca(f,p,rz=0,rx=0,ry=0,sc=1,**k): W.push(p,rz,rx,ry,sc);r=f(W,**k);W.pop();return r
    def pilha(x,y,z,*L): return AR.empilhar(W,DIM,x,y,z,[(q+(0,0,0))[:4] if isinstance(q,tuple) else (q,0,0,0) for q in L])
    # perfil de aco: caixa chanfrada pintada
    def steel(a,b,col,rr=.004,mat='pext',div=.3,**k): W.bbox(mat,a,b,col,rr,div=div,**k)
    # ================= TERRENO =================
    W.grp='Terreno'
    A=(.62,.62,.66)
    for (x0,y0,x1,y1) in((-24,-25,24,0),(-24,0,-13.1,28),(13.1,0,24,28),(-13.1,23.3,13.1,28)): W.quad('asphalt',(x0,y0,0),(x1-x0,0,0),(0,y1-y0,0),col=A,L=20 if y0<0 else 11,g='E')
    W.quad('road',(-70,-33.4,.0),(140,0,0),(0,8.4,0),col=(.5,.5,.54),L=9,g='E')
    D=(.50,.47,.40)
    for q in((-70,-70,70,-33.4),(-70,-25,-24,60),(24,-25,70,60),(-24,28,24,60)): W.quad('dirt',(q[0],q[1],-.02),(q[2]-q[0],0,0),(0,q[3]-q[1],0),col=D,L=2.5,g='E')
    def dec(n,x,y,w,h,a=0,z=.006,col=(1,1,1),g='Decalques'):
        o=W.grp;W.grp=g;W.push((x,y,z),rz=a);W.quad('decal',(-w/2,-h/2,0),(w,0,0),(0,h,0),uv=W.uvr('decal',n),col=col);W.pop();W.grp=o
    for i in range(-14,15):
        for dy in(-29.05,-29.35): dec('line',i*5,dy,5,.13,z=.012,col=(.95,.72,.18))
    for i in range(-14,15):
        dec('line',i*5,-25.5,5,.13,z=.012);dec('line',i*5,-32.9,5,.13,z=.012)
    for i in range(7): dec('line',-22+i*2.75,-3.9,4.4,.12,a=PI/2,z=.012)
    for i in range(3): dec('line',6.0+i*2.9+1.2,-3.9,4.4,.12,a=PI/2,z=.012)
    dec('arrow',-16,-21,1.2,2.6,a=0,z=.012);dec('arrow',16,-21,1.2,2.6,a=PI,z=.012)
    for i in range(26): dec('oil',R.uniform(-20,20),R.uniform(-22,-2),*(R.uniform(.6,2.2),)*2,a=R.uniform(0,6),z=.007+i*.0002)
    for x,y,a,l in((-6,-13.4,.05,7),(3,-8.6,-.1,6),(-15,-20,1.1,8),(12,-24,2.5,9),(-2,-22,.4,7)): dec('tire',x,y,l,1.7,a=a,z=.0135)
    for i in range(12): dec('crack',R.uniform(-22,22),R.uniform(-23,-3),2.6,2.6,a=R.uniform(0,6),z=.0142)
    # calcada
    def bollard(x,y,z,h,rr=.076,c=(.80,.56,.06)):
        W.push((x,y,z));n=9;W.lathe('pext',[(rr,h*k/n) for k in range(n+1)]+[(rr*.94,h+.022),(rr*.74,h+.043),(rr*.4,h+.056),(1e-4,h+.06)],20,c,cap=False)
        for zz in(h*.62,h*.80): W.lathe('gloss',[(rr+.0012,zz),(rr+.0012,zz+.055)],20,(.62,.60,.56),cap=False)
        W.lathe('conc',[(rr+.075,0),(rr+.060,.012),(rr+.012,.020),(rr,.024)],16,(.7,.68,.64),cap=False);W.pop()
    W.grp='Calcada';CC=(.74,.73,.70)
    def slab(x0,y0,x1,y1,h=F,fs='FBLRT'): W.box('conc',(x0,y0,0),(x1,y1,h),col=CC,faces=fs,L=22,g='E')
    slab(-14.6,-2.3,14.6,0,fs='FBLRT');slab(-14.6,0,-13.1,23.3+1.3,fs='FBLT');slab(13.1,0,14.6,23.3+1.3,fs='FBRT');slab(-13.1,23.3,13.1,24.6,fs='BT')
    for i in range(6): W.box('conc',(-21.4+i*2.75,-2.95 if i>2 else -2.6,0),(-19.6+i*2.75,-2.8 if i>2 else -2.45,.13),col=(.8,.78,.6),faces='FBLRT')
    for x in(-1.2,.2,3.8,5.2):
        bollard(x,-2.0,F,1.02)
    # ================= CASCA DO PREDIO =================
    def wall(ax,c,a0,a1,z0,z1,th,mats,ops=(),L=(40,40),g=('I','I'),cols=((1,1,1),(1,1,1)),jamb=None):
        """ax='x': parede ao longo de x em y=c. lado0 = normal negativa, lado1 = positiva"""
        xs=sorted({a0,a1,*[o[0] for o in ops],*[o[1] for o in ops]});zs=sorted({z0,z1,*[o[2] for o in ops],*[o[3] for o in ops]})
        hole=lambda a,z:any(o[0]<a<o[1] and o[2]<z<o[3] for o in ops)
        for i in range(len(xs)-1):
            j=0
            while j<len(zs)-1:
                if hole((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2): j+=1;continue
                k=j
                while k+1<len(zs)-1 and not hole((xs[i]+xs[i+1])/2,(zs[k+1]+zs[k+2])/2): k+=1
                a,b,u,v=xs[i],xs[i+1],zs[j],zs[k+1]
                for s in(0,1):
                    if not mats[s]: continue
                    o=c+(-th/2 if s==0 else th/2)
                    if ax=='x':
                        if s==0: W.quad(mats[s],(a,o,u),(b-a,0,0),(0,0,v-u),col=cols[s],L=L[s],g=g[s])
                        else: W.quad(mats[s],(b,o,u),(a-b,0,0),(0,0,v-u),col=cols[s],L=L[s],g=g[s])
                    else:
                        if s==0: W.quad(mats[s],(o,b,u),(0,a-b,0),(0,0,v-u),col=cols[s],L=L[s],g=g[s])
                        else: W.quad(mats[s],(o,a,u),(0,b-a,0),(0,0,v-u),col=cols[s],L=L[s],g=g[s])
                j=k+1
        for a,b,u,v in ops:
            jm=jamb or 'paint';jc=(.42,.42,.40);t=th/2+.012;w=.05
            P=lambda x0,x1,za,zb:W.box(jm,(x0,c-t,za) if ax=='x' else (c-t,x0,za),(x1,c+t,zb) if ax=='x' else (c+t,x1,zb),col=jc,bev=.008)
            P(a-w*.2,a+w,u,v);P(b-w,b+w*.2,u,v);P(a,b,v-w,v+w*.2)
            if u>F+.05: P(a,b,u-w*.2,u+w)
    W.grp='Paredes'
    BX=(.70,.66,.58);WI=(.64,.61,.51);HT=4.7
    win0=(-12.4,-.5,F+.62,F+2.85);door0=(.5,3.5,F,F+2.85);win1=(4.5,12.4,F+.95,F+2.85)
    wall('x',0,-13.1,13.1,0,HT,.2,('brick',None),(win0,door0,win1),L=(26,0),g=('E','I'),cols=(BX,WI),jamb='metal')
    wall('x',0,-13,13,F,ZC,.2,(None,'wall'),(win0,door0,win1),L=(0,40),cols=(BX,WI))
    # caixilhos da vitrine
    AL=(.46,.46,.45)
    for (a,b,u,v),n in((win0,7),(win1,5)):
        for i in range(1,n): x=a+(b-a)*i/n;W.box('metal',(x-.03,-.06,u),(x+.03,.06,v),col=AL,bev=.006)
        for i in range(n): x=a+(b-a)*i/n;glass('win',(x+.03,0,u),((b-a)/n-.06,0,0),(0,0,v-u))
        W.box('conc',(a-.1,-.2,u-.07),(b+.1,.0,u),col=CC);W.box('paint',(a,.0,u-.05),(b,.22,u),col=(.7,.68,.62))
    # faixa vermelha pintada e rodape
    for a_,b_ in((-13.1,.44),(3.56,13.1)): W.quad('paint',(a_,-.103,F+.0),(b_-a_,0,0),(0,0,.42),col=(.36,.05,.05),L=20,g='E')
    wall('y',-13.1,0,23.3,0,HT,.2,('brick',None),L=(20,0),g=('E','I'),cols=(BX,WI));wall('y',13.1,0,23.3,0,HT,.2,(None,'brick'),L=(0,20),g=('I','E'),cols=(WI,BX))
    bd=(3.7,4.7,F,F+2.15)
    wall('x',23.3,-13.1,13.1,0,HT,.2,(None,'brick'),(bd,),L=(0,20),g=('I','E'),cols=(WI,BX))
    # interior: salao
    wall('y',-13,0,15,F,ZC,0,(None,'wall'),L=(0,40),cols=(WI,WI));wall('y',13,0,15,F,ZC,0,('wall',None),L=(40,0),cols=(WI,WI))
    cool=(-12.8,2.8,F+.12,F+2.2);dc=(3.7,4.7,F,F+2.15);dm=(6.2,7.1,F,F+2.1);dw=(10.4,11.3,F,F+2.1)
    wall('x',15.05,-13,13,F,ZC,.1,('wall','wall2'),(cool,dc,dm,dw),L=(40,30),cols=(WI,(.8,.8,.76)))
    W2=(.78,.78,.72);CP=(.84,.86,.86)
    # fundos
    H2=F+2.75
    cd=(17.5,18.6,F,F+2.15);sd=(21.2,22.2,F,F+2.1);od=(20.3,21.2,F,F+2.1);br=(-11.4,-10.4,F,F+2.1)
    wall('y',3.15,15.1,23.2,F,H2+.6,.1,('paint','wall2'),(cd,),L=(24,36),cols=(CP,W2)) if 0 else None
    wall('y',3.15,15.1,20.05,F,H2,.1,('tilew' if 0 else 'paint','wall2'),(cd,),L=(30,36),cols=(CP,W2));wall('y',3.15,20.05,23.2,F,H2,.1,('wall2','wall2'),(sd,),L=(30,36),cols=(W2,W2))
    wall('y',5.3,15.1,23.2,F,H2,.1,('wall2',None),(od,),L=(36,0),cols=(W2,W2));wall('y',5.3,15.1,19.1,F,H2,.1,(None,'tilew'),L=(0,36),cols=(W2,(.8,.82,.76)));wall('y',5.3,19.1,23.2,F,H2,.1,(None,'wall'),(od,),L=(0,36),cols=(W2,(.66,.62,.5)))
    wall('x',20.05,-13,3.1,F,H2,.1,('paint','wall2'),(br,),L=(30,30),cols=(CP,W2))
    wall('y',-13,15.1,20,F,H2,0,(None,'paint'),L=(0,30),cols=(CP,CP));wall('x',15.95,0,0,0,0,0,(None,None))
    wall('y',-13,20.1,23.2,F,H2,0,(None,'wall2'),L=(0,30),cols=(W2,W2));wall('y',-8,20.1,23.2,F,H2,.1,('wall2','wall2'),L=(30,30),cols=(W2,W2))
    wall('x',23.2,-13,3.1,F,H2,0,('wall2',None),L=(30,0),cols=(W2,W2));wall('x',23.2,3.2,5.25,F,H2,0,('wall2',None),(bd,),L=(30,0),cols=(W2,W2));wall('x',23.2,5.35,13,F,H2,0,('wall',None),L=(30,0),cols=((.66,.62,.5),W2))
    wall('x',19.1,5.35,13,F,H2,.1,(None,'wall'),L=(0,30),cols=(W2,(.66,.62,.5)));wall('x',19.1,5.35,9.2,F,H2,.1,('tilew',None),L=(36,0),cols=((.8,.82,.76),W2));wall('y',9.2,15.1,19.05,F,H2,.1,('tilew',None),L=(36,0),cols=((.8,.82,.76),W2))
    wall('x',15.115,5.35,9.15,F,H2,0,(None,'tilew'),(dm,),L=(0,36),cols=(W2,(.8,.82,.76)))
    wall('y',13,19.1,23.2,F,H2,0,('wall',None),L=(30,0),cols=((.66,.62,.5),W2))
    # pisos e tetos
    W.grp='Pisos e tetos'
    W.quad('floor',(-13,0,F),(26,0,0),(0,15.1,0),col=(.86,.84,.78),L=48)
    def fl(m,x0,y0,x1,y1,c,L=30): W.quad(m,(x0,y0,F),(x1-x0,0,0),(0,y1-y0,0),col=c,L=L)
    fl('gar',-13,15.1,3.15,20.05,(.7,.72,.72));fl('gar',3.15,15.1,5.3,23.2,(.72,.70,.66),36);fl('gar',-13,20.05,3.15,23.2,(.62,.60,.56));fl('carpet',5.3,19.1,13,23.2,(.75,.7,.62));fl('tilef',5.3,15.1,9.2,19.1,(.86,.86,.82),40)
    hole_x,hole_y=(-8.54,11.0)   # placa do forro faltando
    def ce(m,x0,y0,x1,y1,z,c,L=26): W.quad(m,(x0,y1,z),(x1-x0,0,0),(0,y0-y1,0),col=c,L=L)
    hx0,hx1,hy0,hy1=-8.54,-7.93,10.98,12.2
    sx_=lambda x:round(x/.61-.5)*.61+.305;sy_=lambda y:round(y/1.22-.5)*1.22+.61
    st0={(-11.4,2):'off',(-8.8,2):'dim',(-6.1,2):'off',(-3.5,2):'off',(-.9,2):'off',(2,2):'on',
        (-11.4,7.3):'dim',(-8.8,7.3):'off',(-6.1,7.3):'fl',(-3.5,7.3):'off',(-.9,7.3):'off',(2.6,7.3):'off',
        (-11.4,12.9):'off',(-8.8,12.9):'off',(-6.1,12.9):'off',(-3.5,12.9):'off',(-.9,12.9):'on',(3.6,12.9):'dim',(8.6,4.4):'off',(11,4.4):'off',(8.6,9.6):'off',(11,12.6):'off'}
    TROF=[(sx_(x),sy_(y),v,x>8) for (x,y),v in st0.items()];VENT=[(sx_(x),sy_(y)-.305) for x,y in((-9.6,4.6),(-2.2,9.4),(6.2,11.6),(9.6,2.0))]
    FU=[(x-.305,y-.61,x+.305,y+.61) for x,y,_,_ in TROF]+[(x-.305,y-.305,x+.305,y+.305) for x,y in VENT]+[(hx0,hy0,hx1,hy1)]
    ys=sorted({0,15.0}|{round(q[1],3) for q in FU}|{round(q[3],3) for q in FU})
    for ya,yb in zip(ys,ys[1:]):
        xs=[-13];[xs.extend((q[0],q[2])) for q in sorted(FU) if q[1]<(ya+yb)/2<q[3]];xs.append(13)
        for xa,xb in zip(xs[::2],xs[1::2]):
            if xb-xa>.01: ce('ceil',xa,ya,xb,yb,ZC,(.60,.585,.52),28)
    for x,y in VENT: W.bbox('pext',(x-.305,y+.299,ZC-.006),(x+.305,y+.311,ZC+.004),(.62,.61,.56),.002)
    W.box('paint',(hx0-.6,hy0-.4,ZC+.02),(hx1+.6,hy1+.4,ZC+.9),col=(.05,.05,.05),faces='') 
    for f in((hx0,hy0,hx0,hy1),(hx1,hy0,hx1,hy1)): W.box('paint',(f[0]-.012,f[1],ZC-.004),(f[2]+.012,f[3],ZC+.03),col=(.7,.7,.66))
    W.quad('paint',(hx0-.8,hy1+.8,ZC+.8),(2.2,0,0),(0,-2.8,0),col=(.16,.15,.14));
    for a,b,c_ in(((hx0-.8,hy0-.8,ZC+.01),(0,2.8,0),0),((hx1+.8,hy1+.8,ZC+.01),(0,-2.8,0),0),((hx1+.8,hy0-.8,ZC+.01),(-2.2,0,0),0),((hx0-.8,hy1+.8,ZC+.01),(2.2,0,0),0)): W.quad('paint',a,b,(0,0,.8),col=(.14,.13,.12))
    for i in range(3): W.tube('paint',[(hx0+.2+i*.12,hy0+.5,ZC+.7),(hx0+.22+i*.13,hy0+.55+i*.05,ZC-.1-i*.12),(hx0+.3+i*.1,hy0+.6,ZC-.45-i*.2)],.008,5,[(.5,.05,.05),(.05,.05,.05),(.7,.7,.65)][i])
    W.push((-8.0,10.2,F+.02),rz=.5,rx=.05);W.quad('ceil',(-.3,-.6,.03),(.6,0,0),(0,1.2,0),uv=(.02,.02,.24,.48),col=(.8,.78,.7));W.box('paint',(-.3,-.6,0),(.3,.6,.029),col=(.6,.55,.45),faces='FBLR');W.pop()
    for q,m,c in(((-13,15.1,3.15,20.05),'paint',(.80,.83,.83)),((3.15,15.1,5.3,23.2),'ceil',(.8,.78,.7)),((-13,20.05,3.15,23.2),'conc',(.6,.58,.54)),((5.3,19.1,13,23.2),'ceil',(.72,.68,.55)),((5.3,15.1,9.2,19.1),'ceil',(.8,.8,.74))): ce(m,*q,H2,c)
    # rodapes
    for x0,x1 in((-13,.5),(3.5,13)): W.box('paint',(x0,.1,F),(x1,.125,F+.11),col=(.08,.07,.07),faces='BT')
    W.box('paint',(-13,.1,F),(-12.975,15,F+.11),col=(.08,.07,.07),faces='RT');W.box('paint',(12.975,.1,F),(13,15,F+.11),col=(.08,.07,.07),faces='LT');W.box('paint',(4.7,14.975,F),(6.2,15,F+.11),col=(.08,.07,.07),faces='FT');W.box('paint',(7.1,14.975,F),(10.4,15,F+.11),col=(.08,.07,.07),faces='FT')
    # colisao das paredes
    def ws(ax,c,a0,a1,ops=(),t=.12):
        e=a0
        for a,b in sorted(ops)+[(a1,a1)]:
            if a>e: solid(*((e,c-t,a,c+t) if ax=='x' else (c-t,e,c+t,a)))
            e=b
    ws('x',0,-13.2,13.2,[(.9,3.1)]);ws('y',-13.1,0,23.3);ws('y',13.1,0,23.3);ws('x',23.25,-13,13,[(3.75,4.65)]);ws('x',15.05,2.8,13,[(3.75,4.65),(6.25,7.05)]);solid(-13,14.95,2.9,15.85)
    ws('y',3.15,15,23.2,[(17.55,18.55),(21.25,22.15)]);ws('y',5.3,15,23.2,[(20.35,21.15)]);ws('x',20.05,-13,3.15,[(-11.35,-10.45)]);ws('y',-8,20,23.2);ws('x',19.1,5.3,13);ws('y',9.2,15,19.1)
    # ---------- telhado / fachada / letreiro ----------
    W.grp='Fachada'
    W.quad('paint',(-13.2,-.2,HT),(26.4,0,0),(0,23.7,0),col=(.1,.1,.1));W.box('paint',(-13.25,-.25,HT),(13.25,23.45,HT+.12),col=(.22,.21,.2),faces='FBLRTD')
    W.box('paint',(-13.12,-.42,3.35),(13.12,-.1,4.62),col=(.80,.77,.68),faces='FLRTD',L=22,g='E')
    W.box('paint',(-13.14,-.45,3.35),(13.14,-.1,3.5),col=(.45,.06,.06),faces='FLRTD',bev=.01);W.box('paint',(-13.14,-.45,4.5),(13.14,-.1,4.66),col=(.45,.06,.06),faces='FLRTD',bev=.01)
    W.box('paint',(-6.7,-.56,3.56),(2.7,-.42,4.45),col=(.05,.05,.055),bev=.015);W.quad('signE',(-6.6,-.565,3.6),(9.2,0,0),(0,0,.82),uv=U('facade'),e=(2.6,0))
    W.box('paint',(4.4,-.56,3.62),(9.4,-.42,4.38),col=(.05,.05,.055),bev=.015);W.quad('signE',(4.5,-.565,3.66),(4.8,0,0),(0,0,.68),uv=U('foodmart'),e=(2.6,0))
    light('area',(-2,-.75,3.95),(0,-1,-.25),(9,.6),70,(1,.72,.5));light('area',(6.9,-.75,3.95),(0,-1,-.25),(4.6,.5),34,(1,.16,.10))
    # neon OPEN
    peca(PC.P_open,(5.29,.075,F+1.78));light('area',(5.29,-.12,F+2.1),(0,-1,-.1),(1.2,.5),14,(1,.12,.10));light('area',(5.29,.02,F+2.1),(0,1,-.1),(1.2,.5),9,(1,.10,.08))
    for x_ in(4.80,5.78): W.tube('metal',[(x_,.101,F+2.39),(x_,.085,F+2.83)],.0022,6,(.5,.5,.5))
    # cartazes nos vidros (frente e verso)
    def post(n,x,z,w=.62,h=.83,a=0,y=None,back=True):
        # no vidro: papel impresso dos dois lados, colado pelo lado de dentro com fita nas pontas
        W.push((x,.006 if y is None else y,z),ry=a);W.quad('signs',(-w/2,0,0),(w,0,0),(0,0,h),uv=U(n),div=(2,3))
        if back:
            W.quad('signs',(w/2,.0012,0),(-w,0,0),(0,0,h),uv=U(n),div=(2,3))
            for sx in(-1,1):
                for zz in(0,h): W.push((sx*w/2,.0022,zz),ry=.75*sx*(1 if zz else -1));W.quad('gloss',(.032,0,-.009),(-.064,0,0),(0,0,.018),col=(.60,.58,.48));W.pop()
        W.pop()
    for n_,x_,z_,a_ in(('p_dog',-11.55,1.42,.012),('p_beer',-9.85,1.45,-.015),('p_lotto',-6.45,1.42,0),('p_coffee',-3.05,1.44,.018),('miss1',8.09,1.26,.02),('miss0',8.80,1.24,-.015),('p_beer',11.61,1.40,.01)): post(n_,x_,F+z_,a=a_)
    post('p_hire',-1.35,F+1.38,w=.7,h=.93)
    post('loiter',12.76,F+1.5,.42,.34,y=-.105,back=False)
    post('nosmoke',3.95,F+1.7,.5,.3,y=-.105,back=False);post('smile',3.95,F+1.3,.42,.28,y=-.105,back=False);post('miss2',3.98,F+.45,.44,.59,a=-.04,y=-.106,back=False)
    # portas automaticas
    def adoor(nm,x0,x1,dx):
        W.grp='dyn:'+nm;y=.0
        W.box('metal',(x0,y-.03,F+.01),(x0+.07,y+.03,F+2.25),col=AL,bev=.006);W.box('metal',(x1-.07,y-.03,F+.01),(x1,y+.03,F+2.25),col=AL,bev=.006);W.box('metal',(x0,y-.03,F+.01),(x1,y+.03,F+.2),col=AL,bev=.006);W.box('metal',(x0,y-.03,F+2.15),(x1,y+.03,F+2.25),col=AL,bev=.006)
        W.box('metal',(x0 if dx>0 else x1-.12,y-.07,F+.95),(x0+.12 if dx>0 else x1,y+.07,F+1.2),col=(.6,.6,.58),bev=.01)
        W.quad('signs',(x0+.35,y-.035,F+1.3),(.5,0,0),(0,0,.3),uv=U('card' if dx>0 else 'smile'))
        DOORS.append(dict(n=nm,t='slide',c=[2.0,0],r=2.6,dx=dx,box=[x0,-.05,x1,.05],glass=[x0+.07,F+.2,x1-.07,F+2.15]))
        W.grp='Fachada'
    adoor('E',.56,2.0,-1.32);adoor('D',2.0,3.44,1.32)
    W.box('metal',(.5,-.08,F+2.25),(3.5,.08,F+2.42),col=AL,bev=.01);glass('win',(.55,0,F+2.42),(2.9,0,0),(0,0,.4));W.box('paint',(1.7,-.14,F+2.29),(2.3,-.08,F+2.38),col=(.05,.05,.05),bev=.01)
    # (sem tapetes na entrada, a pedido)
    # ================= SALAO DE VENDAS =================
    W.grp='Gondolas'
    CR=(.80,.77,.68);RD=(.50,.07,.06);SK=[['bag0','bag1','bag2','bag3','bag4','bag5','bag6','sa0','sa1','sa2','sa5','sa6','sa7','sa8','sa9','sa10','sa4'],
        ['box0','box1','box2','box3','box4','coffee','cb0','cb1','cb2','cb3','cb6','cb7','melado','geleia','amendoim','cb11'],
        ['can6','can7','can8','can9','box5','la7','la8','la9','la10','la12','ketchup','mostarda','picles','salsa','oleo','cb3','cb4','cb5','sa12'],
        ['box7','box8','box9','bag7','bread','sa3','sa13','cb12','cb8','sa11','la11','la13','exp0','exp3','exp6','amendoim','cb7'],
        ['towel','box6','oil','all_purpose_cleaner','bleach_bottle','multi_cleaner_bottle','leather_cleaner_can','lubricant_spray','cb10','cb9','cb13','sa11','cb8']]
    NV=[(.13,.475,.82,1.165),(.13,.475,.82,1.165),(.13,.42,.68,.93,1.19),(.13,.475,.82,1.165),(.13,.475,.82,1.165)]
    CRM=(.80,.77,.67);BLK=(.055,.055,.06)
    def tagsrow(tg,L,y,z,rx=-.12):
        for a,b in tg:
            x=a
            while x<b-.05:
                if R.random()<.86: W.push((x+R.uniform(-.01,.01),y,z),rx=rx+R.uniform(-.03,.03),ry=R.uniform(-.03,.03) if R.random()<.9 else R.uniform(-.25,.25));W.quad('mech',(0,-.0012,-.0135),(.066,0,0),(0,0,.027),uv=MU('tag%d'%R.randint(0,9)));W.pop()
                x+=R.uniform(.16,.34)
    def shelfunit(Ln,d,H,levels,kinds,full,back=True,face=(2,4),bay=1.22,endcap=False):
        """modulo de gondola: x 0..Ln, frente y=0, fundo y=d"""
        nb=max(1,int(round(Ln/bay)));bw=Ln/nb
        W.quad('peg',(0,d-.022,.12),(Ln,0,0),(0,0,H-.12),col=CRM,L=30)
        for i in range(nb+1):
            x=min(Ln-.016,max(.016,i*bw));steel((x-.016,d-.052,.0),(x+.016,d-.018,H+.012),CRM,.003)
            for k in range(int((H-.16)/.05)): W.quad('paint',(x-.0035,d-.0525,.15+k*.05),(.007,0,0),(0,0,.022),col=(.02,.02,.02))
        steel((0,d-.054,H+.013),(Ln,d-.0,H+.030),CRM,.005,mat='plast')
        # base: rodape recuado com respiro + deck
        W.box('pnl',(0,.05,0),(Ln,.06,.125),col=BLK,faces='F',L=26);steel((0,.045,.0),(Ln,.056,.012),(.10,.10,.10),.002)
        for i in range(nb):
            for k in range(9): W.quad('paint',(i*bw+bw*.3+k*bw*.045,.0495,.045),(bw*.03,0,0),(0,0,.006),col=(.005,.005,.005))
        for li,z in enumerate(levels):
            dep=d-.055 if li==0 else (.40 if li<len(levels)//2+1 else .33);dep=min(dep,d-.055);f=d-.052-dep
            for i in range(nb):
                a,b=i*bw+.0025,(i+1)*bw-.0025;dz=R.uniform(-.002,.002) if li else 0;zz=z+dz
                W.quad('pnl',(a,f+.004,zz),(b-a,0,0),(0,dep-.004,0),col=CRM,L=38);W.quad('pnl',(a,f+dep,zz-.022),(b-a,0,0),(0,-dep+.02,0),col=CRM,L=26)
                # borda dobrada + trilho de preco
                W.extr('pext',[(f+.02,zz-.030),(f+.002,zz-.030),(f-.001,zz-.027),(f-.001,zz-.003),(f+.003,zz+.0005),(f+.012,zz+.0008)],a,b,CRM,edge=(2,4),div=.4)
                W.extr('plast',[(f-.004,zz-.034),(f-.0105,zz-.033),(f-.0125,zz-.0295),(f-.0085,zz-.0285),(f-.0035,zz-.001),(f-.0055,zz+.002),(f-.0015,zz+.004)],a+.002,b-.002,(.50,.48,.43),edge=(1,5),div=.4)
                if li:
                    for xx in(a+.004,b-.006):
                        P=np.array([(xx,f+dep,zz-.012),(xx,f+dep,zz-.105),(xx,f+dep*.12,zz-.022),(xx,f+dep*.12,zz-.012)]);P2=P+[.0025,0,0];ix=(0,1,2,0,2,3)
                        W.put('pext',[P[k] for k in ix],[(-1,0,0)]*6,[(0,0)]*6,CRM);W.put('pext',[P2[k] for k in ix[::-1]],[(1,0,0)]*6,[(0,0)]*6,CRM)
            tg=[];W.push((0,f+.006,0));hl=(levels[li+1]-z-.036) if li<len(levels)-1 else .30
            for i in range(nb): t2=[];W.push((i*bw+.010,0,0));ks=R.sample(kinds,min(len(kinds),R.randint(4,6)));row(bw-.020,z+.0035,ks+[k for k in kinds if DIM[vk(k)][1][2]<hl-.02][:1],full*(1 if li<len(levels)-1 else .88),hl,dep-.006,3 if li==0 else 2,face,t2);W.pop();tg+=[(a_+i*bw+.01,b_+i*bw+.01) for a_,b_ in t2]
            W.pop()
            if R.random()<.8: tg+= [(R.uniform(0,Ln*.6),R.uniform(Ln*.6,Ln))] if full<.5 else []
            tagsrow(tg,Ln,f-.0095,z-.0145)
    def gond(xc,y0,y1,kinds,full,n):
        H=1.52;d=.46;Ln=y1-y0
        for si,rz in((-1,-PI/2),(1,PI/2)): W.push((xc+si*d,y1 if si<0 else y0,F),rz=rz);shelfunit(Ln,d,H,NV[n-1],kinds,full);W.pop()
        W.push((xc-d+.02,y0-.44,F));shelfunit(2*d-.04,.43,1.42,(.13,.475,.82,1.12),R.sample([k for k in kinds if DIM[vk(k)][1][2]<.295],3),min(.95,full+.15),face=(3,5),bay=1.0);W.pop()
        W.push((xc,y0-.02,F+1.44));steel((-.44,-.012,0),(.44,.012,.20),(.30,.035,.03),.004);W.quad('signs',(-.42,-.0135,.012),(.84,0,0),(0,0,.176),uv=U('aisle%d'%n,(.05,.47,.95,.96)));W.pop()
        z=2.45
        for yy in(y0+.8,):
            steel((xc-.375,yy-.016,z-.015),(xc+.375,yy+.016,z+.615),(.16,.15,.15),.006)
            for q in(-1,1): W.quad('signs',(xc+q*.36,yy+q*.0168,z),(-q*.72,0,0),(0,0,.6),uv=U('aisle%d'%n))
            for sx in(-.3,.3): W.tube('metal',[(xc+sx,yy,z+.6),(xc+sx,yy,ZC)],.0022,5,(.5,.5,.5));W.lathe('metal',[(.012,0),(.012,.004)],8) if 0 else None
    GX=[-10.1,-7.45,-4.8,-2.15]
    fulls=[.86,.80,.56,.76]
    for i,x in enumerate(GX): gond(x,4.0,11.4,SK[i],fulls[i],i+1)
    gond(5.4,9.6,13.0,SK[4],.62,5)
    # itens caidos
    for x,y,k in((-6.10,9.2,'can8'),(-5.97,9.47,'la7'),(-6.35,8.85,'cb3'),(-6.33,9.62,'la8'),(-3.5,6.1,'cb1'),(-8.7,10.1,'sa0_0'),(-6.05,7.0,'can9'),(-6.42,9.25,'cb4')): AR.deita(W,DIM,k,x,y,F,R.uniform(0,6))
    # ---- geladeiras de porta ----
    W.grp='Geladeiras'
    x0,x1=-12.8,2.8;ND=20;dw_=(x1-x0)/ND;FR=(.10,.10,.11)
    W.box('paint',(x0,14.9,F),(x1,15.0,F+.14),col=(.06,.06,.06),faces='FT',L=24);W.box('paint',(x0-.02,14.86,F+2.18),(x1+.02,15.0,F+2.72),col=(.08,.08,.09),faces='FTDLR',L=24)
    secs=[('SODA',0),('ENERGY',1),('WATER',2),('BEER',3),('DAIRY',4)]
    for i in range(5):
        a=x0+i*(x1-x0)/5+.35;on=i!=3;W.quad('signE',(a,14.855,F+2.24),((x1-x0)/5-.7,0,0),(0,0,.42),uv=U('top%d'%i),e=(1.5 if on else .04,0))
        if on: light('area',(a+1.2,14.7,F+2.45),(0,-1,-.3),(2.2,.35),11,[(1,.35,.3),(.5,1,.4),(.4,.65,1),(1,.7,.2),(.6,.75,1)][i])
    KN=[['g_cola','g_lima','g_laranja','g_raiz','g_cereja','g_uva','g_creme','g_limao','d_cola','d_lima','d_laranja','d_uva','la0','la1','la2'],['la3','la4','can2','g_trovao','g_lava','la3','la4'],['g_alpine','g_azul','g_cha','g_limao','g_trovao','g_alpine'],['beer','can3','can5','la5','la6','beer'],['milk','milk','g_cafe','g_creme','milk']]
    dead={6,7,13}
    AN=(.16,.16,.17)
    W.box('pnl',(x0,14.875,F),(x1,14.88,F+.13),col=(.05,.05,.055),faces='F',L=24)
    for k in range(5): W.extr('paint',[(14.874,F+.022+k*.02),(14.866,F+.027+k*.02),(14.866,F+.030+k*.02),(14.874,F+.034+k*.02)],x0,x1,(.09,.09,.095))
    W.extr('metal',[(14.95,F+.125),(14.868,F+.125),(14.864,F+.130),(14.864,F+.146),(14.95,F+.150)],x0,x1,(.55,.55,.56),edge=(1,2));W.extr('metal',[(14.86,F+2.178),(14.85,F+2.182),(14.85,F+2.205),(14.86,F+2.21)],x0,x1,(.5,.5,.5));W.extr('metal',[(14.86,F+2.695),(14.85,F+2.70),(14.85,F+2.725),(14.88,F+2.73)],x0,x1,(.5,.5,.5))
    for i in range(6): x=x0+i*(x1-x0)/5;W.bbox('metal',(x-.012,14.848,F+2.2),(x+.012,14.87,F+2.705),(.45,.45,.46),.003)
    for i in range(ND+1): x=x0+i*dw_;W.bbox('paint',(x-.019,14.955,F+.15),(x+.019,15.06,F+2.18),AN,.004,div=.35)
    for i in range(ND):
        x=x0+i*dw_;off=i in dead;q=.024;y0_,y1_=14.928,14.962;zb,zt=F+.158,F+2.172;fw=.042
        # moldura da porta
        for a,b in(((x+q,y0_,zb),(x+q+fw,y1_,zt)),((x+dw_-q-fw,y0_,zb),(x+dw_-q,y1_,zt)),((x+q+fw,y0_,zb),(x+dw_-q-fw,y1_,zb+fw)),((x+q+fw,y0_,zt-fw),(x+dw_-q-fw,y1_,zt))): W.bbox('metal',a,b,(.20,.20,.215),.004,div=.4)
        W.box('rub',(x+q+.004,14.9625,zb+.004),(x+dw_-q-.004,14.972,zt-.004),col=(.012,.012,.012),faces='LRTD')
        hx=x+q+fw*.5;W.tube('metal',[(hx,y0_+.002,F+.86),(hx,y0_-.034,F+.875),(hx,y0_-.040,F+.90),(hx,y0_-.040,F+1.40),(hx,y0_-.034,F+1.425),(hx,y0_+.002,F+1.44)],.0095,10,(.72,.72,.73))
        for zz in(F+.19,F+2.12): W.bbox('metal',(x+dw_-q-.034,y0_-.012,zz),(x+dw_-q-.004,y0_,zz+.03),(.4,.4,.4),.003)
        glass('cool',(x+q+fw,14.945,zb+fw),(dw_-2*q-2*fw,0,0),(0,0,zt-zb-2*fw))
        if i%3==1: W.quad('mech',(x+dw_/2-.055,14.9435,F+1.28),(.11,0,0),(0,0,.06),uv=MU('closed'))
        # luz de led no montante
        W.bbox('plast',(x+.021,15.0,F+.22),(x+.046,15.03,F+2.1),(.75,.76,.76),.004,div=.6);W.quad('emit' if not off else 'plast',(x+.0465,14.998,F+.24),(0,.03,0),(0,0,1.84),col=(.78,.92,1) if not off else (.5,.52,.52),e=(7.5 if not off else 0,0))
        if not off: light('area',(x+.06,15.03,F+1.15),(.42,1,0),(.04,1.8),7.0,(.72,.89,1));light('area',(x+dw_/2,14.90,F+1.12),(0,-1,-.42),(.55,1.6),7.2,(.50,.78,1),0,130)
    # grades de arame com trilho de preco
    WR=(.80,.81,.82)
    for k,z in enumerate((.18,.57,.94,1.30,1.66)):
        for i in range(ND):
            a,b=x0+i*dw_+.022,x0+(i+1)*dw_-.022;zz=F+z
            for yy in(15.10,15.40,15.70): W.tube('metal',[(a,yy,zz-.006),(b,yy,zz-.006)],.0042,6,WR)
            nw=17
            for w_ in range(nw): xx=a+.012+(b-a-.024)*w_/(nw-1);W.box('metal',(xx-.0018,15.085,zz-.0022),(xx+.0018,15.715,zz+.0012),col=WR,faces='TDLR')
            W.extr('plast',[(15.082,zz-.030),(15.076,zz-.028),(15.082,zz+.004),(15.088,zz+.005)],a,b,(.14,.14,.15),edge=(1,))
            sec=min(4,i//4);f=[.92,.88,.86,.58,.80][sec]*(.30 if i in dead else 1);tg=[];W.push((a+.01,15.095,zz+.0016));row(b-a-.02,0,R.sample(KN[sec],min(4,len(KN[sec]))),f,(.38,.36,.35,.35,.46)[k]-.045,.60,4,(1,3) if sec in(0,2) else (2,3),tg);W.pop();W.push((a+.01,0,0));tagsrow(tg,b-a,15.0775,zz-.013,.0);W.pop()
    for i in range(0,ND+1): steel((x0+i*dw_-.013,15.71,F),(x0+i*dw_+.013,15.745,F+2.12),(.52,.53,.54),.003,mat='metal')
    # marca de mao do lado de dentro do vidro
    W.grp='Decalques';W.quad('decal',(-3.02,14.949,F+1.18),(.2,0,0),(0,0,.28),uv=W.uvr('decal','hand0'));W.quad('decal',(-2.75,14.949,F+1.3),(.19,0,0),(0,0,.27),uv=W.uvr('decal','hand0',(1,0,0,1)));W.quad('decal',(-4.92,14.949,F+1.42),(.62,0,0),(0,0,.22),uv=W.uvr('decal','fogtxt',(1,0,0,1)))
    # ---- caixa ----
    W.grp='Caixa'
    RT=(.44,.055,.05);TP=(.62,.55,.44)
    def counter(x0,y0,x1,y1,fs,h=.98):
        W.box('lam',(x0,y0,F+.1),(x1,y1,F+h-.04),col=(.55,.40,.30),faces=fs,L=40);W.box('paint',(x0+.05,y0+.05,F),(x1-.05,y1-.05,F+.1),col=(.05,.05,.05),faces=fs);W.box('lam',(x0-.04,y0-.04,F+h-.04),(x1+.04,y1+.04,F+h),col=TP,faces='FBLRTD',L=46)
    counter(6.6,1.6,7.3,7.4,'FBLR');counter(7.3,6.8,11.0,7.4,'FBR')
    W.box('paint',(6.585,1.62,F+.55),(6.6,7.38,F+.75),col=RT,faces='LTD')
    W.box('gloss',(6.35,2.0,F+.28),(6.6,6.9,F+.31),col=CR);W.box('gloss',(6.35,2.0,F+.55),(6.6,6.9,F+.58),col=CR)
    for z,o_ in((.31,0),(.58,5)):
        W.push((6.352,6.88,F+z),rz=-PI/2);q_=[]
        for i in range(31): q_=q_ or R.sample(range(10),10);k_=vk('exp%d'%q_.pop());lo_,hi_=DIM[k_];W.ins(k_,(.085+i*.1565,.012-lo_[1],.0006-lo_[2]))
        W.pop();W.bbox('metal',(6.346,2.0,F+z+.012),(6.351,6.9,F+z+.030),(.60,.60,.60),.001,div=.5);W.extr('plast',[(0,0)],0,1) if 0 else None
    ct=F+.98
    put('CashRegister_01',(6.98,4.7,ct),rz=PI/2+.05,sc=.82,skip=('glass',))
    W.box('paint',(6.75,5.55,ct),(7.05,5.75,ct+.03),col=(.1,.1,.1),bev=.008);W.box('paint',(6.88,5.62,ct+.03),(6.93,5.68,ct+.2),col=(.1,.1,.1));W.push((6.92,5.65,ct+.36),rz=PI/2+.1,rx=-.15);W.box('paint',(-.19,-.0,-.15),(.19,.05,.15),col=(.09,.09,.09),bev=.012);W.quad('signE',(-.17,-.002,-.13),(.34,0,0),(0,0,.26),uv=U('pos'),e=(1.5,0));W.pop();light('area',(7.1,5.66,ct+.36),(1,0,-.1),(.3,.24),1.1,(.3,1,.5))
    peca(PC.P_rasp,(6.815,3.55,ct),rz=-PI/2)
    put('boombox',(10.35,7.12,ct),rz=0.12+0,sc=.8);W.quad('signE',(10.17,7.022,ct+.215),(.2,.024,0),(0,0,.04),uv=U('radio'),e=(3,0));SPOT['radio']=[10.35,7.1,ct+.2]
    put('desk_lamp_arm_01',(7.02,6.5,ct+.06),rz=PI*.8,sc=.9) if 0 else None
    for k,y in(('exp2_0',2.20),('exp4_1',2.37),('exp9_0',2.54),('exp7_1',2.71)): W.ins(k,(6.66,y,ct+.0006),rz=-PI/2)
    W.lathe('gloss',[(.05,0),(.055,.1)],12,(.8,.8,.75)) if 0 else None
    W.push((7.0,6.1,ct));W.lathe('paint',[(.04,0),(.045,.1)],12,(.7,.12,.1),cap=False);W.lathe('paint',[(.044,.085),(1e-4,.085)],12,(.08,.04,.02),cap=False);W.pop()
    peca(PC.P_pinpad,(6.69,5.36,ct),rz=-PI/2)
    W.push((6.84,4.25,ct),rz=PI/2);W.bbox('plast',(-.055,-.04,0),(.055,.04,.012),(.42,.05,.05),.005);W.quad('mech',(-.05,-.0412,.013),(.10,0,0),(0,.0,.058),uv=MU('penny'));W.bbox('plast',(-.052,-.0405,.012),(.052,-.0385,.072),(.8,.8,.78),.001)
    for k in range(9): a_=R.uniform(0,6.28);W.push((R.uniform(-.035,.035),R.uniform(-.024,.026),.0125+k*.0007),rz=a_);W.lathe('metal',[(.0095,0),(.0095,.0014),(1e-4,.0015)],12,(.50,.26,.13) if R.random()<.7 else (.7,.7,.7),cap=False);W.pop()
    W.pop()
    W.push((7.12,2.55,ct));W.lathe('plast',[(.036,0),(.040,.004),(.042,.10),(.039,.10),(.036,.006),(1e-4,.006)],18,(.10,.10,.12),cap=False)
    for k in range(7): a_=k*.9;W.tube('plast',[(0.018*math.cos(a_),.018*math.sin(a_),.01),(.034*math.cos(a_+.3),.034*math.sin(a_+.3),.155+.01*(k%3))],.0036,7,[(.05,.10,.45),(.05,.05,.05),(.6,.05,.05)][k%3])
    W.pop()
    for k in range(3): W.push((7.05+.02*k,5.35,ct+.0008*k),rz=.4+k*.3);W.quad('mech',(-.028,-.07,.001),(.056,0,0),(0,.14,0),uv=MU('tag%d'%(k+1)));W.pop()
    W.bbox('rub',(6.61,4.36,ct),(6.64,5.14,ct+.0025),(.05,.05,.055),.001) if 0 else None;W.extr('metal',[(0,0)],0,1) if 0 else None
    for a_,b_ in(((6.555,1.555,ct-.040),(6.562,7.445,ct-.0008)),((7.338,1.555,ct-.040),(7.345,6.76,ct-.0008))): W.bbox('metal',a_,b_,(.55,.54,.52),.002,div=.5)
    put('metal_stool_01',(8.6,4.6,F))
    put('clipboard',(7.02,3.0,ct+.005),rz=PI/2+.3);W.push((7.02,3.0,ct+.021),rz=PI/2+.3);W.quad('signs',(-.095,-.13,0),(.19,0,0),(0,.25,0),uv=U('tally'));W.pop()
    # expositor de cigarros atras do caixa (parede x=13)
    W.push((12.62,7.2,F),rz=-PI/2)
    CL=4.4;W.box('lam',(0,0,0),(CL,.36,.95),col=(.5,.36,.28),faces='FLRT',L=36);W.box('paint',(0,.14,.95),(CL,.36,2.35),col=(.1,.1,.105),faces='F',L=30);W.box('paint',(0,.0,2.35),(CL,.36,2.75),col=RT,faces='FDLR',L=30);W.box('emit',(.1,.03,2.335),(CL-.1,.09,2.35),col=(1,.93,.78),faces='FD',e=(4.5,0))
    for x in(0,CL/3,2*CL/3,CL-.02): W.box('paint',(x,.02,1.40),(x+.02,.2,2.35),col=(.14,.14,.15))
    for k in range(2,6):
        z=1.0+k*.215;W.box('paint',(.02,.03,z-.012),(CL-.02,.16,z),col=(.2,.2,.21),faces='FTD',div=.5)
        for s in range(3): W.push((s*CL/3+.03,.032,z+.001));row(CL/3-.05,0,['cig%d'%i for i in range(6)],.93 if k<4 else .82,.196,.125,3,(3,6),None,.002);W.pop()
    for i,k in enumerate((('lab0',(.10,.05,.02)),('lab5',(.35,.18,.04)),('lab6',(.55,.33,.08)),('lab2',(.7,.75,.75)))): 
        TPL['liq%d'%i]=tliq(*k);DIM['liq%d'%i]=AR.medida(TPL['liq%d'%i])
    LQ=['liq0','w_coruja','liq1','w_riacho','w_siberia','liq3','w_coruja','liq2','w_riacho','w_siberia'];[W.ins(LQ[(j//3)%10],(.10+j*.105,.035-DIM[LQ[(j//3)%10]][0][1],.9512)) for j in range(40) if R.random()<.82]
    W.quad('signs',(CL/2-1.5,-.004,2.37),(3.0,0,0),(0,0,.36),uv=U('tob'));W.pop();light('area',(12.45,5.0,F+2.3),(-.25,0,-1),(.1,4.0),20,(1,.74,.44))
    # quadro de REGRAS iluminado, do lado do caixa
    W.push((12.98,1.75,F),rz=-PI/2);W.box('lam',(-.62,-.03,.95),(.62,0,2.2),col=(.45,.32,.22),faces='FLRTD');W.quad('signs',(-.42,-.034,1.03),(.8,0,0),(0,0,1.10),uv=U('rules'),div=(3,4))
    for x,z in((-.38,2.1),(.34,2.1),(-.38,1.06),(.34,1.06)): W.push((x,-.036,z),rx=PI/2);W.lathe('gloss',[(.012,0),(.010,.012)],8,(.7,.05,.05));W.pop()
    W.box('paint',(-.3,-.26,2.36),(.3,-.2,2.42),col=(.12,.12,.12),bev=.008);W.box('emit',(-.27,-.25,2.353),(.27,-.21,2.36),col=(1,.85,.6),faces='D',e=(6,0));W.tube('paint',[(-.2,-.2,2.39),(-.2,0,2.39)],.01);W.tube('paint',[(.2,-.2,2.39),(.2,0,2.39)],.01);W.pop();light('area',(12.72,1.75,F+2.33),(.35,0,-1),(.08,.6),4.6,(1,.80,.52));SPOT['regras']=[12.98,1.72,F+1.58]
    W.push((12.99,8.15,F),rz=-PI/2);W.quad('signs',(-.18,-.004,1.35),(.36,0,0),(0,0,.48),uv=U('cal'));W.pop();put('wall_clock',(12.99,2.55,F+2.55),rz=-PI/2,sc=1.0,skip=('glass',))
    # ---- ilha de cafe / comida (parede esquerda) ----
    W.grp='Cafe e comida'
    W.push((-12.98,3.6,F),rz=PI/2);Lc=8.0
    W.box('lam',(0,-.72,.1),(Lc,0,.9),col=(.52,.37,.28),faces='FLR',L=36);W.box('lam',(-.03,-.76,.9),(Lc+.03,0,.94),col=TP,faces='FLRT',L=42);W.box('paint',(0,-.66,0),(Lc,0,.1),col=(.05,.05,.05),faces='F')
    for i in range(1,8): W.box('paint',(i-.004,-.726,.12),(i+.004,-.72,.88),col=(.08,.06,.05));W.box('metal',(i-.12,-.745,.7),(i-.03,-.722,.715),col=(.6,.6,.6))
    W.box('tilew',(0,-.012,.94),(Lc,0,1.9),col=(.82,.80,.70),faces='F',L=36)
    W.box('paint',(.2,-.16,2.0),(3.9,-.02,2.72),col=(.06,.05,.05),bev=.01);W.quad('signE',(.25,-.165,2.04),(3.6,0,0),(0,0,.64),uv=U('menu'),e=(1.3,0));light('area',(-12.98+.32,3.6+2.05,F+2.38),(1,0,-.45),(3.4,.5),13,(1,.42,.24))
    z=.94;ST=(.62,.62,.62)
    peca(PC.P_rolinhos,(.95,-.36,z))
    W.push((.95,-.36,z))
    for (a0,b0),(a1,b1) in zip(PC.VIDRO_ROL,PC.VIDRO_ROL[1:]): glass('win',(-.428,a0,b0),(.856,0,0),(0,a1-a0,b1-b0))
    W.pop();light('area',(-12.98+.33,3.6+.95,F+z+.40),(0,0,-1),(.10,.6),3.2,(1,.50,.20))
    peca(PC.P_microondas,(2.02,-.10,z))
    W.push((3.6,-.38,z));W.bbox('pext',(-.76,.262,.47),(.76,.364,.94),(.07,.05,.04),.008,div=.3);W.quad('signE',(-.72,.2605,.53),(1.44,0,0),(0,0,.38),uv=U('cof'),e=(.9,0))
    for i in range(4): peca(PC.P_cafeteira,(-.55+i*.345,.14,0),i=i,nivel=(.78,.42,.60,.15)[i])
    peca(PC.P_copos,(.80,-.20,0));peca(PC.P_acucar,(.60,-.22,0),rz=.06)
    W.pop()
    peca(PC.P_refri,(5.5,-.30,z));light('area',(-12.98+.75,3.6+5.5,F+z+.68),(1,0,-.35),(.3,1.1),7,(1,.22,.16))
    # raspadinha FROSTEEZ (brilho azul/rosa)
    W.push((7.15,-.4,z));W.box('gloss',(-.5,-.2,0),(.5,.3,.34),col=(.12,.12,.14),bev=.015);W.box('gloss',(-.5,-.05,.72),(.5,.3,1.0),col=(.12,.12,.14),bev=.015);W.quad('signE',(-.48,-.053,.75),(.96,0,0),(0,0,.24),uv=U('slush'),e=(2.0,0))
    for i,c in enumerate(((.05,.35,1),(1,.08,.30),(.25,1,.15))):
        x=-.32+i*.32;W.push((x,-.0,.53),rx=PI/2);W.lathe('emit',[(1e-4,-.2),(.13,-.2),(.13,.18),(.08,.22),(1e-4,.22)],16,cap=False,e=(.42,0),cols=[tuple(q*.5 for q in c),c,tuple(q*.8 for q in c),tuple(q*.3 for q in c)]);W.pop();W.box('paint',(x-.03,-.25,.36),(x+.03,-.2,.44),col=(.04,.04,.04))
    W.pop();light('area',(-12.98+.95,3.6+6.85,F+z+.5),(1,0,.0),(.3,.35),9,(.12,.4,1));light('area',(-12.98+.95,3.6+7.2,F+z+.5),(1,0,.0),(.3,.35),10,(1,.1,.4))
    W.pop()
    peca(PC.P_lixeira,(-12.62,2.75,F),rz=PI/2)
    # ---- frente: revistas sob a vitrine ----
    W.grp='Revistas'
    W.push((-1.4,.135,F),rz=PI);Lm=6.6;TV,an=PC.P_revisteiro(W,Lm)
    for y,z in TV:
        W.push((0,y,z),rx=an);x=.012;ord_=R.sample(range(12),12);i=0
        while x+.214<Lm:
            k='re%d'%ord_[i%12];i+=1;n=R.choice((1,1,2));lo_,hi_=DIM[k]
            for _ in range(n):
                if x+.214>Lm: break
                q=R.choice((0,1,2,3,3,4)) if R.random()<.5 else R.randint(2,4)
                yy=.0485
                for c in range(q): kk=k;l2,h2=DIM[kk];yy-=h2[1]-l2[1]+.0008;W.ins(kk,(x+.107,yy-l2[1],.0012-l2[2]))
                x+=.2165
            x+=.004
        W.pop()
    W.pop()
    # ---- meio: pilha de refrigerante, freezer de sorvete, ATM, grua, quadro de avisos ----
    W.grp='Salao: avulsos'
    def twelve(k,p,rz): W.ins({'can0':'doze0','can3':'doze1','can5':'doze2'}[k],p,rz)
    for xx,yy,kk in((.0,5.9,'can0'),(.0,8.4,'can3')):
        W.box('lam',(xx-.62,yy-.56,F),(xx+.62,yy+.56,F+.13),col=(.6,.48,.36),faces='FBLRT');n=0
        for l in range(6):
            for i in range(3):
                for j in range(4):
                    if l==3 and (i,j) in((0,0),(2,0)): continue
                    if l==4 and (j==0 or i==2): continue
                    if l==5 and not(i==1 and j in(2,3)): continue
                    twelve(kk,(xx-.408+i*.408,yy-.414+j*.276,F+.1306+l*.1316),0)
    # freezer de sorvete: vidro de correr, cestos, gelo e produto dentro
    W.grp='Freezer de sorvete'
    W.push((3.05,11.4,F));fx,fy,fz=.97,.40,.88;WT=(.86,.87,.86)
    for sx in(-1,1):
        for sy in(-1,1): W.push((sx*.86,sy*.30,0));W.lathe('rub',[(.03,0),(.03,.03),(.012,.045),(.012,.075)],12,(.04,.04,.04));W.pop()
    W.bbox('pext',(-fx,-fy,.075),(fx,fy,.20),(.10,.10,.11),.012,faces='FBLRD',div=.16)
    for k in range(6): W.extr('plast',[(-fy-.001,.095+k*.015),(-fy-.009,.099+k*.015),(-fy-.009,.103+k*.015),(-fy-.001,.107+k*.015)],-.62,.30,(.07,.07,.075))
    W.bbox('pext',(-fx,-fy,.20),(fx,-fy+.055,fz-.03),WT,.016,faces='FLRBTD',div=.15);W.bbox('pext',(-fx,fy-.055,.20),(fx,fy,fz-.03),WT,.016,div=.15);W.bbox('pext',(-fx,-fy+.03,.20),(-fx+.055,fy-.03,fz-.03),WT,.012,div=.15);W.bbox('pext',(fx-.055,-fy+.03,.20),(fx,fy-.03,fz-.03),WT,.012,div=.15)
    W.quad('mech',(-.80,-fy-.0022,.30),(1.50,0,0),(0,0,.41),uv=MU('fz_side'),div=(6,3));W.push((.86,-fy-.001,.14),rx=PI/2);W.lathe('plast',[(.020,0),(.020,.006),(.012,.014),(1e-4,.014)],16,(.75,.74,.7),cap=False);W.pop()
    # poco interno
    ix,iy=fx-.055,fy-.055
    for o_,u_,v_ in(((-ix,-iy,.24),(2*ix,0,0),(0,2*iy,0)),((-ix,iy,.24),(2*ix,0,0),(0,0,fz-.27)),((ix,-iy,.24),(-2*ix,0,0),(0,0,fz-.27)),((-ix,-iy,.24),(0,2*iy,0),(0,0,fz-.27)),((ix,iy,.24),(0,-2*iy,0),(0,0,fz-.27))): W.quad('gelo',o_,u_,v_,col=(.88,.93,.96),div=(12 if abs(u_[0])>1 else 5,5))
    # aro de inox, trilhos e tampas de vidro
    for a,b in(((-fx-.008,-fy-.008,fz-.035),(fx+.008,-fy+.058,fz)),((-fx-.008,fy-.058,fz-.035),(fx+.008,fy+.008,fz)),((-fx-.008,-fy+.05,fz-.035),(-fx+.06,fy-.05,fz)),((fx-.06,-fy+.05,fz-.035),(fx+.008,fy-.05,fz))): W.bbox('metal',a,b,(.66,.67,.68),.007,div=.25)
    def lid(x0_,x1_,z_):
        for a,b in(((x0_,-fy+.045,z_),(x1_,-fy+.070,z_+.014)),((x0_,fy-.070,z_),(x1_,fy-.045,z_+.014)),((x0_,-fy+.065,z_),(x0_+.028,fy-.065,z_+.014)),((x1_-.028,-fy+.065,z_),(x1_,fy-.065,z_+.014))): W.bbox('metal',a,b,(.24,.25,.26),.003,div=.3)
        glass('frz',(x0_+.028,-fy+.07,z_+.008),(x1_-x0_-.056,0,0),(0,2*fy-.14,0));W.bbox('plast',((x0_+x1_)/2-.07,-fy+.046,z_+.014),((x0_+x1_)/2+.07,-fy+.068,z_+.026),(.06,.06,.06),.004)
    lid(-fx+.05,.06,fz-.002);lid(-.12,fx-.05-.16,fz+.014)
    # cestos de arame
    for c in range(3):
        a,b=-ix+.02+c*(2*ix-.02)/3,-ix+(c+1)*(2*ix-.02)/3;zt,zb=fz-.10,.42
        for zz in(zt,(zt+zb)/2+.05,(zt+zb)/2-.05,zb): W.tube('metal',[(a,-iy+.02,zz),(b,-iy+.02,zz),(b,iy-.02,zz),(a,iy-.02,zz),(a,-iy+.02,zz)],.0032,5,(.82,.84,.86))
        for k in range(11): xx=a+(b-a)*k/10;W.tube('metal',[(xx,-iy+.02,zt),(xx,-iy+.02,zb),(xx,iy-.02,zb),(xx,iy-.02,zt)],.0022,4,(.82,.84,.86))
        for k in range(1,7): yy=-iy+.02+(2*iy-.04)*k/7;W.tube('metal',[(a,yy,zt),(a,yy,zb),(b,yy,zb),(b,yy,zt)],.0022,4,(.82,.84,.86))
        nx_=max(1,int((b-a-.02)/.197));ox=((b-a)-nx_*.197)/2
        for i_ in range(nx_):
            for q in range(4):
                k_='ice%d'%((c+i_*(q%2))%3);lo_,hi_=DIM[k_]
                for l in range(R.choice((3,3,2,2,1)) if c!=1 else R.choice((2,1,1,0))): W.ins(k_,(a+ox+.0985+i_*.197,-iy+.040+q*.1515-lo_[2],zb+.0045+l*.0785+hi_[1]),0,-PI/2)
        for l in range(0):
            for q in range(3):
                for w_ in range(3):
                    pass
    # neve acumulada na borda
    PC.P_neve(W,ix,iy,.245,fz-.060)
    W.quad('emit',(-ix+.03,-iy+.002,fz-.052),(2*ix-.06,0,0),(0,0,.012),col=(.80,.93,1),e=(6,0));light('area',(3.05,11.4-iy+.02,F+fz-.05),(0,.75,-1),(1.7,.03),15,(.74,.90,1));light('area',(3.05,11.4,F+fz+.03),(0,0,1),(1.6,.5),3.0,(.62,.84,1))
    W.tube('metal',[(.80,fy-.03,fz),(.80,fy-.03,fz+.42)],.008,8,(.6,.6,.6));W.push((.80,fy-.045,fz+.30),rx=.0);W.bbox('plast',(-.125,-.006,-.02),(.125,.006,.33),(.82,.80,.74),.004);W.quad('mech',(-.12,-.0068,-.013),(.24,0,0),(0,0,.318),uv=MU('fz_list'),div=(2,2));W.pop()
    W.tube('rub',[(.9,fy,.12),(1.0,fy+.10,.02),(1.25,fy+.30,.012),(1.5,fy+.2,.012)],.006,6,(.03,.03,.03));W.quad('decal',(-.95,-fy-.0035,.205),(.5,0,0),(0,0,.40),uv=W.uvr('decal','drip1'));W.quad('decal',(.35,-fy-.0035,.205),(.55,0,0),(0,0,.30),uv=W.uvr('decal','drip0'));W.pop()
    W.grp='Salao: avulsos'
    # ATM
    peca(PC.P_atm,(12.985,9.3,F),rz=-PI/2);light('area',(12.33,9.3,F+1.24),(-1,0,-.1),(.25,.3),2.6,(.3,.5,1));light('area',(12.60,9.3,F+1.53),(-1,0,-.1),(.5,.14),4,(.3,.6,1))
    # maquina de pelucia
    W.push((12.50,11.2,F),rz=-PI/2);PC.P_grua(W);q=.46
    glass('win',(-q+.022,-q+.006,.812),(2*q-.044,0,0),(0,0,.908));glass('win',(q-.006,-q+.022,.812),(0,2*q-.044,0),(0,0,.908));glass('win',(-q+.006,q-.022,.812),(0,-2*q+.044,0),(0,0,.908))
    UR=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ursos.json')));Rw,ow=W.stack[-1]
    for i,b in enumerate(UR['u']): W.insts.append(('ursoN' if i==0 else 'urso%d'%((i*5+i//4)%6),np.hstack([Rw@np.array(b['R'])*UR['s'],(Rw@np.array(b['p'])+ow)[:,None]]).astype(np.float32),W.grp))
    W.pop();light('area',(12.50,11.2,F+1.66),(0,0,-1),(.7,.7),6.5,(1,.45,.8));light('area',(11.90,11.2,F+1.25),(-1,0,0),(.8,.8),12,(1,.34,.78))
    W.push((12.55,13.0,F),rz=-PI/2);W.pop();put('plastic_monobloc_chair_01',(12.45,13.3,F),rz=-PI/2-.3)
    # quadro de avisos entre porta e banheiro
    W.push((8.75,14.99,F));W.box('lam',(-.95,-.03,.95),(.95,0,2.15),col=(.46,.33,.22),faces='FLRTD',L=0,div=.4)
    for n,x,z,w,h,a in(('miss0',-.62,1.45,.42,.56,.03),('miss1',-.13,1.43,.42,.56,-.04),('miss2',.36,1.46,.42,.56,.02),('p_hire',.68,1.0,.33,.44,-.05),('p_lotto',-.75,1.0,.3,.4,.0),('note',.1,1.0,.26,.34,.06),('tally',-.35,1.03,.36,.27,-.03)): W.push((x,-.034-abs(a)*.03,z),ry=a);W.quad('signs',(-w/2,0,0),(w,0,0),(0,0,h),uv=U(n));W.pop()
    W.pop()
    W.push((8.75,14.99,F));W.box('paint',(-.5,-.3,2.36),(.5,-.24,2.41),col=(.12,.12,.12),bev=.008);W.box('emit',(-.46,-.29,2.353),(.46,-.25,2.36),col=(1,.86,.62),faces='D',e=(5,0));W.tube('paint',[(-.3,-.25,2.385),(-.3,0,2.385)],.01);W.tube('paint',[(.3,-.25,2.385),(.3,0,2.385)],.01);W.pop();light('area',(8.75,14.70,F+2.33),(0,.42,-1),(.9,.06),6.5,(1,.82,.55))
    # aviso piso molhado, esfregao, balde
    put('WetFloorSign_01',(-.75,12.4,F),rz=.5);put('WetFloorSign_01',(1.2,2.2,F),rz=-.6) if 0 else None
    W.push((-1.0,13.35,F),rz=.4);PC.P_balde(W);W.push((0,.10,.56));PC.P_esfregao(W);W.pop();W.pop()
    # engradados e caixas do canto
    pilha(-11.95,12.95,F,('engr1',.10),('engr1',-.06),('engr1',.05));pilha(-12.45,13.05,F,('engr1',.02));pilha(-12.60,13.72,F,('engr3',PI/2+.04));pilha(-12.55,14.45,F,('cxE',.03),('cxD',-.05),('cxC',.12,.03,0));pilha(-11.92,14.50,F,('cxA',-.08))
    W.push((-8.2,11.75,F));W.lathe('paint',[(.13,0),(.16,.28)],16,(.32,.34,.36),cap=False);W.lathe('paint',[(.155,.28),(.13,.02),(1e-4,.02)],16,(.2,.2,.21),cap=False);W.lathe('gloss',[(.146,.2),(1e-4,.2)],24,(.05,.05,.04),cap=False);W.lathe('metal',[(.160,.272),(.166,.276),(.166,.284),(.158,.286),(.154,.280)],28,(.55,.55,.55),cap=False);W.pop()
    # portas dos fundos
    def hdoor(nm,o,axis,w,h,face,mat='metalg',col=(.42,.44,.42),r=1.7,sign=None,locked=False,swing=1.5,kick=True):
        """o: canto da dobradica no chao; axis: 'x+' 'y+' ... direcao da folha"""
        W.grp='dyn:'+nm;D={'x+':0,'y+':PI/2,'x-':PI,'y-':-PI/2}[axis];W.push(o,rz=D);ht=2.096 if h>2.08 else 2.046;W.bbox(mat,(.0045,-.022,.010),(w-.0045,.022,ht-.0045),col,.003)
        for a_,b_ in(((.0008,-.007,.004),(.006,.007,ht-.001)),((w-.006,-.007,.004),(w-.0008,.007,ht-.001)),((.0008,-.007,ht-.006),(w-.0008,.007,ht-.0006)),((.0008,-.007,.0015),(w-.0008,.007,.012))): W.box('rub',a_,b_,col=(.03,.03,.032))
        for zz in(.25,1.05,1.80): cyl_=[(.0085,0),(.0085,.10)];W.push((.002,-.024,zz));W.lathe('metal',cyl_,12,(.5,.5,.48));W.pop()
        for s in(-1,1): 
            W.box('metal',(w-.13,s*.022 if s>0 else -.07,.98),(w-.06,.07 if s>0 else -.022,1.02),col=(.6,.58,.5),bev=.006)
            if kick: W.box('metal',(.08,-.026 if s<0 else .022,.06),(w-.08,-.022 if s<0 else .026,.3),col=(.45,.45,.44))
        if sign:
            for s in sign[1]: 
                sw,sh,sz=sign[2:];
                if s<0: W.quad('signs',(w/2-sw/2,-.027,sz),(sw,0,0),(0,0,sh),uv=U(sign[0]))
                else: W.quad('signs',(w/2+sw/2,.027,sz),(-sw,0,0),(0,0,sh),uv=U(sign[0]))
        W.pop();e=np.array(o,float)+rotz(D)@np.array([w,0,0]);bx=[min(o[0],e[0])-.05,min(o[1],e[1])-.05,max(o[0],e[0])+.05,max(o[1],e[1])+.05]
        DOORS.append(dict(n=nm,t='lock' if locked else 'swing',L=[math.cos(D)*w,math.sin(D)*w],p=list(map(float,o)),c=[(bx[0]+bx[2])/2,(bx[1]+bx[3])/2],r=r,a=swing,box=bx));W.grp='Salao: avulsos'
    hdoor('func',(3.75,15.05,F),'x+',.9,2.1,1,sign=('employees',(-1,),.6,.22,1.45),swing=1.5)
    hdoor('men',(6.25,15.05,F),'x+',.8,2.06,1,mat='lam',col=(.55,.4,.3),sign=('men',(-1,),.26,.26,1.45),swing=1.5,kick=False);hdoor('women',(10.45,15.05,F),'x+',.8,2.06,1,mat='lam',col=(.55,.4,.3),sign=('women',(-1,),.26,.26,1.45),locked=True,kick=False)
    W.push((10.85,15.02,F+1.0),ry=.07);W.quad('signs',(-.2,-.006,0),(.4,0,0),(0,0,.27),uv=U('ooo'));W.pop()
    hdoor('camara',(3.15,17.55,F),'y+',1.0,2.1,1,mat='metal',col=(.62,.64,.65),sign=('cooler_only',(-1,),.62,.23,1.5),swing=1.5,kick=False);hdoor('estoque',(3.15,21.25,F),'y+',.9,2.06,1,swing=1.5);hdoor('escr',(5.3,20.35,F),'y+',.8,2.06,1,mat='lam',col=(.45,.3,.2),swing=-1.5,kick=False);hdoor('quadro',(-11.35,20.05,F),'x+',.9,2.06,1,sign=('hv',(-1,),.4,.27,1.45),col=(.40,.36,.30),swing=1.45);hdoor('saida',(3.75,23.25,F),'x+',.9,2.1,1,col=(.36,.10,.08),swing=1.5,r=1.5)
    # ---------- luz do salao ----------
    W.grp='Luminarias'
    for x,y,v,q in TROF:
        W.push((x,y,ZC));PC.P_troffer(W,{'on':(4.2,0),'fl':(4.2,1),'dim':(1.1,0),'off':None}[v],(1,.95,.80) if q else (.80,1,.80));W.pop()
        if v!='off': light('area',(x,y,ZC-.05),(0,0,-1),(.5,1.1),(84 if v=='fl' else 70)*(.25 if v=='dim' else 1),(.78,1,.78),1 if v=='fl' else 0,132)
    # pendentes de metal sobre o balcao (luz quente)
    for px,py in((6.95,2.7),(6.95,5.1),(9.2,7.1)):
        z=F+2.12;W.push((px,py,z));W.lathe('pext',[(.150,0),(.146,.006),(.128,.045),(.085,.088),(.045,.112),(.030,.150),(.030,.185),(.012,.195)],26,(.10,.055,.045),cap=False);W.lathe('gloss',[(.144,.004),(.124,.043),(.080,.084),(.030,.104),(1e-4,.106)],26,(.92,.84,.70),cap=False,e=(.55,0));W.ball('emit',(0,0,.050),.034,(1,.72,.40),14,8);W.pop();W.tube('rub',[(px,py,z+.19),(px,py,ZC)],.0045,6,(.03,.03,.03));W.push((px,py,ZC-.022));W.lathe('pext',[(.055,.022),(.050,.006),(.012,0)],16,(.10,.055,.045),cap=False);W.pop()
        light('spot',(px,py,z+.02),(0,0,-1),(.05,.05),88,(1,.62,.30),0,118);EM.append(('bulb',[px,py,z]))
    # exit, cameras, dutos, sprinklers
    W.push((4.2,14.985,F+2.35));W.box('paint',(-.2,-.05,0),(.2,0,.22),col=(.8,.8,.76),bev=.008);W.quad('signE',(-.18,-.053,.015),(.36,0,0),(0,0,.19),uv=U('exit'),e=(3.2,0));W.pop();light('area',(4.2,14.85,F+2.45),(0,-1,-.3),(.34,.18),5,(1,.1,.06))
    for x,y in VENT: peca(PC.P_difusor,(x,y,ZC))
    peca(PC.P_camera,(-12.995,.95,ZC-.30),rz=PI/2,giro=.55);peca(PC.P_camera,(12.995,14.2,ZC-.30),rz=-PI/2,giro=.60);peca(PC.P_camera,(5.24,15.6,H2-.30),rz=-PI/2,giro=-.75)
    for x,y in((6.0,6.0),(-6.1,3.0)): W.push((x,y,ZC),rx=PI);W.lathe('paint',[(.11,0),(.11,.03)],14,(.75,.75,.72));W.lathe('gloss',[(.09,.03),(.08,.07),(.045,.1),(1e-4,.11)],14,(.02,.02,.025),cap=False);W.pop()
    put('fire_alarm',(5.45,14.99,F+1.5),rz=0,sc=1.1)
    CAMS+= [dict(p=[-12.5,.6,ZC-.25],t=[-3,9,F+.6]),dict(p=[6.0,6.0,ZC-.2],t=[9.5,3.6,F+.8]),dict(p=[5.1,15.6,H2-.15],t=[4.0,22.5,F+.6]),dict(p=[-12.2,-.8,4.2],t=[1.5,-13,.5])]
    for x,y,z,rz in((-12.985,2.2,.35,PI/2),(12.985,8.6,.35,-PI/2),(9.95,14.985,.35,0),(5.24,18.0,1.15,-PI/2),(12.985,14.0,.35,-PI/2)): W.push((x,y,F+z),rz=rz);W.bbox('plast',(-.036,-.006,0),(.036,.0,.115),(.78,.75,.66),.003);W.quad('mech',(-.034,-.0066,.002),(.068,0,0),(0,0,.111),uv=MU('outlet'));W.pop()
    # manchas em paredes/chao do salao
    def wd(n,p,rz,w,h,col=(1,1,1),a=0): 
        o=W.grp;W.grp='Decalques';W.push(p,rz=rz);W.push((0,0,0),ry=a);W.quad('decal',(-w/2,-.006,0),(w,0,0),(0,0,h),uv=W.uvr('decal',n),col=col);W.pop();W.pop();W.grp=o
    wd('drip0',(-12.99,1.5,F+1.4),PI/2,1.6,1.9);wd('drip1',(-12.99,13.3,F+1.3),PI/2,2.0,2.0);wd('face',(-12.985,12.7,F+1.35),PI/2,.7,.93);wd('damp',(12.99,12.4,F+1.9),-PI/2,2.2,1.4);wd('mold',(12.99,14.3,F+2.2),-PI/2,1.4,1.2);wd('drip0',(9.6,14.99,F+2.1),0,1.8,1.2);wd('mold',(5.5,14.99,F+2.3),0,1.2,1.0);wd('hand1',(5.75,14.985,F+1.05),0,.2,.27,a=.2);wd('stain0',(3.35,.105,F+.3),PI,.01,.01)
    for n,x,y,s in(('stain0',-6.3,9.1,1.6),('stain1',-.6,12.7,2.2),('stain0',4.4,6.5,1.4),('stain1',-9,12.8,1.8),('stain0',9.5,5.0,1.5),('stain1',2.1,3.4,2.6),('damp',-8.2,11.7,1.6),('stain0',-11.4,8.7,1.4),('stain1',8.6,12.2,2.4)): dec(n,x,y,s,s*.85,a=R.uniform(0,6),z=F+.004+R.random()*.002)
    for i in range(7): dec('hand1',4.2+(.11 if i%2 else -.11),14.2-i*.62,.13,.3,a=PI,z=F+.007,col=(.7,.7,.7)) if 0 else None
    # ================= FUNDOS =================
    W.grp='Corredor'
    def tube_light(x,y,z,s,long='y',P=26,c=(.9,1,.86),L=1.2):
        a,b=(.07,L/2) if long=='y' else (L/2,.07);e={'on':(5,0),'fl':(5,1),'off':(0,0)}[s];peca(PC.P_luzfundo,(x,y,z),rz=0 if long=='y' else PI/2,L=L,e=e,c=c,lig=s!='off')
        if s!='off': light('area',(x,y,z-.11),(0,0,-1),(2*a if long=='y' else L-.1,L-.1 if long=='y' else 2*b),P,c,1 if s=='fl' else 0)
    tube_light(4.2,16.6,H2,'on',P=30,c=(1,.86,.6));tube_light(4.2,21.4,H2,'off')
    put('hand_truck',(3.45,16.4,F),rz=PI/2);pilha(4.96,15.78,F,('cxD',PI/2+.02),('cxE',PI/2-.05),('cxC',PI/2+.1));put('plastic_broom',(4.70,17.4,F),rz=-PI/2);put('dustpan',(5.03,17.85,F),rz=-PI/2)
    pass
    W.push((5.24,18.6,F),rz=-PI/2);W.quad('signs',(-.32,-.004,1.1),(.64,0,0),(0,0,.88),uv=U('rules'));W.quad('signs',(.55,-.004,1.45),(.3,0,0),(0,0,.4),uv=U('cal'));W.pop()
    W.box('metalg',(3.3,16.0,H2-.42),(3.62,23.1,H2-.12),col=(.6,.6,.6),faces='FBLRD',div=.6) if 0 else None
    for y in range(15,23): W.cyl('metal',(5.0,y+.2,H2-.12),.03,1.0,'y',8,(.42,.40,.38),cap=False)
    W.cyl('metal',(4.85,15.2,H2-.14),.018,8.0,'y',8,(.5,.3,.2),cap=False);wd('drip1',(5.24,22.3,F+1.2),-PI/2,1.4,1.4);wd('mold',(3.21,20.0,F+1.7),PI/2,1.4,1.2);wd('scratch',(4.2,23.19,F+1.0),0,.01,.01);wd('hand1',(4.05,23.215,F+1.15),0,.2,.27)
    put('fire_alarm',(5.24,19.85,F+1.45),rz=-PI/2);dec('stain1',4.2,20.4,1.6,2.6,z=F+.004);dec('stain0',4.0,17.2,1.2,1.2,z=F+.004)
    # camara fria
    W.grp='Camara fria'
    tube_light(-1.5,17.9,H2,'on','x',P=26,c=(.62,.82,1),L=1.5);tube_light(-7.0,17.9,H2,'off','x',L=1.5);tube_light(-11,17.9,H2,'fl','x',P=17,c=(.6,.8,1),L=1.2)
    for x in [x for x in range(-12,4,1) if x!=-11]: W.box('metal',(x-.012,19.985,F),(x+.012,20.0,H2),col=(.55,.57,.58))  # sem friso na frente da porta do quadro
    W.push((-4.2,18.0,H2));W.box('paint',(-1.1,-.4,-.48),(1.1,.4,-.04),col=(.72,.74,.75),bev=.01)
    for i in range(3): W.push((-.7+i*.7,-.41,-.26),rx=PI/2);W.lathe('paint',[(.17,0),(.17,.02)],18,(.05,.05,.05));W.lathe('metal',[(.18,0),(.18,.03),(.165,.03)],18,(.6,.6,.6),cap=False);W.pop();[W.push((-.7+i*.7,-.425,-.26),ry=a*.785) or W.box('metal',(-.165,-.004,-.004),(.165,.0,.004),col=(.6,.6,.6)) or W.pop() for a in range(4)]
    W.pop()
    def cases(x,y,n,k,rz=0):
        for i in range(n): twelve(k,(x+R.uniform(-.006,.006),y+R.uniform(-.004,.004),F+.001+i*.1316),rz+R.uniform(-.008,.008))
    for i in range(6):
        for j in range(2): cases(-.3-i*.45,19.80-j*.31,R.randint(3,10),R.choice(['can0','can3','can5']))
    for x,y,n in((-8.98,19.76,3),(-8.60,19.76,2),(-8.8,19.30,1)): pilha(x,y,F,*[('engr1',R.uniform(-.05,.05)) for _ in range(n)])
    put('worn_metal_rack',(-6.2,19.66,F))
    for z,k in((.43,['milk']),(.92,['milk','g_cafe']),(1.41,['g_alpine','g_azul']),(1.90,['la0','la5'])): W.push((-6.64,19.40,F+z+.002));row(.86,0,k,.72,.45,.50,3,(2,4));W.pop()
    put('plastic_monobloc_chair_01',(-3.0,16.9,F),rz=0);SPOT['cadeira']=[-3,16.9,F+.8]
    for i in range(7): W.box('strip',(3.06,17.56+i*.142,F+.1),(3.062,17.56+i*.142+.16,F+2.12),col=(.75,.80,.78),faces='LR')
    dec('stain1',-3.0,17.4,2.6,1.6,z=F+.004);dec('stain0',-9.5,17.8,2.2,2.0,z=F+.0045);wd('scratch',(-10.0,19.985,F+1.1),0,.01,.01);wd('scratch',(-5.0,19.99,F+1.0),0,.9,.34);wd('hand1',(1.6,19.99,F+1.2),0,.2,.28);wd('mold',(-12.99,18.4,F+1.4),PI/2,1.6,1.4)
    # sala do quadro de luz
    W.grp='Quadro de luz'
    put('power_box_01',(-10.9,23.14,F+1.45),sc=1.5);SPOT['quadro']=[-10.9,23.1,F+1.45]
    for dx in(-.18,0,.18): W.tube('metal',[(-10.9+dx,23.12,F+1.8),(-10.9+dx,23.12,H2)],.022,8,(.45,.45,.45))
    for z in(2.2,2.35): W.tube('metal',[(-12.98,23.05,F+z),(-8.06,23.05,F+z)],.028,8,(.40,.30,.24))
    put('utility_box_02',(-12.4,22.8,F));W.quad('signs',(-10.1,23.19,F+1.4),(.4,0,0),(0,0,.27),uv=U('hv'))
    W.push((-9.4,21.6,H2));W.tube('paint',[(0,0,0),(0,0,-.45)],.006,5,(.05,.05,.05));W.ball('emit',(0,0,-.5),.035,(1,.45,.18),10,6);W.pop();light('point',(-9.4,21.6,H2-.55),(0,0,-1),(.04,.04),13,(1,.42,.16))
    EM.append(('bulb',[-9.4,21.6,H2-.5]))
    W.ins('gas',(-8.5,22.7,F));put('metal_trash_can',(-8.6,20.6,F),parts=['metal_trash_can_rust'],off=(.5,0,0));put('ladder_sectioned_01',(-12.85,21.3,F),rz=PI/2,parts=['ladder_section_01'],rx=-.12);wd('drip0',(-9.2,23.19,F+1.0),0,1.3,1.6);wd('scratch',(-12.99,20.9,F+1.1),PI/2,.01,.01);dec('oil',-10.6,21.8,1.6,1.6,z=F+.004)
    # estoque
    W.grp='Estoque'
    tube_light(-2.4,21.6,H2,'on','x',P=22,c=(1,.80,.5))
    for x in(-6.9,-5.9,-4.9,-3.9): put('worn_metal_rack',(x,22.85,F));
    RZ=(.43,.92,1.41,1.90)
    PL=[[('cxA',-.222),('cxA',.225)],[('cxC',-.24),('cxB',.18)],[('cxE',0)],[('cxF',-.22),('cxC',.17)],[('cxD',-.17),('cxC',.27)],[('cxB',-.2)],['p',('coffee','oil','cb10')],['p',('towel','cb9')],['p',('la7','la10','can8')],[('cxAa',0)],['p',('cb8','sa11','oleo')],[('cxF',.18),('cxF',-.21)],[('cxE',.02)],['p',('cb0','cb1','cb2')],[('cxB',.2),('cxA',-.24)],[]]
    for i,x in enumerate((-6.9,-5.9,-4.9,-3.9)):
        for j,z in enumerate(RZ):
            q=PL[(i*4+j*5+i)%16]
            if q and q[0]=='p': W.push((x-.44,22.60,F+z+.002));row(.87,0,list(q[1]),.80,.44 if j<3 else .5,.48,3,(2,3));W.pop()
            else:
                for k,dx in q: pilha(x+dx,22.85+R.uniform(-.03,.03),F+z+.002,(k,R.uniform(-.03,.03)))
    pilha(-1.62,22.90,F,('cxE',.04),('cxD',-.05),('cxA',.08));pilha(-1.02,22.92,F,('cxD',-.03),('cxE',.05),('cxB',-.06),('cxC',.10));pilha(-.40,22.86,F,('cxE',.06),('cxAa',-.10));pilha(.22,22.92,F,('cxA',.03),('cxB',-.04),('cxF',.05));pilha(.78,22.90,F,('cxD',PI/2),('cxC',.2))
    W.push((1.5,20.62,F),rz=.12);PC.P_carrinho(W);W.pop();ca,sa_=math.cos(.12),math.sin(.12);cp_=lambda x,y:(1.5+x*ca-y*sa_,20.62+x*sa_+y*ca)
    pilha(*cp_(-.20,.0),F+.742,('cxA',.12+.05));pilha(*cp_(-.17,.02),F+.212,('cxE',.12-.02));pilha(*cp_(.29,.0),F+.212,('cxC',.12+PI/2));put('multi_cleaner_5_litre',(*cp_(.18,-.10),F+.7425),rz=.9);put('multi_cleaner_5_litre',(*cp_(.22,.10),F+.7425),rz=.5)
    put('street_rat',(-3.05,22.3,F),rz=2.4,sc=2.0);put('metal_trash_can',(2.6,22.8,F),parts=['metal_trash_can','metal_trash_can_handle'],skip=('rust','lid'),off=(-.5,0,0));dec('stain0',-2,21.6,2.4,2,z=F+.004)
    # banheiro
    W.grp='Banheiro'
    tube_light(7.3,17.0,H2,'fl','x',P=20,c=(.82,1,.76),L=1.2);WC=(.84,.84,.80)
    peca(PC.P_vaso,(9.148,17.95,F),rz=-PI/2);DV=(.27,.36,.32)
    # divisorias do box: lateral, frente e porta entreaberta, com pes, dobradicas e trinco
    def painel(x0,y0,L,rz,z0=.20,z1=1.90,pe=(),porta=False):
        W.push((x0,y0,F),rz=rz);W.bbox('pext',(0,-.0125,z0),(L,.0125,z1),DV,.004,div=.35)
        for x in pe: W.push((x,0,0));W.lathe('metal',[(.030,0),(.030,.006),(.013,.012),(.013,z0-.012),(.024,z0-.006),(.024,z0)],16,(.66,.66,.67),cap=False);W.pop()
        if porta:
            for s in(-1,1): W.push((L-.055,s*.0125,1.02),rx=PI/2*(1 if s<0 else -1));W.lathe('metal',[(.026,0),(.026,.004),(.012,.007),(.012,.022),(.017,.030),(1e-4,.034)],18,(.72,.72,.73),cap=False);W.pop()
            for z in(.36,1.70): W.push((-.004,0,z));W.lathe('metal',[(.009,0),(.009,.07)],12,(.6,.6,.6));W.pop()
            W.pipe('metal',[(L*.5,-.0125,1.74),(L*.5,-.055,1.74),(L*.5,-.068,1.77)],.0045,8,(.7,.7,.7),2)
        W.pop()
    painel(7.75,16.93,1.398,0,pe=(.05,),porta=False);painel(7.75,18.35,.698,PI/2,pe=(.05,));painel(7.75,16.93,.70,PI/2,pe=(.05,.64));W.tube('metal',[(7.75,16.93,F+1.925),(7.75,19.05,F+1.925)],.016,12,(.66,.66,.67));painel(7.75,18.342,.70,-PI/2-1.05,porta=True)
    peca(PC.P_papel,(8.55,16.9435,F+.72),rz=PI);peca(PC.P_lixinho,(8.95,18.75,F),rz=-PI/2)
    peca(PC.P_pia,(5.352,17.4,F),rz=PI/2);peca(PC.P_sabao,(5.352,18.32,F+1.10),rz=PI/2)
    W.push((5.36,17.4,F),rz=PI/2)
    W.box('metal',(-.72,-.02,1.1),(.72,-.0,2.0),col=(.35,.35,.34),bev=.005);W.pop();GL.append(dict(k='mirror',o=[5.386,16.71,F+1.12],u=[0,1.38,0],v=[0,0,.86]))
    W.push((5.386+.006,17.0,F+1.3),rz=PI/2);W.pop();o=W.grp;W.grp='Decalques';W.push((5.39,17.55,F+1.25),rz=PI/2);W.quad('decal',(-.1,-.004,0),(.2,0,0),(0,0,.28),uv=W.uvr('decal','hand0'));W.pop();W.grp=o
    peca(PC.P_toalheiro,(5.80,19.047,F+1.15));peca(PC.P_mictorio,(6.75,19.047,F))
    wd('drip0',(8.3,19.04,F+1.0),0,1.4,1.6);dec('stain1',7.2,17.2,2.4,1.8,z=F+.004);wd('mold',(6.0,19.04,F+1.8),0,1.3,.95);dec('stain0',8.4,17.8,1.2,1.2,z=F+.0045)
    # escritorio do patrao
    W.grp='Escritorio'
    put('metal_office_desk',(9.6,22.6,F),rz=0);dt=F+.785
    put('modern_arm_chair_01',(9.55,21.35,F),rz=PI*.95)
    for i,(x,z) in enumerate(((9.02,0),(9.625,0),(9.02,.505),(9.625,.505))): peca(PC.P_monitor,(x,23.06,dt+.004+z),k=i,sx=.59,sz=.50,sy=.46)
    light('area',(9.32,22.57,dt+.5),(0,-1,-.15),(1.0,.85),20,(.55,.8,.9))
    put('desk_lamp_arm_01',(10.36,22.80,dt+.07),rz=-.5,sc=.75);light('spot',(10.28,22.55,dt+.52),(-.12,-.05,-1),(.06,.06),70,(1,.68,.32),0,130);EM.append(('bulb',[10.28,22.55,dt+.5]))
    W.push((9.95,22.33,dt+.008),rz=.2);W.quad('signs',(-.13,-.17,0),(.26,0,0),(0,.34,0),uv=U('note'));W.pop();W.push((10.3,22.32,dt+.006),rz=-.1);W.quad('signs',(-.15,-.11,0),(.3,0,0),(0,.23,0),uv=U('tally'));W.pop();SPOT['bilhete']=[9.95,22.33,dt]
    put('office_notepads',(8.86,22.40,dt),parts=['office_notepads_yellow_pad'],off=(-.15,-.17,0));peca(PC.P_jornal,(9.22,22.36,dt+.002),rz=.22)
    put('worn_metal_rack',(12.68,20.6,F),rz=-PI/2)
    for z,q in zip((.43,.92,1.41,1.90),((('cxE',0),),(('cxA',-.21),('cxC',.24)),(('cxB',-.212),('cxF',.215)),(('cxA',.05),))):
        for k,dy in q: pilha(12.68,20.6+dy,F+z+.002,(k,-PI/2+R.uniform(-.04,.04)))
    peca(PC.P_cofre,(6.0,23.17,F));pilha(6.62,22.95,F,('cxC',.06),('cxF',-.05))
    W.push((7.4,23.19,F));W.quad('signs',(-.9,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss0'));W.quad('signs',(-.4,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss1'));W.quad('signs',(.1,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss2'));[W.lathe('gloss',[(1e-4,0)],3) if 0 else W.ball('gloss',(.65+dx_,-.004,1.63),.005,(.6,.05,.04),8,5) for dx_ in(0,.36)];W.pop()
    pilha(7.0,19.34,F,('engr3',.03));put('metal_trash_can',(11.2,22.8,F),parts=['metal_trash_can_rust'],skip=('lid',),off=(.5,0,0));dec('stain1',8.0,20.8,2.2,1.6,z=F+.004);wd('damp',(12.99,22.4,F+1.5),-PI/2,1.6,1.2)
    # ================= FORA =================
    W.grp='Cobertura das bombas'
    X0,X1,Y0,Y1=-12.5,12.5,-20.5,-8.2;CZ=5.2
    W.quad('corr',(X0,Y1,CZ),(X1-X0,0,0),(0,Y0-Y1,0),col=(.80,.80,.76),L=24,g='E');W.quad('paint',(X0,Y0,CZ+.95),(X1-X0,0,0),(0,Y1-Y0,0),col=(.1,.1,.1))
    n=4
    for (o,u,k) in(((X0,Y0,CZ-.06),(X1-X0,0,0),3),((X1,Y1,CZ-.06),(X0-X1,0,0),3),((X0,Y1,CZ-.06),(0,Y0-Y1,0),2),((X1,Y0,CZ-.06),(0,Y1-Y0,0),2)):
        u=np.array(u,float)/k
        for i in range(k): W.quad('signs',np.array(o)+u*i,u,(0,0,1.03),uv=U('fascia'),L=0,div=(8,3))
    isl=[(-8,-11.4),(0,-11.4),(8,-11.4),(-8,-17.3),(0,-17.3),(8,-17.3)]
    for i,(x,y) in enumerate(isl):
        W.grp='Bombas'
        W.box('conc',(x-2.2,y-.55,0),(x+2.2,y+.55,F),col=(.78,.76,.70),faces='FBLRT',L=26,g='E');W.bbox('pext',(x-2.215,y-.565,.0),(x+2.215,y+.565,.115),(.70,.48,.06),.02,faces='FBLR',div=.3)
        # PILASTRA: tubo de aco pintado, enferrujando
        px_=x+1.25;hp=CZ-F;CR2=(.74,.71,.62)
        W.bbox('conc',(px_-.34,y-.34,F),(px_+.34,y+.34,F+.16),(.74,.72,.67),.03,div=.2)
        W.bbox('metal',(px_-.27,y-.27,F+.16),(px_+.27,y+.27,F+.182),(.34,.31,.28),.004)
        for sx in(-1,1):
            for sy in(-1,1): W.push((px_+sx*.225,y+sy*.225,F+.182));W.lathe('metal',[(.022,0),(.022,.016),(.012,.018),(.012,.044),(1e-4,.046)],6,(.36,.30,.25),cap=False,smooth=False);W.pop()
        def pc(p):
            z=p[2]-F;return (.70,.47,.05) if z<1.02 else (.43,.055,.045) if 1.30<z<1.62 else CR2
        for za,zb in((F+.18,F+1.02),(F+1.02,F+1.30),(F+1.30,F+1.62),(F+1.62,F+3.4),(F+3.4,CZ)):
            c_=(.70,.47,.05) if zb<F+1.1 else (.43,.055,.045) if abs(za-F-1.30)<.01 else CR2;W.bbox('pext',(px_-.18,y-.18,za-.012 if za>F+.2 else za),(px_+.18,y+.18,zb+.012 if zb<CZ-.1 else zb),c_,.022,faces='FBLR',div=.17)
        for sx,sy in((0,-1),(0,1)): W.bbox('pext',(px_-.012,y+sy*.1805-.003,F+.2),(px_+.012,y+sy*.1805+.003,CZ),CR2,.003,div=.3)   # cordao de solda
        W.bbox('pext',(px_-.26,y-.26,CZ-.16),(px_+.26,y+.26,CZ),CR2,.01,faces='FBLRD',div=.2)
        W.tube('pext',[(px_+.202,y+.10,F+.5),(px_+.202,y+.10,CZ-.16)],.021,12,(.52,.52,.50));[W.bbox('metal',(px_+.18,y+.070,z_),(px_+.228,y+.130,z_+.022),(.45,.44,.42),.003) for z_ in(F+.9,F+1.9,F+2.9,F+3.9)]
        W.bbox('metal',(px_+.18,y+.03,F+1.22),(px_+.255,y+.17,F+1.42),(.50,.50,.48),.006);W.push((px_+.256,y+.10,F+1.32),ry=PI/2);W.lathe('metal',[(.006,0),(.004,.003),(1e-4,.003)],8,(.6,.6,.6),cap=False);W.pop()
        W.tube('pext',[(px_-.215,y-.09,F+.06),(px_-.205,y-.09,F+.25),(px_-.205,y-.09,CZ-.14)],.032,12,(.62,.60,.54))
        # placas: numero da bomba, proibido fumar, corte de emergencia
        for q in(-1,1): W.push((px_,y+q*.1845,F+2.05),rz=0 if q<0 else PI);W.bbox('metal',(-.155,-.003,0),(.155,.003,.31),(.55,.55,.54),.003);W.quad('mech',(-.15,-.0036,.005),(.30,0,0),(0,0,.30),uv=MU('pn%d'%(i+1)));W.quad('signs',(-.15,-.0008,-.33),(.30,0,0),(0,0,.20),uv=U('nosmoke'));W.pop()
        if i in(1,4): W.push((px_-.1845,y,F+1.75),rz=-PI/2);W.bbox('metal',(-.11,-.003,0),(.11,.003,.28),(.5,.1,.08),.003);W.quad('mech',(-.106,-.0036,.004),(.212,0,0),(0,0,.272),uv=MU('eshut'));W.pop()
        W.quad('decal',(px_-.17,y-.186,F+3.0),(.34,0,0),(0,0,1.6),uv=W.uvr('decal','drip0'));W.quad('decal',(px_+.17,y+.186,F+2.6),(-.34,0,0),(0,0,1.9),uv=W.uvr('decal','drip1'))
        # BOMBA
        px=x-.35;bad=i in(1,3);PB=(.74,.71,.64);DG=(.10,.10,.11);SSt=(.58,.58,.58);hw,hd=.47,.275
        W.bbox('conc',(px-.55,y-.36,F),(px+.55,y+.36,F+.06),(.72,.70,.65),.012,div=.3)
        W.bbox('pext',(px-hw,y-hd,F+.06),(px+hw,y+hd,F+.70),PB,.022,div=.14);W.bbox('pext',(px-hw-.006,y-hd-.006,F+.06),(px+hw+.006,y+hd+.006,F+.16),DG,.01,div=.2)
        W.bbox('metal',(px-hw-.004,y-hd-.004,F+.70),(px+hw+.004,y+hd+.004,F+.728),SSt,.006,div=.25)
        W.bbox('pext',(px-hw+.03,y-hd+.012,F+.728),(px+hw-.03,y+hd-.012,F+1.74),DG,.016,div=.16)
        for q in(-1,1): W.bbox('metal',(px+q*(hw-.035)-.035,y-hd-.002,F+.728),(px+q*(hw-.035)+.035,y+hd+.002,F+1.74),SSt,.012,div=.2)
        # cobertura (testeira) arredondada e acesa
        W.bbox('pext',(px-hw-.05,y-hd-.055,F+1.74),(px+hw+.05,y+hd+.055,F+2.06),(.46,.05,.045),.045,div=.14);W.bbox('metal',(px-hw-.052,y-hd-.058,F+1.75),(px+hw+.052,y+hd+.058,F+1.768),SSt,.004,div=.3)
        for sg in(-1,1):
            W.push((px,y,F),rz=0 if sg<0 else PI);f=-hd
            W.quad('mechE' if not bad else 'mech',(-hw+.03,f-.0562,1.785),(2*hw-.06,0,0),(0,0,.235),uv=MU('pu_top'),e=(.62,0) if not bad else (0,0),div=(4,1))
            # painel inferior: porta, fecho, respiro
            W.bbox('pext',(-hw+.05,f-.006,.20),(hw-.05,f+.004,.665),PB,.005,div=.14);W.push((hw-.10,f-.006,.44),rx=PI/2);W.lathe('metal',[(.014,0),(.014,.005),(.006,.006),(.006,.003),(1e-4,.003)],14,(.7,.7,.7),cap=False);W.pop()
            for k in range(7): W.extr('metal',[(f-.005,.225+k*.013),(f-.011,.227+k*.013),(f-.006,.234+k*.013)],-.16,.16,(.36,.36,.36))
            W.quad('mech',(-hw+.075,f-.0068,.52),(.10,0,0),(0,0,.10),uv=MU('pu_cal'));W.quad('mech',(-hw+.19,f-.0068,.52),(.10,0,0),(0,0,.10),uv=MU('pu_e10'));W.quad('mech',(.20,f-.0068,.36),(.13,0,0),(0,0,.13),uv=MU('pn%d'%(i+1)))
            # visor embutido com aba
            f2=f+.012;W.bbox('plast',(-.285,f2-.030,1.375),(.285,f2+.004,1.70),(.13,.13,.14),.010,div=.2);W.quad('mechE' if not bad else 'mech',(-.262,f2-.0312,1.395),(.375,0,0),(0,0,.268),uv=MU('pu_lcd2' if (i==4 and sg<0) else 'pu_lcd'),e=(.75,0) if not bad else (0,0));W.extr('plast',[(f2-.028,1.665),(f2-.062,1.672),(f2-.064,1.678),(f2-.028,1.690)],-.285,.285,(.10,.10,.11),smooth=True)
            W.quad('mech',(.130,f2-.0312,1.395),(.135,0,0),(0,0,.268),uv=MU('pu_inst',(0,0,1,.75)))
            # leitor de cartao e teclado
            W.bbox('plast',(.085,f2-.030,1.14),(.285,f2+.004,1.355),(.12,.12,.13),.008,div=.2);W.quad('mech',(.098,f2-.0308,1.275),(.174,0,0),(0,0,.068),uv=MU('pu_card'));W.bbox('metal',(.112,f2-.040,1.300),(.258,f2-.029,1.309),(.6,.6,.6),.002);W.push((.185,f2-.030,1.205),rx=-.20);W.bbox('metal',(-.062,-.010,-.058),(.062,.004,.058),(.32,.32,.33),.004);W.quad('mech',(-.056,-.0106,-.052),(.112,0,0),(0,0,.104),uv=MU('pu_key'));W.pop()
            # botoes de combustivel
            for k in range(3): xx=-.285+k*.122;W.bbox('plast',(xx,f2-.026,1.14),(xx+.114,f2+.004,1.355),(.16,.16,.17),.006,div=9);W.quad('mech',(xx+.006,f2-.0268,1.180),(.102,0,0),(0,0,.169),uv=MU('pu_g%d'%k));W.bbox('plast',(xx+.018,f2-.034,1.150),(xx+.096,f2-.025,1.174),[(.75,.75,.72),(.10,.24,.55),(.6,.06,.05)][k],.004)
            W.bbox('plast',(-.285,f2-.022,.79),(.285,f2+.004,1.115),(.085,.085,.09),.010,div=.2);W.quad('mech',(-.27,f2-.0226,.80),(.20,0,0),(0,0,.29),uv=MU('pu_inst'));W.bbox('metal',(-.02,f2-.030,.99),(.13,f2-.020,1.075),SSt,.004);W.bbox('paint',(.0,f2-.0312,1.03),(.11,f2-.0295,1.038),(.01,.01,.01),.0004);W.quad('mech',(.155,f2-.0226,.98),(.10,0,0),(0,0,.10),uv=MU('pu_cal'))
            if bad: W.push((-.02,f2-.066,1.42),ry=.09,rx=.04);W.quad('signs',(-.19,0,0),(.38,0,0),(0,0,.25),uv=U('ooo'),div=(2,2));W.quad('paint',(-.18,-.0006,.225),(.07,0,0),(0,0,.03),col=(.6,.5,.2));W.pop()
            # bico: coldre lateral
            nx=-hw-.012 if 1 else 0;ny=f+.105;fell=(i==4 and sg<0)
            W.bbox('plast',(-hw-.034,ny-.075,.86),(-hw+.004,ny+.075,1.26),(.07,.07,.075),.012,div=.2)
            HC=(.045,.16,.07) if (i==5) else (.03,.03,.033)
            def nozzle():
                # origem: punho; bico aponta pra -z+frente
                W.tube('plast',[(0,0,.115),(0,.002,.07),(0,-.004,.02),(0,-.020,-.045),(0,-.032,-.085)],.0165,14,HC);W.bbox('plast',(-.021,-.052,-.150),(.021,-.004,-.070),HC,.010,div=9)
                W.tube('metal',[(0,-.030,-.145),(0,-.034,-.200),(0,-.022,-.262),(0,-.002,-.318)],.0098,12,(.72,.72,.73));W.lathe('rub',[(.03,0)],3) if 0 else None;W.push((0,-.031,-.158),rx=-.05);W.lathe('rub',[(.030,-.008),(.034,.0),(.022,.010)],16,(.03,.03,.03),cap=False);W.pop()
                W.tube('metal',[(0,-.018,.088),(0,-.052,.062),(0,-.064,.0),(0,-.060,-.055),(0,-.040,-.080)],.0046,8,(.55,.55,.55));W.tube('metal',[(0,-.010,.045),(0,-.034,.030),(0,-.038,-.040)],.0050,8,(.68,.68,.68))
                W.push((0,.001,.108));W.lathe('metal',[(.0175,0),(.0175,.030),(.014,.034),(.014,.052)],14,(.62,.62,.62),cap=False);W.pop()
            if not fell:
                W.push((-hw-.062,ny,1.16),rx=.0);nozzle();W.pop();a0=np.array([-hw-.062,ny+.001,1.315])
                P_=[a0,a0+[0,.0,.05],a0+[-.03,-.03,.07],a0+[-.075,-.06,-.05],a0+[-.10,-.07,-.40],a0+[-.095,-.05,-.78],a0+[-.05,-.01,-.98],a0+[.0,.05,-.90],a0+[.02,.09,-.45],a0+[.022,.10,.20],np.array([-hw-.035,ny+.10,1.80])]
            else:
                W.push((-hw-.55,f-1.30,.045-F),rz=.5,ry=PI/2);nozzle();W.pop();P_=[np.array([-hw-.44,f-1.30,.03-F]),np.array([-hw-.20,f-1.34,.022-F]),np.array([-hw+.20,f-1.15,.022-F]),np.array([-hw+.35,f-.80,.022-F]),np.array([-hw+.0,f-.55,.022-F]),np.array([-hw-.28,f-.40,.04-F]),np.array([-hw-.26,f-.10,.10]),np.array([-hw-.12,ny+.02,.9]),np.array([-hw-.05,ny+.09,1.5]),np.array([-hw-.035,ny+.10,1.80])]
            # suaviza a mangueira (catmull-rom)
            Q=[P_[0]]+list(P_)+[P_[-1]];H_=[]
            for k in range(1,len(Q)-2):
                for q in np.linspace(0,1,7)[:-1]: a,b,c_,d_=Q[k-1],Q[k],Q[k+1],Q[k+2];H_.append(.5*((2*b)+(-a+c_)*q+(2*a-5*b+4*c_-d_)*q*q+(-a+3*b-3*c_+d_)*q**3))
            H_.append(Q[-2]);W.tube('rub',H_,.0145,12,(.022,.022,.024));m_=len(H_)*4//5;W.tube('metal',H_[m_:m_+2],.0205,12,(.6,.6,.6))
            W.pop()
        W.quad('decal',(px-hw+.02,y-hd-.0075,F+.17),(.9,0,0),(0,0,.45),uv=W.uvr('decal','drip1'))
        # lixeira de concreto com tampa
        W.push((x-1.6,y,F));W.bbox('conc',(-.21,-.21,0),(.21,.21,.78),(.70,.67,.60),.03,div=.16);W.bbox('pext',(-.225,-.225,.78),(.225,.225,.90),(.16,.09,.07),.04,div=.15)
        for q in(-1,1): W.push((0,q*.2275,.80),rz=0 if q<0 else PI);W.quad('paint',(-.14,.0,.0),(.28,0,0),(0,0,.075),col=(.008,.008,.008));W.push((0,-.004,.074),rx=-.35);W.bbox('metal',(-.138,-.002,-.07),(.138,.002,0),(.5,.5,.5),.0015);W.pop();W.pop()
        W.pop()
        # balde de rodo
        W.push((x-1.6+.40,y-.02,F+.0));W.bbox('plast',(-.09,-.12,.34),(.09,.12,.62),(.12,.20,.42),.02,div=.2);W.tube('metal',[(0,0,0),(0,0,.36)],.018,10,(.5,.5,.5));W.tube('metal',[(.03,.03,.5),(.07,.06,1.02)],.007,8,(.6,.6,.6));W.push((.071,.061,1.02),ry=.1);W.bbox('rub',(-.10,-.012,0),(.10,.012,.03),(.03,.03,.03),.003);W.pop();W.pop()
        for sx in(-2.0,1.95): bollard(x+sx,y,F,.92,.062)
    # luminarias da cobertura
    W.grp='Luz da cobertura'
    cst={(-8,-10):1,(0,-10):0,(8,-10):1,(-8,-14.3):0,(0,-14.3):1,(8,-14.3):2,(-8,-18.7):1,(0,-18.7):0,(8,-18.7):0}
    for (x,y),s in cst.items():
        W.bbox('pext',(x-.36,y-.36,CZ-.085),(x+.36,y+.36,CZ),(.60,.60,.57),.018,div=.2);W.bbox('metal',(x-.30,y-.30,CZ-.100),(x+.30,y+.30,CZ-.080),(.35,.35,.35),.006);W.quad('emit',(x-.27,y+.27,CZ-.103),(.54,0,0),(0,-.54,0),col=(.90,1,.92) if s else (.3,.31,.3),e=((9,1) if s==2 else (9,0)) if s else (0,0))
        if s: light('area',(x,y,CZ-.14),(0,0,-1),(.5,.5),300,(.80,1,.86),1 if s==2 else 0,150)
    # poste do letreiro
    W.grp='Totem'
    TX,TY,TA=-19.5,-22.2,2.2;W.push((TX,TY,0),rz=TA);tx=ty=0
    for s in(-1.05,1.05): W.box('metalg',(tx+s-.12,ty-.12,0),(tx+s+.12,ty+.12,8.3),col=(.45,.44,.42),faces='FBLR',div=1)
    W.box('paint',(tx-1.65,ty-.24,4.4),(tx+1.65,ty+.24,8.6),col=(.12,.10,.10),faces='FBLRTD',bev=.03)
    # placa voltada pra estrada (eixo x) e pro posto
    for rz in(0,PI): W.push((tx,ty,0),rz=rz);W.quad('signE',(-1.5,-.245,4.5),(3.0,0,0),(0,0,4.0),uv=U('pylon'),e=(1.7,0));W.pop()
    for s in(-1,1): nx,ny=-math.sin(TA)*s,math.cos(TA)*s;light('area',(TX+nx*.45,TY+ny*.45,6.5),(nx,ny,-.12),(2.8,3.8),150,(1,.28,.20))
    W.box('conc',(tx-1.5,ty-.5,0),(tx+1.5,ty+.5,.25),col=CC,faces='FBLRT');W.pop()
    # poste de rua (sodio)
    W.grp='Postes'
    def lamp(x,y,dx,P=420,c=(1,.52,.16),g=0,on=True):
        W.push((x,y,0));W.lathe('metalg',[(.13,0),(.10,.4),(.075,7.2)],10,(.40,.40,.38));W.tube('metalg',[(0,0,7.1),(dx*.3,0,7.6),(dx*1.6,0,7.85)],.045,8,(.4,.4,.38));W.box('paint',(min(dx*1.4,dx*2.1),-.14,7.78),(max(dx*1.4,dx*2.1),.14,7.92),col=(.25,.25,.24),bev=.03);W.quad('emit',(dx*1.75-.25,.1,7.775),(.5,0,0),(0,-.2,0),col=c if on else (.2,.2,.2),e=(12 if on else 0,g));W.pop()
        if on: light('area',(x+dx*1.75,y,7.7),(0,0,-1),(.5,.25),P,c,g,160)
    lamp(21.5,-23.6,-1);lamp(-36,-24.2,1,300);lamp(46,-24.2,-1,260);lamp(-22.6,-9.5,1,150,c=(1,.55,.2))
    # postes de madeira e fios
    WD=(.22,.17,.12);tops=[]
    for x in(-58,-30,-2,26,54):
        W.push((x,-35.2,0));W.lathe('dmet',[(.17,0),(.11,9.5)],9,WD);W.box('dmet',(-.06,-1.2,8.7),(.06,1.2,8.84),col=WD);
        for yy in(-1.05,-.4,.4,1.05): W.lathe('gloss',[(.03,0)],3,WD) if 0 else W.cyl('gloss',(0,yy,8.84),.04,.13,seg=8,col=(.35,.38,.36))
        W.pop();tops.append(x)
    W.push((26,-35.2,0));W.cyl('paint',(.0,.33,7.4),.24,.9,seg=14,col=(.35,.36,.36));W.pop()
    for a,b in zip(tops,tops[1:]):
        for yy in(-1.05,-.4,.4,1.05): W.tube('rub',[(a+(b-a)*t,-35.2+yy,8.97-1.2*4*t*(1-t)) for t in np.linspace(0,1,13)],.014,4,(.02,.02,.02))
    W.tube('rub',[(-2+(-9+2)*t,-35.2+(35.2-.3)*t,8.6-1.3*4*t*(1-t)-3.6*t) for t in np.linspace(0,1,17)],.013,4,(.02,.02,.02))
    # frente da loja: gelo, GLP, telefone, lixeira
    W.grp='Frente da loja'
    W.push((-10.9,-.115,F));PC.P_gelo(W)
    for a_ in(-1.038+.062,.008+.062): glass('win',(a_,-.772,.277),(.906,0,0),(0,0,1.406))
    lo_,hi_=DIM['gelo10']
    for z_ in(.2362,.9345):
        for i_ in range(6):
            for j_ in range(int(.62/(hi_[1]-lo_[1]+.004))):
                if (i_*3+j_+int(z_*10))%11==0 and j_==0: continue
                W.ins('gelo10',(-.80+i_*.32,-.690+j_*(hi_[1]-lo_[1]+.004)-lo_[1],z_-lo_[2]))
    W.pop();light('area',(-10.9,-.115-.62,F+1.70),(0,.6,-1),(1.8,.03),10,(.78,.90,1),1);light('area',(-10.9,-1.05,F+1.95),(0,-1,-.4),(2,.3),4.5,(.7,.85,1))
    W.push((-7.6,-.15,F))
    for x in(-.8,0,.8): W.box('metal',(x-.02,-.6,0),(x+.02,-.56,1.6),col=(.45,.45,.44))
    for z in(.05,.8,1.58): W.box('metal',(-.82,-.6,z),(.82,-.02,z+.03),col=(.45,.45,.44))
    for i in range(17): W.box('metal',(-.8+i*.1-.004,-.59,.05),(-.8+i*.1+.004,-.582,1.6),col=(.5,.5,.48))
    for x in(-.6,-.2,.2,.6):
        for z in(.08,.83):
            if R.random()<.75: W.ins('gas',(x,-.3,z),rz=R.uniform(0,6),sc=1)
    W.pop()
    # TELEFONE PUBLICO (modelado do zero)
    W.grp='Telefone publico';W.push((-.02,-.10,F));SS=(.60,.61,.62);BK=(.045,.045,.05);BLU=(.05,.12,.30)
    # cabine de parede: fundo, laterais perfuradas, teto e letreiro aceso
    W.bbox('metal',(-.37,-.035,.86),(.37,.0,2.18),SS,.006,div=.16)
    for sx in(-1,1):
        W.bbox('pext',(sx*.37-.016,-.42,.90),(sx*.37+.016,.0,2.16),BLU,.012,div=.16)
        for q in(-1,1): W.quad('perf',(sx*.37+q*.0168,-.36 if q>0 else -.05,1.02),(0,.31*q,0),(0,0,.96),col=(.62,.63,.64),div=(4,8))
        W.bbox('metal',(sx*.37-.020,-.432,.90),(sx*.37+.020,-.405,2.16),SS,.008,div=.2)
    W.bbox('pext',(-.405,-.45,2.12),(.405,.0,2.42),BLU,.022,div=.14);W.bbox('metal',(-.385,-.462,2.150),(.385,-.448,2.395),(.3,.3,.31),.006);W.quad('mechE',(-.365,-.4635,2.168),(.73,0,0),(0,0,.21),uv=MU('ph_head'),e=(1.9,1));W.quad('mechE',(.4058,-.40,2.19),(0,.34,0),(0,0,.17),uv=MU('ph_head',(.24,0,1,1)),e=(1.3,1));W.quad('mechE',(-.4058,-.06,2.19),(0,-.34,0),(0,0,.17),uv=MU('ph_head',(.24,0,1,1)),e=(1.3,1))
    W.bbox('plast',(-.30,-.36,2.098),(.30,-.22,2.122),(.7,.7,.68),.006);W.quad('emit',(-.28,-.23,2.0965),(.56,0,0),(0,-.12,0),col=(.80,.95,1),e=(5.5,1));light('area',(-.02,-.40,F+2.07),(0,.12,-1),(.5,.10),9.5,(.76,.93,1),1);light('area',(-.02,-.60,F+2.28),(0,-1,-.15),(.7,.2),5,(.45,.62,1),1)
    # prateleira com lista telefonica
    W.bbox('metal',(-.36,-.38,.885),(.36,-.01,.905),SS,.006,div=.2);W.extr('metal',[(-.38,.905),(-.392,.900),(-.392,.872),(-.380,.868)],-.355,.355,SS,smooth=True)
    W.push((-.235,-.17,.906),rz=.16);W.bbox('paper',(-.10,-.13,0),(.10,.13,.042),(.80,.76,.62),.004,div=9);W.quad('mech',(-.098,-.128,.0425),(.196,0,0),(0,.256,0),uv=MU('ph_book'));W.pop();W.tube('metal',[(-.33,-.10,.95),(-.30,-.12,.93),(-.24,-.14,.952)],.0022,5,SS)
    # corpo do aparelho
    PX=.035;W.push((PX,-.035,1.06));bw,bh,bd=.098,.56,.155
    W.bbox('plast',(-bw,-bd,0),(bw,0,bh),BK,.012,div=.10);W.bbox('metal',(-bw+.006,-bd-.007,.008),(bw-.006,-bd+.002,.205),(.62,.63,.64),.004,div=.10);W.bbox('metal',(-bw+.006,-bd-.007,.214),(bw-.006,-bd+.002,bh-.008),(.62,.63,.64),.004,div=.10)
    fy=-bd-.0072
    # cartao de instrucoes com moldura
    W.bbox('metal',(-.076,fy-.004,.452),(.076,fy+.001,.545),(.35,.35,.36),.0025,div=9);W.quad('mech',(-.070,fy-.0046,.457),(.140,0,0),(0,0,.083),uv=MU('ph_inst'))
    # entrada de moedas + legenda
    W.push((.052,fy,.408),rx=PI/2);W.lathe('metal',[(.024,0),(.024,.004),(.020,.0075),(.0165,.0065),(.0165,.003),(1e-4,.003)],24,(.80,.80,.81),cap=False);W.bbox('paint',(-.0022,-.0130,.0031),(.0022,.0130,.0040),(.005,.005,.005),.0004);W.pop();W.quad('mech',(-.074,fy-.0008,.396),(.092,0,0),(0,0,.0215),uv=MU('ph_coin'))
    W.push((-.052,fy,.432),rx=PI/2);W.lathe('metal',[(.008,0),(.008,.006),(1e-4,.0075)],12,(.75,.75,.76),cap=False);W.pop();W.bbox('metal',(-.068,fy-.012,.428),(-.040,fy-.006,.436),(.75,.75,.76),.002)
    # teclado: moldura e 12 teclas
    W.bbox('metal',(-.050,fy-.006,.232),(.050,fy+.001,.372),(.30,.30,.31),.004,div=9)
    for k in range(12):
        kx=-.0300+(k%3)*.0300;kz=.351-(k//3)*.0325;W.bbox('metal',(kx-.0118,fy-.0125,kz-.0118),(kx+.0118,fy-.004,kz+.0118),(.70,.70,.70),.0026,div=9);W.quad('mech',(kx-.0094,fy-.0129,kz-.0094),(.0188,0,0),(0,0,.0188),uv=MU('key%d'%k))
    W.quad('mech',(-.048,fy-.0009,.3775),(.066,0,0),(0,0,.0165),uv=MU('ph_num'))
    # cofre, trava e devolucao de moeda
    for lx,lz in((-.062,.176),(.066,.045)): W.push((lx,fy,lz),rx=PI/2);W.lathe('metal',[(.0135,0),(.0135,.004),(.0105,.007),(.0060,.007),(.0055,.004),(1e-4,.004)],18,(.78,.78,.79),cap=False);W.pop()
    W.bbox('metal',(-.080,fy-.007,.028),(-.018,fy+.001,.098),(.74,.74,.75),.005,div=9);W.quad('paint',(-.073,fy-.0074,.036),(.048,0,0),(0,0,.048),col=(.008,.008,.009));W.push((-.049,fy-.0085,.084),rx=.30);W.bbox('metal',(-.023,-.0012,-.044),(.023,.0012,0),(.60,.60,.61),.0008);W.pop();W.quad('mech',(-.004,fy-.0008,.084),(.066,0,0),(0,0,.018),uv=MU('ph_ret'));W.quad('mech',(-.030,fy-.0008,.116),(.108,0,0),(0,0,.040),uv=MU('ph_st'))
    for sx in(-1,1):
        for zz in(.018,.196,.224,.440): W.push((sx*(bw-.013),fy,zz),rx=PI/2);W.lathe('metal',[(.0042,0),(.0038,.0016),(1e-4,.002)],10,(.7,.7,.7),cap=False);W.pop()
    # gancho e fone (lado esquerdo)
    hx=-bw-.052;hy=-bd+.040
    W.bbox('metal',(-bw-.018,hy-.024,.395),(-bw+.004,hy+.024,.470),(.55,.55,.56),.005)
    for sy in(-1,1): W.tube('metal',[(-bw-.012,hy+sy*.016,.440),(-bw-.040,hy+sy*.019,.436),(-bw-.066,hy+sy*.021,.444),(-bw-.074,hy+sy*.021,.464)],.0052,10,(.76,.76,.77))
    zt=.462;zb=.248;BKH=(.028,.028,.032)
    def cup(z,up):
        W.push((hx-.004,hy+.004,z),ry=0,rx=0);W.push((0,0,0),ry=PI/2);W.lathe('plast',[(1e-4,-.030),(.021,-.030),(.0285,-.026),(.0305,-.018),(.0300,-.006),(.024,.010),(.017,.018),(1e-4,.020)],22,BKH,cap=False);W.pop()
        for q in range(7): a_=q*PI/3;rr_=0 if q==6 else .011;W.push((.0302,rr_*math.cos(a_),rr_*math.sin(a_)),ry=PI/2);W.pop()
        W.pop()
    cup(zt,1);cup(zb,-1)
    W.tube('plast',[(hx-.012,hy+.004,zt+.010),(hx-.030,hy+.004,zt-.010),(hx-.040,hy+.004,zt-.045),(hx-.043,hy+.004,(zt+zb)/2),(hx-.040,hy+.004,zb+.045),(hx-.030,hy+.004,zb+.010),(hx-.012,hy+.004,zb-.010)],.0165,16,BKH)
    # cabo blindado: curva pendurada e anelada
    A_=np.array([hx-.006,hy+.004,zb-.030]);B_=np.array([-bw+.010,-bd+.060,.060]);pts=[]
    for q in np.linspace(0,1,90): x_=A_[0]+(B_[0]-A_[0])*q-.055*math.sin(q*PI);z_=A_[2]+(B_[2]-A_[2])*q-.26*math.sin(q*PI)**1.0;pts.append((x_,A_[1]+(B_[1]-A_[1])*q-.02*math.sin(q*PI),z_))
    W.tube('metal',pts,.0056,10,(.66,.66,.67))
    for q in range(0,89): p0=np.array(pts[q]);p1=np.array(pts[q+1]);m_=(p0+p1)/2;d_=(p1-p0)/np.linalg.norm(p1-p0);W.tube('metal',[m_-d_*.0016,m_+d_*.0016],.0068,10,(.74,.74,.75))
    W.tube('rub',[A_+[0,0,.012],A_-[0,0,.022]],.0092,12,(.02,.02,.02));W.pop()
    # riscos, adesivo e eletroduto
    W.quad('decal',(.10,-.0365,1.72),(.24,0,0),(0,0,.09),uv=W.uvr('decal','scratch'));W.quad('decal',(-.33,-.0365,1.0),(.6,0,0),(0,0,.5),uv=W.uvr('decal','drip1'))
    W.tube('metal',[(.24,-.012,2.42),(.24,-.012,3.1)],.013,10,(.45,.45,.45));[W.bbox('metal',(.215,-.028,z_),(.265,.0,z_+.018),(.5,.5,.5),.003) for z_ in(2.55,2.95)];W.pop();SPOT['telefone']=[0,-.3,F+1.35];W.grp='Frente da loja'
    peca(PC.P_lixeira,(4.02,-.46,F));pilha(9.75,-.52,F,('sacola0',.6));pilha(10.42,-.50,F,('sacola1',2.2));put('old_tyre',(11.9,-.5,F+.08),rx=PI/2);put('old_tyre',(11.93,-.46,F+.24),rx=PI/2,rz=.3);pilha(7.3,-.36,F,('engr3',.05),('engr3',-.04))
    # carro coberto
    W.grp='Carro coberto';put('covered_car',(-17.4,-5.2,0),rz=.06,sc=1.12)
    # lateral direita: mesa e luz de parede morrendo
    W.grp='Lateral e fundos'
    put('wooden_picnic_table',(18.8,6.5,0),rz=.25)
    def wl(x,y,rz,z,P,c,g=0):
        put('security_light',(x,y,z),rz=rz,sc=1.0,skip=('glass','bulb'));d=rotz(rz)@np.array([0,-.2,0]);W.push((x+d[0],y+d[1],z-.24));W.lathe('emit',[(1e-4,0),(.09,.02),(.1,.1),(.08,.16)],12,c,cap=False,e=(5,g));W.pop();light('point',(x+d[0]*1.3,y+d[1]*1.3,z-.34),(0,0,-1),(.09,.09),P,c,g)
    wl(13.22,8,PI/2,3.3,60,(1,.60,.24));wl(-13.22,16,-PI/2,3.3,40,(1,.60,.24));wl(5.6,23.42,PI,2.95,60,(1,.58,.22),1);wl(-5.2,23.42,PI,3.2,75,(1,.60,.26))
    for y in(12.5,14.0,18.0): put('exterior_aircon_unit',(13.6,y,.55),rz=PI/2,parts=['exterior_aircon_unit_rusted'],off=(-.5,0,0))
    # cacamba
    peca(PC.P_cacamba,(-6.5,26.2,0),rz=PI)
    for k,x,y,z,a in(('sacola1',.55,-.05,.20,.4),('cxC',-.02,.02,.20,1.45)): W.ins(k,(-6.5-x,26.2-y,z-DIM[k][0][2]),a)
    W.ins('sacola0',(-5.92,26.2,.20-DIM['sacola0'][0][2]),1.2)
    for k,x,y,a in(('sacola0',-4.70,25.55,.3),('sacola1',-4.05,25.85,1.4),('sacola2',-8.55,25.75,2.0),('sacola1',-4.55,26.45,3)): pilha(x,y,0,(k,a))
    put('old_tyre',(-9.6,24.95,.3),rz=.2,rx=.15);pilha(2.4,24.05,F,('engr1',.4),('engr1',.35));pilha(7.4,24.05,F,('cxE',.3),('cxA',.22));pilha(8.05,24.10,F,('cxD',-.2))
    # barreira / fim do lote
    for x,y,rz in((-23.6,2,PI/2),(-23.6,6,PI/2),(23.6,14,PI/2)): W.push((x,y,0),rz=rz);W.box('conc',(-1.4,-.25,0),(1.4,.25,.25),col=CC,faces='FBLRT',div=.5);W.box('conc',(-1.4,-.12,.25),(1.4,.12,.8),col=CC,faces='FBLRT',div=.5);W.pop()
    # sinalizacao extra: placa de estrada
    W.push((13.5,-24.3,0),rz=.15);W.cyl('metal',(0,0,0),.035,2.6,seg=8,col=(.5,.5,.5));W.quad('signs',(-.45,-.045,1.85),(.9,0,0),(0,0,.6),uv=U('p_hire',(0,.0,1,.42)));W.box('paint',(-.46,-.04,1.84),(.46,-.03,2.46),col=(.3,.3,.3));W.pop()
    # luar
    PLACES=[dict(n='Estrada',p=[-9,-24.2],l=[1.0,1,3.0]),dict(n='Bombas',p=[3.6,-14.4],l=[1.2,0,2.4]),dict(n='Entrada',p=[2,-4.6],l=[1.7,0,2.2]),dict(n='Corredores',p=[-3.5,2.4],l=[-3.6,15,1.4]),dict(n='Caixa',p=[9.0,3.3],l=[2,8,1.3]),dict(n='Regras',p=[11.75,1.75],l=[13,1.75,1.78]),dict(n='Banheiro',p=[7.0,16.0],l=[6.6,19,1.5]),dict(n='Corredor dos fundos',p=[4.2,16.2],l=[4.2,23,1.4]),dict(n='Câmara fria',p=[1.8,18.0],l=[-6,17.4,1.3]),dict(n='Quadro de luz',p=[-10.7,21.2],l=[-10.9,23.2,1.6]),dict(n='Escritório',p=[8.9,20.4],l=[9.6,23,1.1]),dict(n='Fundos',p=[2.0,26.6],l=[-6,25.6,1.2])]
    W.templates=TPL
    META=dict(solids=SOL,glass=GL,doors=DOORS,lights=LI,cams=CAMS,spots=SPOT,places=PLACES,em=EM,F=F,ZC=ZC,H2=H2,bounds=[-31,-33,31,31])
    return W,META
if __name__=='__main__':
    import sys,json,time
    t=time.time();atl={k:json.load(open(sys.argv[1]+'/%s.json'%k)) for k in('prod','signs','decal','mech','q')};atl.update({x:atl['q'] for x in('q_box','q_pap','q_foil','q_sig','q_E')});atl['signE']=atl['signs'];atl['mechE']=atl['mech'];atl['foil']=atl['paper']=atl['prod'];lib=np.load(sys.argv[2])
    W,M=build(atl,lib);import pickle;pickle.dump((W.tri and dict(W.tri),dict(W.quads),W.insts,W.templates,M),open('/home/claude/v16/w.pkl','wb'));n=sum(len(a) for L in W.tri.values() for a in L)//3
    print('tris',n,'quads',sum(len(q) for q in W.quads.values()),'luzes',len(M['lights']),'solidos',len(M['solids']),time.time()-t)
    from collections import Counter;C=Counter()
    for (g,m),L in W.tri.items(): C[g]+=sum(len(a) for a in L)//3
    print(C.most_common(40));K=Counter(k for k,_,_ in W.insts);nt={k:sum(len(a) for L in W.templates[k].tri.values() for a in L)//3 for k in K};print('copias',len(W.insts),'tris copias',sum(nt[k]*c for k,c in K.items()),'modelos',len(K),sum(nt.values()));print(sorted([(c*nt[k],k,c,nt[k]) for k,c in K.items()])[::-1][:12])

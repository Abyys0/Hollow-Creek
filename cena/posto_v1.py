# Posto Hollow Creek 24h - cenario 1.0 (medidas em metros, z pra cima, fachada em y=0)
import math, random, numpy as np
from lib3d import *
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
    def model(c,parts=None,skip=()):
        k=(c,str(parts),str(skip))
        if k in MT: return MT[k]
        t=Build(atl);t.grp='t'
        for key in lib.files:
            a,o,m=key.split('|')
            if a!=c or (parts and not any(o.startswith(p) for p in parts)) or any(q in o or q in m for q in skip): continue
            A=lib[key];n=len(A);t.tri[('t','M:'+m)].append(np.hstack([A,np.ones((n,3),np.float32),np.zeros((n,2),np.float32)]))
        MT[k]=t.done();assert t.tri,c;return MT[k]
    def put(c,p,rz=0,sc=1,parts=None,rx=0,ry=0,skip=(),off=(0,0,0)):
        t=model(c,parts,skip);W.push(p,rz,rx,ry,sc);W.add(t,off);W.pop()
    # ---------- produtos ----------
    def T(): t=Build(atl);t.grp='t';return t
    PU=lambda n,sub=(0,0,1,1):W.uvr('prod',n,sub)
    WH=PU('plain',(.4,.4,.6,.6))
    def tbox(n,w,h,d,side=None):
        t=T();u=PU(n);t.box('prod',(-w/2,0,0),(w/2,d,h),faces='FB',uv={'*':u});t.box('prod',(-w/2,0,0),(w/2,d,h),faces='LR',uv={'*':PU(n,(.02,0,.2,1))});e=PU(n,(.45,.01,.55,.03));t.box('prod',(-w/2,0,0),(w/2,d,h),faces='T',uv={'*':e});return t.done()
    def tbag(n,w=.2,h=.27,d=.075,g=5):
        t=T();u=PU(n)
        for sg in(-1,1):
            P=[];N=[];UV=[]
            def f(a,b): k=(max(0,1-(2*a-1)**2)**.55)*(max(0,1-(2*b-1)**4)**.8);ww=w*(1-.1*k*(1 if 0<b<1 else 0));return np.array([(a-.5)*ww,d/2+sg*d/2*k,b*h])
            for i in range(g):
                for j in range(g):
                    q=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)];q=q if sg<0 else q[::-1]
                    for k in(0,1,2,0,2,3):
                        a,b=q[k][0]/g,q[k][1]/g;P.append(f(a,b));du=f(min(1,a+.06),b)-f(max(0,a-.06),b);dv=f(a,min(1,b+.06))-f(a,max(0,b-.06));nn=np.cross(du,dv)*(-sg)*-1;nn=nn if nn[1]*sg>0 else -nn;N.append(nn/np.linalg.norm(nn));aa=a if sg<0 else 1-a;UV.append((u[0]+(u[2]-u[0])*aa,u[1]+(u[3]-u[1])*b))
            t.put('prod',P,N,UV,(1,1,1))
        return t.done()
    def tcan(n,r=.033,h=.122,seg=10):
        t=T();u=PU(n);t.push((0,r,0),rz=R.uniform(-2.2,-1.2));t.lathe('prod',[(r*.93,0),(r,.006),(r,h-.008),(r*.86,h)],seg,uv=u,cap=False);t.lathe('metal',[(r*.86,h),(r*.8,h-.003),(1e-4,h-.003)],seg,(.75,.75,.76),cap=False);t.pop();return t.done()
    def tbot(n,liq,capc,r=.034,h=.235,seg=10):
        t=T();u=PU(n);t.push((0,r,0),rz=R.uniform(-2.2,-1.2))
        t.lathe('gloss',[(r*.85,0),(r,.012),(r*.97,h*.3)],seg,liq,cap=False);t.lathe('prod',[(r*.985,h*.3),(r*.985,h*.62)],seg,uv=u,cap=False);t.lathe('gloss',[(r*.97,h*.62),(r*.9,h*.72),(r*.42,h*.9),(r*.38,h*.93)],seg,liq,cap=False);t.lathe('prod',[(r*.43,h*.925),(r*.43,h)],seg,capc,uv=WH);t.pop();return t.done()
    def tbeer(n):
        t=T();r=.031;h=.23;g=(.30,.15,.04);t.push((0,r,0),rz=-1.7);t.lathe('gloss',[(r*.9,0),(r,.01),(r,h*.24)],10,g,cap=False);t.lathe('prod',[(r*1.01,h*.24),(r*1.01,h*.52)],10,uv=PU(n),cap=False);t.lathe('gloss',[(r,h*.52),(r*.95,h*.6),(r*.45,h*.78),(r*.4,h*.95)],10,g,cap=False);t.lathe('metal',[(r*.47,h*.94),(r*.47,h)],10,(.8,.7,.3));t.pop();return t.done()
    def tliq(n,col,r=.042,h=.3):
        t=T();t.push((0,r,0),rz=-1.7);t.lathe('gloss',[(r,0),(r,h*.3)],10,col,cap=False);t.lathe('prod',[(r*1.01,h*.2),(r*1.01,h*.5)],10,uv=PU(n),cap=False);t.lathe('gloss',[(r,h*.3),(r,h*.6),(r*.4,h*.76),(r*.36,h*.9)],10,col,cap=False);t.lathe('prod',[(r*.4,h*.88),(r*.4,h)],8,(.1,.1,.1),uv=WH);t.pop();return t.done()
    def tmilk():
        t=T();w=.095;h=.19;hh=.245
        t.box('prod',(-w/2,0,0),(w/2,w,h),faces='FB',uv={'*':PU('milk0')});t.box('prod',(-w/2,0,0),(w/2,w,h),faces='LR',uv={'*':PU('milk1')});s=PU('milk0',(.3,.02,.6,.15));n1=np.array([0,-.65,.75])
        for a,b,sg in((0,w/2,-1),(w,w/2,1)):
            q=[(-w/2,a,h),(w/2,a,h),(w/2,b,hh),(-w/2,b,hh)];q=q if sg<0 else q[::-1];t.put('prod',[q[k] for k in(0,1,2,0,2,3)],[(0,sg*.7,.7)]*6,[(s[0],s[1])]*6,(1,1,1))
        t.box('prod',(-w/2,w/2-.004,hh-.005),(w/2,w/2+.004,hh+.02),uv={'*':WH});return t.done()
    PR={}
    for i in range(8): PR['bag%d'%i]=(tbag('bag%d'%i),.2)
    for i in range(4): PR['box%d'%i]=(tbox('box%d'%i,.19,.28,.06),.2)
    PR['box4']=(tbox('box4',.15,.21,.06),.16);PR['box5']=(tbox('box5',.095,.18,.04),.1);PR['box6']=(tbox('box6',.2,.27,.09),.215)
    for i in(7,8,9): PR['box%d'%i]=(tbox('box%d'%i,.2,.11,.14),.21)
    for i in range(6): PR['can%d'%i]=(tcan('can%d'%i),.071)
    for i in range(6,10): PR['can%d'%i]=(tcan('can%d'%i,.038,.112),.08)
    for i,(l,c) in enumerate([((.10,.04,.02),(.75,.05,.05)),((.12,.42,.16),(.9,.9,.2)),((.62,.74,.80),(.9,.95,1)),((.86,.42,.06),(1,.5,.1)),((.16,.30,.72),(.95,.5,.05)),((.16,.07,.03),(.3,.15,.05))]): PR['bot%d'%i]=(tbot('lab%d'%i,l,c),.073)
    PR['beer']=(tbeer('lab6'),.067);PR['milk']=(tmilk(),.1);PR['oil']=(tbox('oil',.11,.23,.06),.12);PR['coffee']=(tbox('coffee',.12,.19,.08),.13);PR['bread']=(tbox('bread',.24,.12,.11),.25);PR['news']=(tbox('news',.3,.02,.25),.32)
    t=T();t.push((0,.06,0));t.lathe('prod',[(.06,0),(.06,.25)],12,uv=PU('towel'),cap=False);t.lathe('prod',[(.06,.25),(.02,.25)],12,uv=WH,cap=False);t.pop();PR['towel']=(t.done(),.125)
    CLEAN=[('all_purpose_cleaner',.17),('bleach_bottle',.1),('drain_cleaner',.19),('leather_cleaner_can',.09),('multi_cleaner_bottle',.1),('lubricant_spray',.08)]
    for c,w in CLEAN: PR[c]=(model(c),w)
    for i in range(6): PR['cig%d'%i]=(tbox('cig%d'%i,.058,.09,.024),.062)
    for i in range(6): PR['mag%d'%i]=(tbox('mag%d'%i,.21,.275,.012),.22)
    DOFF={k:.07 for k in PR};DOFF.update({'bot%d'%i:.073 for i in range(6)});DOFF.update({c:.09 for c,_ in CLEAN});DOFF.update(oil=.07,coffee=.09,bread=.12,towel=.125,milk=.1,box6=.1,beer=.066,box7=.15,box8=.15,box9=.15)
    for i in range(8): DOFF['bag%d'%i]=.085
    def row(L,z,kinds,full=.8,deep=2,y=.015,face=(2,6),maxh=9):
        """linha de produtos: x 0..L, frente em y=0 (local)"""
        x=.02
        while x<L-.06:
            k=R.choice(kinds);t,w=PR[k];n=R.randint(*face);gap=R.random()>full
            for i in range(n):
                if x+w>L-.01: x=L;break
                if not gap:
                    for d in range(deep):
                        if R.random()<(.94 if d==0 else .8)*min(1,full+.12): W.add(t,(x+w/2+R.uniform(-.004,.004),y+d*DOFF[k]+R.uniform(0,.012),z),rz=R.uniform(-.09,.09) if R.random()<.9 else R.uniform(-.5,.5))
                x+=w
            if gap: x+=0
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
    W.grp='Calcada';CC=(.74,.73,.70)
    def slab(x0,y0,x1,y1,h=F,fs='FBLRT'): W.box('conc',(x0,y0,0),(x1,y1,h),col=CC,faces=fs,L=22,g='E')
    slab(-14.6,-2.3,14.6,0,fs='FBLRT');slab(-14.6,0,-13.1,23.3+1.3,fs='FBLT');slab(13.1,0,14.6,23.3+1.3,fs='FBRT');slab(-13.1,23.3,13.1,24.6,fs='BT')
    for i in range(6): W.box('conc',(-21.4+i*2.75,-2.95 if i>2 else -2.6,0),(-19.6+i*2.75,-2.8 if i>2 else -2.45,.13),col=(.8,.78,.6),faces='FBLRT')
    for x in(-1.2,.2,3.8,5.2):
        W.cyl('gloss',(x,-2.0,F),.075,1.0,seg=14,col=(.85,.66,.05));W.ball('gloss',(x,-2.0,F+1.0),.075,(.85,.66,.05),14,6,(1,1,.6));solid(x-.08,-2.08,x+.08,-1.92)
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
    BX=(.70,.66,.58);WI=(.86,.84,.74);HT=4.7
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
    W.quad('paint',(-13.1,-.103,F+.0),(26.2,0,0),(0,0,.42),col=(.36,.05,.05),L=20,g='E')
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
    for q in((-13,0,13,hy0),(-13,hy1,13,15),(-13,hy0,hx0,hy1),(hx1,hy0,13,hy1)): ce('ceil',*q,ZC,(.86,.85,.78),28)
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
    W.quad('signE',(5.0,.02,F+1.75),(1.5,0,0),(0,0,.75),uv=U('neon'),e=(4.2,0));W.quad('signE',(6.5,.05,F+1.75),(-1.5,0,0),(0,0,.75),uv=U('neon',(1,0,0,1)),e=(1.2,0));light('area',(5.75,-.12,F+2.1),(0,-1,-.1),(1.3,.6),14,(1,.12,.10));light('area',(5.75,.15,F+2.1),(0,1,-.1),(1.3,.6),7,(1,.12,.10))
    W.tube('paint',[(5.2,.04,F+2.5),(5.2,.04,F+2.85)],.006);W.tube('paint',[(6.3,.04,F+2.5),(6.3,.04,F+2.85)],.006)
    # cartazes nos vidros (frente e verso)
    def post(n,x,z,w=.62,h=.83,a=0,y=-.012,back=True):
        W.push((x,y,z),ry=a);W.quad('signs',(-w/2,0,0),(w,0,0),(0,0,h),uv=U(n),div=(2,3));
        if back: W.quad('paint',(w/2,.024,0),(-w,0,0),(0,0,h),col=(.72,.70,.64),div=(2,3))
        W.pop()
    post('p_dog',-11.5,F+1.5,a=.02);post('p_beer',-9.8,F+1.45,a=-.02);post('p_lotto',-6.5,F+1.5);post('p_coffee',-3.0,F+1.4,a=.03);post('p_hire',-1.35,F+1.35,w=.7,h=.93);post('miss1',8.3,F+1.25,a=.03);post('miss0',9.1,F+1.22,a=-.02);post('p_beer',11.5,F+1.4)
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
    W.quad('signs',(1.2,-1.55,F+.012),(1.6,0,0),(0,.8,0),uv=U('mat'));W.quad('signs',(1.1,.35,F+.01),(1.8,0,0),(0,.9,0),uv=U('mat'))
    # ================= SALAO DE VENDAS =================
    W.grp='Gondolas'
    CR=(.80,.77,.68);RD=(.50,.07,.06);SK=[['bag0','bag1','bag2','bag3','bag4','bag5','bag6'],['box0','box1','box2','box3','box4','coffee'],['can6','can7','can8','can9','box5'],['box7','box8','box9','bag7','bread','box2'],['towel','box6','oil','all_purpose_cleaner','bleach_bottle','drain_cleaner','multi_cleaner_bottle','leather_cleaner_can','lubricant_spray']]
    def gond(xc,y0,y1,kinds,full,n):
        H=1.52;d=.46;Ln=y1-y0
        W.box('paint',(xc-.02,y0,F+.14),(xc+.02,y1,F+H),col=CR,faces='LRT',L=34);W.box('paint',(xc-d,y0,F),(xc+d,y1,F+.14),col=(.12,.11,.11),faces='FBLR',L=30)
        for yy in(y0,y1-.03): W.box('paint',(xc-.05,yy,F),(xc+.05,yy+.03,F+H+.02),col=CR)
        for si,rz in((-1,-PI/2),(1,PI/2)):
            W.push((xc+si*d,y1 if si<0 else y0,F),rz=rz)
            for k,z in enumerate((.14,.46,.76,1.04,1.30)):
                dep=d-.03 if k==0 else .36 if k<3 else .31;f=d-dep-.02
                W.box('paint',(0,f,z-.025),(Ln,d-.02,z),col=CR,faces='TD',L=34);W.box('paint',(0,f-.012,z-.035),(Ln,f,z+.012),col=RD,faces='FT',div=.5)
                x=.1
                while x<Ln-.1: W.quad('paint',(x,f-.0135,z-.028),(.055,0,0),(0,0,.032),col=(.93,.92,.86) if R.random()<.8 else (.95,.82,.2));x+=R.uniform(.12,.3)
                W.push((0,f,0));mh=.3
                kk=[q for q in kinds if not(k>=3 and q in('bag7',))];row(Ln,z,kk,full*(1 if k<4 else .85),deep=3 if k==0 else 2);W.pop()
            W.pop()
        solid(xc-d,y0,xc+d,y1)
        # ponta de gondola
        W.push((xc-d,y0-.02,F),0)
        W.box('paint',(0,-.36,0),(2*d,0,.14),col=(.12,.11,.11),faces='FLR')
        for z in(.14,.5,.86,1.2): W.box('paint',(.02,-.36,z-.025),(2*d-.02,0,z),col=CR,faces='TDFLR');W.box('paint',(.02,-.372,z-.035),(2*d-.02,-.36,z+.012),col=RD,faces='FT');W.push((.02,-.36,0));row(2*d-.04,z,[R.choice(kinds)],full,2,face=(6,9));W.pop()
        W.pop();solid(xc-d,y0-.4,xc+d,y0)
        # placa de corredor
        z=2.45
        for yy in(y0+.8,):
            W.box('signs',(xc-.36,yy-.012,z),(xc+.36,yy+.012,z+.6),faces='FB',uv={'*':U('aisle%d'%n)});W.box('paint',(xc-.36,yy-.0118,z),(xc+.36,yy+.0118,z+.6),col=(.3,.04,.04),faces='LRTD')
            for sx in(-.3,.3): W.tube('metal',[(xc+sx,yy,z+.6),(xc+sx,yy,ZC)],.003,4,(.5,.5,.5))
    GX=[-10.1,-7.45,-4.8,-2.15]
    fulls=[.82,.72,.34,.70]
    for i,x in enumerate(GX): gond(x,4.0,11.4,SK[i],fulls[i],i+1)
    gond(5.4,9.6,13.0,SK[4],.62,5)
    # itens caidos
    for x,y,k in((-6.1,9.2,'can8'),(-6.0,9.45,'can6'),(-6.25,8.9,'box5'),(-6.3,9.6,'can8'),(-3.5,6.1,'box1'),(-8.7,10.1,'bag1'),(-6.05,7.0,'can9')):
        W.push((x,y,F+(.04 if k[:3]=='can' else .035)),rz=R.uniform(0,6),rx=PI/2);W.add(PR[k][0],(0,0,-.05));W.pop()
    # ---- geladeiras de porta ----
    W.grp='Geladeiras'
    x0,x1=-12.8,2.8;ND=20;dw_=(x1-x0)/ND;FR=(.10,.10,.11)
    W.box('paint',(x0,14.9,F),(x1,15.0,F+.14),col=(.06,.06,.06),faces='FT',L=24);W.box('paint',(x0-.02,14.86,F+2.18),(x1+.02,15.0,F+2.72),col=(.08,.08,.09),faces='FTDLR',L=24)
    secs=[('SODA',0),('ENERGY',1),('WATER',2),('BEER',3),('DAIRY',4)]
    for i in range(5):
        a=x0+i*(x1-x0)/5+.35;on=i!=3;W.quad('signE',(a,14.855,F+2.24),((x1-x0)/5-.7,0,0),(0,0,.42),uv=U('top%d'%i),e=(1.5 if on else .04,0))
        if on: light('area',(a+1.2,14.7,F+2.45),(0,-1,-.3),(2.2,.35),11,[(1,.35,.3),(.5,1,.4),(.4,.65,1),(1,.7,.2),(.6,.75,1)][i])
    KN=[['bot0','bot1','bot3','bot5'],['can2','bot4','can2'],['bot2','bot2','bot4'],['beer','can3','can5','beer'],['milk','milk','bot2']]
    dead={6,7,13}
    for i in range(ND+1): x=x0+i*dw_;W.box('metal',(x-.028,14.93,F+.12),(x+.028,15.03,F+2.2),col=FR,bev=.005)
    for i in range(ND):
        x=x0+i*dw_;W.box('metal',(x+.028,14.95,F+.12),(x+dw_-.028,14.99,F+.2),col=FR);W.box('metal',(x+.028,14.95,F+2.1),(x+dw_-.028,14.99,F+2.2),col=FR);W.box('metal',(x+.045,14.89,F+.85),(x+.07,14.92,F+1.45),col=(.55,.55,.55),bev=.006)
        glass('cool',(x+.03,14.97,F+.2),(dw_-.06,0,0),(0,0,1.9))
        off=i in dead
        if not off:
            W.box('emit',(x+.034,15.02,F+.25),(x+.05,15.035,F+2.05),col=(.80,.92,1),faces='BR',e=(5,0));light('area',(x+.06,15.05,F+1.15),(.35,1,0),(.04,1.8),5.2,(.76,.90,1))
    for k,z in enumerate((.16,.55,.92,1.29,1.66)):
        W.box('paint',(x0,15.1,F+z-.02),(x1,15.72,F+z),col=(.75,.76,.77),faces='TDFB',L=26)
        for i in range(ND):
            sec=min(4,i//4);f=[.8,.75,.7,.25,.62][sec]*(.35 if i in dead else 1)
            W.push((x0+i*dw_+.04,15.12,F+z));row(dw_-.08,0,KN[sec],f,3 if sec<3 else 2,face=(3,9));W.pop()
    for i in range(0,ND+1,2): W.box('metal',(x0+i*dw_-.015,15.7,F),(x0+i*dw_+.015,15.74,F+2.1),col=(.5,.5,.5))
    # marca de mao do lado de dentro do vidro
    W.grp='Decalques';W.quad('decal',(-3.02,14.966,F+1.18),(.2,0,0),(0,0,.28),uv=W.uvr('decal','hand0'));W.quad('decal',(-2.75,14.966,F+1.3),(.19,0,0),(0,0,.27),uv=W.uvr('decal','hand0',(1,0,0,1)));W.quad('decal',(-4.95,14.966,F+1.42),(.62,0,0),(0,0,.22),uv=W.uvr('decal','fogtxt',(1,0,0,1)))
    # ---- caixa ----
    W.grp='Caixa'
    RT=(.44,.055,.05);TP=(.62,.55,.44)
    def counter(x0,y0,x1,y1,fs,h=.98):
        W.box('lam',(x0,y0,F+.1),(x1,y1,F+h-.04),col=(.55,.40,.30),faces=fs,L=40);W.box('paint',(x0+.05,y0+.05,F),(x1-.05,y1-.05,F+.1),col=(.05,.05,.05),faces=fs);W.box('lam',(x0-.04,y0-.04,F+h-.04),(x1+.04,y1+.04,F+h),col=TP,faces='FBLRTD',L=46);solid(x0,y0,x1,y1)
    counter(6.6,1.6,7.3,7.4,'FBLR');counter(7.3,6.8,11.0,7.4,'FBR')
    W.box('paint',(6.585,1.62,F+.55),(6.6,7.38,F+.75),col=RT,faces='LTD')
    W.box('gloss',(6.35,2.0,F+.28),(6.6,6.9,F+.31),col=CR);W.box('gloss',(6.35,2.0,F+.55),(6.6,6.9,F+.58),col=CR)
    for z,ks in((.31,['box7','box9','box8']),(.58,['box8','box7','box9'])): W.push((6.37,6.88,F+z),rz=-PI/2);row(4.86,0,ks,.8,1,face=(1,2));W.pop()
    solid(6.33,2.0,6.6,6.9)
    ct=F+.98
    put('CashRegister_01',(6.98,4.7,ct),rz=PI/2+.05,sc=.82,skip=('glass',))
    W.box('paint',(6.75,5.55,ct),(7.05,5.75,ct+.03),col=(.1,.1,.1),bev=.008);W.box('paint',(6.88,5.62,ct+.03),(6.93,5.68,ct+.2),col=(.1,.1,.1));W.push((6.92,5.65,ct+.36),rz=PI/2+.1,rx=-.15);W.box('paint',(-.19,-.0,-.15),(.19,.05,.15),col=(.09,.09,.09),bev=.012);W.quad('signE',(-.17,-.002,-.13),(.34,0,0),(0,0,.26),uv=U('pos'),e=(1.5,0));W.pop();light('area',(7.1,5.66,ct+.36),(1,0,-.1),(.3,.24),1.1,(.3,1,.5))
    W.push((6.72,3.6,ct));W.box('gloss',(0,-.34,0),(.3,.34,.42),col=(.42,.40,.34),bev=.012);W.quad('signs',(.302,-.3,.06),(0,.6,0),(0,0,.3),uv=U('lotto',(0,.33,1,1)));W.quad('signs',(.302,-.12,.375),(0,.24,0),(0,0,.03),uv=U('keys'));W.pop();W.quad('signE',(6.715,3.94,ct+.02),(0,-.68,0),(0,0,.4),uv=U('lotto'),e=(.55,0))
    put('boombox',(10.35,7.12,ct),rz=0.12+0,sc=.8);W.quad('signE',(10.17,7.022,ct+.215),(.2,.024,0),(0,0,.04),uv=U('radio'),e=(3,0));SPOT['radio']=[10.35,7.1,ct+.2]
    put('desk_lamp_arm_01',(7.02,6.5,ct+.06),rz=PI*.8,sc=.9) if 0 else None
    for i,(k,y) in enumerate((('box9',2.35),('box7',2.6),('box8',2.85))): W.add(PR[k][0],(6.68,y,ct),rz=-PI/2)
    W.lathe('gloss',[(.05,0),(.055,.1)],12,(.8,.8,.75)) if 0 else None
    W.push((7.0,6.1,ct));W.lathe('paint',[(.04,0),(.045,.1)],12,(.7,.12,.1),cap=False);W.lathe('paint',[(.044,.085),(1e-4,.085)],12,(.08,.04,.02),cap=False);W.pop()
    put('metal_stool_01',(8.6,4.6,F));solid(8.42,4.42,8.78,4.78)
    put('clipboard',(7.02,3.0,ct+.005),rz=PI/2+.3);W.push((7.02,3.0,ct+.021),rz=PI/2+.3);W.quad('signs',(-.095,-.13,0),(.19,0,0),(0,.25,0),uv=U('tally'));W.pop()
    # expositor de cigarros atras do caixa (parede x=13)
    W.push((12.62,7.2,F),rz=-PI/2)
    CL=4.4;W.box('lam',(0,0,0),(CL,.36,.95),col=(.5,.36,.28),faces='FLRT',L=36);W.box('paint',(0,.14,.95),(CL,.36,2.35),col=(.1,.1,.105),faces='F',L=30);W.box('paint',(0,.0,2.35),(CL,.36,2.75),col=RT,faces='FDLR',L=30);W.box('emit',(.1,.03,2.335),(CL-.1,.09,2.35),col=(1,.93,.78),faces='FD',e=(4.5,0))
    for x in(0,CL/3,2*CL/3,CL-.02): W.box('paint',(x,.02,.95),(x+.02,.2,2.35),col=(.14,.14,.15))
    for k in range(6):
        z=1.0+k*.215;W.box('paint',(.02,.03,z-.012),(CL-.02,.16,z),col=(.2,.2,.21),faces='FTD',div=.5)
        for s in range(3): W.push((s*CL/3+.03,.035,z));row(CL/3-.05,0,['cig%d'%i for i in range(6)],.86 if k<4 else .7,1,face=(4,9));W.pop()
    for i,k in enumerate((('lab0',(.10,.05,.02)),('lab5',(.35,.18,.04)),('lab6',(.55,.33,.08)),('lab2',(.7,.75,.75)))): 
        for j in range(5): W.add(tliq(*k),(.3+i*.95+j*.1,.06,.95))
    W.quad('signs',(CL/2-1.5,-.004,2.37),(3.0,0,0),(0,0,.36),uv=U('tob'));W.pop();solid(12.6,2.8,13,7.2);light('area',(12.45,5.0,F+2.3),(-.25,0,-1),(.1,4.0),16,(1,.88,.68))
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
    W.box('paint',(.2,-.16,2.0),(3.9,-.02,2.72),col=(.06,.05,.05),bev=.01);W.quad('signE',(.25,-.165,2.04),(3.6,0,0),(0,0,.64),uv=U('menu'),e=(1.3,0));light('area',(1.9,-.3,2.35),(0,-1,-.4),(3.4,.5),9,(1,.55,.4)) if 0 else None
    z=.94;ST=(.62,.62,.62)
    # rolinhos de salsicha
    W.push((.9,-.36,z));W.box('metal',(-.42,-.28,0),(.42,.24,.12),col=ST,bev=.012)
    for i in range(9): W.cyl('metal',(-.38,-.24+i*.055,.135),.02,.76,'x',8,(.75,.75,.75))
    for i in range(0,8,1):
        if R.random()<.55: W.cyl('gloss',(R.uniform(-.34,.08),-.212+i*.055,.165),.0155,.17,'x',8,(.42,.14,.07))
    W.pop();glass('win',(.46,-.66,z+.12),(.88,0,0),(0,.16,.34));W.box('metal',(.45,-.5,z+.45),(1.35,-.1,z+.47),col=ST);W.box('emit',(.6,-.4,z+.44),(1.2,-.3,z+.449),col=(1,.5,.2),faces='D',e=(5,0));light('area',(.9,-.35,z+.43),(0,0,-1),(.6,.1),2.2,(1,.45,.15))
    put('vintage_microwave',(0,0,0)) if 0 else None
    W.push((0,0,0));t=model('vintage_microwave',None,('glass',));W.add(t,(2.0,-.38,z),sc=.62);W.pop()
    # cafe
    W.push((3.6,-.38,z));W.box('paint',(-.75,.2,.5),(.75,.3,.92),col=(.07,.05,.04));W.quad('signE',(-.72,.198,.53),(1.44,0,0),(0,0,.38),uv=U('cof'),e=(.9,0))
    for i in range(4):
        x=-.55+i*.37;W.push((x,0,0));W.lathe('metal',[(.12,0),(.125,.02),(.12,.03),(.12,.38),(.10,.42),(.03,.44)],16,ST);W.box('paint',(-.03,-.17,.08),(.03,-.115,.12),col=(.04,.04,.04));W.box('emit',(-.008,-.123,.30),(.008,-.12,.315),col=(1,.1,.05) if i!=2 else (.1,.1,.1),e=(5 if i!=2 else 0,0));W.quad('signs',(-.06,-.1235,.17),(.12,0,0),(0,0,.09),uv=U('cof'));W.pop()
    for i in range(5):
        for h_ in range(3): W.push((.85+.0,-.2+i*.095,h_*.0));W.lathe('paint',[(.03,0),(.042,.11+h_*.02)],10,(.86,.82,.74),cap=False);W.pop()
    W.pop()
    # refrigerante
    W.push((5.5,-.4,z));W.box('metal',(-.62,-.24,0),(.62,.3,.06),col=(.3,.3,.3),bev=.01);W.box('gloss',(-.62,-.02,.06),(.62,.3,.85),col=(.16,.16,.17),bev=.02);W.box('gloss',(-.62,-.26,.5),(.62,0,.85),col=(.18,.02,.02),bev=.02);W.quad('signE',(-.6,-.262,.52),(1.2,0,0),(0,0,.31),uv=U('soda'),e=(1.4,0))
    for i in range(6): W.box('paint',(-.52+i*.19,-.2,.4),(-.44+i*.19,-.12,.5),col=(.05,.05,.05));W.quad('prod',(-.55+i*.19,-.021,.18),(.14,0,0),(0,0,.12),uv=PU('lab%d'%(i%6),(0,0,.5,1)))
    W.pop();light('area',(-12.98+.75,3.6+5.5,F+z+.68),(1,0,-.35),(.3,1.1),3.6,(1,.3,.25))
    # raspadinha FROSTEEZ (brilho azul/rosa)
    W.push((7.15,-.4,z));W.box('gloss',(-.5,-.2,0),(.5,.3,.34),col=(.12,.12,.14),bev=.015);W.box('gloss',(-.5,-.05,.72),(.5,.3,1.0),col=(.12,.12,.14),bev=.015);W.quad('signE',(-.48,-.053,.75),(.96,0,0),(0,0,.24),uv=U('slush'),e=(2.0,0))
    for i,c in enumerate(((.05,.35,1),(1,.08,.30),(.25,1,.15))):
        x=-.32+i*.32;W.push((x,-.0,.53),rx=PI/2);W.lathe('emit',[(1e-4,-.2),(.13,-.2),(.13,.18),(.08,.22),(1e-4,.22)],16,cap=False,e=(.42,0),cols=[tuple(q*.5 for q in c),c,tuple(q*.8 for q in c),tuple(q*.3 for q in c)]);W.pop();W.box('paint',(x-.03,-.25,.36),(x+.03,-.2,.44),col=(.04,.04,.04))
    W.pop();light('area',(-12.98+.95,3.6+6.85,F+z+.5),(1,0,.0),(.3,.35),5,(.12,.4,1));light('area',(-12.98+.95,3.6+7.2,F+z+.5),(1,0,.0),(.3,.35),6,(1,.1,.4))
    W.pop();solid(-13,3.55,-12.2,11.65)
    W.push((-12.6,2.75,F));W.box('gloss',(-.28,-.3,0),(.28,.3,1.0),col=(.30,.04,.04),bev=.02);W.box('paint',(-.18,-.302,.68),(.18,-.29,.86),col=(.02,.02,.02));W.pop();solid(-12.9,2.4,-12.3,3.1)
    # ---- frente: revistas sob a vitrine ----
    W.grp='Revistas'
    W.push((-1.4,.16,F),rz=PI);Lm=6.6
    W.box('metal',(0,-.38,0),(Lm,0,.06),col=(.25,.25,.26),bev=.005)
    for k in range(2):
        z=.1+k*.32;y=-.34+k*.16
        W.push((0,y,z),rx=-.25);W.box('metal',(0,.02,0),(Lm,.03,.3),col=(.32,.32,.33),faces='FBTLR');W.box('metal',(0,-.05,0),(Lm,.02,.012),col=(.32,.32,.33));W.push((0,-.03,.012));row(Lm,0,['mag%d'%i for i in range(6)],.78,2,y=0,face=(1,3));W.pop();W.pop()
    W.pop();solid(-8.0,.1,-1.4,.6)
    # ---- meio: pilha de refrigerante, freezer de sorvete, ATM, grua, quadro de avisos ----
    W.grp='Salao: avulsos'
    def twelve(k,p,rz):
        t=T();n={'can0':(.7,.05,.06),'can3':(.86,.80,.66),'can5':(.18,.32,.62)}[k];t.box('prod',(-.2,-.135,0),(.2,.135,.13),faces='FB',uv={'*':PU(k)});t.box('prod',(-.2,-.135,0),(.2,.135,.13),faces='LR',uv={'*':PU(k,(0,0,.5,1))});t.box('prod',(-.2,-.135,0),(.2,.135,.13),col=n,faces='T',uv={'*':WH});W.add(t.done(),p,rz)
    for xx,yy,kk in((.0,5.9,'can0'),(.0,8.4,'can3')):
        W.box('lam',(xx-.62,yy-.56,F),(xx+.62,yy+.56,F+.13),col=(.6,.48,.36),faces='FBLRT');n=0
        for l in range(6):
            for i in range(3):
                for j in range(4):
                    if l>=3 and (i+j*2+l)%5<l-2: continue
                    if l==5 and i!=1: continue
                    twelve(kk,(xx-.41+i*.41+R.uniform(-.008,.008),yy-.41+j*.275,F+.13+l*.131),R.uniform(-.03,.03))
        solid(xx-.64,yy-.58,xx+.64,yy+.58)
    # freezer
    W.push((3.05,11.4,F));W.box('gloss',(-.95,-.38,.06),(.95,.38,.84),col=(.82,.82,.80),bev=.03);W.box('paint',(-.9,-.33,0),(.9,.33,.06),col=(.05,.05,.05));W.box('metal',(-.96,-.39,.84),(.96,.39,.88),col=(.5,.5,.5),bev=.008);W.quad('signs',(-.7,-.386,.3),(1.4,0,0),(0,0,.42),uv=U('slush'));W.quad('decal',(-.3,-.388,.08),(.5,0,0),(0,0,.36),uv=W.uvr('decal','drip1'));W.pop();solid(2.08,11.0,4.02,11.8)
    W.push((3.05,11.4,F));W.box('emit',(-.9,-.34,.881),(.9,.34,.884),col=(.55,.8,1),faces='T',e=(.22,0));W.pop()
    # ATM
    W.push((12.62,9.3,F),rz=-PI/2);W.box('gloss',(-.3,-.05,0),(.3,.33,1.0),col=(.13,.15,.2),bev=.02);W.box('gloss',(-.3,.05,1.0),(.3,.33,1.5),col=(.13,.15,.2),bev=.02);W.quad('signE',(-.2,.046,1.1),(.4,0,0),(0,0,.32),uv=U('atm'),e=(1.8,0));W.box('gloss',(-.32,-.02,1.5),(.32,.33,1.72),col=(.05,.1,.4),bev=.015);W.quad('signE',(-.3,-.022,1.52),(.6,0,0),(0,0,.19),uv=U('atm',(0,0,1,.36)),e=(2,0));W.push((0,-.05,.98),rx=.35);W.quad('signs',(-.15,-.001,-.18),(.3,0,0),(0,0,.14),uv=U('keys'));W.pop();W.pop();solid(12.25,8.95,13,9.65);light('area',(12.4,9.3,F+1.3),(-1,0,-.1),(.35,.5),3.2,(.3,.6,1))
    # maquina de pelucia
    W.push((12.45,11.2,F),rz=-PI/2);q=.46;W.box('gloss',(-q,-q,0),(q,q,.8),col=(.62,.10,.36),bev=.02);W.box('gloss',(-q,-q,1.72),(q,q,2.05),col=(.42,.06,.5),bev=.02);W.quad('signE',(-q+.03,-q-.003,1.75),(2*q-.06,0,0),(0,0,.27),uv=U('claw'),e=(2.2,0))
    for sx in(-1,1):
        for sy in(-1,1): W.box('metal',(sx*q-.025*(sx+1),sy*q-.025*(sy+1),.8),(sx*q-.025*(sx-1),sy*q-.025*(sy-1),1.72),col=(.7,.7,.72))
    W.box('emit',(-q+.06,-q+.06,1.70),(q-.06,q-.06,1.715),col=(1,.55,.85),faces='D',e=(3.2,0));W.quad('paint',(-q,-q,.81),(2*q,0,0),(0,2*q,0),col=(.75,.7,.8));W.quad('paint',(-q+.02,q-.02,.8),(2*q-.04,0,0),(0,0,.92),col=(.45,.3,.55))
    glass('win',(-q+.05,-q,.82),(2*q-.1,0,0),(0,0,.88));glass('win',(q,-q+.05,.82),(0,2*q-.1,0),(0,0,.88));glass('win',(-q,q-.05,.82),(0,-2*q+.1,0),(0,0,.88))
    def plush(p,c,s=1,rz=0,rx=0,eyes=True):
        t=T();t.ball('fab',(0,0,.07),.075,c,10,6,(1,.85,1));t.ball('fab',(0,-.01,.175),.06,c,10,6)
        for a in(-1,1):
            t.ball('fab',(a*.045,0,.225),.024,c,8,4);t.ball('fab',(a*.075,-.03,.09),.028,c,8,4);t.ball('fab',(a*.045,-.06,.02),.032,c,8,4)
            if eyes: t.ball('gloss',(a*.022,-.066,.185),.0085,(.01,.01,.01),6,4)
        t.ball('fab',(0,-.06,.16),.022,(.85,.78,.68),8,4);W.add(t.done(),p,rz,rx,0,s)
    for i in range(24): plush((R.uniform(-.34,.34),R.uniform(-.28,.36),.81+R.uniform(0,.12)),R.choice([(.5,.3,.16),(.85,.75,.6),(.9,.4,.6),(.3,.5,.85),(.95,.85,.3),(.4,.7,.4)]),R.uniform(.9,1.15),R.uniform(-1,1),R.uniform(-1.2,1.2))
    plush((.0,-.40,.81),(.055,.05,.055),1.25,0,0,False)   # o que olha pra fora
    for a in(-1,1): W.push((0,-.40,.81));W.ball('emit',(a*.0275,-.0915,.236),.0085,(1,.95,.85),6,4);W.pop()
    W.tube('metal',[(.05,0,1.7),(.05,0,1.42)],.008,6,(.8,.8,.8))
    for a in range(3): an=a*2.09;W.tube('metal',[(.05,0,1.42),(.05+.08*math.cos(an),.08*math.sin(an),1.36),(.05+.05*math.cos(an),.05*math.sin(an),1.27)],.007,5,(.8,.8,.8))
    W.box('paint',(-.3,-q-.1,.74),(.3,-q,.8),col=(.08,.08,.08),bev=.01);W.push((-.15,-q-.05,.8));W.lathe('metal',[(.008,0),(.008,.07)],8,(.7,.7,.7));W.ball('gloss',(0,0,.085),.022,(.7,.05,.05),10,6);W.pop();W.cyl('emit',(.12,-q-.05,.8),.022,.014,seg=12,col=(1,.1,.1),e=(3,0));W.box('paint',(-.12,-q-.004,.2),(.16,-q,.5),col=(.03,.03,.03));W.pop();solid(11.9,10.7,13,11.7);light('area',(12.4,11.2,F+1.66),(0,0,-1),(.7,.7),6.5,(1,.45,.8));light('area',(11.85,11.2,F+1.25),(-1,0,0),(.8,.8),7,(1,.4,.8))
    W.push((12.55,13.0,F),rz=-PI/2);W.pop();put('plastic_monobloc_chair_01',(12.45,13.3,F),rz=-PI/2-.3);solid(12.15,13.0,12.85,13.6)
    # quadro de avisos entre porta e banheiro
    W.push((8.75,14.99,F));W.box('lam',(-.95,-.03,.95),(.95,0,2.15),col=(.46,.33,.22),faces='FLRTD',L=0,div=.4)
    for n,x,z,w,h,a in(('miss0',-.62,1.45,.42,.56,.03),('miss1',-.13,1.43,.42,.56,-.04),('miss2',.36,1.46,.42,.56,.02),('p_hire',.68,1.0,.33,.44,-.05),('p_lotto',-.75,1.0,.3,.4,.0),('note',.1,1.0,.26,.34,.06),('tally',-.35,1.03,.36,.27,-.03)): W.push((x,-.034-abs(a)*.03,z),ry=a);W.quad('signs',(-w/2,0,0),(w,0,0),(0,0,h),uv=U(n));W.pop()
    W.pop()
    W.push((8.75,14.99,F));W.box('paint',(-.5,-.3,2.36),(.5,-.24,2.41),col=(.12,.12,.12),bev=.008);W.box('emit',(-.46,-.29,2.353),(.46,-.25,2.36),col=(1,.86,.62),faces='D',e=(5,0));W.tube('paint',[(-.3,-.25,2.385),(-.3,0,2.385)],.01);W.tube('paint',[(.3,-.25,2.385),(.3,0,2.385)],.01);W.pop();light('area',(8.75,14.70,F+2.33),(0,.42,-1),(.9,.06),6.5,(1,.82,.55))
    # aviso piso molhado, esfregao, balde
    put('WetFloorSign_01',(-.75,12.4,F),rz=.5);solid(-.95,12.2,-.55,12.6);put('WetFloorSign_01',(1.2,2.2,F),rz=-.6) if 0 else None
    W.push((-1.0,13.35,F),rz=.4);YB=(.85,.62,.05);W.box('gloss',(-.2,-.28,.07),(.2,.28,.1),col=YB);
    for f in((-.2,-.28,.2,-.265),(-.2,.265,.2,.28),(-.2,-.28,-.185,.28),(.185,-.28,.2,.28)): W.box('gloss',(f[0],f[1],.07),(f[2],f[3],.4),col=YB)
    W.quad('gloss',(-.18,-.26,.3),(.36,0,0),(0,.52,0),col=(.10,.085,.06));W.box('gloss',(-.17,.02,.38),(.17,.24,.55),col=YB,bev=.02)
    for a in(-1,1):
        for b in(-1,1): W.cyl('paint',(a*.16-.012,b*.23,.03),.03,.024,'x',10,(.05,.05,.05))
    W.tube('paint',[(0,-.1,.32),(.28,-.34,1.45)],.013,8,(.60,.45,.25));W.pop();solid(-1.3,13.0,-.7,13.7)
    # cestinhas, caixas de leite vazias, baldes (goteira)
    put('plastic_crate_01',(-11.9,12.9,F),rz=.3);put('plastic_crate_01',(-11.95,12.85,F+.26),rz=.1);put('plastic_crate_03',(-12.4,13.6,F),rz=1.2);put('cardboard_box_01',(-12.3,14.3,F),rz=.4,sc=1.2);solid(-12.9,12.5,-11.6,14.6)
    W.push((-8.2,11.75,F));W.lathe('paint',[(.13,0),(.16,.28)],16,(.32,.34,.36),cap=False);W.lathe('paint',[(.155,.28),(.13,.02),(1e-4,.02)],16,(.2,.2,.21),cap=False);W.lathe('gloss',[(.145,.2),(1e-4,.2)],16,(.05,.05,.04),cap=False);W.pop()
    # portas dos fundos
    def hdoor(nm,o,axis,w,h,face,mat='metalg',col=(.42,.44,.42),r=1.7,sign=None,locked=False,swing=1.5,kick=True):
        """o: canto da dobradica no chao; axis: 'x+' 'y+' ... direcao da folha"""
        W.grp='dyn:'+nm;D={'x+':0,'y+':PI/2,'x-':PI,'y-':-PI/2}[axis];W.push(o,rz=D);W.box(mat,(.03,-.022,.012),(w-.03,.022,h-.03),col=col,bev=.004)
        for s in(-1,1): 
            W.box('metal',(w-.13,s*.022 if s>0 else -.07,.98),(w-.06,.07 if s>0 else -.022,1.02),col=(.6,.58,.5),bev=.006)
            if kick: W.box('metal',(.08,-.026 if s<0 else .022,.06),(w-.08,-.022 if s<0 else .026,.3),col=(.45,.45,.44))
        if sign:
            for s in sign[1]: 
                sw,sh,sz=sign[2:];
                if s<0: W.quad('signs',(w/2-sw/2,-.027,sz),(sw,0,0),(0,0,sh),uv=U(sign[0]))
                else: W.quad('signs',(w/2+sw/2,.027,sz),(-sw,0,0),(0,0,sh),uv=U(sign[0]))
        W.pop();e=np.array(o,float)+rotz(D)@np.array([w,0,0]);bx=[min(o[0],e[0])-.05,min(o[1],e[1])-.05,max(o[0],e[0])+.05,max(o[1],e[1])+.05]
        DOORS.append(dict(n=nm,t='lock' if locked else 'swing',p=list(map(float,o)),c=[(bx[0]+bx[2])/2,(bx[1]+bx[3])/2],r=r,a=swing,box=bx));W.grp='Salao: avulsos'
    hdoor('func',(3.75,15.05,F),'x+',.9,2.1,1,sign=('employees',(-1,),.6,.22,1.45),swing=1.5)
    hdoor('men',(6.25,15.05,F),'x+',.8,2.06,1,mat='lam',col=(.55,.4,.3),sign=('men',(-1,),.26,.26,1.45),swing=1.5,kick=False);hdoor('women',(10.45,15.05,F),'x+',.8,2.06,1,mat='lam',col=(.55,.4,.3),sign=('women',(-1,),.26,.26,1.45),locked=True,kick=False)
    W.push((10.85,15.02,F+1.0),ry=.07);W.quad('signs',(-.2,-.006,0),(.4,0,0),(0,0,.27),uv=U('ooo'));W.pop()
    hdoor('camara',(3.15,17.55,F),'y+',1.0,2.1,1,mat='metal',col=(.62,.64,.65),sign=('cooler_only',(-1,),.62,.23,1.5),swing=1.5,kick=False);hdoor('estoque',(3.15,21.25,F),'y+',.9,2.06,1,swing=1.5);hdoor('escr',(5.3,20.35,F),'y+',.8,2.06,1,mat='lam',col=(.45,.3,.2),swing=-1.5,kick=False);hdoor('quadro',(-11.35,20.05,F),'x+',.9,2.06,1,sign=('hv',(-1,),.4,.27,1.45),col=(.40,.36,.30),swing=1.45);hdoor('saida',(3.75,23.25,F),'x+',.9,2.1,1,col=(.36,.10,.08),swing=1.5,r=1.5)
    # ---------- luz do salao ----------
    W.grp='Luminarias'
    def troffer(x,y,st,long='y',P=62,c=(.88,1,.84),z=ZC,sz=(.6,1.2)):
        a,b=(sz[0]/2,sz[1]/2) if long=='y' else (sz[1]/2,sz[0]/2);W.box('paint',(x-a,y-b,z-.02),(x+a,y+b,z),col=(.75,.75,.72),faces='FBLRD');e={'on':(3.4,0),'fl':(3.4,1),'off':(.0,0),'dim':(.9,0)}[st]
        W.quad('emit',(x-a+.03,y+b-.03,z-.022),(2*a-.06,0,0),(0,-2*b+.06,0),col=c if st!='off' else (.34,.35,.32),e=e)
        for k in(-1,1):
            if long=='y': W.box('metal',(x+k*a*.33-.006,y-b+.03,z-.032),(x+k*a*.33+.006,y+b-.03,z-.02),col=(.6,.6,.58))
            else: W.box('metal',(x-a+.03,y+k*b*.33-.006,z-.032),(x+a-.03,y+k*b*.33+.006,z-.02),col=(.6,.6,.58))
        if st!='off': light('area',(x,y,z-.06),(0,0,-1),(2*a-.1,2*b-.1),P*(.25 if st=='dim' else 1),c,1 if st=='fl' else 0)
    st={(-11.4,2):'off',(-8.8,2):'dim',(-6.1,2):'on',(-3.5,2):'off',(-.9,2):'dim',(2,2):'on',
        (-11.4,7.3):'off',(-8.8,7.3):'on',(-6.1,7.3):'off',(-3.5,7.3):'off',(-.9,7.3):'on',(2.6,7.3):'dim',
        (-11.4,12.9):'dim',(-8.8,12.9):'off',(-6.1,12.9):'fl',(-3.5,12.9):'off',(-.9,12.9):'on',(3.6,12.9):'off'}
    for (x,y),s in st.items(): troffer(x,y,s)
    for x,y,s in((8.6,4.4,'on'),(11,4.4,'off'),(8.6,9.6,'dim'),(11,12.6,'off')): troffer(x,y,s,c=(1,.93,.74),P=50)
    # exit, cameras, dutos, sprinklers
    W.push((4.2,14.985,F+2.35));W.box('paint',(-.2,-.05,0),(.2,0,.22),col=(.8,.8,.76),bev=.008);W.quad('signE',(-.18,-.053,.015),(.36,0,0),(0,0,.19),uv=U('exit'),e=(3.2,0));W.pop();light('area',(4.2,14.85,F+2.45),(0,-1,-.3),(.34,.18),2.6,(1,.1,.06))
    for x,y in((-9.6,4.6),(-2.2,9.4),(6.2,11.6),(9.6,2.0)): W.quad('signs',(x-.3,y+.3,ZC-.006),(.6,0,0),(0,-.6,0),uv=U('vent'))
    for x,y,rz in((-12.6,.5,.75*PI+PI),(12.6,14.6,-PI/4),(5.6,.6,PI)): put('security_camera_01',(x,y,ZC-.32),rz=rz,sc=.8,skip=('glass',)) if rz!=PI else None
    for x,y in((6.0,6.0),(-6.1,3.0)): W.push((x,y,ZC),rx=PI);W.lathe('paint',[(.11,0),(.11,.03)],14,(.75,.75,.72));W.lathe('gloss',[(.09,.03),(.08,.07),(.045,.1),(1e-4,.11)],14,(.02,.02,.025),cap=False);W.pop()
    put('fire_alarm',(5.45,14.99,F+1.5),rz=0,sc=1.1)
    CAMS+= [dict(p=[-12.5,.6,ZC-.25],t=[-3,9,F+.6]),dict(p=[6.0,6.0,ZC-.2],t=[9.5,3.6,F+.8]),dict(p=[5.1,15.6,H2-.15],t=[4.0,22.5,F+.6]),dict(p=[-12.2,-.8,4.2],t=[1.5,-13,.5])]
    # manchas em paredes/chao do salao
    def wd(n,p,rz,w,h,col=(1,1,1),a=0): 
        o=W.grp;W.grp='Decalques';W.push(p,rz=rz);W.push((0,0,0),ry=a);W.quad('decal',(-w/2,-.006,0),(w,0,0),(0,0,h),uv=W.uvr('decal',n),col=col);W.pop();W.pop();W.grp=o
    wd('drip0',(-12.99,1.5,F+1.4),PI/2,1.6,1.9);wd('drip1',(-12.99,13.3,F+1.3),PI/2,2.0,2.0);wd('face',(-12.985,12.7,F+1.35),PI/2,.7,.93);wd('damp',(12.99,12.4,F+1.9),-PI/2,2.2,1.4);wd('mold',(12.99,14.3,F+2.2),-PI/2,1.4,1.2);wd('drip0',(9.6,14.99,F+2.1),0,1.8,1.2);wd('mold',(5.5,14.99,F+2.3),0,1.2,1.0);wd('hand1',(5.75,14.985,F+1.05),0,.2,.27,a=.2);wd('stain0',(3.35,.105,F+.3),PI,.01,.01)
    for n,x,y,s in(('stain0',-6.3,9.1,1.6),('stain1',-.6,12.7,2.2),('stain0',4.4,6.5,1.4),('stain1',-9,12.8,1.8),('stain0',9.5,5.0,1.5),('stain1',2.1,3.4,2.6),('damp',-8.2,11.7,1.6),('stain0',-11.4,8.7,1.4),('stain1',8.6,12.2,2.4)): dec(n,x,y,s,s*.85,a=R.uniform(0,6),z=F+.004+R.random()*.002)
    for i in range(7): dec('hand1',4.2+(.11 if i%2 else -.11),14.2-i*.62,.13,.3,a=PI,z=F+.007,col=(.7,.7,.7)) if 0 else None
    # ================= FUNDOS =================
    W.grp='Corredor'
    def tube_light(x,y,z,s,long='y',P=26,c=(.9,1,.86),L=1.2):
        a,b=(.07,L/2) if long=='y' else (L/2,.07);W.box('paint',(x-a,y-b,z-.05),(x+a,y+b,z),col=(.7,.7,.68),bev=.008);e={'on':(5,0),'fl':(5,1),'off':(0,0)}[s];W.cyl('emit',(x,y-L/2+.04,z-.075) if long=='y' else (x-L/2+.04,y,z-.075),.018,L-.08,'y' if long=='y' else 'x',10,c if s!='off' else (.4,.4,.38),e=e)
        if s!='off': light('area',(x,y,z-.11),(0,0,-1),(2*a if long=='y' else L-.1,L-.1 if long=='y' else 2*b),P,c,1 if s=='fl' else 0)
    tube_light(4.2,16.6,H2,'on',P=30,c=(1,.86,.6));tube_light(4.2,21.4,H2,'off')
    put('hand_truck',(3.45,16.4,F),rz=PI/2);put('cardboard_box_01',(5.0,15.75,F),rz=.1,sc=1.25);put('cardboard_box_01',(5.0,15.72,F+.42),rz=-.2,sc=1.1);put('plastic_broom',(5.1,17.4,F),rz=-PI/2);put('dustpan',(5.05,17.9,F),rz=-1.2)
    solid(4.7,15.4,5.3,16.1);solid(3.2,16.1,3.55,16.75)
    W.push((5.24,18.6,F),rz=-PI/2);W.quad('signs',(-.32,-.004,1.1),(.64,0,0),(0,0,.88),uv=U('rules'));W.quad('signs',(.55,-.004,1.45),(.3,0,0),(0,0,.4),uv=U('cal'));W.pop()
    W.box('metalg',(3.3,16.0,H2-.42),(3.62,23.1,H2-.12),col=(.6,.6,.6),faces='FBLRD',div=.6) if 0 else None
    for y in range(15,23): W.cyl('metal',(5.0,y+.2,H2-.12),.03,1.0,'y',8,(.42,.40,.38),cap=False)
    W.cyl('metal',(4.85,15.2,H2-.14),.018,8.0,'y',8,(.5,.3,.2),cap=False);wd('drip1',(5.24,22.3,F+1.2),-PI/2,1.4,1.4);wd('mold',(3.21,20.0,F+1.7),PI/2,1.4,1.2);wd('scratch',(4.2,23.19,F+1.0),0,.01,.01);wd('hand1',(4.05,23.215,F+1.15),0,.2,.27)
    put('fire_alarm',(5.24,19.85,F+1.45),rz=-PI/2);dec('stain1',4.2,20.4,1.6,2.6,z=F+.004);dec('stain0',4.0,17.2,1.2,1.2,z=F+.004)
    # camara fria
    W.grp='Camara fria'
    tube_light(-1.5,17.9,H2,'on','x',P=26,c=(.62,.82,1),L=1.5);tube_light(-7.0,17.9,H2,'off','x',L=1.5);tube_light(-11,17.9,H2,'fl','x',P=17,c=(.6,.8,1),L=1.2)
    for x in range(-12,4,1): W.box('metal',(x-.012,19.985,F),(x+.012,20.0,H2),col=(.55,.57,.58))
    W.push((-4.2,18.0,H2));W.box('paint',(-1.1,-.4,-.48),(1.1,.4,-.04),col=(.72,.74,.75),bev=.01)
    for i in range(3): W.push((-.7+i*.7,-.41,-.26),rx=PI/2);W.lathe('paint',[(.17,0),(.17,.02)],18,(.05,.05,.05));W.lathe('metal',[(.18,0),(.18,.03),(.165,.03)],18,(.6,.6,.6),cap=False);W.pop();[W.push((-.7+i*.7,-.425,-.26),ry=a*.785) or W.box('metal',(-.165,-.004,-.004),(.165,.0,.004),col=(.6,.6,.6)) or W.pop() for a in range(4)]
    W.pop()
    def cases(x,y,n,k,rz=0):
        for i in range(n): twelve(k,(x+R.uniform(-.015,.015),y+R.uniform(-.015,.015),F+.02+i*.131),rz+R.uniform(-.05,.05))
    for i in range(6):
        for j in range(2): cases(-.3-i*.45,19.72-j*.3,R.randint(3,10),R.choice(['can0','can3','can5']))
    solid(-2.8,19.2,.1,20)
    for x,y,n in((-9.0,19.7,3),(-8.5,19.65,2),(-8.75,19.3,1)): [put('plastic_crate_01',(x,y,F+i*.262),rz=R.uniform(-.1,.1)) for i in range(n)]
    solid(-9.2,19.1,-8.3,20);put('worn_metal_rack',(-6.2,19.6,F));solid(-6.7,19.3,-5.7,20)
    for z,k in((.28,'milk'),(.8,'milk'),(1.32,'bot2')): W.push((-6.6,19.42,F+z));row(.8,0,[k],.5,2);W.pop()
    put('plastic_monobloc_chair_01',(-3.0,16.9,F),rz=0);solid(-3.3,16.6,-2.7,17.2);SPOT['cadeira']=[-3,16.9,F+.8]
    for i in range(7): W.box('strip',(3.06,17.56+i*.142,F+.1),(3.062,17.56+i*.142+.16,F+2.12),col=(.75,.80,.78),faces='LR')
    dec('stain1',-3.0,17.4,2.6,1.6,z=F+.004);dec('stain0',-9.5,17.8,2.2,2.0,z=F+.0045);wd('scratch',(-10.0,19.985,F+1.1),0,.01,.01);wd('scratch',(-5.0,19.99,F+1.0),0,.9,.34);wd('hand1',(1.6,19.99,F+1.2),0,.2,.28);wd('mold',(-12.99,18.4,F+1.4),PI/2,1.6,1.4)
    # sala do quadro de luz
    W.grp='Quadro de luz'
    put('power_box_01',(-10.9,23.14,F+1.45),sc=1.5);SPOT['quadro']=[-10.9,23.1,F+1.45]
    for dx in(-.18,0,.18): W.tube('metal',[(-10.9+dx,23.12,F+1.8),(-10.9+dx,23.12,H2)],.022,8,(.45,.45,.45))
    for z in(2.2,2.35): W.tube('metal',[(-12.98,23.05,F+z),(-8.06,23.05,F+z)],.028,8,(.40,.30,.24))
    put('utility_box_02',(-12.4,22.8,F));solid(-12.9,22.5,-11.9,23.2);W.quad('signs',(-10.1,23.19,F+1.4),(.4,0,0),(0,0,.27),uv=U('hv'))
    W.push((-9.4,21.6,H2));W.tube('paint',[(0,0,0),(0,0,-.45)],.006,5,(.05,.05,.05));W.ball('emit',(0,0,-.5),.035,(1,.45,.18),10,6);W.pop();light('point',(-9.4,21.6,H2-.55),(0,0,-1),(.04,.04),13,(1,.42,.16))
    EM.append(('bulb',[-9.4,21.6,H2-.5]))
    put('propane_tank',(-8.5,22.7,F));put('metal_trash_can',(-8.6,20.6,F),parts=['metal_trash_can_rust'],off=(.5,0,0));put('ladder_sectioned_01',(-12.85,21.3,F),rz=PI/2,parts=['ladder_section_01'],rx=-.12);solid(-8.9,20.2,-8.1,23);wd('drip0',(-9.2,23.19,F+1.0),0,1.3,1.6);wd('scratch',(-12.99,20.9,F+1.1),PI/2,.01,.01);dec('oil',-10.6,21.8,1.6,1.6,z=F+.004)
    # estoque
    W.grp='Estoque'
    tube_light(-2.4,21.6,H2,'on','x',P=22,c=(1,.80,.5))
    for x in(-6.9,-5.9,-4.9,-3.9): put('worn_metal_rack',(x,22.85,F));
    solid(-7.4,22.5,-3.4,23.2)
    for x in(-6.9,-5.9,-4.9,-3.9):
        for z in(.27,.8,1.32,1.85):
            if R.random()<.7: put('cardboard_box_01',(x+R.uniform(-.18,.1),22.85,F+z),rz=R.uniform(-.2,.2),sc=.95)
            if R.random()<.4: W.push((x+.05,22.65,F+z));row(.35,0,['coffee','oil','box6','towel'],.9,1);W.pop()
    for x,y,n in((-1.6,22.8,3),(-1.0,22.85,4),(-.4,22.75,2),(.4,22.85,3)): [put('cardboard_box_01',(x,y,F+i*.42),rz=R.uniform(-.15,.15),sc=1.25) for i in range(n)]
    solid(-1.95,22.4,.8,23.2);put('industrial_storage_cart',(1.4,20.75,F),rz=.1,sc=.7);solid(.8,20.4,2.0,21.1);put('street_rat',(-3.05,22.3,F),rz=2.4,sc=2.0);put('multi_cleaner_5_litre',(1.2,20.7,F+.97),rz=.4);put('metal_trash_can',(2.6,22.8,F),parts=['metal_trash_can','metal_trash_can_handle'],skip=('rust','lid'),off=(-.5,0,0));solid(2.3,22.5,2.95,23.1);dec('stain0',-2,21.6,2.4,2,z=F+.004)
    # banheiro
    W.grp='Banheiro'
    tube_light(7.3,17.0,H2,'fl','x',P=20,c=(.82,1,.76),L=1.2);WC=(.84,.84,.80)
    W.push((8.95,17.95,F),rz=-PI/2);W.box('gloss',(-.2,-.0,.40),(.2,.2,.80),col=WC,bev=.02);W.push((0,-.25,0));W.lathe('gloss',[(.11,0),(.10,.15),(.17,.33),(.19,.38),(.185,.40),(.13,.40),(.10,.3),(1e-4,.26)],16,WC,cap=False);W.pop();W.pop()
    for y in(16.95,): W.box('paint',(7.75,y,F+.2),(9.15,y+.03,F+1.9),col=(.30,.36,.33),bev=.004,div=0)
    W.box('paint',(7.75,18.15,F+.2),(7.78,19.05,F+1.9),col=(.30,.36,.33));W.push((7.75,16.98,F),rz=-.55+PI/2+.9);W.box('paint',(0,-.015,.2),(.8,.015,1.9),col=(.30,.36,.33),bev=.004);W.pop();solid(7.75,16.92,9.15,17.0);solid(8.3,17.5,9.2,18.4)
    W.push((5.36,17.4,F),rz=PI/2);W.box('gloss',(-.7,-.48,.76),(.7,-.0,.84),col=WC,bev=.02)
    for x in(-.35,.35): W.push((x,-.25,.845));W.lathe('paint',[(.17,0),(.12,.001)],18,(.55,.55,.5),cap=False);W.lathe('paint',[(.12,.0015),(1e-4,.0015)],18,(.12,.11,.09),cap=False);W.pop();W.tube('metal',[(x,-.07,.84),(x,-.07,.98),(x,-.18,.97)],.012,8,(.7,.7,.7))
    W.box('metal',(-.72,-.02,1.1),(.72,-.0,2.0),col=(.35,.35,.34),bev=.005);W.pop();solid(5.3,16.65,5.9,18.15);GL.append(dict(k='mirror',o=[5.386,16.71,F+1.12],u=[0,1.38,0],v=[0,0,.86]))
    W.push((5.386+.006,17.0,F+1.3),rz=PI/2);W.pop();o=W.grp;W.grp='Decalques';W.push((5.39,17.55,F+1.25),rz=PI/2);W.quad('decal',(-.1,-.004,0),(.2,0,0),(0,0,.28),uv=W.uvr('decal','hand0'));W.pop();W.grp=o
    W.push((5.9,19.04,F));W.box('paint',(-.14,-.1,1.1),(.14,0,1.45),col=(.65,.65,.62),bev=.008);W.pop();W.push((6.7,19.02,F));W.lathe('gloss',[(1e-4,.35),(.15,.42),(.17,.6),(.14,1.0),(1e-4,1.02)],14,WC,cap=False);W.pop();solid(6.45,18.75,6.95,19.1)
    wd('drip0',(8.3,19.04,F+1.0),0,1.4,1.6);dec('stain1',7.2,17.2,2.4,1.8,z=F+.004);wd('mold',(6.0,19.04,F+1.8),0,1.3,.95);dec('stain0',8.4,17.8,1.2,1.2,z=F+.0045)
    # escritorio do patrao
    W.grp='Escritorio'
    put('metal_office_desk',(9.6,22.6,F),rz=0);solid(8.6,22.1,10.6,23.2);dt=F+.785
    put('modern_arm_chair_01',(9.55,21.35,F),rz=PI*.95);solid(9.15,20.95,9.95,21.75)
    for i,(x,z) in enumerate(((9.15,0),(9.6,0),(9.15,.415),(9.6,.415))):
        put('television_02',(x,22.78,dt+z),sc=1.0);W.quad('cctv%d'%i,(x-.185,22.655,dt+z+.12),(.29,0,0),(0,0,.245),uv=(0,0,1,1),e=(1,0))
    light('area',(9.35,22.5,dt+.5),(0,-1,-.15),(.8,.7),20,(.55,.8,.9))
    put('desk_lamp_arm_01',(10.35,22.75,dt+.08),rz=-.5,sc=.75);light('spot',(10.27,22.5,dt+.52),(-.12,-.05,-1),(.06,.06),70,(1,.68,.32),0,130);EM.append(('bulb',[10.27,22.5,dt+.5]))
    W.push((9.95,22.33,dt+.008),rz=.2);W.quad('signs',(-.13,-.17,0),(.26,0,0),(0,.34,0),uv=U('note'));W.pop();W.push((10.3,22.32,dt+.006),rz=-.1);W.quad('signs',(-.15,-.11,0),(.3,0,0),(0,.23,0),uv=U('tally'));W.pop();SPOT['bilhete']=[9.95,22.33,dt]
    put('office_notepads',(8.95,22.35,dt),parts=['office_notepads_yellow_pad'],off=(-.15,-.17,0));W.add(PR['news'][0],(12.1,20.0,F+.0),.4)
    put('worn_metal_rack',(12.6,20.6,F),rz=-PI/2);solid(12.2,20.1,13,21.1)
    for z in(.27,.8,1.32,1.85): 
        put('cardboard_box_01',(12.6,20.45+R.uniform(0,.3),F+z),rz=R.uniform(1.3,1.8),sc=.85)
    W.push((6.0,22.85,F));W.box('metalg',(-.35,-.32,0),(.35,.32,.8),col=(.22,.23,.24),bev=.02);W.push((.1,-.325,.45),rx=PI/2);W.lathe('metal',[(.07,0),(.07,.02),(.03,.035)],16,(.6,.6,.6));W.pop();W.box('metal',(-.2,-.35,.4),(-.17,-.32,.55),col=(.6,.6,.6),bev=.005);W.pop();solid(5.6,22.5,6.4,23.2)
    W.push((7.4,23.19,F));W.quad('signs',(-.9,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss0'));W.quad('signs',(-.4,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss1'));W.quad('signs',(.1,-.004,1.1),(.42,0,0),(0,0,.56),uv=U('miss2'));W.quad('paint',(.62,-.003,1.1),(.42,0,0),(0,0,.56),col=(.86,.83,.74));W.pop()
    put('plastic_crate_03',(6.9,19.6,F),rz=.2);put('metal_trash_can',(11.2,22.8,F),parts=['metal_trash_can_rust'],skip=('lid',),off=(.5,0,0));solid(10.9,22.5,11.5,23.1);dec('stain1',8.0,20.8,2.2,1.6,z=F+.004);wd('damp',(12.99,22.4,F+1.5),-PI/2,1.6,1.2)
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
        W.box('conc',(x-2.2,y-.55,0),(x+2.2,y+.55,F),col=(.78,.76,.70),faces='FBLRT',L=26,g='E');W.box('paint',(x-2.21,y-.56,.0),(x+2.21,y+.56,.09),col=(.72,.55,.08),faces='FBLR',div=.6)
        # pilar
        W.box('paint',(x+1.05,y-.2,F),(x+1.45,y+.2,CZ),col=(.76,.74,.68),faces='FBLR',L=26,g='E');W.box('paint',(x+1.04,y-.21,F+1.0),(x+1.46,y+.21,F+1.25),col=(.45,.06,.05),faces='FBLR');W.box('paint',(x+1.0,y-.25,F),(x+1.5,y+.25,F+.35),col=(.72,.55,.08),faces='FBLRT',bev=.01);solid(x+1.03,y-.22,x+1.47,y+.22)
        W.quad('signs',(x+1.07,y-.213,F+1.45),(.36,0,0),(0,0,.24),uv=U('nosmoke'))
        # bomba
        px=x-.35;bad=i in(1,3)
        W.box('gloss',(px-.46,y-.3,F),(px+.46,y+.3,F+.55),col=(.16,.16,.17),bev=.02);W.box('gloss',(px-.46,y-.27,F+.55),(px+.46,y+.27,F+1.75),col=(.72,.70,.64),bev=.02);W.box('gloss',(px-.5,y-.31,F+1.75),(px+.5,y+.31,F+2.02),col=(.55,.06,.05),bev=.02)
        for s in(-1,1):
            nm='pump_x' if (bad and s<0) else 'pump'
            if s<0: W.quad('signs',(px-.31,y-.274,F+.6),(.62,0,0),(0,0,1.14),uv=U(nm),div=(2,3))
            else: W.quad('signs',(px+.31,y+.274,F+.6),(-.62,0,0),(0,0,1.14),uv=U('pump'),div=(2,3))
            if not bad: W.quad('signE',(px-s*-.24*1 if s<0 else px+.24,y+s*.277,F+1.255),(.48 if s<0 else -.48,0,0),(0,0,.28),uv=U('pump',(.09,.175,.91,.433)),e=(1.1,0)) if s<0 else W.quad('signE',(px+.24,y+.277,F+1.255),(-.48,0,0),(0,0,.28),uv=U('pump',(.09,.175,.91,.433)),e=(1.1,0))
            hx=px+s*.44
            W.box('paint',(px-.44 if s<0 else px+.34,y+s*.3-.04,F+.95),(px-.34 if s<0 else px+.44,y+s*.3+.04,F+1.2),col=(.05,.05,.05),bev=.01)
            nx=px-.39 if s<0 else px+.39;fell=(i==4 and s<0)
            if not fell:
                W.push((nx,y+s*.36,F+1.12));W.box('gloss',(-.022,-.03,-.1),(.022,.03,.1),col=(.1,.3,.12) if i==5 else (.06,.06,.06),bev=.01);W.tube('metal',[(0,0,.08),(0,s*.05,.14),(0,s*.02,.24)],.011,6,(.7,.7,.7));W.pop();W.tube('rub',[(nx,y+s*.36,F+1.02),(nx+.02,y+s*.45,F+.5),(nx+s*.05,y+s*.5,F+.2),(nx+s*.12,y+s*.44,F+.35),(nx+s*.10,y+s*.33,F+1.7)],.014,7,(.03,.03,.03))
            else:
                W.tube('rub',[(nx+.1,y-.33,F+1.7),(nx,y-.5,F+.6),(nx-.1,y-.75,.05),(nx+.3,y-1.2,.03),(nx+.05,y-1.7,.03),(nx-.5,y-1.6,.03)],.014,7,(.03,.03,.03));W.push((nx-.6,y-1.58,.04),rz=.2,ry=PI/2);W.box('gloss',(-.022,-.03,-.1),(.022,.03,.1),col=(.06,.06,.06),bev=.01);W.tube('metal',[(0,0,-.08),(0,.05,-.14),(0,.02,-.24)],.011,6,(.7,.7,.7));W.pop()
        solid(px-.5,y-.32,px+.5,y+.32)
        W.push((x-1.6,y,F));W.box('gloss',(-.18,-.18,0),(.18,.18,.8),col=(.2,.22,.2),bev=.02);W.box('paint',(-.15,-.185,.55),(.15,.185,.7),col=(.02,.02,.02));W.box('gloss',(-.2,-.2,.8),(.2,.2,.86),col=(.14,.15,.14),bev=.02);W.pop();solid(x-1.8,y-.2,x-1.4,y+.2)
        for sx in(-2.0,1.95): W.cyl('gloss',(x+sx,y,F),.06,.9,seg=12,col=(.80,.60,.05));solid(x+sx-.07,y-.07,x+sx+.07,y+.07)
    # luminarias da cobertura
    W.grp='Luz da cobertura'
    cst={(-8,-10):1,(0,-10):0,(8,-10):1,(-8,-14.3):0,(0,-14.3):1,(8,-14.3):2,(-8,-18.7):1,(0,-18.7):0,(8,-18.7):0}
    for (x,y),s in cst.items():
        W.box('paint',(x-.33,y-.33,CZ-.1),(x+.33,y+.33,CZ),col=(.62,.62,.6),bev=.015);W.quad('emit',(x-.27,y+.27,CZ-.103),(.54,0,0),(0,-.54,0),col=(.90,1,.92) if s else (.3,.31,.3),e=((9,1) if s==2 else (9,0)) if s else (0,0))
        if s: light('area',(x,y,CZ-.14),(0,0,-1),(.5,.5),300,(.80,1,.86),1 if s==2 else 0,150)
    # poste do letreiro
    W.grp='Totem'
    TX,TY,TA=-19.5,-22.2,2.2;W.push((TX,TY,0),rz=TA);tx=ty=0
    for s in(-1.05,1.05): W.box('metalg',(tx+s-.12,ty-.12,0),(tx+s+.12,ty+.12,8.3),col=(.45,.44,.42),faces='FBLR',div=1)
    W.box('paint',(tx-1.65,ty-.24,4.4),(tx+1.65,ty+.24,8.6),col=(.12,.10,.10),faces='FBLRTD',bev=.03)
    # placa voltada pra estrada (eixo x) e pro posto
    for rz in(0,PI): W.push((tx,ty,0),rz=rz);W.quad('signE',(-1.5,-.245,4.5),(3.0,0,0),(0,0,4.0),uv=U('pylon'),e=(1.7,0));W.pop()
    for s in(-1,1): nx,ny=-math.sin(TA)*s,math.cos(TA)*s;light('area',(TX+nx*.45,TY+ny*.45,6.5),(nx,ny,-.12),(2.8,3.8),150,(1,.28,.20))
    solid(TX-.95,TY-1.1,TX+.95,TY+1.1);W.box('conc',(tx-1.5,ty-.5,0),(tx+1.5,ty+.5,.25),col=CC,faces='FBLRT');W.pop()
    # poste de rua (sodio)
    W.grp='Postes'
    def lamp(x,y,dx,P=420,c=(1,.52,.16),g=0,on=True):
        W.push((x,y,0));W.lathe('metalg',[(.13,0),(.10,.4),(.075,7.2)],10,(.40,.40,.38));W.tube('metalg',[(0,0,7.1),(dx*.3,0,7.6),(dx*1.6,0,7.85)],.045,8,(.4,.4,.38));W.box('paint',(min(dx*1.4,dx*2.1),-.14,7.78),(max(dx*1.4,dx*2.1),.14,7.92),col=(.25,.25,.24),bev=.03);W.quad('emit',(dx*1.75-.25,.1,7.775),(.5,0,0),(0,-.2,0),col=c if on else (.2,.2,.2),e=(12 if on else 0,g));W.pop();solid(x-.13,y-.13,x+.13,y+.13)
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
    W.push((-10.9,-.12,F));W.box('gloss',(-1.1,-.75,.08),(1.1,-.02,1.75),col=(.78,.80,.80),bev=.03);W.box('gloss',(-1.1,-.75,1.75),(1.1,-.02,2.15),col=(.60,.68,.74),bev=.02);W.quad('signE',(-1.05,-.753,1.78),(2.1,0,0),(0,0,.35),uv=U('ice',(0,.1,1,.9)),e=(1.1,0));W.quad('signs',(-.98,-.753,.6),(.9,0,0),(0,0,.62),uv=U('ice'));W.quad('signs',(.08,-.753,.6),(.9,0,0),(0,0,.62),uv=U('ice'))
    for x in(-.12,.08): W.box('metal',(x,-.79,.8),(x+.04,-.75,1.2),col=(.6,.6,.6),bev=.006)
    W.quad('decal',(-1.0,-.756,.1),(1.2,0,0),(0,0,.8),uv=W.uvr('decal','drip1'));W.pop();solid(-12.0,-.87,-9.8,0);light('area',(-10.9,-1.05,F+1.95),(0,-1,-.4),(2,.3),4.5,(.7,.85,1))
    W.push((-7.6,-.15,F))
    for x in(-.8,0,.8): W.box('metal',(x-.02,-.6,0),(x+.02,-.56,1.6),col=(.45,.45,.44))
    for z in(.05,.8,1.58): W.box('metal',(-.82,-.6,z),(.82,-.02,z+.03),col=(.45,.45,.44))
    for i in range(17): W.box('metal',(-.8+i*.1-.004,-.59,.05),(-.8+i*.1+.004,-.582,1.6),col=(.5,.5,.48))
    for x in(-.6,-.2,.2,.6):
        for z in(.08,.83):
            if R.random()<.75: put('propane_tank',(x,-.3,z),rz=R.uniform(0,6))
    W.pop();solid(-8.5,-.8,-6.7,0)
    W.push((5.555,0,0));put('korean_public_payphone_01',(-5.6,-.24,F+1.02),rz=0);W.box('paint',(-5.95,-.2,F+.9),(-5.2,-.1,F+2.05),col=(.1,.16,.3),bev=.02);W.box('paint',(-5.95,-.62,F+1.98),(-5.2,-.1,F+2.05),col=(.1,.16,.3),bev=.02);W.box('paint',(-5.95,-.55,F+1.0),(-5.91,-.1,F+2.0),col=(.1,.16,.3));W.box('paint',(-5.24,-.55,F+1.0),(-5.2,-.1,F+2.0),col=(.1,.16,.3));W.box('emit',(-5.8,-.45,F+1.972),(-5.35,-.3,F+1.98),col=(.8,.95,1),faces='D',e=(3,0));W.pop();light('area',(-.02,-.38,F+1.95),(0,.1,-1),(.4,.12),3.0,(.8,.95,1));solid(-.42,-.6,.42,0)
    put('metal_trash_can',(4.1,-.55,F),parts=['metal_trash_can_rust'],off=(.5,0,0),skip=('lid',));solid(3.8,-.85,4.4,-.25);put('trashbag',(9.9,-.6,F),rz=.6);put('trashbag',(10.5,-.5,F),rz=2.2,sc=.9);solid(9.6,-.9,10.8,-.1);put('old_tyre',(11.9,-.5,F+.08),rx=PI/2);put('old_tyre',(11.93,-.46,F+.24),rx=PI/2,rz=.3);solid(11.55,-.85,12.25,-.1);put('plastic_crate_03',(7.3,-.4,F),rz=.15)
    # carro coberto
    W.grp='Carro coberto';put('covered_car',(-17.4,-5.2,0),rz=.06,sc=1.12);solid(-18.5,-7.7,-16.3,-2.8)
    # lateral direita: mesa e luz de parede morrendo
    W.grp='Lateral e fundos'
    put('wooden_picnic_table',(18.8,6.5,0),rz=.25);solid(17.7,5.0,19.9,8.0)
    def wl(x,y,rz,z,P,c,g=0):
        put('security_light',(x,y,z),rz=rz,sc=1.0,skip=('glass','bulb'));d=rotz(rz)@np.array([0,-.2,0]);W.push((x+d[0],y+d[1],z-.24));W.lathe('emit',[(1e-4,0),(.09,.02),(.1,.1),(.08,.16)],12,c,cap=False,e=(5,g));W.pop();light('point',(x+d[0]*1.3,y+d[1]*1.3,z-.34),(0,0,-1),(.09,.09),P,c,g)
    wl(13.22,8,PI/2,3.3,60,(1,.60,.24));wl(-13.22,16,-PI/2,3.3,40,(1,.60,.24));wl(5.6,23.42,PI,2.95,60,(1,.58,.22),1);wl(-5.2,23.42,PI,3.2,75,(1,.60,.26))
    for y in(12.5,14.0,18.0): put('exterior_aircon_unit',(13.6,y,.55),rz=PI/2,parts=['exterior_aircon_unit_rusted'],off=(-.5,0,0))
    solid(13.1,11.9,14.1,18.6)
    # cacamba
    W.push((-6.5,26.2,0));GC=(.20,.30,.22);W.box('corr',(-1.3,-.8,.15),(1.3,.8,1.35),col=GC,faces='FBLRD',div=.4);W.box('metalg',(-1.36,-.86,1.3),(1.36,.86,1.4),col=GC,faces='FBLRD');W.quad('paint',(-1.3,-.8,1.0),(2.6,0,0),(0,1.6,0),col=(.03,.03,.03))
    W.push((-.66,.8,1.42),rx=-.9);W.box('metalg',(-.64,-1.6,0),(.64,0,.04),col=(.10,.12,.10),bev=.01);W.pop();W.push((.68,.0,1.42));W.box('metalg',(-.64,-.84,0),(.64,.84,.04),col=(.10,.12,.10),bev=.01);W.pop()
    for a in(-1.1,1.1):
        for b in(-.6,.6): W.cyl('rub',(a-.03,b,.08),.08,.06,'x',10,(.04,.04,.04))
    W.pop();solid(-7.9,25.3,-5.1,27.1)
    for x,y,a in((-4.6,25.6,.3),(-4.2,26.2,1.4),(-8.4,26.0,2.0),(-4.5,26.7,3)): put('trashbag',(x,y,0),rz=a,sc=R.uniform(.95,1.2))
    solid(-5.0,25.2,-3.9,27.0);put('old_tyre',(-9.2,24.95,.3),rz=.2,rx=.15);put('plastic_crate_01',(2.4,24.0,F),rz=.4);put('cardboard_box_01',(7.4,24.1,F),rz=.3,sc=1.3);put('industrial_pastic',(0,0,0)) if 0 else None
    # barreira / fim do lote
    for x,y,rz in((-23.6,2,PI/2),(-23.6,6,PI/2),(23.6,14,PI/2)): W.push((x,y,0),rz=rz);W.box('conc',(-1.4,-.25,0),(1.4,.25,.25),col=CC,faces='FBLRT',div=.5);W.box('conc',(-1.4,-.12,.25),(1.4,.12,.8),col=CC,faces='FBLRT',div=.5);W.pop();solid(x-.3,y-1.4,x+.3,y+1.4)
    # sinalizacao extra: placa de estrada
    W.push((13.5,-24.3,0),rz=.15);W.cyl('metal',(0,0,0),.035,2.6,seg=8,col=(.5,.5,.5));W.quad('signs',(-.45,-.045,1.85),(.9,0,0),(0,0,.6),uv=U('p_hire',(0,.0,1,.42)));W.box('paint',(-.46,-.04,1.84),(.46,-.03,2.46),col=(.3,.3,.3));W.pop();solid(13.4,-24.4,13.6,-24.2)
    # luar
    PLACES=[dict(n='Estrada',p=[-9,-24.2],l=[1.0,1,3.0]),dict(n='Bombas',p=[3.6,-14.4],l=[1.2,0,2.4]),dict(n='Entrada',p=[2,-4.6],l=[1.7,0,2.2]),dict(n='Corredores',p=[-3.5,2.4],l=[-3.6,15,1.4]),dict(n='Caixa',p=[9.0,3.3],l=[2,8,1.3]),dict(n='Regras',p=[11.75,1.75],l=[13,1.75,1.78]),dict(n='Banheiro',p=[7.0,16.0],l=[6.6,19,1.5]),dict(n='Corredor dos fundos',p=[4.2,16.2],l=[4.2,23,1.4]),dict(n='Câmara fria',p=[1.8,18.0],l=[-6,17.4,1.3]),dict(n='Quadro de luz',p=[-10.7,21.2],l=[-10.9,23.2,1.6]),dict(n='Escritório',p=[8.9,20.4],l=[9.6,23,1.1]),dict(n='Fundos',p=[2.0,26.6],l=[-6,25.6,1.2])]
    META=dict(solids=SOL,glass=GL,doors=DOORS,lights=LI,cams=CAMS,spots=SPOT,places=PLACES,em=EM,F=F,ZC=ZC,H2=H2,bounds=[-31,-33,31,31])
    return W,META
if __name__=='__main__':
    import sys,json,time
    t=time.time();atl={k:json.load(open(sys.argv[1]+'/%s.json'%k)) for k in('prod','signs','decal')};atl['signE']=atl['signs'];lib=np.load(sys.argv[2])
    W,M=build(atl,lib);n=sum(len(a) for L in W.tri.values() for a in L)//3
    print('tris',n,'quads',sum(len(q) for q in W.quads.values()),'luzes',len(M['lights']),'solidos',len(M['solids']),time.time()-t)
    from collections import Counter;C=Counter()
    for (g,m),L in W.tri.items(): C[g]+=sum(len(a) for a in L)//3
    print(C.most_common(40))

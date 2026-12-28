s=open('posto_v1.py').read()
def r(a,b,cnt=None):
    global s
    assert a in s,a[:90];s=s.replace(a,b)
def block(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i+1);s=s[:i]+new+s[j:]
r("np.ones((n,3),np.float32),np.zeros((n,2),np.float32)]))","np.ones((n,3),np.float32),np.zeros((n,3),np.float32)]))")
r("    MT={}\n","""    MT={}
    MU=lambda n,sub=(0,0,1,1):W.uvr('mech',n,sub)
    CAR=lambda n:((lambda R2:R2)(random.Random(n)))
""")
# ===================== PRODUTOS =====================
block("    # ---------- produtos ----------","    # ================= TERRENO","""    # ---------- produtos (modelos de alta, usados como copias) ----------
    TP={}
    def T(): t=Build(atl);t.grp='t';return t
    PU=lambda n,sub=(0,0,1,1):W.uvr('prod',n,sub)
    WH=PU('plain',(.4,.4,.6,.6))
    def tbox(n,w,h,d,side=None,r=.0028,mat='prod'):
        t=T();t.bbox(mat,(-w/2,0,0),(w/2,d,h),(.93,.92,.90),r,div=9);u=PU(n);sd=PU(side) if side else PU(n,(.02,.0,.16,1));o=.0004;k=r*.9;bu=lambda a,b:.0022*math.sin(math.pi*a)*math.sin(math.pi*b)
        t.grid(mat,lambda a,b:(-w/2+k+(w-2*k)*a,-o-bu(a,b),k+(h-2*k)*b),3,3,u,flip=False);t.grid(mat,lambda a,b:(w/2-k-(w-2*k)*a,d+o+bu(a,b),k+(h-2*k)*b),2,2,u)
        t.grid(mat,lambda a,b:(w/2+o,k+(d-2*k)*a,k+(h-2*k)*b),1,1,sd);t.grid(mat,lambda a,b:(-w/2-o,d-k-(d-2*k)*a,k+(h-2*k)*b),1,1,sd)
        e=PU(n,(.06,.02,.94,.09));t.quad(mat,(-w/2+k,k,h+o),(w-2*k,0,0),(0,(d-2*k)*.5-.0006,0),uv=e);t.quad(mat,(-w/2+k,d/2+.0006,h+o),(w-2*k,0,0),(0,(d-2*k)*.5-.0006,0),uv=e);return t.done()
    def tbag(n,w=.2,h=.27,d=.085,nu=12,nv=15,seed=0,back=None):
        t=T();u=PU(n);ub=PU(back or n+'b');q=random.Random(seed);ph=[q.uniform(0,6.3) for _ in range(12)];fr=[q.uniform(16,30) for _ in range(4)]
        def env(a,b):
            e=(max(0,1-(2*a-1)**2)**.5)*(max(0,1-abs(2*b-1)**3.2)**.75);return e
        def F(sg):
            def f(a,b):
                e=env(a,b);nb=1-min(1,min(b,1-b)/.30);na=1-min(1,min(a,1-a)/.22)
                wr=.0065*nb*math.sin(a*fr[0]+ph[0]+2*math.sin(b*5+ph[1]))+.0045*nb*math.sin(a*fr[1]*1.7+ph[2])+.0055*na*math.sin(b*fr[2]*.8+ph[3])+.0040*math.sin(a*7+b*9+ph[4])*math.sin(b*8-a*5+ph[5])+.0022*math.sin(a*23+ph[6])*math.sin(b*19+ph[7])
                y=(d/2*e*(1.12-.22*b)+wr*min(1,e*3.2)) if .055<b<.945 else .0012+.0007*math.sin(b*h*2600)
                ww=w*(1-.085*e*(1 if .03<b<.97 else 0));sag=.004*math.sin(a*3.1+ph[8]);return ((a-.5)*ww*sg*-1,d/2+sg*max(.0008,y),b*(h-.012*e*0)+sag*(b if b>.9 else 0)*.8)
            return f
        t.grid('foil',F(-1),nu,nv,u,flip=False);t.grid('foil',F(1),nu,max(8,nv//2),ub,flip=False);return t.done()
    def fixn(t):
        # garante normais pra fora do centro
        for k,L in t.tri.items():
            for A in L:
                c=A[:,:3].mean(0);P=A[:,:3].reshape(-1,3,3);N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);
        return t
    MTL=(.78,.78,.79)
    def tcan(n,r=.0375,h=.112,seg=20,soda=False):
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
    def tbot(n,liq,capc,r=.0345,h=.235,seg=18):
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
    def reg(k,t,w,d): TP[k]=t;PR[k]=(k,w);DOFF[k]=d
    for i in range(8):
        for v in range(3): TP['bag%d_%d'%(i,v)]=tbag('bag%d'%i,seed=i*7+v)
        PR['bag%d'%i]=('bag%d'%i,.196);DOFF['bag%d'%i]=.088
    for i in range(4): reg('box%d'%i,tbox('box%d'%i,.19,.28,.06,'box%ds'%i),.196,.066)
    reg('box4',tbox('box4',.15,.21,.06,'box4s'),.156,.066);reg('box5',tbox('box5',.095,.18,.04,'box5s'),.1,.045);reg('box6',tbox('box6',.2,.27,.09,'box6s'),.208,.1)
    for i in(7,8,9): reg('box%d'%i,tbox('box%d'%i,.2,.115,.14,'box%ds'%i),.206,.15)
    for i in range(6): reg('can%d'%i,tcan('can%d'%i,.033,.122,18,True),.0705,.071)
    for i in range(6,10): reg('can%d'%i,tcan('can%d'%i),.080,.081)
    for i,(l,c) in enumerate([((.085,.030,.012),(.72,.04,.04)),((.16,.52,.20),(.86,.86,.16)),((.66,.78,.84),(.88,.93,1)),((.90,.42,.05),(1,.48,.08)),((.14,.32,.80),(.93,.46,.04)),((.14,.055,.02),(.28,.14,.05))]): reg('bot%d'%i,tbot('lab%d'%i,l,c),.0725,.074)
    reg('beer',tbeer('lab6'),.066,.067);reg('milk',tmilk(),.1,.1);reg('oil',toil(),.118,.07);reg('coffee',tbox('coffee',.12,.19,.08,None,.007),.128,.09);reg('news',tbox('news',.3,.02,.25),.32,.26)
    TP['bread']=tbag('bread',.25,.125,.115,12,9,5,back='bread');PR['bread']=('bread',.25);DOFF['bread']=.12
    for i in range(3): reg('ice%d'%i,tbox('ice%d'%i,.19,.145,.075,None,.003),.2,.08)
    t=T();t.push((0,.062,0),rz=-PI/2-.5*2*PI*0-2.2);t.lathe('paper',[(.030,.002),(.058,0),(.062,.005),(.062,.245),(.058,.25),(.022,.25)],22,uv=PU('towel'),cap=False);t.lathe('prod',[(.022,.25),(.021,.24)],14,(.5,.38,.25),uv=WH,cap=False);t.pop();reg('towel',t.done(),.128,.127)
    CLEAN=[('all_purpose_cleaner',.17),('bleach_bottle',.1),('drain_cleaner',.19),('leather_cleaner_can',.09),('multi_cleaner_bottle',.1),('lubricant_spray',.08)]
    for c,w in CLEAN: reg(c,model(c),w,.09)
    for i in range(6): reg('cig%d'%i,tbox('cig%d'%i,.057,.09,.024,None,.0015),.0605,.03)
    for i in range(6): reg('mag%d'%i,tbox('mag%d'%i,.21,.275,.008,None,.001),.22,.012)
    for k_,(n_,c_) in enumerate((('can0',(.62,.04,.05)),('can3',(.82,.76,.62)),('can5',(.30,.40,.62)))):
        t=T();t.bbox('prod',(-.2,-.135,0),(.2,.135,.13),c_,.006,div=9)
        for sg in(-1,1): t.quad('prod',(-.192*-sg*-1 if 0 else (-.192 if sg<0 else .192),sg*.1356,.006),((.384 if sg<0 else -.384),0,0),(0,0,.118),uv=PU(n_,(.0,.03,.335,.97)));t.quad('prod',(sg*.2006,-.128*sg,.006),(0,.256*sg,0),(0,0,.118),uv=PU(n_,(.5,.03,.835,.97)))
        t.quad('paint',(-.05,-.0085,.1306),(.1,0,0),(0,.017,0),col=(.03,.03,.03));TP['doze%d'%k_]=t.done()
    TP['caixa']=model('cardboard_box_01');TP['engr1']=model('plastic_crate_01');TP['engr3']=model('plastic_crate_03');TP['gas']=model('propane_tank');TP['saco']=model('trashbag')
    VAR=random.Random(4)
    def pi_(k,p,rz=0,rx=0,ry=0,sc=1):
        if k[:3]=='bag': k='%s_%d'%(k,VAR.randint(0,2))
        W.ins(k,p,rz,rx,ry,sc)
    def row(L,z,kinds,full=.8,deep=2,y=.015,face=(2,6),maxh=9,tags=None):
        \"\"\"linha de produtos: x 0..L, frente em y=0 (local)\"\"\"
        x=.02
        while x<L-.06:
            k=R.choice(kinds);_,w=PR[k];n=R.randint(*face);gap=R.random()>full;x_=x;cnt=0
            for i in range(n):
                if x+w>L-.01: break
                if not gap:
                    for d in range(deep):
                        if R.random()<(.93 if d==0 else .85)*min(1,full+.14):
                            lay=k[:3]=='bag' and R.random()<.12;pi_(k,(x+w/2+R.uniform(-.004,.004),y+d*DOFF[k]+R.uniform(0,.014),z),rz=R.uniform(-.09,.09) if R.random()<.88 else R.uniform(-.55,.55),rx=(-.16 if k[:3]=='bag' else 0)+(R.uniform(-.1,.0) if lay else 0))
                x+=w;cnt+=1
            if tags is not None and cnt: tags.append((x_+.03,x_+w*cnt))
            if cnt==0: break
    # perfil de aco: caixa chanfrada pintada
    def steel(a,b,col,rr=.004,mat='pext',div=.3,**k): W.bbox(mat,a,b,col,rr,div=div,**k)
""")
r("W.add(PR[k][0],(0,0,-.05))","pi_(k,(0,0,-.05))")
# ===================== GONDOLAS =====================
block("    def gond(","    GX=[","""    CRM=(.80,.77,.67);BLK=(.055,.055,.06)
    def tagsrow(tg,L,y,z,rx=-.12):
        for a,b in tg:
            x=a
            while x<b-.05:
                if R.random()<.86: W.push((x+R.uniform(-.01,.01),y,z),rx=rx+R.uniform(-.03,.03),ry=R.uniform(-.03,.03) if R.random()<.9 else R.uniform(-.25,.25));W.quad('mech',(0,-.0012,-.0135),(.066,0,0),(0,0,.027),uv=MU('tag%d'%R.randint(0,9)));W.pop()
                x+=R.uniform(.16,.34)
    def shelfunit(Ln,d,H,levels,kinds,full,back=True,face=(2,6),bay=1.22,endcap=False):
        \"\"\"modulo de gondola: x 0..Ln, frente y=0, fundo y=d\"\"\"
        nb=max(1,int(round(Ln/bay)));bw=Ln/nb
        W.quad('peg',(0,d-.022,.12),(Ln,0,0),(0,0,H-.12),col=CRM,L=30)
        for i in range(nb+1):
            x=min(Ln-.016,max(.016,i*bw));steel((x-.016,d-.052,.0),(x+.016,d-.018,H+.012),CRM,.003)
            for k in range(int((H-.16)/.05)): W.quad('paint',(x-.0035,d-.0525,.15+k*.05),(.007,0,0),(0,0,.022),col=(.02,.02,.02))
        steel((0,d-.05,H-.004),(Ln,d-.0,H+.022),CRM,.006)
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
            tg=[];W.push((0,f+.006,0));row(Ln,z+.001,kinds,full*(1 if li<len(levels)-1 else .85),deep=3 if li==0 else 2,face=face,tags=tg);W.pop()
            if R.random()<.8: tg+= [(R.uniform(0,Ln*.6),R.uniform(Ln*.6,Ln))] if full<.5 else []
            tagsrow(tg,Ln,f-.0095,z-.0145)
    def gond(xc,y0,y1,kinds,full,n):
        H=1.52;d=.46;Ln=y1-y0
        for si,rz in((-1,-PI/2),(1,PI/2)): W.push((xc+si*d,y1 if si<0 else y0,F),rz=rz);shelfunit(Ln,d,H,(.13,.46,.77,1.05,1.31),kinds,full);W.pop()
        solid(xc-d,y0,xc+d,y1)
        W.push((xc-d+.02,y0-.44,F));shelfunit(2*d-.04,.43,1.42,(.13,.47,.80,1.10),[R.choice(kinds)],min(.95,full+.15),face=(4,9),bay=1.0);W.pop();solid(xc-d,y0-.45,xc+d,y0)
        W.push((xc,y0-.02,F+1.44));steel((-.44,-.012,0),(.44,.012,.20),(.30,.035,.03),.004);W.quad('signs',(-.42,-.0135,.012),(.84,0,0),(0,0,.176),uv=U('aisle%d'%n,(.05,.47,.95,.96)));W.pop()
        z=2.45
        for yy in(y0+.8,):
            steel((xc-.375,yy-.016,z-.015),(xc+.375,yy+.016,z+.615),(.16,.15,.15),.006)
            for q in(-1,1): W.quad('signs',(xc+q*.36,yy+q*.0168,z),(-q*.72,0,0),(0,0,.6),uv=U('aisle%d'%n))
            for sx in(-.3,.3): W.tube('metal',[(xc+sx,yy,z+.6),(xc+sx,yy,ZC)],.0022,5,(.5,.5,.5));W.lathe('metal',[(.012,0),(.012,.004)],8) if 0 else None
""")
r("    GX=[-10.1","    GX=[-10.1")
# ===================== GELADEIRAS =====================
i=s.index("    for i in range(ND+1): x=x0+i*dw_;W.box('metal',(x-.028,14.93");j=s.index("    # marca de mao do lado de dentro do vidro")
s=s[:i]+"""    AN=(.16,.16,.17)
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
        if not off: light('area',(x+.06,15.03,F+1.15),(.42,1,0),(.04,1.8),7.0,(.72,.89,1));light('area',(x+dw_/2,14.90,F+1.12),(0,-1,-.10),(.55,1.6),5.6,(.55,.80,1),0,150)
    # grades de arame com trilho de preco
    WR=(.80,.81,.82)
    for k,z in enumerate((.18,.57,.94,1.30,1.66)):
        for i in range(ND):
            a,b=x0+i*dw_+.022,x0+(i+1)*dw_-.022;zz=F+z
            for yy in(15.10,15.40,15.70): W.tube('metal',[(a,yy,zz-.006),(b,yy,zz-.006)],.0042,6,WR)
            nw=17
            for w_ in range(nw): xx=a+.012+(b-a-.024)*w_/(nw-1);W.box('metal',(xx-.0018,15.085,zz-.0022),(xx+.0018,15.715,zz+.0012),col=WR,faces='TDLR')
            W.extr('plast',[(15.082,zz-.030),(15.076,zz-.028),(15.082,zz+.004),(15.088,zz+.005)],a,b,(.14,.14,.15),edge=(1,))
            sec=min(4,i//4);f=[.88,.82,.78,.28,.66][sec]*(.30 if i in dead else 1);tg=[];W.push((a+.01,15.095,zz+.001));row(b-a-.02,0,KN[sec],f,4 if sec<3 else 3,face=(3,9),tags=tg);W.pop();W.push((a+.01,0,0));tagsrow(tg,b-a,15.0775,zz-.013,.0);W.pop()
    for i in range(0,ND+1): steel((x0+i*dw_-.013,15.71,F),(x0+i*dw_+.013,15.745,F+2.12),(.52,.53,.54),.003,mat='metal')
"""+s[j:]
r("glass('cool',(x+.03,14.97,F+.2),(dw_-.06,0,0),(0,0,1.9))","") if "glass('cool',(x+.03,14.97" in s else None
# mao no vidro
r("(-3.02,14.966,F+1.18)","(-3.02,14.949,F+1.18)");r("(-2.75,14.966,F+1.3)","(-2.75,14.949,F+1.3)");r("(-4.95,14.966,F+1.42)","(-4.92,14.949,F+1.42)")
# ===================== FREEZER =====================
block("    # freezer\n","    # ATM\n","""    # freezer de sorvete: vidro de correr, cestos, gelo e produto dentro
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
        for l in range(2):
            for q in range(3):
                for w_ in range(3):
                    if R.random()<(.92 if l==0 else [.75,.35,.6][c]): pi_('ice%d'%(c if R.random()<.8 else R.randint(0,2)),(a+.105+w_*.195 if b-a>.62 else a+.10+w_*.19,-iy+.09+q*.2+R.uniform(-.015,.015),zb+.008+l*.10),rz=R.uniform(-.25,.25)+(PI if R.random()<.2 else 0),rx=-PI/2*(1 if R.random()<.0 else 0)+R.uniform(-.12,.12),sc=.93)
    # neve acumulada na borda
    for k in range(70):
        t_=R.random();sd=R.choice((0,1,2,3));px_,py_=((-ix+2*ix*t_,-iy+.004) if sd==0 else (-ix+2*ix*t_,iy-.004) if sd==1 else (-ix+.004,-iy+2*iy*t_) if sd==2 else (ix-.004,-iy+2*iy*t_));W.ball('gelo',(px_,py_,fz-.10-R.random()**2*.30),R.uniform(.010,.030),(.93,.96,.98),8,5,(1.6,.7,.9) if sd<2 else (.7,1.6,.9))
    W.quad('emit',(-ix+.03,-iy+.002,fz-.052),(2*ix-.06,0,0),(0,0,.012),col=(.80,.93,1),e=(6,0));light('area',(0,-iy+.02,fz-.05),(0,.75,-1),(1.7,.03),7.5,(.74,.90,1))
    W.tube('metal',[(.80,fy-.03,fz),(.80,fy-.03,fz+.42)],.008,8,(.6,.6,.6));W.push((.80,fy-.045,fz+.30),rx=.0);W.bbox('plast',(-.125,-.006,-.02),(.125,.006,.33),(.82,.80,.74),.004);W.quad('mech',(-.12,-.0068,-.013),(.24,0,0),(0,0,.318),uv=MU('fz_list'),div=(2,2));W.pop()
    W.tube('rub',[(.9,fy,.12),(1.0,fy+.10,.02),(1.25,fy+.30,.012),(1.5,fy+.2,.012)],.006,6,(.03,.03,.03));W.quad('decal',(-.95,-fy-.0035,.205),(.5,0,0),(0,0,.40),uv=W.uvr('decal','drip1'));W.quad('decal',(.35,-fy-.0035,.205),(.55,0,0),(0,0,.30),uv=W.uvr('decal','drip0'));W.pop();solid(2.05,10.98,4.05,11.82)
    W.grp='Salao: avulsos'
""")
# 12 packs e caixas viram copias
block("    def twelve(k,p,rz):","    for xx,yy,kk in(","""    def twelve(k,p,rz): W.ins({'can0':'doze0','can3':'doze1','can5':'doze2'}[k],p,rz)
""")
import re
s=re.sub(r"put\('cardboard_box_01',(\([^()]*(?:\([^()]*\)[^()]*)*\)),rz=([^,()]+(?:\([^()]*\))?)(?:,sc=([\d.]+))?\)",lambda m:"W.ins('caixa',%s,rz=%s,sc=%s)"%(m[1],m[2],m[3] or '1'),s)
s=re.sub(r"put\('(plastic_crate_01|plastic_crate_03|propane_tank|trashbag)',(\([^()]*(?:\([^()]*\)[^()]*)*\)),rz=([^,()]+(?:\([^()]*\))?)(?:,sc=([^()]+(?:\([^()]*\))?))?\)",lambda m:"W.ins('%s',%s,rz=%s,sc=%s)"%({'plastic_crate_01':'engr1','plastic_crate_03':'engr3','propane_tank':'gas','trashbag':'saco'}[m[1]],m[2],m[3],m[4] or '1'),s)
r("put('propane_tank',(-8.5,22.7,F))","W.ins('gas',(-8.5,22.7,F))")
s=s.replace("W.add(PR[k][0],(6.68,y,ct),rz=-PI/2)","pi_(k,(6.68,y,ct),rz=-PI/2)").replace("W.add(PR['news'][0],(12.1,20.0,F+.0),.4)","pi_('news',(12.1,20.0,F+.0),.4)")
for i_ in range(4): TPn=None
r("for j in range(5): W.add(tliq(*k),(.3+i*.95+j*.1,.06,.95))","TP['liq%d'%i]=tliq(*k);[W.ins('liq%d'%i,(.3+i*.95+j*.1,.06,.95),rz=R.uniform(-.2,.2)) for j in range(6)]")
open('posto.py','w').write(s)
print('parte 1 ok',s.count("W.ins("))

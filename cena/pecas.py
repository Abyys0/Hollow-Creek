# pecas modeladas da loja (1.6). Cada funcao desenha a peca na origem, de frente para -y, parede em y=0
import math,random,numpy as np
PI=math.pi;ST=(.74,.75,.76);DK=(.045,.045,.05);BR=(.86,.86,.83)
def Q(W,n,sub=(0,0,1,1)): return W.uvr('q_box',n,sub)
def cyl(W,m,p,r,h,ax='z',seg=20,col=(1,1,1),b=0.,e=(0,0)):
    W.push(p,rx=PI/2 if ax=='y' else 0,ry=PI/2 if ax=='x' else 0) # y: cresce para -y
    W.lathe(m,[(1e-4,0),(r-b,0),(r,b),(r,h-b),(r-b,h),(1e-4,h)] if b else [(1e-4,0),(r,0),(r,h),(1e-4,h)],seg,col,cap=False,e=e);W.pop()
def paraf(W,x,y,z,r=.005,col=ST,m='metal'):
    W.push((x,y,z),rx=PI/2);W.lathe(m,[(r,0),(r*.9,r*.35),(1e-4,r*.5)],10,col,cap=False);W.pop()
def anel(W,m,cx,cy,z,rx,ry,p,w,h,nu=40,col=(1,1,1),a0=0,a1=2*PI,ns=10):
    """aro eliptico (assento, borda)"""
    A=np.linspace(a0,a1,nu+1);B=np.linspace(0,2*PI,ns+1);G=np.zeros((nu+1,ns+1,3));sg=lambda c:np.sign(c)*np.abs(c)**p
    for j,b in enumerate(B): ox=w/2*math.cos(b);oz=h/2*math.copysign(abs(math.sin(b))**.8,math.sin(b));G[:,j,0]=cx+(rx+ox)*sg(np.cos(A));G[:,j,1]=cy+(ry+ox)*sg(np.sin(A));G[:,j,2]=z+oz
    F=lambda a,b:G[int(round(a*nu)),int(round(b*ns))];W.grid(m,F,nu,ns,(0,0,1,1),col)
# ------------------------------------------------------------------ banheiro
def P_vaso(W):
    C=(.90,.90,.87);Y=(.80,.76,.62)
    # corpo: pe, sifao e bacia numa peca so
    W.loft('gloss',[(0,-.33,0,.125,.265,.72),(0,-.33,.012,.128,.268,.72),(0,-.33,.05,.115,.252,.75),(0,-.33,.13,.098,.225,.80),(0,-.345,.20,.108,.225,.85),(0,-.385,.27,.150,.245,.92),(0,-.415,.33,.178,.262,.95),(0,-.425,.372,.188,.270,.96),(0,-.427,.392,.190,.272,.96)],44,C,caps=(True,False),sub=4,cols=[Y,Y,C,C,C,C,C,C,C])
    W.loft('gloss',[(0,-.427,.392,.190,.272,.96),(0,-.427,.399,.184,.266,.96),(0,-.427,.399,.150,.226,.96),(0,-.427,.390,.143,.218,.96),(0,-.425,.35,.138,.208,.96),(0,-.415,.28,.112,.166,.97),(0,-.40,.225,.080,.116,1),(0,-.385,.17,.050,.066,1),(0,-.38,.13,.036,.046,1)],44,C,caps=(False,True),sub=3,cols=[C,C,C,C,C,(.86,.83,.70),(.66,.52,.30),(.50,.36,.18),(.30,.22,.12)])
    W.push((0,-.402,.232));W.lathe('gloss',[(.083,0),(1e-4,0)],30,(.34,.36,.28),cap=False);W.pop()
    # prateleira que liga a bacia na caixa
    W.loft('gloss',[(0,-.135,.255,.095,.13,.4),(0,-.135,.33,.165,.135,.35),(0,-.135,.385,.185,.135,.32),(0,-.135,.399,.183,.133,.32)],36,C,sub=3)
    # caixa acoplada
    W.loft('gloss',[(0,-.104,.399,.180,.080,.30),(0,-.104,.405,.196,.088,.30),(0,-.105,.50,.208,.092,.28),(0,-.106,.735,.222,.097,.26),(0,-.106,.742,.216,.092,.26)],44,C,sub=3)
    W.loft('gloss',[(0,-.108,.742,.226,.102,.24),(0,-.108,.748,.236,.110,.24),(0,-.108,.772,.237,.111,.24),(0,-.108,.784,.228,.102,.26),(0,-.108,.786,.05,.03,.6)],44,(.92,.92,.89),sub=3)
    W.push((-.155,-.197,.695),rx=PI/2);W.lathe('metal',[(.017,0),(.017,.006),(.010,.010),(.010,.018),(1e-4,.02)],18,ST,cap=False);W.pop();W.pipe('metal',[(-.155,-.212,.695),(-.125,-.217,.692),(-.075,-.214,.684)],.0062,10,ST);W.ball('metal',(-.073,-.214,.684),.0085,ST,12,8)
    # assento de ferradura e tampa levantada
    anel(W,'plast',0,-.425,.413,.166,.246,.96,.052,.020,52,(.07,.07,.075),-PI/2+.42,1.5*PI-.42)
    for s in(-1,1): W.ball('plast',(s*.066,-.425-.224,.413),.0225,(.07,.07,.075),14,8,(1,1,.44));W.bbox('plast',(s*.078-.022,-.212,.399),(s*.078+.022,-.172,.424),(.07,.07,.075),.006);cyl(W,'plast',(s*.078-.026,-.186,.428),.0085,.052,'x',12,(.07,.07,.075))
    W.push((0,-.190,.430),rx=.17)
    W.loft('plast',[(0,-.002,0,.10,.010,.5),(0,-.002,.03,.158,.010,.5),(0,-.002,.12,.186,.011,.5),(0,-.002,.24,.188,.011,.5),(0,-.002,.34,.170,.011,.5),(0,-.002,.41,.122,.010,.5),(0,-.002,.445,.05,.007,.6)],36,(.075,.075,.08),sub=4);W.pop()
    for s in(-1,1): W.ball('plast',(s*.112,-.255,.030),.0165,(.86,.86,.84),14,8,(1,1,.9))
    # registro e mangueirinha
    W.push((-.245,-.002,.17),rx=PI/2);W.lathe('metal',[(.030,0),(.026,.008),(.010,.012),(.010,.045)],18,ST,cap=False);W.pop();W.bbox('metal',(-.258,-.074,.156),(-.232,-.044,.186),ST,.005);W.push((-.245,-.082,.171),rx=PI/2);W.lathe('metal',[(.021,0),(.021,.010),(1e-4,.013)],8,ST,cap=False);W.pop()
    W.pipe('metal',[(-.245,-.060,.185),(-.250,-.064,.24),(-.228,-.080,.33),(-.168,-.094,.402)],.0055,8,(.62,.62,.62))
def P_papel(W):
    W.bbox('metal',(-.075,-.014,-.02),(.075,0,.075),ST,.006)
    for s in(-1,1): W.pipe('metal',[(s*.066,-.010,.045),(s*.068,-.045,.043),(s*.066,-.075,.030)],.006,8,ST)
    W.push((-.056,-.075,.030),ry=PI/2);W.lathe('paper' if 0 else 'fab',[(.020,0),(.055,0),(.055,.112),(.020,.112)],26,(.90,.89,.85),cap=False);W.pop();W.quad('fab',(-.055,-.1305,-.075),(.110,0,0),(0,.0,.105),col=(.90,.89,.85),div=(3,3));cyl(W,'metal',(-.066,-.075,.030),.008,.132,'x',12,ST)
def P_divisoria(W,L=1.40,porta=False):
    """painel de granilite/metal pintado com pe e ferragem: ao longo de x, z .20 a 1.90"""
    C=(.27,.36,.32);W.bbox('pext',(0,-.013,.20),(L,.013,1.90),C,.003,div=.35)
def P_mictorio(W):
    C=(.90,.90,.87)
    n=34;Z=[.50,.515,.545,.58,.62,.655,.69,.74,.80,.88,.97,1.05,1.11,1.145,1.160];R=[.045,.095,.135,.160,.174,.180,.180,.176,.170,.164,.160,.156,.146,.120,.075];Dp=[.10,.19,.250,.285,.300,.300,.292,.262,.220,.180,.158,.150,.142,.118,.070]
    Z,R,Dp=[np.interp(np.linspace(0,1,56),np.linspace(0,1,len(q)),q) for q in(Z[:12],R[:12],Dp[:12])];k=np.array([1,2,3,2,1.])/9
    for q in(R,Dp): q[2:-2]=np.convolve(q,k,'valid')
    t_=np.clip((Z-.628)/.24,0,1);Lp=np.arccos(np.clip(.925*np.sqrt(1-(1-t_)**2),0,1)**(1/.72))
    m=len(Z);sgn=lambda c,p:np.sign(c)*np.abs(c)**p
    for s in(-1,1):
        G=np.zeros((m,n+1,3))
        for i in range(m):
            A=np.linspace(0,Lp[i],n+1);G[i,:,0]=s*R[i]*np.cos(A)**.72;G[i,:,1]=-Dp[i]*np.sin(A)**.86;G[i,:,2]=Z[i]
            G[i,0,1]=0
        W.grid('gloss',lambda a,b:G[int(round(a*(m-1))),int(round(b*n))],m-1,n,(0,0,1,1),C,flip=s<0)
        # labio e interior
        i0=int(np.argmax(Lp<PI/2-.02))-1;i1=m-1;K=i1-i0;H=np.zeros((K+1,7,3));I=np.zeros((K+1,n+1,3))
        for i in range(K+1):
            j=i0+i;t=i/K;lx=s*R[j]*math.cos(Lp[j])**.72 if Lp[j]<PI/2 else 0;ly=-Dp[j]*math.sin(Lp[j])**.86;w=.022*min(1,t*14)**.5;ix=lx-s*min(w,abs(lx));iy=ly+(w*.9 if abs(lx)<w*1.2 else .002)
            for q in range(7): a=q/6;H[i,q]=(lx+(ix-lx)*a,ly+(iy-ly)*a-.007*math.sin(PI*a),Z[j]+.004*math.sin(PI*a))
            dz=-.10*max(0,1-t*3.2)**1.5;bx=0;by=-.045
            for q in range(n+1): a=q/n;ang=a*PI/2;I[i,q]=(ix*math.cos(ang)**.8,iy+(by-iy)*math.sin(ang)**.75,Z[j]+dz*math.sin(ang)**1.0-(.03*math.sin(ang) if t<.3 else 0))
        W.grid('gloss',lambda a,b:H[int(round(a*K)),int(round(b*6))],K,6,(0,0,1,1),C,flip=s<0);W.grid('gloss',lambda a,b:I[int(round(a*K)),int(round(b*n))],K,n,(0,0,1,1),(.86,.85,.78),flip=s<0)
    W.push((0,-.13,.592));W.lathe('metal',[(.034,0),(.030,.006),(1e-4,.007)],20,(.6,.6,.6),cap=False);W.pop();W.push((.035,-.15,.592));W.lathe('gloss',[(.030,0),(.032,.008),(.028,.018),(1e-4,.020)],18,(.80,.30,.50),cap=False);W.pop()
    W.loft('gloss',[(0,0,1.035,.158,.156,.80),(0,0,1.055,.166,.166,.80),(0,0,1.09,.166,.166,.80),(0,0,1.125,.158,.156,.82),(0,0,1.150,.130,.126,.85),(0,0,1.158,.05,.05,1),(0,0,1.159,.004,.004,1)],40,C,caps=(True,False),sub=4,a0=PI,a1=2*PI)
    # valvula de descarga
    W.push((0,-.055,1.150));W.lathe('metal',[(.024,0),(.024,.010),(.013,.014),(.013,.10),(.020,.105),(.020,.13),(.026,.135),(.026,.19),(.022,.20),(.014,.208),(1e-4,.21)],22,ST,cap=False);W.pop();cyl(W,'metal',(0,-.03,1.31),.012,.03,'y',14,ST);W.push((0,0,1.31),rx=PI/2);W.lathe('metal',[(.032,0),(.028,.008),(.014,.012),(.014,.05)],20,ST,cap=False);W.pop();cyl(W,'metal',(0,-.076,1.315),.010,.030,'y',12,ST);W.pipe('metal',[(0,-.10,1.315),(0,-.125,1.312),(0,-.165,1.300)],.0068,10,ST)
def P_pia(W):
    """bancada com duas cubas fundas: x -.7.. .7, y -.50..0, tampo em z=.84"""
    C=(.88,.88,.85);Z=.84;X0,X1,Y0,Y1=-.72,.72,-.50,0.
    def tampo(cx,x0,x1):
        cy=-.265;rx,ry=.205,.150;n=64
        def F(a,b):
            an=2*PI*a;c,s=math.cos(an),math.sin(an);t=min(((x1-cx) if c>0 else (cx-x0))/max(abs(c),1e-6),((Y1-cy) if s>0 else (cy-Y0))/max(abs(s),1e-6));ex,ey=cx+rx*c,cy+ry*s;ox,oy=cx+t*c,cy+t*s;return(ex+(ox-ex)*b,ey+(oy-ey)*b,Z)
        G=[[F(i/n,j/3) for j in range(4)] for i in range(n+1)];P=[];U=[]
        for i in range(n):
            for j in range(3):
                for a,b in((i,j),(i,j+1),(i+1,j+1),(i,j),(i+1,j+1),(i+1,j)): P.append(G[a][b])
        # cantos do retangulo
        import itertools
        W.put('gloss',P,[(0,0,1)]*len(P),[(p[0],p[1]) for p in P],C)
        for qx in(x0,x1):
            for qy in(Y0,Y1):
                a=math.atan2(qy-cy,qx-cx);i=int((a%(2*PI))/(2*PI)*n);p,q=G[i][3],G[i+1 if i<n else 0][3];T=[p,(qx,qy,Z),q];s_=(T[1][0]-T[0][0])*(T[2][1]-T[0][1])-(T[1][1]-T[0][1])*(T[2][0]-T[0][0]);W.put('gloss',T if s_>0 else T[::-1],[(0,0,1)]*3,[(0,0)]*3,C)
        # borda arredondada e cuba
        W.loft('gloss',[(cx,cy,Z,rx+.012,ry+.012,1),(cx,cy,Z+.006,rx+.004,ry+.004,1),(cx,cy,Z+.004,rx-.008,ry-.008,1),(cx,cy,Z-.012,rx-.016,ry-.016,1),(cx,cy,Z-.06,rx-.026,ry-.024,1),(cx,cy+.004,Z-.105,rx-.055,ry-.045,1),(cx,cy+.01,Z-.132,rx-.115,ry-.085,1),(cx,cy+.014,Z-.142,.026,.026,1)],48,C,caps=(False,False),sub=3,cols=[C,C,C,C,(.86,.86,.82),(.80,.78,.70),(.70,.66,.54),(.52,.46,.34)])
        W.push((cx,cy+.014,Z-.143));W.lathe('metal',[(.030,.004),(.026,.005),(.020,-.002),(1e-4,-.004)],22,ST,cap=False);W.lathe('paint',[(.016,-.0015),(1e-4,-.0015)],16,(.01,.01,.01),cap=False);W.pop()
        W.push((cx,cy+ry-.024,Z-.045),rx=PI/2+.25);W.lathe('metal',[(.012,.004),(.009,.006),(1e-4,.004)],14,ST,cap=False);W.pop()
        # torneira: base, corpo, bico curvo e dois registros
        ty=-.060;W.loft('metal',[(cx,ty,Z,.092,.026,.55),(cx,ty,Z+.010,.090,.024,.55),(cx,ty,Z+.016,.078,.016,.6)],30,ST,sub=2);W.push((cx,ty,Z+.012));W.lathe('metal',[(.018,0),(.015,.012),(.0135,.05),(.0145,.056)],20,ST,cap=False);W.pop()
        W.pipe('metal',[(cx,ty,Z+.055),(cx,ty-.004,Z+.095),(cx,ty-.040,Z+.128),(cx,ty-.088,Z+.122),(cx,ty-.110,Z+.092)],.0105,14,ST,8);W.push((cx,ty-.112,Z+.088),rx=.18);W.lathe('metal',[(.0125,-.010),(.0135,-.006),(.0135,.008),(.0105,.012)],16,ST);W.pop()
        for s in(-1,1):
            W.push((cx+s*.062,ty,Z+.012));W.lathe('metal',[(.016,0),(.013,.010),(.011,.026),(.015,.030),(.016,.036),(.012,.042),(1e-4,.043)],18,ST,cap=False);W.pop()
            for a in(0,PI/2): W.push((cx+s*.062,ty,Z+.046),rz=a+.3);W.bbox('metal',(-.026,-.0055,-.004),(.026,.0055,.005),ST,.003);W.pop()
            W.push((cx+s*.062,ty,Z+.0525));W.lathe('plast',[(.007,0),(.006,.002),(1e-4,.0025)],14,(.75,.10,.08) if s<0 else (.10,.20,.62),cap=False);W.pop()
        # sifao por baixo
        W.pipe('metal',[(cx,cy+.014,Z-.15),(cx,cy+.014,Z-.30),(cx,cy+.045,Z-.36),(cx,cy+.09,Z-.34),(cx,cy+.10,Z-.28),(cx,cy+.15,Z-.25),(cx,-.002,Z-.25)],.017,14,(.62,.62,.62));W.push((cx,0,Z-.25),rx=PI/2);W.lathe('metal',[(.034,0),(.028,.010),(.017,.012)],18,ST,cap=False);W.pop()
        for s in(-1,1): W.pipe('metal',[(cx+s*.062,ty,Z-.01),(cx+s*.070,ty+.01,Z-.18),(cx+s*.085,-.03,Z-.30),(cx+s*.085,-.002,Z-.31)],.005,8,(.6,.6,.6));cyl(W,'metal',(cx+s*.085,0,Z-.31),.014,.03,'y',8,ST)
        W.loft('gloss',[(cx,cy,Z-.012,rx+.006,ry+.006,1),(cx,cy,Z-.07,rx-.010,ry-.008,1),(cx,cy,Z-.125,rx-.055,ry-.045,1),(cx,cy+.01,Z-.156,.05,.045,1)],32,(.80,.80,.77),caps=(False,True),sub=2)
    tampo(-.36,X0,0.);tampo(.36,0.,X1)
    W.bbox('gloss',(X0,Y0-.004,Z-.085),(X1,Y0+.026,Z),C,.008,div=.3);W.bbox('gloss',(X0-.002,Y0,Z-.085),(X0+.024,Y1,Z),C,.008,faces='FBLRD',div=.3);W.bbox('gloss',(X1-.024,Y0,Z-.085),(X1+.002,Y1,Z),C,.008,faces='FBLRD',div=.3);W.bbox('gloss',(X0,-.020,Z-.002),(X1,0,Z+.09),C,.007,div=.3)
    for s in(-1,0,1): W.prism('pext',[(0,Z-.32),(-.022,Z-.32),(-.34,Z-.10),(-.34,Z-.085),(0,Z-.085)],s*.66-.008,s*.66+.008,(.32,.33,.34),r=.004)
def P_sabao(W):
    W.loft('plast',[(0,-.052,0,.048,.046,.45),(0,-.055,.02,.052,.050,.45),(0,-.052,.17,.052,.048,.4),(0,-.046,.19,.046,.040,.45)],28,(.84,.85,.84),sub=2);W.quad('q_sig',(-.032,-.1062,.09),(.064,0,0),(0,.002,.044),uv=Q(W,'sabao'));W.bbox('plast',(-.030,-.116,.022),(.030,-.095,.062),(.55,.57,.58),.006);cyl(W,'plast',(0,-.085,-.016),.010,.02,seg=12,col=(.7,.7,.7))
def P_toalheiro(W):
    C=(.70,.71,.70);W.loft('pext',[(0,-.060,0,.140,.060,.20),(0,-.062,.012,.146,.062,.18),(0,-.062,.32,.146,.062,.18),(0,-.056,.352,.138,.054,.22)],36,C,sub=1);W.quad('q_sig',(-.07,-.1246,.17),(.14,0,0),(0,0,.07),uv=Q(W,'papel_ad'));W.bbox('paint',(-.105,-.118,-.002),(.105,-.030,.004),(.02,.02,.02),.001)
    W.grid('fab',lambda a,b:(-.095+.19*a,-.072-.012*math.sin(a*5)*(1-b)-.02*(1-b),.012-.13*(1-b)),8,5,(0,0,1,1),(.88,.87,.82));W.push((.0,-.125,.292),rx=PI/2);W.lathe('metal',[(.011,0),(.011,.004),(1e-4,.005)],14,ST,cap=False);W.pop()
def P_lixinho(W):
    W.loft('plast',[(0,0,0,.125,.105,.45),(0,0,.01,.128,.108,.45),(0,0,.34,.160,.135,.42),(0,0,.36,.168,.143,.42),(0,0,.36,.160,.135,.42),(0,0,.05,.120,.10,.45)],32,(.24,.25,.27),caps=(True,True));rn=random.Random(3)
    for i in range(16): W.ball('fab',(rn.uniform(-.10,.10),rn.uniform(-.08,.08),.20+rn.uniform(0,.12)),rn.uniform(.035,.052),(.84,.83,.79),7,5,(1,rn.uniform(.7,1),rn.uniform(.6,.9)))
# ------------------------------------------------------------------ escritorio
def P_monitor(W,k,sx=.50,sz=.43,sy=.44):
    """monitor de tubo de seguranca; k: numero da camera"""
    C=(.145,.148,.155);hx=sx/2;f=.030
    # carcaca: moldura frontal, corpo que afunila e traseira
    W.bbox('plast',(-hx,-sy,0),(hx,-sy+.055,sz),C,.012,faces='BLRTD',div=.2);L=lambda s,y:(0,y,sz/2)
    def tronco(y0,y1,w0,h0,w1,h1,col):
        for ax in(0,1,2,3):
            c,s=[(1,0),(0,1),(-1,0),(0,-1)][ax]
            a=lambda y,w,h,t:((w*c-t*w*s) if ax%2==0 else (-t*w*s),y,sz/2+((t*h*c) if ax%2==0 else h*s))
            p=[a(y0,w0,h0,-1),a(y1,w1,h1,-1),a(y1,w1,h1,1),a(y0,w0,h0,1)];n=np.cross(np.array(p[1])-p[0],np.array(p[3])-p[0]);n/=np.linalg.norm(n);o=np.array([c if ax%2==0 else 0,0,s if ax%2 else 0]);
            if n@o<0: p=p[::-1];n=-n
            W.put('plast',[p[i] for i in(0,1,2,0,2,3)],[n]*6,[(0,0)]*6,col)
    tronco(-sy+.055,-.20,hx-.006,sz/2-.006,hx-.022,sz/2-.020,C);tronco(-.20,-.03,hx-.022,sz/2-.020,hx*.58,sz*.30,C);W.bbox('plast',(-hx*.58,-.032,sz*.20),(hx*.58,0,sz*.80),C,.010)
    for i in range(9): z=sz*.34+i*.018;W.bbox('paint',(-hx*.45,-.0005,z),(hx*.45,.001,z+.007),(.01,.01,.01),.0004,div=9)
    # frente: moldura com o tubo encaixado
    x0,x1,z0,z1=-hx+f,hx-f,.092,sz-f;y=-sy
    for a,b in(((-hx,z1),(hx,sz)),((-hx,0),(hx,z0)),((-hx,z0),(x0,z1)),((x1,z0),(hx,z1))): W.quad('plast',(a[0],y,a[1]),(b[0]-a[0],0,0),(0,0,b[1]-a[1]),col=C)
    t=.016;d=.020;P=[(x0,z0),(x1,z0),(x1,z1),(x0,z1)];I=[(x0+t,z0+t),(x1-t,z0+t),(x1-t,z1-t),(x0+t,z1-t)]
    for i in range(4):
        a,b,c,e=P[i],P[(i+1)%4],I[(i+1)%4],I[i];p=[(a[0],y,a[1]),(b[0],y,b[1]),(c[0],y+d,c[1]),(e[0],y+d,e[1])];n=np.cross(np.array(p[1])-p[0],np.array(p[3])-p[0]);n/=np.linalg.norm(n);W.put('plast',[p[q] for q in(0,1,2,0,2,3)],[n]*6,[(0,0)]*6,(.05,.05,.055))
    X0,X1,Z0,Z1=I[0][0],I[1][0],I[0][1],I[2][1];g=lambda a,b:(X0+(X1-X0)*a,y+d-.013*(1-(2*a-1)**2)*(1-(2*b-1)**2)**1.0,Z0+(Z1-Z0)*b);W.grid('cctv%d'%k,g,12,10,(0,0,1,1),(1,1,1),e=(1,0))
    # painel: botoes, chave, led e etiqueta
    for i in range(4): W.push((-.02+i*.047,y,.046),rx=PI/2);W.lathe('plast',[(.0145,0),(.0145,.004),(.0115,.006),(.0105,.018),(1e-4,.019)],18,(.06,.06,.065),cap=False);W.bbox('paint',(-.001,.002,.0185),(.001,.010,.0195),(.8,.8,.78),.0003);W.pop()
    W.bbox('plast',(-hx+.028,y-.004,.030),(-hx+.062,y+.001,.062),(.06,.06,.065),.002);W.push((-hx+.080,y-.001,.046),rx=PI/2);W.lathe('emit',[(.0040,0),(1e-4,.003)],10,(.2,1,.25),cap=False,e=(1.6,0));W.pop()
    W.bbox('paint',(-hx+.030,y-.0022,sz-.026),(-hx+.105,y+.001,sz-.008),(.80,.80,.76),.0008)
    for s in(-1,1): W.bbox('rub',(s*hx*.7-.02,-sy+.03,-.010),(s*hx*.7+.02,-sy+.07,.002),(.02,.02,.02),.003);W.bbox('rub',(s*hx*.5-.02,-.09,-.010),(s*hx*.5+.02,-.05,.10),(.02,.02,.02),.003)
def P_cofre(W):
    w,d,h=.29,.54,.68;C=(.155,.185,.175)
    W.bbox('pext',(-w,-d,.045),(w,0,h),C,.016,div=.22);[W.bbox('metal',(sx*(w-.05)-.03,sy,0),(sx*(w-.05)+.03,sy+.06,.048),(.16,.16,.17),.006) for sx in(-1,1) for sy in(-d+.03,-.09)]
    y=-d;W.bbox('paint',(-w+.030,y-.002,.080),(w-.030,y+.004,h-.036),(.015,.015,.016),.001);W.bbox('pext',(-w+.036,y-.030,.086),(w-.036,y+.002,h-.042),C,.011,div=.2);W.bbox('metal',(-w+.058,y-.0322,.108),(w-.058,y-.029,h-.064),(.52,.42,.22),.0012);W.bbox('pext',(-w+.063,y-.0332,.113),(w-.063,y-.029,h-.069),C,.0012,div=.2)
    for z in(.17,h-.17): cyl(W,'metal',(w-.026,y-.018,z-.045),.0145,.09,seg=18,col=(.36,.37,.38),b=.003);W.ball('metal',(w-.026,y-.018,z+.048),.011,(.4,.4,.4),12,8)
    zc=.41;W.push((-.045,y-.033,zc),rx=PI/2);W.lathe('metal',[(.066,0),(.066,.006),(.060,.010)],44,ST,cap=False);W.lathe('q_sig',[(.060,.010),(.0585,.0105)],44,(.05,.05,.05),cap=False);W.pop()
    n=48;P=[];U=[];u=Q(W,'dial')
    for i in range(n):
        a,b=2*PI*i/n,2*PI*(i+1)/n
        for r,t in((0,0),(.058,a),(.058,b)): P.append((-.045+r*math.cos(t),y-.0440,zc+r*math.sin(t)));U.append((u[0]+(u[2]-u[0])*(.5+.5*r/.058*math.cos(t)),u[1]+(u[3]-u[1])*(.5+.5*r/.058*math.sin(t))))
    W.put('q_sig',P,[(0,-1,0)]*len(P),U,(1,1,1));W.push((-.045,y-.044,zc),rx=PI/2);W.lathe('metal',[(.027,0),(.027,.004),(.023,.008),(.021,.026),(.018,.030),(1e-4,.031)],26,ST,cap=False)
    for i in range(18): a=i*2*PI/18;W.push((.0222*math.cos(a),.0222*math.sin(a),.017),rz=a);W.bbox('metal',(-.001,-.0018,-.009),(.0018,.0018,.009),ST,.0006);W.pop()
    W.pop();W.prism('metal',[(y-.036,zc+.070),(y-.036,zc+.082),(y-.046,zc+.070)],-.049,-.041,(.8,.1,.08))
    # alavanca
    W.push((.125,y-.033,zc),rx=PI/2);W.lathe('metal',[(.034,0),(.034,.005),(.020,.010),(.015,.030),(.017,.044),(1e-4,.047)],26,ST,cap=False);W.pop();W.pipe('metal',[(.125,y-.066,zc),(.127,y-.074,zc-.05),(.128,y-.078,zc-.115)],.0092,12,ST);W.ball('metal',(.128,y-.078,zc-.118),.0135,ST,14,8)
    W.bbox('metal',(-.085,y-.0355,h-.150),(.085,y-.032,h-.090),(.62,.48,.22),.0015);W.quad('q_sig',(-.082,y-.0359,h-.1485),(.164,0,0),(0,0,.057),uv=Q(W,'cofre'));[paraf(W,sx*.078,y-.036,h-.120,.0032,(.4,.32,.16)) for sx in(-1,1)]
# ------------------------------------------------------------------ caixas de papelao
def caixa(W,k,w,d,h,aberta=False,seed=0,s=0):
    """base centrada na origem"""
    R=random.Random(seed);T='q_pap';u=Q(W,'cx%d'%k);us=Q(W,'cxs%d'%s);ut=Q(W,'cxt');ui=Q(W,'cxi');C=(.96,.96,.96);hx,hy=w/2,d/2;b=[R.uniform(.002,.006) for _ in range(4)];ph=[R.uniform(0,6) for _ in range(4)]
    bu=lambda a,c,q:b[q]*math.sin(PI*a)*math.sin(PI*c)+.0010*math.sin(a*9+ph[q])*math.sin(PI*c)
    W.grid(T,lambda a,c:(-hx+w*a,-hy-bu(a,c,0),h*c),6,5,u,C);W.grid(T,lambda a,c:(hx-w*a,hy+bu(a,c,1),h*c),6,5,u,C);W.grid(T,lambda a,c:(hx+bu(a,c,2),-hy+d*a,h*c),5,5,us,C);W.grid(T,lambda a,c:(-hx-bu(a,c,3),hy-d*a,h*c),5,5,us,C)
    W.quad(T,(-hx,hy,.0),(w,0,0),(0,-d,0),uv=ut,col=(.5,.5,.5));th=.0035
    # quinas vincadas
    for sx in(-1,1):
        for sy in(-1,1): W.tube(T,[(sx*hx,sy*hy,0),(sx*hx,sy*hy,h)],.0022,6,(.80,.62,.42)) if 0 else None
    if not aberta:
        g=.0018
        for sy in(-1,1):
            lift=R.uniform(.000,.005)
            def F(a,c,sy=sy,lift=lift): y=sy*(hy-(hy-g)*c);return(-hx+w*a if sy<0 else hx-w*a,y,h+.0008+lift*c*c+.0008*math.sin(a*7+ph[0]))
            W.grid(T,F,6,3,ut,C)
            W.quad(T,(-hx,sy*g,h-th),(w,0,0),(0,0,th+lift),uv=ui,col=(.7,.7,.7)) if lift>.0015 else None
        tw=.024;uf=Q(W,'fita');zt=h+.0026;W.grid('q_foil',lambda a,c:(-hx-.0006+(w+.0012)*a,-tw+2*tw*c,zt+.0042*math.sin(PI*a)**.25),8,2,uf,(1,1,1))
        for sx in(-1,1):
            def G(a,c,sx=sx): return(sx*(hx+.0012+bu(.5,1-a*.17,2 if sx>0 else 3)),(-tw+2*tw*c)*sx,h+.0022-.060*a)
            W.grid('q_foil',G,4,2,uf,(1,1,1))
    else:
        W.grid(T,lambda a,c:(-hx+w*a,-hy+th+(d-2*th)*c,h*.16),1,1,ui,(.35,.35,.35))
        for sx,sy in((0,-1),(0,1),(1,0),(-1,0)):
            L_=w if sy else d;fl=d*.46 if sy else w*.40;an=R.uniform(.35,1.05);c,s_=math.cos(an),math.sin(an)
            for q,m in((0,C),(1,(.82,.82,.82))):
                def F(a,t,q=q): o=-L_/2+L_*a;r=fl*t;x=o if sy else sx*(hx+r*s_);y=sy*(hy+r*s_) if sy else o;return(x+(0),y,h+r*c-(.0 if q==0 else 0)+ (q*.0018))
                W.grid(T,F,4,3,ut if q==0 else ui,m,flip=not((q==1)^((sy<0) or (sx>0))))
        for sy in(-1,1): W.quad(T,(-hx,sy*(hy-th),0),(w,0,0),(0,0,h),uv=ui,col=(.6,.6,.6))
        for sx in(-1,1): W.quad(T,(sx*(hx-th),-hy,0),(0,d,0),(0,0,h),uv=ui,col=(.6,.6,.6))
CX=dict(cxA=(0,.42,.30,.25),cxB=(1,.42,.30,.28),cxC=(2,.34,.26,.27),cxD=(3,.50,.36,.36),cxE=(4,.52,.36,.32),cxF=(5,.38,.30,.30))
# ------------------------------------------------------------------ lixo
def P_saco(W,seed=0,col=(.030,.030,.033)):
    R=random.Random(seed);n,m=54,40;ph=[R.uniform(0,6.28) for _ in range(12)];K=R.randint(9,12);lx,ly=R.uniform(.95,1.1),R.uniform(.85,1.0);Z=[(0,.0),(.03,.62),(.09,.86),(.2,.985),(.34,1.0),(.48,.93),(.60,.78),(.70,.56),(.77,.33),(.81,.15),(.835,.085),(.86,.12),(.92,.22),(1.0,.30)];zz=np.array(Z)
    def F(a,b):
        an=2*PI*a;r=np.interp(b,zz[:,0],zz[:,1])*.27;top=max(0,min(1,(b-.45)/.36));fold=(.5*math.sin(an*K+ph[0]+1.6*math.sin(b*4+ph[1]))+.3*math.sin(an*(K*2+1)+ph[2]+b*3))*(.07+.42*top) if b<.835 else (.6*math.sin(an*7+ph[3]))*.35
        lump=.10*math.sin(an*2+ph[4]+b*3)*math.sin(b*7+ph[5])+.07*math.sin(an*3+ph[6]-b*5)+.035*math.sin(an*5+b*13+ph[7])*math.sin(b*19+ph[8]);cr=.020*math.sin(an*17+b*31+ph[9])*math.sin(b*41-an*6+ph[10])
        if b>.835: lump*=.2;cr*=.5
        r*=1+(fold if b>.03 else 0)+lump*min(1,b*8)*(1-top*.6)+cr;z=np.interp(b,[0,.03,.835,.9,1],[0,.0,.50,.545,.60]);z=.50*(b/.835)**1.0*(1.0) if b<.835 else z
        z=max(0.,z-.03*(1-min(1,b*6)));lean=.05*(z/.5)**2
        return(r*math.cos(an)*lx+lean*math.cos(ph[11]),r*math.sin(an)*ly+lean*math.sin(ph[11]),z+(.05*math.sin(an*2+ph[3])*max(0,b-.9)*8*.3 if b>.9 else 0))
    G=[[F(i/n,j/m) for j in range(m+1)] for i in range(n)];G.append(G[0]);W.grid('plast',lambda a,b:G[int(round(a*n))][int(round(b*m))],n,m,(0,0,1,1),col)
    c=F(0,.835);cx=sum(F(i/12,.835)[0] for i in range(12))/12;cy=sum(F(i/12,.835)[1] for i in range(12))/12;W.push((cx,cy,.497));W.lathe('plast',[(.020,-.008),(.031,-.002),(.031,.006),(.020,.012)],16,(.70,.10,.06),cap=False);W.pop()
def P_cacamba(W):
    """cacamba de carregamento frontal: x -.95...95, y -.80(frente)...80, aberta e funda"""
    C=(.115,.200,.135);R=random.Random(5);X=.95;zf,zb=1.10,1.42;y0,y1=-.80,.80;z0=.14;yf=-.62
    pf=[(yf,z0),(y0,.55),(y0,zf),(y1,zb),(y1,z0)]
    # chapas laterais, com espessura
    def poly(m,pts,x,d,col):
        c=np.mean(pts,0)
        P=[]
        for i in range(len(pts)): a,b=pts[i],pts[(i+1)%len(pts)];q=[(x,*c),(x,*a),(x,*b)];n=np.cross(np.array(q[1])-q[0],np.array(q[2])-q[0])[0];P+= q if n*d>0 else q[::-1]
        W.put(m,P,[(d,0,0)]*len(P),[(p[1],p[2]) for p in P],col)
    IN=(.150,.215,.165)
    for s in(-1,1): poly('pext',pf,s*X,s,C);poly('pext',pf,s*(X-.006),-s,IN)
    def chapa(a,b,o):
        a,b=np.array(a),np.array(b);u=np.array([0,*(b-a)]);n=np.array([0,-(b-a)[1],(b-a)[0]]);n=n/np.linalg.norm(n)*o
        for k,c_ in((0,C),(1,IN)):
            of=n*(-.006 if k else 0);p=[(-X,a[0]+of[1],a[1]+of[2]),(X,a[0]+of[1],a[1]+of[2]),(X,b[0]+of[1],b[1]+of[2]),(-X,b[0]+of[1],b[1]+of[2])];N=n*(-1 if k else 1);nn=np.cross(np.array(p[1])-p[0],np.array(p[3])-p[0])
            nx,nz=8,3
            for i in range(nx):
                for j in range(nz):
                    f=lambda s,t:tuple(np.array(p[0])*(1-s)*(1-t)+np.array(p[1])*s*(1-t)+np.array(p[2])*s*t+np.array(p[3])*(1-s)*t);q=[f(i/nx,j/nz),f((i+1)/nx,j/nz),f((i+1)/nx,(j+1)/nz),f(i/nx,(j+1)/nz)]
                    if nn@N<0: q=q[::-1]
                    W.put('pext',[q[r] for r in(0,1,2,0,2,3)],[N]*6,[(0,0)]*6,c_)
    chapa((yf,z0),(y0,.55),1);chapa((y0,.55),(y0,zf),1);chapa((y1,zb),(y1,z0),1);chapa((y1,z0),(yf,z0),1)
    # tubo da borda, nervuras, bolsos do garfo, rodizios
    for a,b in((( -X,y0,zf),(X,y0,zf)),((-X,y1,zb),(X,y1,zb)),((-X,y0,zf),(-X,y1,zb)),((X,y0,zf),(X,y1,zb))): W.tube('pext',[a,tuple((np.array(a)+b)/2),b],.026,12,C)
    for x in(-.48,0,.48): W.bbox('pext',(x-.035,y0-.034,.55),(x+.035,y0,zf-.02),C,.006,div=.3);W.bbox('pext',(x-.035,y1,.18),(x+.035,y1+.030,zb-.03),C,.006,div=.4)
    W.bbox('pext',(-X,y0-.030,.60),(X,y0,.655),C,.006,div=.4)
    for s in(-1,1):
        W.bbox('pext',(s*X-(0 if s>0 else .10),-.62,.62),(s*X+(.10 if s>0 else 0),.55,.66),C,.005,div=.4);W.bbox('pext',(s*X-(0 if s>0 else .10),-.62,.80),(s*X+(.10 if s>0 else 0),.55,.84),C,.005,div=.4);W.bbox('pext',(s*(X+.092)-.004,-.62,.62),(s*(X+.092)+.004,.55,.84),C,.002,div=.4)
        for y in(-.45,.60): W.bbox('metal',(s*.78-.035,y-.05,.10),(s*.78+.035,y+.05,.145),(.3,.3,.3),.004);cyl(W,'rub',(s*.78-.022,y,.062),.062,.044,'x',20,(.03,.03,.03),b=.008)
    W.quad('q_sig',(-.42,y0-.0045,.76),(.38,0,0),(0,0,.16),uv=Q(W,'coletora'));W.quad('q_sig',(.56,y0-.0045,.74),(.32,0,0),(0,0,.17),uv=Q(W,'basculante'))
    # tampas de plastico: uma aberta para tras, uma fechada
    L=1.63;LC=(.040,.041,.044);an=math.atan2(zb-zf,y1-y0)
    def tampa(x0,x1,rot):
        W.push((0,y1+.01,zb+.030),rx=rot);n=14
        def F(a,b): r=.016*max(0,math.sin(a*PI*5))**2*(1 if .06<b<.94 else 0);return(x0+(x1-x0)*a,-L*b,r+.012*math.sin(PI*b)*math.sin(PI*a)+(-.028*max(0,(b-.965)/.035)))
        W.grid('plast',F,30,n,(0,0,1,1),LC,flip=True);W.grid('plast',lambda a,b:tuple(np.array(F(a,b))-(0,0,.006)),30,n,(0,0,1,1),LC)
        for q in(.2,.8): cyl(W,'metal',(x0+(x1-x0)*q-.05,.0,-.006),.012,.10,'x',10,(.4,.4,.4))
        W.bbox('plast',((x0+x1)/2-.09,-L-.012,-.004),((x0+x1)/2+.09,-L+.02,.022),LC,.006);W.pop()
    tampa(-.945,-.015,-an*0-1.92);tampa(.015,.945,math.atan2(zb-zf,y1-y0))
# ------------------------------------------------------------------ frente de loja
def P_gelo(W):
    """freezer de gelo de rua: x -1.05..1.05, y -.80..0, z 0..2.12, duas portas de vidro"""
    C=(.80,.82,.83);X=1.05;Y=-.80;R=random.Random(2)
    W.bbox('pext',(-X,Y+.06,.03),(X,0,.17),(.07,.07,.075),.008,div=.25)
    for i in range(20): x=-X+.12+i*.095;W.prism('plast',[(Y+.060,.052),(Y+.045,.056),(Y+.045,.062),(Y+.060,.075)],x,x+.070,(.05,.05,.055)) if 0 else None
    for k in range(5): W.extr('plast',[(Y+.059,.048+k*.021),(Y+.047,.053+k*.021),(Y+.047,.058+k*.021),(Y+.059,.064+k*.021)],-X+.10,X-.10,(.05,.05,.055))
    for a,b in(((-X,Y+.055,.17),(-X+.055,0,1.80)),((X-.055,Y+.055,.17),(X,0,1.80)),((-X,-.05,.17),(X,0,1.80)),((-X,Y+.055,1.72),(X,0,1.80)),((-X,Y+.055,.17),(X,0,.235))): W.bbox('pext',a,b,C,.012,div=.25)
    # miolo iluminado
    I=(.86,.90,.92);W.quad('gloss',(-X+.05,-.051,.235),(2*X-.1,0,0),(0,0,1.49),col=I,div=(8,8));W.quad('gloss',(-X+.0555,Y+.10,.235),(0,-Y-.15,0),(0,0,1.49),col=I,div=(3,6));W.quad('gloss',(X-.0555,-.05,.235),(0,Y+.15,0),(0,0,1.49),col=I,div=(3,6));W.quad('gloss',(-X+.05,Y+.10,.2355),(2*X-.1,0,0),(0,-Y-.15,0),col=I,div=(8,3));W.quad('gloss',(-X+.05,-.05,1.7195),(2*X-.1,0,0),(0,Y+.15,0),col=I,div=(8,3))
    W.bbox('pext',(-.025,Y+.055,.235),(.025,Y+.10,1.72),C,.006,div=.3);W.bbox('plast',(-X+.10,Y+.105,1.690),(X-.10,Y+.145,1.718),(.8,.8,.8),.004);W.quad('emit',(-X+.12,Y+.140,1.6895),(2*X-.24,0,0),(0,-.030,0),col=(.78,.90,1),e=(5.5,1))
    # grade do meio e sacos de gelo
    for z in(.93,):
        for y in np.linspace(Y+.12,-.07,9): W.tube('metal',[(-X+.06,y,z),(X-.06,y,z)],.004,6,(.8,.8,.8))
        for x in np.linspace(-X+.07,X-.07,8): W.tube('metal',[(x,Y+.12,z-.005),(x,-.07,z-.005)],.005,6,(.8,.8,.8))
    # portas com moldura, borracha, vidro, dobradicas e puxador
    for s in(-1,1):
        a,b=(-X+.012,-.008) if s<0 else (.008,X-.012);z0,z1=.215,1.745;y0,y1=Y+.004,Y+.050;fw=.062
        for p,q in(((a,z0),(a+fw,z1)),((b-fw,z0),(b,z1)),((a+fw,z0),(b-fw,z0+fw)),((a+fw,z1-fw),(b-fw,z1))): W.bbox('metal',(p[0],y0,p[1]),(q[0],y1,q[1]),(.60,.61,.62),.006,div=.3)
        W.bbox('rub',(a+.01,y1,z0+.01),(b-.01,y1+.010,z1-.01),(.02,.02,.02),.002,faces='LRTD')
        hx=(b-fw/2) if s<0 else (a+fw/2);W.pipe('metal',[(hx,y0+.002,.86),(hx,y0-.040,.885),(hx,y0-.046,.93),(hx,y0-.046,1.13),(hx,y0-.040,1.175),(hx,y0+.002,1.20)],.0115,12,ST)
        for z in(.30,1.62): xx=a+.018 if s<0 else b-.018;W.bbox('metal',(xx-.022,y0-.010,z),(xx+.022,y0+.004,z+.075),(.45,.45,.46),.004);[paraf(W,xx,y0-.010,z+q,.0042) for q in(.018,.057)]
        W.quad('q_sig',((a+b)/2-.20,y0+.0165,z0+fw+.02),(.40,0,0),(0,0,.24),uv=Q(W,'ice_ad'))
    W.bbox('metal',(-.045,Y-.004,1.34),(.045,Y+.006,1.41),(.50,.50,.50),.003);W.push((0,Y-.012,1.355));W.bbox('metal',(-.020,-.012,-.040),(.020,.006,.0),(.66,.54,.22),.004);W.pipe('metal',[(-.013,-.003,-.002),(-.013,-.003,.018),(0,-.003,.030),(.013,-.003,.018),(.013,-.003,-.002)],.0032,8,ST);W.pop()
    # letreiro
    W.bbox('pext',(-X-.015,Y+.02,1.80),(X+.015,0,2.14),(.10,.24,.50),.020,div=.25);W.bbox('metal',(-X+.02,Y+.008,1.828),(X-.02,Y+.022,2.112),(.6,.6,.6),.004);W.quad('q_E',(-X+.035,Y+.0072,1.842),(2*X-.07,0,0),(0,0,.256),uv=Q(W,'ice_topo'),e=(1.7,1))
def sacogelo(W):
    n,m=16,18;R=random.Random(4);u=Q(W,'gelo')
    def F(sg):
        def f(a,b): e=max(0,1-(2*a-1)**2)**.5*max(0,1-abs(2*b-1)**3)**.7;bump=.010*math.sin(a*19)*math.sin(b*23)+.007*math.sin(a*31+b*17);return((a-.5)*.27*(1-.06*e),.075+sg*(max(.0015,e*.072+bump*min(1,e*2))),b*.40)
        return f
    W.grid('q_foil',F(-1),n,m,u);W.grid('q_foil',F(1),n,m,u,flip=True)
    W.push((0,.075,.395));W.lathe('plast',[(.012,0),(.014,.006),(.012,.012)],10,(.7,.1,.1));W.pop();W.grid('q_foil',lambda a,b:((a-.5)*(.03+.12*b),.075+.012*math.sin(a*14)*b,.40+.055*b),10,3,Q(W,'gelo',(.1,.0,.9,.08)))
def P_lixeira(W):
    """lixeira de loja com tampa basculante"""
    C=(.47,.055,.05);W.loft('pext',[(0,0,0,.235,.235,.28),(0,0,.05,.235,.235,.28)],40,(.05,.05,.055),sub=1);W.loft('pext',[(0,0,.05,.245,.245,.26),(0,0,.056,.252,.252,.26),(0,0,.80,.262,.262,.26),(0,0,.812,.262,.262,.26)],44,C,caps=(True,False),sub=1)
    W.loft('metal',[(0,0,.806,.268,.268,.26),(0,0,.830,.268,.268,.26)],44,ST,caps=(False,False),sub=1)
    # cupula
    W.loft('pext',[(0,0,.830,.262,.262,.26),(0,0,.86,.262,.262,.27),(0,0,1.03,.250,.250,.30),(0,0,1.10,.215,.215,.42),(0,0,1.135,.14,.14,.65),(0,0,1.145,.02,.02,1)],44,C,caps=(False,True),sub=4)
    # boca com porta PUSH
    y=-.2580;W.push((0,y,.0));W.bbox('paint',(-.170,-.012,.858),(.170,.012,1.040),(.02,.02,.02),.006);W.bbox('metal',(-.178,-.014,.850),(.178,-.004,.862),ST,.003);W.bbox('metal',(-.178,-.014,1.036),(.178,-.004,1.048),ST,.003)
    for s in(-1,1): W.bbox('metal',(s*.174-.006,-.014,.852),(s*.174+.006,-.004,1.046),ST,.003)
    W.push((0,-.006,1.034),rx=-.16);W.bbox('metal',(-.164,-.008,-.168),(.164,-.002,-.002),(.62,.62,.62),.003,div=.2);W.quad('q_sig',(-.062,-.0084,-.112),(.124,0,0),(0,0,.051),uv=Q(W,'push'));W.pop();W.pop()
    W.quad('q_sig',(-.13,-.2600,.42),(.26,0,0),(0,-.0009,.26),uv=Q(W,'thanks'))
    # saco preto aparecendo na junta
    W.grid('plast',lambda a,b:((.268+.006*math.sin(a*2*PI*23)+.010*(1-b))*math.copysign(abs(math.cos(2*PI*a))**.26,math.cos(2*PI*a)),(.268+.006*math.sin(a*2*PI*23)+.010*(1-b))*math.copysign(abs(math.sin(2*PI*a))**.26,math.sin(2*PI*a)),.755+.05*b+.012*math.sin(a*2*PI*9)*(1-b)),92,2,(0,0,1,1),(.035,.035,.038))
def P_balde(W):
    """balde de limpeza com espremedor, rodizios, agua suja"""
    Y=(.80,.56,.03);YD=(.72,.50,.03)
    W.loft('plast',[(0,0,.085,.135,.200,.42),(0,0,.095,.142,.208,.42),(0,0,.22,.158,.228,.40),(0,0,.345,.176,.250,.38),(0,0,.360,.190,.264,.38),(0,0,.372,.190,.264,.38),(0,0,.372,.176,.250,.38),(0,0,.36,.170,.244,.38),(0,0,.24,.154,.222,.40),(0,0,.23,.150,.218,.40)],44,Y,caps=(True,False),sub=1);W.push((0,0,.262));W.loft('gloss',[(0,0,0,.156,.224,.40),(0,0,.0002,.01,.01,1)],40,(.13,.105,.07),caps=(False,True));W.pop()
    W.loft('plast',[(0,0,.150,.153,.220,.42),(0,0,.156,.162,.229,.42),(0,0,.164,.162,.229,.42),(0,0,.170,.155,.222,.42)],44,YD,caps=(False,False))
    for sx in(-1,1):
        for sy in(-1,1): x,y=sx*.112,sy*.172;W.bbox('metal',(x-.020,y-.020,.066),(x+.020,y+.020,.090),(.42,.42,.43),.004);[W.bbox('metal',(x+q-.0025,y-.014,.030),(x+q+.0025,y+.020,.070),(.42,.42,.43),.001) for q in(-.015,.015)];cyl(W,'rub',(x-.011,y+.004,.0335),.0335,.022,'x',22,(.10,.10,.105),b=.004);cyl(W,'metal',(x-.018,y+.004,.0335),.006,.036,'x',10,ST)
    W.pipe('metal',[(-.186,-.02,.355),(-.196,-.10,.42),(-.12,-.19,.455),(0,-.215,.462),(.12,-.19,.455),(.196,-.10,.42),(.186,-.02,.355)],.0045,8,ST);cyl(W,'plast',(-.055,-.214,.462),.012,.11,'x',14,(.08,.08,.085))
    # espremedor no fundo
    W.push((0,.115,.350))
    for sx in(-1,1): W.prism('plast',[(-.105,-.010),(.115,-.010),(.125,.190),(.105,.205),(-.085,.120),(-.110,.10)],sx*.150-.007,sx*.150+.007,Y,r=.012)
    W.bbox('plast',(-.150,.105,-.010),(.150,.120,.180),Y,.005);W.prism('plast',[(-.105,.0),(-.098,-.004),(-.060,.105),(-.067,.110)],-.143,.143,YD,r=.002)
    for i in range(9): x=-.12+i*.030;W.prism('plast',[(-.108,.006),(-.102,.002),(-.068,.100),(-.074,.104)],x-.005,x+.005,Y)
    for i in range(7): W.bbox('plast',(-.143,-.085+i*.030,-.006),(.143,-.073+i*.030,.002),YD,.002)
    cyl(W,'metal',(-.170,.055,.165),.010,.340,'x',14,ST);W.pipe('metal',[(.168,.055,.165),(.190,.050,.20),(.192,-.02,.36),(.192,-.09,.50)],.0095,12,ST);cyl(W,'plast',(.192,-.082,.485),.015,.115,seg=16,col=(.08,.08,.085),b=.004)
    W.pop()
def P_esfregao(W,ang=.28,L=1.36):
    """esfregao: cabeca de fios de algodao apoiada no espremedor; origem no centro da cabeca"""
    R=random.Random(9);W.push((0,0,0),rx=ang)
    W.push((0,0,.03));W.lathe('paint',[(.0125,q*L/16) for q in range(17)],14,(.62,.44,.24),cap=False);W.pop();cyl(W,'plast',(0,0,L-.02),.0145,.09,seg=14,col=(.62,.08,.06),b=.005);W.loft('plast',[(0,0,-.02,.062,.020,.5),(0,0,.030,.062,.020,.5),(0,0,.055,.022,.018,.8),(0,0,.105,.018,.017,1)],26,(.62,.08,.06),sub=3);W.pop()
    for i in range(105):
        a=R.uniform(-1,1);b=R.uniform(-1,1);x0=a*.056;y0=b*.014;l=R.uniform(.13,.21);sx=a*R.uniform(.045,.105)+R.gauss(0,.012);sy=b*.055+R.gauss(0,.018);g=R.uniform(.72,1.05);P=[(x0,y0,-.012)]
        for t in(.25,.5,.75,1.): P.append((x0+sx*t**.8+R.gauss(0,.0035),y0+sy*t**.7+R.gauss(0,.0035),-.012-l*t*(1-.10*t)))
        W.pipe('fab',P,.0039,4,(.70*g,.66*g,.56*g),2)

# ------------------------------------------------------------------ dinheiro e jogos
def tecla(W,x,y,z,w,h,uvn,d=.004,m='q_sig'):
    """tecla que sai para -y no plano local"""
    W.bbox('plast',(x-w/2,y-d,z-h/2),(x+w/2,y,z+h/2),(.55,.55,.54),.0014,div=9);u=Q(W,uvn);W.quad(m,(x-w/2+.0012,y-d-.0004,z-h/2+.0012),(w-.0024,0,0),(0,0,h-.0024),uv=u)
def P_atm(W):
    """caixa eletronico de chao: x -.28...28, fundo em y=0, frente em y=-.62"""
    C=(.62,.61,.56);D_=(.085,.095,.12);X=.28
    pf=[(0,.03),(0,1.40),(-.30,1.40),(-.335,1.375),(-.395,1.075),(-.555,1.005),(-.600,.965),(-.600,.900),(-.540,.86),(-.540,.03)]
    W.prism('pext',pf,-X,X,C,r=.018);W.prism('pext',[(q[0]*(.985) if q[0]<-.05 else q[0]+.0,q[1]) for q in [(-.01,.05),(-.01,1.385),(-.30,1.385),(-.330,1.365),(-.392,1.070),(-.548,1.000),(-.592,.962),(-.592,.903),(-.532,.855),(-.532,.05)]],-X-.012,X+.012,D_,r=.018)
    W.bbox('pext',(-X+.01,-.52,0),(X-.01,-.01,.035),(.03,.03,.03),.004)
    # painel da tela (inclinado)
    a=np.array([-.395,1.075]);b=np.array([-.335,1.375]);L=np.linalg.norm(b-a);an=math.atan2((b-a)[0],(b-a)[1]);W.push((0,a[0],a[1]),rx=-an)
    W.bbox('plast',(-.205,-.016,.028),(.205,.004,L-.018),(.055,.058,.066),.008,div=.2);x0,x1,z0,z1=-.150,.150,.050,L-.040
    for p_,q_ in(((x0-.018,z1),(x1+.018,z1+.014)),((x0-.018,z0-.014),(x1+.018,z0)),((x0-.018,z0),(x0,z1)),((x1,z0),(x1+.018,z1))): W.bbox('plast',(p_[0],-.028,p_[1]),(q_[0],-.012,q_[1]),(.03,.032,.036),.004,div=.2)
    u=Q(W,'atm_tela');W.grid('q_E',lambda s,t:(x0+(x1-x0)*s,-.0165-.006*(1-(2*s-1)**2)*(1-(2*t-1)**2),z0+(z1-z0)*t),10,8,u,e=(1.35,0))
    for s in(-1,1):
        for i in range(3): W.bbox('metal',(s*.184-.011,-.026,.075+i*.062),(s*.184+.011,-.014,.095+i*.062),(.58,.58,.58),.002)
    W.pop()
    # console: teclado, leitor de cartao, recibo
    a=np.array([-.555,1.005]);b=np.array([-.395,1.075]);L=np.linalg.norm(b-a);an=math.atan2((b-a)[1],(b-a)[0]);W.push((0,a[0],a[1]),rx=an-PI/2+PI/2)
    W.push((0,0,0),rx=PI/2) if 0 else None
    # plano local: x, y ao longo da rampa, z normal
    W.bbox('plast',(-.125,.012,-.004),(.105,L-.012,.007),(.05,.052,.058),.004,div=.2)
    for i in range(16):
        r,c=divmod(i,4);kx=-.095+c*.048+(.010 if c==3 else 0);ky=L-.036-r*.033;kw=.040 if c<3 else .052;u=Q(W,'tk_%d'%i);W.bbox('metal',(kx-kw/2,ky-.0135,.006),(kx+kw/2,ky+.0135,.0125),(.66,.66,.64),.0022,div=9);W.quad('q_sig',(kx-kw/2+.004,ky-.011,.0128),(kw-.008,0,0),(0,.022,0),uv=u)
    W.bbox('plast',(.135,L-.078,-.004),(.250,L-.022,.016),(.07,.075,.09),.006);W.bbox('paint',(.152,L-.052,.0155),(.233,L-.048,.0168),(.004,.004,.004),.0004);W.bbox('emit',(.156,L-.036,.0155),(.170,L-.031,.018),(.1,1,.25),.0015,e=(2.4,0));W.bbox('metal',(.165,L-.0595,.0155),(.220,L-.0565,.0175),(.6,.6,.6),.0008)
    W.quad('q_sig',(-.255,.030,.0012),(.118,0,0),(0,.082,0),uv=Q(W,'atm_inst'));W.pop()
    # saida do dinheiro na frente do console, recibo, fechaduras, adesivos
    W.bbox('metal',(-.120,-.6045,.905),(.120,-.596,.958),(.45,.46,.47),.004,div=.2);W.bbox('paint',(-.100,-.6055,.922),(.100,-.6035,.936),(.003,.003,.003),.0005)
    W.bbox('metal',(.160,-.6045,.918),(.235,-.596,.948),(.45,.46,.47),.003);W.bbox('paint',(.168,-.6055,.930),(.227,-.6035,.935),(.003,.003,.003),.0004);W.grid('fab',lambda s,t:(.172+.05*s,-.606-.030*t-.0,.932-.045*t*t),3,5,(0,0,1,1),(.86,.85,.80),flip=True)
    W.bbox('paint',(-X+.026,-.5412,.085),(X-.026,-.5385,.800),(.004,.004,.004),.0004);W.bbox('pext',(-X+.030,-.5475,.090),(X-.030,-.5385,.795),C,.004,div=.2)
    for z in(.68,.24): W.push((X-.065,-.5475,z),rx=PI/2);W.lathe('metal',[(.0165,0),(.0165,.004),(.012,.007),(.0065,.007),(.006,.004),(1e-4,.004)],20,ST,cap=False);W.bbox('paint',(-.0012,-.005,.0041),(.0012,.005,.0046),(.01,.01,.01),.0002);W.pop()
    W.quad('q_sig',(-.120,-.5482,.700),(.190,0,0),(0,0,.0543),uv=Q(W,'atm_adesivos'))
    for i in range(6): W.bbox('paint',(-.11,-.5484,.130+i*.017),(.11,-.5470,.137+i*.017),(.01,.01,.01),.0004)
    # luminoso
    W.bbox('pext',(-.215,-.250,1.40),(.215,-.060,1.425),D_,.004);W.bbox('pext',(-.300,-.290,1.425),(.300,-.045,1.635),(.045,.10,.28),.016,div=.2);W.bbox('metal',(-.288,-.2965,1.438),(.288,-.288,1.622),(.5,.5,.52),.003);W.quad('q_E',(-.278,-.2972,1.448),(.556,0,0),(0,0,.164),uv=Q(W,'atm_topo'),e=(2.0,0))
    W.pipe('rub',[(.18,-.02,.25),(.24,-.012,.10),(.33,-.010,.03),(.42,-.006,.10),(.45,-.004,.30)],.0045,8,(.03,.03,.03))
def P_urso(W,c,b=(.88,.80,.68),olho=(.01,.01,.012),gravata=(.70,.06,.08),seg=18):
    """bicho de pelucia sentado, ~27 cm, costuras e focinho bordado"""
    q=lambda p,r,col,sc=(1,1,1),m='fab',s=seg,n=11:W.ball(m,p,r,col,s,n,sc);cd=tuple(x*.82 for x in c)
    q((0,.004,.078),.080,c,(1,.90,1.04));q((0,-.028,.074),.060,b,(1,.86,1.05));q((0,-.012,.196),.069,c,(1.06,.96,.98))
    for s in(-1,1):
        q((s*.056,.0,.252),.027,c,(1,.62,1),s=14,n=9);q((s*.056,-.010,.252),.0185,b,(1,.5,1),s=12,n=8)
        W.push((s*.074,-.026,.118),ry=s*.62,rx=.5);q((0,0,-.022),.030,c,(.92,.92,1.75),s=14,n=9);W.pop()
        W.push((s*.052,-.070,.034),rz=-s*.35);q((0,-.012,0),.034,c,(1,1.7,.98),s=14,n=9);q((0,-.066,.002),.0245,b,(1,.24,1),s=12,n=8);[q((-.013+.013*k,-.0715,.017),.0048,cd,(1,.4,1),s=8,n=5) for k in range(3)];q((0,-.0720,-.003),.0085,cd,(1,.3,.85),s=10,n=6);W.pop()
        q((s*.0265,-.0705,.211),.0078,olho,(1,.7,1),'gloss',12,8);W.ball('emit',(s*.0245,-.0758,.2145),.0013,(.8,.8,.8),6,4)
    q((0,-.066,.182),.0315,b,(1.12,.80,.86),s=16,n=10);q((0,-.0915,.193),.0095,(.05,.03,.03),(1.25,.6,.85),'gloss',12,8);W.tube('fab',[(0,-.0925,.186),(0,-.0918,.174)],.0011,5,(.08,.05,.05))
    for s in(-1,1): W.pipe('fab',[(0,-.0918,.174),(s*.008,-.0905,.169),(s*.015,-.0880,.172)],.0011,5,(.08,.05,.05),3)
    if gravata:
        for s in(-1,1): W.ball('fab',(s*.021,-.063,.142),.017,gravata,12,7,(1.25,.45,.85))
        W.ball('fab',(0,-.069,.142),.0085,tuple(x*.7 for x in gravata),10,6)
def P_grua(W):
    """maquina de ursinho: x -.46...46, y -.46...46 (frente -y), base .82, vidro ate 1.72, letreiro ate 2.06"""
    q=.46;C=(.52,.05,.24);K_=(.045,.045,.05)
    W.bbox('pext',(-q,-q,.05),(q,q,.80),C,.014,div=.2);W.bbox('pext',(-q+.03,-q+.03,0),(q-.03,q-.03,.055),(.02,.02,.022),.004)
    for z in(.055,.785):
        for a,b in(((-q-.006,-q-.006),(q+.006,-q+.010)),((-q-.006,q-.010),(q+.006,q+.006)),((-q-.006,-q),(-q+.010,q)),((q-.010,-q),(q+.006,q))): W.bbox('metal',(a[0],a[1],z),(b[0],b[1],z+.026),(.62,.62,.64),.005,div=.3)
    # porta do premio e ficheiro
    W.bbox('metal',(-.34,-q-.012,.16),(-.06,-q+.002,.44),(.50,.50,.52),.006,div=.2);W.bbox('paint',(-.315,-q-.0125,.185),(-.085,-q+.01,.415),(.006,.006,.007),.001);W.push((0,-q-.004,.410),rx=-.10);W.bbox('plast',(-.312,-.004,-.216),(-.088,.002,0),(.10,.10,.11),.003);W.quad('q_sig',(-.245,-.0046,-.135),(.09,0,0),(0,0,.037),uv=Q(W,'push'));W.pop()
    W.bbox('metal',(.10,-q-.010,.18),(.34,-q+.002,.60),(.30,.31,.33),.005,div=.2);W.bbox('metal',(.125,-q-.014,.42),(.315,-q-.008,.575),(.62,.62,.63),.003)
    for x in(.175,.265): W.bbox('paint',(x-.0022,-q-.0148,.505),(x+.0022,-q-.0135,.545),(.004,.004,.004),.0003);W.bbox('emit',(x-.018,-q-.0165,.448),(x+.018,-q-.0135,.484),(1,.28,.05),.002,e=(1.6,0));W.push((x,-q-.0135,.525),rx=PI/2);W.lathe('metal',[(.030,0),(.030,.001),(.027,.0015)],22,(.75,.75,.76),cap=False);W.pop()
    W.bbox('paint',(.155,-q-.0112,.215),(.285,-q-.009,.285),(.005,.005,.006),.001);W.push((.22,-q-.010,.355),rx=PI/2);W.lathe('metal',[(.013,0),(.013,.004),(.006,.005),(1e-4,.003)],16,ST,cap=False);W.pop()
    # painel de comando
    W.prism('pext',[(-q+.01,.70),(-q-.135,.735),(-q-.150,.752),(-q-.145,.772),(-q-.02,.815),(-q+.01,.815)],-.40,.40,(.085,.085,.095),r=.007);an=math.atan2(.043,.125);W.push((0,-q-.145,.772),rx=an)
    W.quad('signs',(-.38,.012,.0010),(.76,0,0),(0,.105,0),uv=W.uvr('signs','claw',(0,.0,1,.30)),col=(.55,.5,.6));W.push((-.20,.064,.0));W.lathe('plast',[(.034,.001),(.034,.005),(.022,.010),(.014,.020),(1e-4,.021)],22,(.02,.02,.022),cap=False);W.push((0,0,.012),ry=.12,rx=.08);cyl(W,'metal',(0,0,0),.0055,.062,seg=12,col=ST);W.ball('gloss',(0,0,.077),.0205,(.75,.03,.03),18,12);W.pop();W.pop()
    W.push((.16,.064,.0));W.lathe('metal',[(.030,.001),(.030,.007),(.025,.009)],24,ST,cap=False);W.lathe('emit',[(.0245,.006),(.0235,.015),(.016,.0185),(1e-4,.0195)],24,(1,.10,.05),cap=False,e=(1.5,0));W.pop();W.pop()
    # vitrine: cantoneiras, fundo, piso, calha do premio
    for sx in(-1,1):
        for sy in(-1,1): W.bbox('metal',(sx*q-(.022 if sx>0 else 0),sy*q-(.022 if sy>0 else 0),.811),(sx*q+(0 if sx>0 else .022),sy*q+(0 if sy>0 else .022),1.73),(.62,.62,.64),.004,div=.3)
    W.quad('gloss',(q-.024,q-.0235,.815),(-2*q+.048,0,0),(0,0,.91),col=(.20,.09,.30),div=(4,4));W.quad('gloss',(-q+.024,q-.024,.815),(2*q-.048,0,0),(0,0,.91),col=(.20,.09,.30),div=(4,4));W.quad('fab',(-q+.01,-q+.01,.8155),(2*q-.02,0,0),(0,2*q-.02,0),col=(.30,.12,.34),div=(5,5))
    for a,b in(((-.435,-.205,.816),(-.165,-.200,1.055)),((-.170,-.435,.816),(-.165,-.200,1.055))): W.bbox('plast',a,b,(.55,.58,.62),.002);W.bbox('metal',(a[0]-.002,a[1]-.002,1.050),(b[0]+.002,b[1]+.002,1.060),ST,.002)
    W.quad('paint',(-.435,-.435,.8165),(.265,0,0),(0,.230,0),col=(.004,.004,.005))
    # teto, trilhos, carrinho, garra
    W.bbox('pext',(-q,-q,1.72),(q,q,2.06),(.24,.05,.32),.018,div=.2);W.bbox('metal',(-q-.004,-q-.006,1.725),(q+.004,-q+.010,1.747),(.6,.6,.62),.004,div=.3);W.bbox('metal',(-q-.004,-q-.006,2.030),(q+.004,-q+.010,2.050),(.6,.6,.62),.004,div=.3)
    W.quad('signE',(-q+.03,-q-.0015,1.757),(2*q-.06,0,0),(0,0,.262),uv=W.uvr('signs','claw'),e=(2.0,0));W.bbox('plast',(-q+.05,-q+.045,1.700),(q-.05,-q+.085,1.722),(.8,.8,.8),.004);W.quad('emit',(-q+.06,-q+.080,1.6995),(2*q-.12,0,0),(0,-.030,0),col=(1,.60,.88),e=(4.2,0))
    for y in(-.20,.24): W.bbox('metal',(-q+.03,y-.010,1.668),(q-.03,y+.010,1.688),(.5,.5,.52),.003,div=.4)
    gx,gy=.07,.03;W.bbox('metal',(gx-.016,-.24,1.650),(gx+.016,.28,1.668),(.5,.5,.52),.003,div=.4);W.bbox('plast',(gx-.055,gy-.050,1.600),(gx+.055,gy+.050,1.652),(.12,.12,.13),.007);W.push((gx,gy,1.585));W.lathe('metal',[(.030,0),(.030,.016)],20,ST);W.pop()
    W.tube('rub',[(gx,gy,1.59),(gx+.002,gy,1.50),(gx,gy,1.395)],.0032,8,(.05,.05,.05));W.push((gx,gy,1.300));W.lathe('metal',[(.010,.100),(.022,.092),(.034,.074),(.036,.030),(.028,.016),(.012,.006),(1e-4,.004)][::-1],22,ST,cap=False)
    for k in range(3):
        W.push((0,0,.018),rz=k*2*PI/3+.4);W.bbox('metal',(.022,-.007,-.004),(.046,.007,.010),ST,.002);W.pipe('metal',[(.040,0,.004),(.078,0,-.008),(.092,0,-.050),(.074,0,-.100),(.048,0,-.128)],.0052,10,ST);W.bbox('metal',(.030,-.013,-.136),(.052,.013,-.124),ST,.002);W.pop()
    W.pop()
def P_rasp(W):
    """expositor de raspadinhas em acrilico: 10 rolos, x -.33...33, frente -y"""
    R=random.Random(3);X=.335;K_=(.05,.05,.055)
    W.bbox('plast',(-X,-.17,0),(X,.02,.022),K_,.005,div=.2)
    for s in(-1,1): W.prism('plast',[(-.165,.020),(-.165,.045),(-.075,.435),(.010,.435),(.010,.020)],s*(X-.004)-.004,s*(X-.004)+.004,K_,r=.008)
    W.bbox('plast',(-X,-.080,.425),(X,.012,.520),(.62,.07,.05),.006,div=.2);W.quad('q_sig',(-X+.012,-.0806,.432),(2*X-.024,0,0),(0,0,.081),uv=Q(W,'rs_top'))
    an=math.atan2(.090,.390)
    for r in range(2):
        for c in range(5):
            x=-.262+c*.131;z=.040+r*.195;y=-.160+z*.090/.39-.0
            W.push((x,y+.012,z),rx=-an);w,h=.116,.170
            W.bbox('plast',(-.061,.010,-.004),(.061,.014,h+.010),(.09,.09,.10),.001);k=(r*5+c)
            u=Q(W,'rs%d'%k);W.grid('q_sig',lambda a,b:(-w/2+w*a,-.0025-.010*math.sin(PI*b)*(1 if k%3 else .6)-(.010*max(0,.10-b)*10 if k in(3,8) else 0),h*b),2,8,u)
            # rolo atras
            W.push((-.052,.040,h*.55),ry=PI/2);W.lathe('fab',[(.008,0),(.030-.010*(k%3),0),(.030-.010*(k%3),.104),(.008,.104)],18,(.80,.78,.72),cap=False);W.pop()
            W.bbox('metal',(-.060,-.0085,-.006),(.060,-.004,.004),(.70,.70,.71),.001);W.pop()
        for c in range(6): x=-.3275+c*.131;z=.034+r*.195;W.push((x,-.160+z*.09/.39+.008,z),rx=-an);W.bbox('plast',(-.0018,-.010,0),(.0018,.012,.182),(.60,.64,.68),.0006);W.pop()
def P_pinpad(W):
    """maquininha de cartao dos anos 90 num suporte, de frente para quem olha de -y"""
    K_=(.075,.077,.085);W.bbox('plast',(-.055,-.055,0),(.055,.065,.010),(.05,.05,.055),.004);W.prism('plast',[(-.02,.008),(.05,.008),(.045,.045),(.02,.040)],-.028,.028,(.05,.05,.055),r=.004)
    W.push((0,-.065,.022),rx=.42)
    W.bbox('plast',(-.046,0,0),(.046,.170,.026),K_,.007,div=.2);W.bbox('plast',(.046,.006,.002),(.062,.164,.038),K_,.004,div=.2);W.bbox('paint',(.0515,.004,.020),(.0545,.166,.0386),(.003,.003,.003),.0003)
    W.bbox('plast',(-.038,.118,.024),(.038,.160,.0285),(.02,.02,.022),.002);W.quad('q_E',(-.033,.123,.0288),(.066,0,0),(0,.031,0),uv=Q(W,'pin_lcd'),e=(.32,0))
    for i in range(16):
        r,c=divmod(i,4);kx=-.0315+c*.021;ky=.103-r*.0255;w,h=.0172,.0190;W.bbox('plast',(kx-w/2,ky-h/2,.025),(kx+w/2,ky+h/2,.0305),(.62,.62,.60),.002,div=9);W.quad('q_sig',(kx-w/2+.0015,ky-h/2+.0015,.0308),(w-.003,0,0),(0,h-.003,0),uv=Q(W,'tk_%d'%i))
    W.pop()
    P=[];
    for i in range(120): t=i/119;a=t*2*PI*22;P.append((.02+.10*t+.0065*math.cos(a),.085+.05*math.sin(t*PI),.012+.0065*math.sin(a)+.004))
    W.tube('rub',P,.0019,5,(.03,.03,.032))
# ------------------------------------------------------------------ comida
def P_rolinhos(W):
    """chapa de salsicha com rolos, cupula de vidro curvo e luz: x -.44...44, y -.27...25"""
    X=.44
    W.prism('metal',[(.25,.014),(.25,.150),(-.200,.112),(-.262,.090),(-.275,.070),(-.275,.014)],-X,X,(.70,.71,.72),r=.008);[W.push((sx*(X-.05),sy,0)) or W.lathe('rub',[(.018,0),(.018,.016)],14,(.03,.03,.03)) or W.pop() for sx in(-1,1) for sy in(-.22,.20)]
    W.bbox('paint',(-X+.028,-.185,.098),(X-.028,.225,.128),(.02,.018,.016),.002) if 0 else None
    for s in(-1,1): W.prism('metal',[(.240,.140),(.240,.185),(-.180,.146),(-.205,.128),(-.205,.105)],s*(X-.014)-.012,s*(X-.014)+.012,(.66,.67,.68),r=.008)
    n=11;R=random.Random(12);sp=.0375
    yz=lambda i:(-.170+i*sp,.134+i*sp*.0895)
    for i in range(n): y,z=yz(i);W.push((-X+.026,y,z),ry=PI/2);W.lathe('metal',[(.006,0),(.0135,.002),(.0135,2*X-.054),(.006,2*X-.052)],18,(.86,.86,.86),cap=False);W.pop()
    for i in range(0,n-1):
        y=(yz(i)[0]+yz(i+1)[0])/2;z=(yz(i)[1]+yz(i+1)[1])/2+.0205
        for k in range(3):
            if R.random()<.62:
                x=-.26+k*.255+R.uniform(-.02,.02);c=R.choice([(.36,.085,.035),(.42,.12,.05),(.27,.055,.025)]);L=.155;P=[];rr=.0128
                W.push((x,y,z),ry=PI/2,rz=R.uniform(-.01,.01));pr=[(1e-4,-L/2-.010),(rr*.55,-L/2-.007),(rr*.88,-L/2),(rr,-L/2+.010),(rr*1.02,0),(rr,L/2-.010),(rr*.88,L/2),(rr*.55,L/2+.007),(1e-4,L/2+.010)];W.lathe('gloss',pr,16,c,cap=False)
                for q in range(5): W.push((0,0,-L/2+.025+q*.026));W.lathe('gloss',[(rr*1.018,0),(rr*1.045,.002),(rr*1.018,.005)],16,tuple(v*.35 for v in c),cap=False);W.pop()
                W.pop()
    # painel frontal e botoes
    W.quad('q_sig',(-.21,-.2756,.024),(.42,0,0),(0,0,.040),uv=Q(W,'dogs'))
    for s in(-1,1): W.push((s*.31,-.275,.044),rx=PI/2);W.lathe('plast',[(.020,0),(.020,.004),(.0155,.006),(.0145,.022),(1e-4,.023)],22,(.03,.03,.035),cap=False);W.bbox('paint',(-.0012,.002,.0225),(.0012,.014,.0236),(.85,.85,.82),.0003);W.pop();W.push((s*.36,-.2755,.044),rx=PI/2);W.lathe('emit',[(.0052,0),(1e-4,.004)],10,(1,.35,.05),cap=False,e=(1.8,0));W.pop()
    # estrutura da cupula
    for s in(-1,1):
        W.pipe('metal',[(s*(X-.012),.225,.165),(s*(X-.012),.225,.36),(s*(X-.012),.205,.415),(s*(X-.012),.16,.430)],.0085,12,ST);W.bbox('metal',(s*(X-.012)-.010,-.215,.150),(s*(X-.012)+.010,-.195,.190),ST,.003)
    W.bbox('metal',(-X,.02,.422),(X,.235,.444),(.68,.69,.70),.006,div=.2);W.bbox('metal',(-X+.08,.07,.408),(X-.08,.13,.424),(.4,.4,.4),.003);W.quad('emit',(-X+.10,.115,.4075),(2*X-.20,0,0),(0,-.030,0),col=(1,.52,.20),e=(4.0,0));W.bbox('metal',(-X,.012,.420),(X,.024,.436),ST,.003,div=.3)
    # pinca
    W.push((.30,-.33,.004),rz=.3)
    for s in(-1,1): W.pipe('metal',[(-.12,s*.004,.006),(0,s*.012,.008),(.10,s*.018,.008)],.0028,8,ST);W.bbox('metal',(.085,s*.018-.010,.002),(.135,s*.018+.010,.006),ST,.002)
    W.pop()
VIDRO_ROL=[(-.205,.190),(-.245,.250),(-.225,.330),(-.130,.400),(.016,.428)]
def P_cafeteira(W,i,nivel=.7):
    IN=(.74,.745,.75);k=[(.42,.13,.07),(.86,.42,.10),(.10,.10,.11),(.16,.30,.20)][i%4]
    W.bbox('plast',(-.135,-.155,0),(.135,.140,.036),(.05,.05,.055),.010,div=.2)
    W.lathe('metal',[(.116,.036),(.122,.042),(.122,.052),(.1185,.058),(.1185,.146),(.1200,.150),(.1200,.156),(.1185,.160),(.1185,.334),(.1225,.340),(.1235,.350),(.1225,.360),(.1175,.364),(.1130,.376),(.1000,.390),(.0780,.402),(.0480,.411),(.0350,.414),(.0350,.418),(1e-4,.419)],56,IN,cap=False)
    W.push((0,0,.417));W.lathe('plast',[(.0310,0),(.0345,.004),(.0355,.014),(.0345,.022),(.0290,.028),(.0140,.031),(1e-4,.0315)],30,(.035,.035,.04),cap=False);W.pop()
    for s in(-1,1): W.pipe('plast',[(s*.116,.0,.300),(s*.140,0,.296),(s*.146,0,.262),(s*.140,0,.228),(s*.116,0,.224)],.0085,12,(.035,.035,.04))
    # torneira
    W.push((0,-.116,.092),rx=PI/2);W.lathe('metal',[(.020,-.004),(.020,.006),(.015,.012),(.0125,.014),(.0125,.050)],24,ST,cap=False);W.pop();W.pipe('metal',[(0,-.160,.092),(0,-.176,.089),(0,-.183,.076),(0,-.183,.058)],.0105,14,ST);cyl(W,'metal',(0,-.172,.100),.0075,.020,seg=12,col=ST);W.push((0,-.172,.118),rx=-.25);W.bbox('plast',(-.0080,-.0085,0),(.0080,.0060,.050),(.035,.035,.04) if i!=1 else (.62,.24,.03),.0035);W.pop()
    # visor de nivel
    vx=.058;vy=-math.sqrt(.1185**2-vx**2)-.008;W.tube('pet',[(vx,vy,.176),(vx,vy,.176+.155*nivel)],.0056,12,(.085,.032,.012));W.tube('gloss',[(vx,vy,.176+.155*nivel),(vx,vy,.334)],.0056,12,(.70,.72,.72));[W.bbox('metal',(vx-.011,vy-.010,z_),(vx+.011,vy+.012,z_+.014),ST,.003) for z_ in(.164,.330)]
    # etiqueta colada na curva e luz
    u=W.uvr('mech','cf%d'%(i%4));a0,a1=-PI/2-.78,-PI/2+.10;W.grid('mech',lambda a,b:(.1192*math.cos(a0+(a1-a0)*a),.1192*math.sin(a0+(a1-a0)*a),.206+.050*b),10,1,u)
    a=-PI/2-.34;W.push((.1185*math.cos(a),.1185*math.sin(a),.292),rz=a+PI/2,rx=PI/2);W.lathe('metal',[(.0085,-.002),(.0085,.002),(.0060,.003)],14,ST,cap=False);W.lathe('emit' if i!=2 else 'plast',[(.0058,.002),(.0045,.0045),(1e-4,.0052)],12,(1,.09,.04) if i!=2 else (.16,.02,.02),cap=False,e=(1.7 if i!=2 else 0,0));W.pop()
def P_microondas(W):
    X,Y,Zz=.27,.36,.295;C=(.115,.118,.125);W.bbox('pext',(-X,-Y,.014),(X,0,Zz),C,.007,div=.2);[W.push((sx*(X-.04),sy,0)) or W.lathe('rub',[(.013,0),(.013,.016)],12,(.02,.02,.02)) or W.pop() for sx in(-1,1) for sy in(-Y+.04,-.04)]
    y=-Y;W.bbox('plast',(-X+.004,y-.026,.020),(X-.125,y,Zz-.006),(.055,.057,.062),.007,div=.2);W.bbox('gloss',(-X+.036,y-.0275,.062),(X-.170,y-.025,Zz-.046),(.012,.013,.015),.002)
    for i in range(13):
        for j in range(7): W.quad('paint',(-X+.060+i*.0165,y-.0278,.088+j*.0205),(.0045,0,0),(0,0,.0045),col=(.045,.047,.05))
    W.pipe('metal',[(X-.142,y-.026,.062),(X-.142,y-.056,.070),(X-.142,y-.058,.155),(X-.142,y-.056,.238),(X-.142,y-.026,.246)],.0075,12,ST)
    W.bbox('plast',(X-.121,y-.018,.020),(X-.004,y,Zz-.006),(.055,.057,.062),.006,div=.2);W.quad('q_sig',(X-.112,y-.0185,.028),(.099,0,0),(0,0,.236),uv=Q(W,'mo_painel'));u=Q(W,'mo_painel',(.09,.04,.91,.20));W.quad('q_E',(X-.103,y-.0190,.2168),(.0794,0,0),(0,0,.0382),uv=u,e=(1.0,0))
    for i in range(7): W.bbox('paint',(X-.0005,-.28+i*.028,.20),(X+.0008,-.268+i*.028,.255),(.01,.01,.01),.0004)
def P_copos(W,n=5):
    for i in range(n):
        W.push((0,i*.098,0))
        for h in range(7):
            z=h*.0125;W.push((0,0,z));W.lathe('fab',[(.0290,0),(.0405,.105),(.0425,.107),(.0425,.110),(.0400,.110)] if h==6 else [(.0385,.090),(.0405,.105),(.0425,.107),(.0425,.110),(.0400,.110)],22,(.84,.80,.72) if i%2 else (.62,.22,.14),cap=False);W.pop()
        W.push((0,0,0));W.lathe('fab',[(.0290,0),(.0398,.098)],22,(.84,.80,.72) if i%2 else (.62,.22,.14),cap=False);W.lathe('fab',[(.0395,.178),(1e-4,.08)],18,(.45,.42,.38),cap=False);W.pop();W.pop()
def P_acucar(W):
    W.bbox('plast',(-.10,-.06,0),(.10,.06,.075),(.06,.06,.065),.005);R=random.Random(2)
    for c in range(3):
        W.bbox('paint',(-.092+c*.063,-.052,.071),(-.034+c*.063,.052,.0765),(.012,.012,.012),.001)
        for k in range(11): W.push((-.063+c*.063+R.uniform(-.002,.002),-.045+k*.009,.050),rx=R.uniform(-.12,.12));W.bbox('fab',(-.025,-.0008,0),(.025,.0008,.052),[(.86,.86,.84),(.90,.66,.72),(.70,.80,.92)][c],.0004);W.pop()
# ------------------------------------------------------------------ teto
def P_troffer(W,ee=(4.2,0),em=(.80,1,.82)):
    """luminaria embutida 2x4: ocupa 1 placa de .61 x 1.22; z=0 e o plano do forro, corpo para cima"""
    a,b=.305,.61;C=(.72,.715,.67);R=random.Random(1)
    for p,q in(((-a,-b),(a,-b+.022)),((-a,b-.022),(a,b)),((-a,-b),(-a+.022,b)),((a-.022,-b),(a,b))): W.bbox('pext',(p[0],p[1],-.010),(q[0],q[1],.004),C,.003,div=.3)
    # caixa funda com refletores curvos
    ax,by=a-.022,b-.022;D=.085
    for s in(-1,1): W.quad('gloss',(s*ax,-by if s<0 else by,0),(0,2*by*(1 if s<0 else -1),0),(0,0,D),col=(.62,.62,.58),div=(4,1));W.quad('gloss',(-ax if s>0 else ax,s*by,0),(2*ax*(1 if s>0 else -1),0,0),(0,0,D),col=(.62,.62,.58),div=(2,1))
    W.grid('gloss',lambda u,v:(-ax+2*ax*u,-by+2*by*v,D-.030*abs(math.cos(u*PI*2))**2),20,4,(0,0,1,1),(.70,.70,.66),flip=True)
    aceso=ee is not None;morto=False
    for x in(-ax/2,ax/2):
        W.push((x,-by+.035,.040),rx=-PI/2);W.lathe('emit' if aceso and not morto else 'gloss',[(.0127,.030),(.0127,2*by-.100)],14,em if aceso else (.50,.50,.46),cap=False,e=ee if aceso else (0,0));W.lathe('metal',[(1e-4,0),(.0127,0),(.0127,.030)],14,(.55,.55,.56),cap=False);W.push((0,0,2*by-.100));W.lathe('metal',[(.0127,0),(.0127,.030),(1e-4,.030)],14,(.55,.55,.56),cap=False);W.pop();W.pop()
        for s in(-1,1): W.bbox('plast',(x-.018,s*(by-.012)-.014,.020),(x+.018,s*(by-.012)+.014,.062),(.75,.74,.70),.003)
    # grelha parabolica
    for i in range(1,3): x=-ax+2*ax*i/3;W.bbox('metal',(x-.0016,-by,.002),(x+.0016,by,.030),(.66,.67,.66),.0004,div=.4)
    for j in range(1,9): y=-by+2*by*j/9;W.bbox('metal',(-ax,y-.0016,.002),(ax,y+.0016,.030),(.66,.67,.66),.0004,div=.4)
def P_difusor(W):
    """grelha de ar 60x60 com aletas inclinadas"""
    a=.305;C=(.60,.59,.54)
    for p,q in(((-a,-a),(a,-a+.030)),((-a,a-.030),(a,a)),((-a,-a),(-a+.030,a)),((a-.030,-a),(a,a))): W.bbox('pext',(p[0],p[1],-.012),(q[0],q[1],.004),C,.004,div=.3)
    for i in range(13): y=-a+.050+i*.0425;W.prism('pext',[(y,-.006),(y+.0025,-.007),(y+.024,.020),(y+.0215,.022)],-a+.030,a-.030,C)
    W.quad('paint',(-a+.03,a-.03,.055),(2*a-.06,0,0),(0,-2*a+.06,0),col=(.006,.006,.006));[W.quad('paint',o,u,(0,0,.055),col=(.012,.012,.012)) for o,u in(((-a+.03,a-.03,0),(2*a-.06,0,0)),((a-.03,-a+.03,0),(-2*a+.06,0,0)),((-a+.03,-a+.03,0),(0,2*a-.06,0)),((a-.03,a-.03,0),(0,-2*a+.06,0)))]
def P_camera(W,giro=0.):
    """camera de seguranca com suporte; parede em y=0, olhando para -y e para baixo"""
    C=(.66,.655,.62);W.push((0,0,0),rx=PI/2);W.lathe('metal',[(.042,0),(.042,.006),(.036,.010),(.018,.014),(.014,.050)],24,C,cap=False);W.pop();[paraf(W,q*.028,-.007,z,.0045) for q in(-1,1) for z in(-.018,.018)]
    W.pipe('metal',[(0,-.045,0),(0,-.075,-.004),(0,-.092,-.022),(0,-.094,-.050)],.0115,14,C);W.ball('metal',(0,-.094,-.056),.018,C,16,10);W.push((0,-.094,-.066),rz=giro);W.push((0,-.011,-.016),rx=.30)
    W.bbox('pext',(-.040,-.175,-.036),(.040,.075,.036),C,.008,div=.2);W.bbox('pext',(-.047,-.215,.034),(.047,.080,.042),C,.004,div=.2);[W.bbox('pext',(s*.047-.003,-.205,.010),(s*.047+.003,.070,.040),C,.002,div=.2) for s in(-1,1)]
    W.push((0,-.172,0),rx=PI/2);W.lathe('plast',[(.030,0),(.030,.022),(.026,.024),(.024,.014)],26,(.03,.03,.033),cap=False);W.lathe('gloss',[(.024,.013),(.015,.018),(1e-4,.020)],24,(.010,.012,.022),cap=False);W.pop();W.ball('emit',(.029,-.1755,-.026),.0030,(1,.05,.03),8,6)
    W.pop();W.pop();W.pipe('rub',[(0,-.035,-.085),(0,.0,-.06),(.0,-.006,.03),(.012,-.004,.10)],.0045,8,(.03,.03,.03))
# ------------------------------------------------------------------ neon OPEN de tubo
def P_open(W):
    """x -.64...64, z 0...62, frente -y (rua). tubo de verdade sobre chapa preta vazada"""
    R_=(1,.13,.06);B_=(.18,.36,1);r=.0095
    def arc(cx,cz,rx,rz,a0,a1,n=18): return [(cx+rx*math.cos(a0+(a1-a0)*i/n),0,cz+rz*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
    W.bbox('plast',(-.655,.022,-.015),(.655,.030,.635),(.018,.018,.020),.004,div=.3)
    w,h=.62,.60;c=.10;P=[]
    for cx,cz,a in((w-c,h-c+.01,0),(-w+c,h-c+.01,PI/2),(-w+c,c+.01,PI),(w-c,c+.01,1.5*PI)): P+=arc(cx,cz,c,c,a,a+PI/2,9)
    P.append(P[0]);W.tube('emit',P,r,12,B_,e=(6.0,0))
    zc=.31;H=.155;s=.082
    def traco(pts): W.tube('emit',pts,r,12,R_,e=(7.5,0));[W.ball('emit',q,r*1.0,R_,10,6) for q in(pts[0],pts[-1])]
    traco(arc(-.405,zc,s,H,PI/2+.10,PI/2+2*PI-.10,36))
    traco([(-.245,0,zc-H),(-.245,0,zc+H-.02)]+arc(-.215,zc+H-.0,.0,.0,0,0,1)[:0]+[(-.235,0,zc+H)]+arc(-.185,zc+H*.52,.095,H*.48,PI/2,-PI/2,18)+[(-.228,0,zc+.006)])
    traco([(.150,0,zc+H),(.018,0,zc+H),(.004,0,zc+H-.014),(.004,0,zc-H+.014),(.018,0,zc-H),(.150,0,zc-H)]);traco([(.022,0,zc),(.126,0,zc)])
    traco([(.255,0,zc-H),(.255,0,zc+H-.01),(.268,0,zc+H-.004),(.432,0,zc-H+.004),(.445,0,zc-H+.01),(.445,0,zc+H)])
    for x,z in((-.405,zc-H),(-.245,zc-.05),(-.16,zc+H*.95),(.004,zc-.08),(.08,zc+H),(.255,zc-.06),(.445,zc+.06),(-.62,.31),(.62,.31),(0,.61),(0,.01)): cyl(W,'gloss',(x,.024,z),.0055,.022,'y',8,(.7,.72,.75))
    W.bbox('plast',(-.13,.030,.04),(.13,.085,.12),(.02,.02,.022),.006)
    for sx in(-1,1): W.pipe('rub',[(sx*.13,.055,.08),(sx*.26,.045,.05),(sx*.40,.036,.10)],.004,8,(.02,.02,.02))
# ------------------------------------------------------------------ produtos novos
def girar(W,r): W.push((0,r,0),rz=-PI/2-.17*2*PI)
def T_garrafa(W,m,uv,liq,tampa,forma,seg=16):
    """garrafa apoiada em z=0, encostada em y=0. devolve nada; medidas reais"""
    pr=dict(
     contorno=(.0355,.238,[(.62,.004),(.86,0),(.98,.006),(1,.016),(.97,.028),(.985,.045),(.93,.060),(.90,.072)],(.915,.074,.150),[(.92,.151),(.97,.160),(.99,.172),(.94,.186),(.74,.203),(.50,.217),(.42,.222)]),
     reta=(.0345,.232,[(.55,.004),(.82,0),(.97,.007),(1,.016),(1,.060),(.985,.064)],(.985,.065,.142),[(1,.143),(1,.150),(.95,.168),(.78,.188),(.52,.207),(.42,.214)]),
     gomos=(.0350,.236,[(.60,.004),(.84,0),(.97,.007),(1,.014),(.95,.022),(1,.030),(.95,.038),(1,.046),(.95,.054),(1,.062),(.975,.067)],(.975,.068,.138),[(1,.139),(1,.150),(.90,.172),(.70,.192),(.50,.209),(.42,.216)]),
     esporte=(.0385,.205,[(.70,.003),(.92,0),(1,.008),(1,.030),(.94,.040),(1,.050),(1,.058)],(.985,.059,.128),[(1,.129),(1,.138),(.93,.152),(.78,.165),(.62,.172)]),
     agua=(.0330,.222,[(.60,.004),(.86,0),(.97,.006),(1,.013),(.96,.020),(1,.027),(.96,.034),(1,.041),(.96,.048),(1,.055),(.97,.060)],(.97,.061,.118),[(1,.119),(.96,.127),(1,.135),(.96,.143),(1,.151),(.90,.170),(.66,.188),(.46,.199),(.42,.203)]),
     vidro=(.0310,.226,[(.66,.003),(.92,0),(1,.007),(1,.056)],(1.006,.057,.118),[(1,.119),(1,.128),(.92,.143),(.62,.166),(.45,.188),(.40,.206)]),
     dois=(.0540,.300,[(.55,.006),(.80,0),(.96,.010),(1,.026),(1,.090),(.99,.094)],(.99,.095,.190),[(1,.191),(1,.202),(.94,.226),(.74,.253),(.46,.272),(.30,.281)]))[forma]
    r,h,lo,(lr,l0,l1),up=pr;girar(W,r);dk=tuple(q*.92 for q in liq);nz=up[-1]
    W.lathe('pet',[(r*a,b) for a,b in lo]+[(r*lr*.995,l0)],seg,liq,cap=False);W.lathe(m,[(r*lr,l0),(r*lr,l1)],seg,uv=uv,cap=False)
    niv=up[max(1,len(up)-3)]
    W.lathe('pet',[(r*lr*.995,l1)]+[(r*a,b) for a,b in up],seg,liq,cap=False);rn=r*nz[0];zn=nz[1]
    if forma=='vidro': W.lathe('metal',[(rn*.98,zn),(rn*1.18,zn+.004),(rn*1.12,zn+.011),(rn*.82,zn+.0155),(1e-4,zn+.016)],seg,tampa,cap=False)
    else:
        W.lathe('pet',[(rn,zn),(rn*1.18,zn+.0015),(rn*1.18,zn+.003),(rn*.98,zn+.004)],seg,(.80,.83,.85),cap=False);c=1.10;H=h-zn-.004;W.lathe('plast',[(rn*c,zn+.0045),(rn*c*1.03,zn+.006),(rn*c*1.03,zn+.004+H*.90),(rn*c*.92,zn+.004+H),(1e-4,zn+.004+H)],seg,tampa,cap=False)
    W.pop();return r
def T_latinha(W,m,uv,r=.0330,h=.122,seg=18,fina=False):
    if fina: r,h=.0265,.157
    girar(W,r);M=(.80,.80,.81);W.lathe('metal',[(r*.70,.004),(r*.80,0),(r*.88,.002),(r*.985,.011)],seg,M,cap=False);W.lathe(m,[(r*.985,.011),(r,.016),(r,h-.019),(r*.955,h-.012),(r*.86,h-.005)],seg,uv=uv,cap=False)
    W.lathe('metal',[(r*.86,h-.005),(r*.870,h-.002),(r*.85,h),(r*.81,h-.001),(r*.785,h-.005),(r*.74,h-.0045),(1e-4,h-.0045)],seg,M,cap=False);W.bbox('metal',(-.0045,-.012,h-.0044),(.0045,.007,h-.0032),M,.0008,div=9);W.pop();return r
def T_pote(W,m,uv,cont,tampa,r=.040,h=.118,seg=20,mat='pet',lab=(.16,.72)):
    girar(W,r);W.lathe(mat,[(r*.80,.002),(r*.93,0),(r,.007),(r,h*lab[0])],seg,cont,cap=False);W.lathe(m,[(r*1.004,h*lab[0]),(r*1.004,h*lab[1])],seg,uv=uv,cap=False);W.lathe(mat,[(r,h*lab[1]),(r,h*.76),(r*.94,h*.81),(r*.90,h*.83)],seg,cont,cap=False);W.lathe('plast' if mat!='pet' else 'gloss',[(r*.93,h*.825),(r*.955,h*.835),(r*.955,h*.985),(r*.92,h),(1e-4,h)],seg,tampa,cap=False);W.pop();return r
def T_bisnaga(W,m,uv,cor,bico,seg=18):
    """ketchup e mostarda"""
    r=.031;h=.215;girar(W,r);W.lathe('plast',[(r*.75,.002),(r*.95,0),(r*1.02,.008),(r*1.02,.040),(r*.96,.046)],seg,cor,cap=False);W.lathe(m,[(r*.965,.047),(r*.965,.118)],seg,uv=uv,cap=False);W.lathe('plast',[(r*.96,.119),(r*1.0,.126),(r*.96,.140),(r*.72,.158),(r*.52,.166)],seg,cor,cap=False);W.lathe('plast',[(r*.58,.166),(r*.60,.168),(r*.56,.184),(r*.30,.190),(r*.13,h),(1e-4,h)],seg,bico,cap=False);W.pop();return r
def T_balde(W,m,uv,cor,tampa,r=.052,h=.150,seg=22):
    """lata de cafe / pote plastico"""
    girar(W,r);W.lathe('metal',[(r*.95,.001),(r*1.015,0),(r*1.015,.004),(r*.99,.006)],seg,(.76,.76,.77),cap=False);W.lathe(m,[(r*.99,.006),(r,.012),(r,h-.016),(r*.99,h-.012)],seg,uv=uv,cap=False);W.lathe('plast',[(r*1.0,h-.014),(r*1.03,h-.013),(r*1.03,h-.002),(r*1.0,h),(r*.9,h-.002),(1e-4,h-.002)],seg,tampa,cap=False);W.pop();return r
def T_disp(W,k,uvf,uvl,cor,w=.150,d=.20,h=.052,seed=0,n=None):
    """caixa expositora aberta com barras de doce de verdade dentro. frente em y=0"""
    R=random.Random(seed);t=.0016;hb=.075
    W.quad('q_box',(-w/2,0,0),(w,0,0),(0,0,h*.72),uv=uvf);W.quad('paint',(w/2,t,0),(-w,0,0),(0,0,h*.72),col=tuple(q*.5 for q in cor));W.quad('paint',(w/2,d,0),(-w,0,0),(0,0,hb),col=cor);W.quad('paint',(-w/2,d-t,0),(w,0,0),(0,0,hb),col=tuple(q*.7 for q in cor))
    for s in(-1,1):
        q=[(s*w/2,0,0),(s*w/2,d,0),(s*w/2,d,hb),(s*w/2,0,h*.72)];n1=np.array([s,0,0]);tri=[q[i] for i in(0,1,2,0,2,3)];tri=tri if s>0 else [q[i] for i in(0,2,1,0,3,2)];W.put('paint',tri,[tuple(n1)]*6,[(0,0)]*6,cor);W.put('paint',[tuple(np.array(p)-n1*t) for p in tri[::-1]],[tuple(-n1)]*6,[(0,0)]*6,tuple(q_*.6 for q_ in cor))
    W.quad('paint',(-w/2,t,.0015),(w,0,0),(0,d-t,0),col=tuple(q*.4 for q in cor))
    ny=5;dy=(d-.012)/ny;lay=2
    for l in range(lay):
        for i in range(ny):
            if l==lay-1 and i<(n if n is not None else R.randint(0,2)): continue
            y=.006+i*dy;z=.002+l*.0215+(.0)
            hh=.0195;bw=w-.012;ang=R.uniform(-.012,.012)
            W.push((0,y+dy*.5,z),rz=ang)
            def F(a,b): e=max(0,1-abs(2*a-1)**9);v=b*2-1;return((a-.5)*bw,v*dy*.455,hh*(.35+.65*(1-abs(v)**4))*(.25+.75*e))
            W.grid('q_foil',F,8,5,uvl);W.pop()
def T_barrasolta(W,uvl):
    def F(a,b): e=max(0,1-abs(2*a-1)**9);v=b*2-1;return((a-.5)*.138,.018+v*.0165,.019*(.35+.65*(1-abs(v)**4))*(.25+.75*e))
    W.grid('q_foil',F,8,5,uvl)
def T_revista(W,uv,seed=0):
    """revista encostada: 210x280mm, lombada, folhas, capa levemente curva"""
    R=random.Random(seed);w,h,t=.210,.280,.005+R.uniform(0,.003);c=R.uniform(.002,.006)
    F=lambda a,b:(-w/2+w*a,-c*math.sin(PI*a)*b*b-.0,h*b);W.grid('q_foil',F,6,5,uv);W.grid('q_pap',lambda a,b:(w/2-w*a,t+.0002-c*math.sin(PI*a)*b*b,h*b),4,3,(uv[0],uv[1],uv[0]+.0004,uv[1]+.0004),(.55,.54,.52))
    W.quad('fab',(w/2,0,0),(0,t,0),(0,0,h),col=(.80,.78,.72));W.quad('fab',(-w/2,t,0),(0,-t,0),(0,0,h),col=(.30,.28,.28));W.grid('fab',lambda a,b:(-w/2+w*a,-c*math.sin(PI*a)+t*b+.0*b,h),6,1,(0,0,1,1),(.80,.78,.72))
def P_portaurso(W): pass
# ------------------------------------------------------------------ carrinho, jornal, refrigerante, revisteiro
def roda(W,x,y,r=.062,giro=0.,trava=False):
    W.push((x,y,0),rz=giro);w=.032
    W.push((-w/2,.028,r),ry=PI/2);W.lathe('rub',[(r*.70,0),(r*.93,.001),(r,.006),(r,w-.006),(r*.93,w-.001),(r*.70,w)],26,(.035,.035,.038),cap=False);W.lathe('pext',[(1e-4,.004),(r*.30,.004),(r*.34,.008),(r*.62,.008),(r*.70,.003)],22,(.42,.42,.41),cap=False);W.lathe('pext',[(r*.70,w-.003),(r*.62,w-.008),(r*.34,w-.008),(r*.30,w-.004),(1e-4,w-.004)],22,(.42,.42,.41),cap=False);W.pop()
    for s in(-1,1): W.extr('metal',[(.052,r-.018),(.052,r+.018),(.020,2*r+.018),(-.030,2*r+.018),(.004,r-.018)],s*(w/2+.006)-.002,s*(w/2+.006)+.002,(.55,.55,.55))
    cyl(W,'metal',(-w/2-.012,.028,r),.007,w+.024,'x',12,(.6,.6,.6));W.bbox('metal',(-.030,-.040,2*r+.016),(.030,.044,2*r+.022),(.55,.55,.55),.002);W.push((0,0,2*r+.022));W.lathe('metal',[(.026,0),(.026,.012),(.020,.016)],18,(.5,.5,.5),cap=False);W.pop()
    if trava: W.bbox('pext',(-.018,.050,r+.035),(.018,.105,r+.047),(.50,.05,.04),.004)
    W.pop();return 2*r+.036
def P_carrinho(W):
    """carrinho de estoque de aco: x -.50...50, y -.30...30, bandejas em z .205 e .735, alca em +x"""
    A=(.10,.19,.30);X,Y=.46,.29;zr=0
    for sx in(-1,1):
        for sy in(-1,1): zr=roda(W,sx*(X-.07),sy*(Y-.055),giro=(sy*.5 if sx<0 else 0),trava=sx>0)
    def bandeja(z):
        W.bbox('pext',(-X+.004,-Y+.004,z-.004),(X-.004,Y-.004,z),A,.0015,div=.16)
        for s in(-1,1):
            W.extr('pext',[(s*Y,z-.030),(s*Y,z+.034),(s*(Y-.0035),z+.0365),(s*(Y-.010),z+.0365),(s*(Y-.010),z+.033),(s*(Y-.004),z+.0325),(s*(Y-.004),z-.030)][::-s],-X,X,A,div=.18);W.push((0,0,0),rz=PI/2);W.extr('pext',[(s*X,z-.030),(s*X,z+.034),(s*(X-.0035),z+.0365),(s*(X-.010),z+.0365),(s*(X-.010),z+.033),(s*(X-.004),z+.0325),(s*(X-.004),z-.030)][::-s],-Y,Y,A,div=.18);W.pop()
        for x in(-.22,.0,.22): W.bbox('pext',(x-.018,-Y+.006,z-.026),(x+.018,Y-.006,z-.004),tuple(q*.8 for q in A),.003,div=.3)
        # tapete de borracha com nervuras
        W.bbox('rub',(-X+.016,-Y+.016,z),(X-.016,Y-.016,z+.005),(.035,.035,.037),.002,div=.3);[W.bbox('rub',(-X+.03,-Y+.040+i*.0425,z+.0045),(X-.03,-Y+.046+i*.0425,z+.0068),(.045,.045,.047),.0008,div=.9) for i in range(12)]
    bandeja(.205);bandeja(.735)
    for sx in(-1,1):
        for sy in(-1,1):
            W.extr('pext',[(0,0)],0,1) if 0 else None;x0=sx*(X+.002);y0=sy*(Y+.002)
            W.bbox('pext',(min(x0,x0-sx*.036),min(y0,y0-sy*.004),zr),(max(x0,x0-sx*.036),max(y0,y0-sy*.004),.772),A,.0015,div=.12);W.bbox('pext',(min(x0,x0-sx*.004),min(y0,y0-sy*.036),zr),(max(x0,x0-sx*.004),max(y0,y0-sy*.036),.772),A,.0015,div=.12)
            for z in(.195,.225,.725,.755): W.push((x0-sx*.018,y0,z),rx=PI/2*(1 if sy<0 else -1));W.lathe('metal',[(.0068,0),(.0068,.004),(.004,.0055),(1e-4,.0055)],6,(.62,.62,.62),cap=False,smooth=False);W.pop()
    # alca em tubo dobrado com manopla
    P=[(X-.02,-Y+.045,.60),(X+.018,-Y+.045,.70),(X+.045,-Y+.045,.86),(X+.090,-Y+.050,.985),(X+.105,-Y+.085,1.005),(X+.105,0,1.005),(X+.105,Y-.085,1.005),(X+.090,Y-.050,.985),(X+.045,Y-.045,.86),(X+.018,Y-.045,.70),(X-.02,Y-.045,.60)]
    W.pipe('metal',P,.0135,14,(.66,.66,.67),5);W.tube('rub',[(X+.105,-.13,1.005),(X+.105,.13,1.005)],.0185,16,(.04,.04,.043));[W.push((X+.105,s*.13-(.004 if s<0 else -.0),1.005),rx=PI/2) or W.lathe('rub',[(.0215,-.004),(.0215,.004)],16,(.04,.04,.043)) or W.pop() for s in(-1,1)]
    W.quad('q_sig',(-.135,-Y-.0042,.706),(.27,0,0),(0,0,.0445),uv=Q(W,'cx5',(.05,.18,.95,.42)),col=(.8,.8,.8))
def P_jornal(W,n=5):
    """jornal dobrado ao meio, .29 x .38, folhas levemente abertas"""
    w,h=.29,.37;R=random.Random(8)
    for i in range(n):
        z=.0012+i*.0028;c=.004+.010*(i/(n-1))**2;a=R.uniform(-.018,.018);W.push((R.uniform(-.004,.004),R.uniform(-.004,.004),0),rz=a);u=Q(W,'jornal') if i==n-1 else Q(W,'jornal',(.05,.55,.95,.98))
        f=lambda s,t:(-w/2+w*s,-h/2+h*t,z+c*(s**3)*(.4+.6*t)+.0022*math.sin(s*7+t*5+i));W.grid('q_pap',f,8,8,u);W.grid('q_pap',lambda s,t:(lambda p:(p[0],p[1],p[2]-.0012))(f(1-s,t)),4,4,u,(.55,.54,.50));W.pop()
    W.push((-w/2,-h/2,0),rx=-PI/2);W.lathe('q_pap',[(.0075,-h),(.0075,0)][::-1],10,(.86,.84,.78),uv=Q(W,'jornal',(.0,.5,.03,.9)),cap=False) if 0 else None;W.pop()
def P_refri(W):
    """maquina de refrigerante de balcao: x -.62...62, y -.30...26, z 0...86"""
    K_=(.085,.087,.095);C=(.40,.035,.035);X=.60
    W.bbox('metal',(-X-.02,-.300,.012),(X+.02,.26,.060),(.60,.61,.62),.006,div=.2);[cyl(W,'rub',(sx*.54,sy,0),.018,.014,seg=12,col=(.03,.03,.03)) for sx in(-1,1) for sy in(-.24,.20)]
    W.bbox('paint',(-X+.02,-.285,.050),(X-.02,-.055,.0615),(.012,.012,.013),.001)
    for i in range(48): x=-X+.034+i*(2*X-.068)/47;W.bbox('metal',(x-.0035,-.283,.060),(x+.0035,-.057,.066),(.62,.63,.64),.0012,div=.9)
    for y in(-.225,-.115): W.bbox('metal',(-X+.022,y-.004,.057),(X-.022,y+.004,.0635),(.55,.56,.57),.001,div=.4)
    W.bbox('metal',(-X,-.050,.060),(X,.255,.86),(.55,.56,.57),.012,div=.2);W.bbox('pext',(-X-.006,-.052,.060),(-X+.030,.258,.866),K_,.008,div=.2);W.bbox('pext',(X-.030,-.052,.060),(X+.006,.258,.866),K_,.008,div=.2)
    W.prism('pext',[(-.045,.500),(-.235,.515),(-.262,.545),(-.262,.845),(-.245,.866),(-.045,.866)],-X-.004,X+.004,C,r=.012);W.bbox('metal',(-X-.008,-.268,.503),(X+.008,-.232,.522),(.66,.67,.68),.004,div=.3)
    W.bbox('plast',(-X+.02,-.2665,.545),(X-.02,-.258,.842),K_,.004,div=.3);W.quad('signE',(-X+.034,-.2672,.556),(2*X-.068,0,0),(0,0,.275),uv=W.uvr('signs','soda'),e=(1.25,0))
    L=[('paper','prod','lab0',(.10,.03,.02)),('q_pap','q_box','ro0',(.45,.03,.07)),('paper','prod','lab1',(.10,.45,.14)),('q_pap','q_box','ro1',(.30,.05,.40)),('paper','prod','lab3',(.85,.36,.04)),('q_pap','q_box','ro4',(.85,.75,.15))]
    for i in range(6):
        x=-.475+i*.19;m,a,n,c=L[i];W.push((x,0,0))
        W.bbox('plast',(-.036,-.215,.440),(.036,-.090,.512),K_,.008,div=.3);W.push((0,-.155,.398));W.lathe('plast',[(.011,0),(.0125,.004),(.016,.030),(.021,.044)],18,(.05,.05,.055),cap=False);W.lathe('paint',[(.0105,.001),(1e-4,.012)],12,(.004,.004,.004),cap=False);W.pop()
        W.push((0,-.110,.442),rx=-.10);W.bbox('plast',(-.019,-.004,-.120),(.019,.004,0),(.62,.63,.64),.003);W.bbox('rub',(-.017,-.0075,-.118),(.017,-.003,-.070),(.05,.05,.055),.002);W.pop()
        W.bbox('plast',(-.066,-.052,.215),(.066,-.047,.330),c,.004);u=W.uvr(a,n,(.0,.04,.42,.96));W.quad(m,(-.060,-.0476-.005,.222),(.120,0,0),(0,0,.101),uv=u);W.pop()
def P_luzfundo(W,L,e,c,lig=True):
    """calha de lampada tubular dos fundos: comprimento em y, z=0 no teto, corpo para baixo"""
    C=(.68,.68,.64);b=L/2;W.push((0,0,0),rz=PI/2);W.prism('pext',[(-.070,0),(-.066,-.022),(-.034,-.050),(.034,-.050),(.066,-.022),(.070,0)],-b,b,C,r=.004);W.pop()
    for s in(-1,1): W.bbox('plast',(-.018,s*(b-.030)-.010,-.098),(.018,s*(b-.030)+.010,-.046),(.74,.73,.69),.003);W.bbox('pext',(-.068,s*b-.003,-.050),(.068,s*b+.003,0),C,.002)
    W.push((0,-b+.040,-.078),rx=-PI/2);W.lathe('emit' if lig else 'gloss',[(.0127,.030),(.0127,L-.110)],16,c if lig else (.46,.46,.42),cap=False,e=e if lig else (0,0));W.lathe('metal',[(1e-4,0),(.0127,0),(.0127,.030)],16,(.6,.6,.6),cap=False);W.push((0,0,L-.110));W.lathe('metal',[(.0127,0),(.0127,.030),(1e-4,.030)],16,(.6,.6,.6),cap=False);W.pop();W.pop()
def P_revisteiro(W,L):
    """expositor de revistas de arame e chapa: x 0..L, fundo y=0, frente -y. devolve os planos (y,z,rx)"""
    K_=(.14,.14,.15);an=-.20;T=[(-.405,.075),(-.215,.400)]
    n=max(2,int(round(L/1.1)))
    for i in range(n+1):
        x=min(L-.012,max(.012,i*L/n));W.bbox('pext',(x-.012,-.460,.0),(x+.012,-.010,.022),K_,.003,div=.3);W.bbox('pext',(x-.012,-.030,.0),(x+.012,-.006,.74),K_,.003,div=.3)
        for y,z in T: W.pipe('metal',[(x,-.02,z+.02),(x,y,z-.006)],.006,8,(.45,.45,.46),1);W.push((x,y,z),rx=an);W.bbox('pext',(-.006,.050,-.006),(.006,.056,.300),K_,.002,div=.4);W.pop()
    for y,z in T:
        W.push((0,y,z),rx=an);W.bbox('pext',(0,-.004,-.006),(L,.052,0),K_,.002,div=.4);W.tube('metal',[(0,-.006,.0),(0,-.010,.055),(L,-.010,.055),(L,-.006,.0)],.0032,8,(.62,.62,.63));W.tube('metal',[(0,-.0085,.028),(L,-.0085,.028)],.0022,6,(.62,.62,.63))
        for i in range(int(L/.10)+1): x=min(L-.004,i*.10+.002);W.tube('metal',[(x,-.004,0),(x,-.010,.055)],.0018,5,(.62,.62,.63))
        W.quad('pnl',(0,.050,0),(L,0,0),(0,0,.285),col=(.20,.20,.21),div=(12,1));W.quad('pnl',(L,.0515,0),(-L,0,0),(0,0,.285),col=(.12,.12,.125),div=(12,1));W.pop()
    return T,an
def P_neve(W,ix,iy,z0,z1):
    """gelo grudado nas paredes do freezer: relevo continuo, mais grosso em cima"""
    f=lambda s,t,k:(.004+.020*max(0,math.sin(s*9+k)*.5+.5)**2*(t**2)+.010*(math.sin(s*31+k*2+t*7)*.5+.5)*t+.005*(math.sin(s*77+t*19+k)*.5+.5))*(1 if t<.97 else .2)*min(1,t*5)
    H=z1-z0
    W.grid('gelo',lambda a,b:(-ix+2*ix*a,iy-f(a*2,b,1),z0+H*b),70,14,(0,0,1,1),(.93,.96,.98),flip=False);W.grid('gelo',lambda a,b:(ix-2*ix*a,-iy+f(a*2,b,2),z0+H*b),70,14,(0,0,1,1),(.93,.96,.98))
    W.grid('gelo',lambda a,b:(-ix+f(a,b,3),-iy+2*iy*a,z0+H*b),28,14,(0,0,1,1),(.93,.96,.98));W.grid('gelo',lambda a,b:(ix-f(a,b,4),iy-2*iy*a,z0+H*b),28,14,(0,0,1,1),(.93,.96,.98))

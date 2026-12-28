# picape americana fim dos anos 70, marca inventada COLTER. x frente, y esquerda (motorista), z cima, metros
from malha import *
from scipy.interpolate import PchipInterpolator as PC
import bpy
AZ=(1,1,1);CR=(.62,.62,.63);PT=(.022,.022,.024);BOR=(.018,.018,.019);F1='/home/claude/npc/car/alfa-slab-one.ttf';F2='/home/claude/npc/car/oswald.ttf'
XF,XT,RP=1.46,-1.53,.372            # eixos e raio do pneu
DOB=(.935,.0)                        # dobradica da porta: x
ss=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
# ---- perfis canonicos (y,z)
_z=np.array([.36,.40,.46,.54,.64,.700,.712,.724,.80,.888,.900,.914,.96,1.02,1.06]);_y=np.array([.900,.926,.948,.963,.973,.976,.974,.966,.966,.966,.974,.984,.982,.973,.964]);_pl=PC(_z,_y)
zz=np.unique(np.concatenate([np.linspace(.36,1.06,90),np.linspace(.695,.73,14),np.linspace(.88,.92,14)]));low=np.stack([_pl(zz),zz],1)
def tab(up):
    P=np.concatenate([low,up]);s=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]);return s,P[:,0],P[:,1]
def arc(cy,cz,ry,rz,a0,a1,n=12): t=np.linspace(math.radians(a0),math.radians(a1),n);return np.stack([cy+ry*np.cos(t),cz+rz*np.sin(t)],1)
ROOF=1.812;BEL=1.150
_f=tab(np.concatenate([arc(.900,1.062,.064,.052,8,90),np.stack([np.linspace(.88,.70,8),np.full(8,1.114)],1)]))
g1=np.stack([np.linspace(.913,.772,24),np.linspace(BEL+.012,1.668,24)],1)
_c=tab(np.concatenate([[[.962,1.085],[.954,1.112],[.941,1.133],[.926,1.147]],g1,arc(.652,1.688,.116,.104,2,80,14),np.stack([np.linspace(.62,0,16),1.795+.017*np.sin(np.linspace(0,1,16)*math.pi/2)],1)]))
_b=tab(np.concatenate([arc(.936,1.120,.030,.030,0,180,12),[[.905,1.09],[.904,1.0],[.904,.66]]]))
m=lambda x:1-.030*ss((x-1.55)/.75)**1.0-.012*ss((-2.0-x)/.7)
zcap=lambda x:1.120-.034*ss((x-.95)/1.3)
kz=lambda x:1-.075*np.clip((x-.05)/.45,0,2)**2-.03*np.clip((-.12-x)/.3,0,2)**2
def Sf(x,s): y,z=np.interp(s,_f[0],_f[1]),np.interp(s,_f[0],_f[2]);return np.stack([x,y*m(x),z+(zcap(x)-1.114)*ss((z-1.0)/.09)],1)
def Sc(x,s):
    T=_c[0][-1];q=np.where(s>T,2*T-s,s);sg=np.where(s>T,-1,1);y,z=np.interp(q,_c[0],_c[1]),np.interp(q,_c[0],_c[2]);k=kz(x);return np.stack([x-.03*ss((z-1.2)/.6)*ss((-.2-x)/.25)*-1,y*sg*(1-.10*np.clip((x-.35)/.5,0,1)**2*0),np.where(z>BEL,BEL+(z-BEL)*k,z)],1)
def Sb(x,s): y,z=np.interp(s,_b[0],_b[1]),np.interp(s,_b[0],_b[2]);return np.stack([x,y*np.where(z>1.0,1,1)*m(x),z],1)
sz=lambda z,T=_c:float(np.interp(z,T[2][:np.argmax(T[2])],T[0][:np.argmax(T[2])]))
TC=_c[0][-1];TF=_f[0][-1];TB=_b[0][-1]
xA=lambda z:.965-(z-1.10)*.83                # linha do para-brisa na lateral
def circ(cx,cz,r,sq=2.35,n=72,z0=None):
    t=np.linspace(0,2*math.pi,n,endpoint=False);c,s=np.cos(t),np.sin(t);return Polygon(np.stack([cx+r*np.sign(c)*np.abs(c)**(2/sq),cz+r*np.sign(s)*np.abs(s)**(2/sq)],1))
def zs(p,T=_c):
    f=lambda c:[(x,sz(max(.3605,min(z,1.05)),T)+(min(0,z-.36)) ) for x,z in c];return Polygon(f(p.exterior.coords))
W=Geo();RW=[sz(z) for z in(.700,.712,.724,.888,.900,.914)]+[float(np.interp(1.12,_c[2][:100],_c[0][:100]))]
G='corpo'
def caminhao():
    W.grp=G;gap=.0045
    # ===== contorno da porta =====
    s0,sB,sT=sz(.452),sz(1.150),sz(1.690);sj=lambda z:sz(z)
    pt=[(-.275,s0),(.905,s0),(.915,sj(1.02)),(.900,sj(1.115)),(xA(1.17)-.075,sj(1.17)),(xA(1.690)-.062,sT),(-.262,sT)]
    porta=cantos(pt,[.05,.045,0,.02,.02,.07,.06]);wz0,wz1=1.178,1.650
    jan=cantos([(-.222,sj(wz0)),(xA(wz0)-.135,sj(wz0)),(xA(wz1)-.105,sj(wz1)),(-.212,sj(wz1))],[.035,.02,.045,.045])
    xb=-.425;fr=lambda s:xA(float(np.interp(s,_c[0],_c[2])))
    zv=np.linspace(1.115,1.795,26);front=[(xA(z)-.012,float(np.interp(z,_c[2],_c[0]))) for z in zv]
    casca=Polygon([(xb,sz(.372)),(.925,sz(.372)),(.925,sz(1.10))]+front+[(xA(1.812)-.035-.0*0,TC)]+[(x,2*TC-s) for x,s in [(xA(1.812)-.035,TC)]+front[::-1]]+[(.925,2*TC-sz(1.10)),(.925,2*TC-sz(.372)),(xb,2*TC-sz(.372))]).buffer(0)
    mir=lambda p:affinity.scale(p,1,-1,origin=(0,TC));bur=porta.buffer(gap);casca=casca.difference(bur).difference(mir(bur))
    lin=[xA(1.70)];W.painel('lata',casca,Sc,.038,.007,.055,rows=RW,lado=-1)
    # ===== porta (as duas) =====
    def folha(g):
        W.grp=g;W.painel('lata',porta.difference(jan.buffer(.012)),Sc,.032,.006,.02,rows=RW,lado=-1)
        Si=lambda x,s:Sc(x,s)-np.stack([x*0,np.where(s<sB,.112,.112-.075*ss((s-sB)/.03)),x*0],1)
        # forro interno
        fo=porta.intersection(sbox(-9,0,9,sj(1.165))).buffer(-.012);W.painel('vinil',arred(fo,.02),Si,.05,.010,.095,col=(.050,.034,.026),lado=1)
        W.painel('latai',porta.buffer(-.004).difference(jan.buffer(-.004)).intersection(sbox(-9,sj(1.150),9,9)),lambda x,s:Sc(x,s)-np.stack([x*0,x*0+.034,x*0+.004],1),.05,.004,.024,lado=1)
        # vidro com calha de borracha + quebra-vento
        vq=jan.buffer(.013);xq=lambda s:.545-.09*(s-sj(wz0))
        e=dens(np.array(jan.exterior.coords),.04);P=Sc(e[:,0],e[:,1]);P[:,1]-=.004;W.tubof('borr',P,.0085,8,BOR)
        qv=[(xq(s),s) for s in np.linspace(sj(wz0),sj(wz1)-.0,8)];P=Sc(np.array([q[0] for q in qv]),np.array([q[1] for q in qv]));P[:,1]-=.006;W.tube('cromo',P,.0075,8,CR);W.tube('borr',P-[.012,.003,0],.0065,6,BOR)
        ge,gd=[vq.intersection(q) for q in(Polygon([(-9,0)]+[(-9,9)]+[(xq(s),s) for s in(sj(wz1)+.1,sj(wz0)-.1)]),Polygon([(9,0),(9,9)]+[(xq(s),s) for s in(sj(wz1)+.1,sj(wz0)-.1)]))]
        for q in(ge,gd): W.painel('vidro',q,lambda x,s:Sc(x,s)-np.stack([x*0,x*0+.016,x*0],1),.09,0)
        W.push((.50,.862,1.235));W.bbox('cromo',(-.035,-.012,-.006),(.012,.0,.006),CR,.003);W.pop()
        # macaneta externa, miolo da chave
        W.push((-.155,.972,1.045));W.bbox('cromo',(-.095,-.004,-.022),(.085,.006,.022),CR,.005,div=.05);W.bbox('cromo',(-.085,.014,-.010),(.040,.036,.011),CR,.0085,div=.03);[W.bbox('cromo',(x,.0,-.009),(x+.02,.03,.009),CR,.006,div=.03) for x in(-.082,.018)];W.push((.062,.006,0),rx=-math.pi/2);W.lathe('cromo',[(.0145,0),(.0145,.005),(.011,.010),(1e-4,.011)],18,CR,cap=False);W.pop();W.push((-.10,.004,-.062),rx=-math.pi/2);W.lathe('cromo',[(.011,0),(.010,.004),(.0065,.0045),(.0065,.002),(1e-4,.002)],16,CR,cap=False);W.pop();W.pop()
        # espelho grande cromado
        a=np.array([.800,.925,1.17]);W.tube('cromo',cr([a+[.02,-.01,-.03],a+[.03,.10,-.02],a+[.03,.17,.05]],5),.0075,10,CR);W.tube('cromo',cr([a+[-.11,-.045,.33],a+[-.02,.10,.34],a+[.03,.17,.30]],5),.0065,10,CR)
        for q in((.02,-.012,-.03),(-.11,-.047,.33)): W.push(a+q,rx=-math.pi/2+.2);W.lathe('cromo',[(.020,-.006),(.020,.004),(.012,.012)],14,CR);W.pop()
        W.push(a+[.03,.175,.18],rz=.10);W.bbox('cromo',(-.004,-.082,-.150),(.030,.082,.150),CR,.014,div=.06);W.quad('espelho',(-.0052,.072,-.138),(0,-.144,0),(0,0,.276),div=(3,5));W.pop()
        # frisos cromados da faixa de duas cores
        for z in(.712,.900):
            x=np.linspace(-.268,.905,20);s=np.full(20,sz(z));P=Sc(x,s);d=1e-3;n=np.cross([1.,0,0],Sc(x,s+d)-Sc(x,s-d));n/=-np.linalg.norm(n,axis=1,keepdims=True);W.fita('cromo',P,n,.016,.0055,CR)
        # forro: apoio de braco, manivela, trinco, pinos
        W.push((0,.852,0));W.bbox('vinil',(-.17,-.085,.86),(.30,.0,.925),(.045,.030,.023),.024,div=.05);W.push((.42,-.004,.90),rx=math.pi/2);W.lathe('cromo',[(.028,0),(.028,.008),(.012,.016),(.012,.022)],16,CR);W.bbox('cromo',(-.012,-.13,.018),(.012,.01,.028),CR,.005,div=.05);W.push((0,-.118,.026));W.lathe('plas',[(.011,0),(.016,.014),(.014,.036),(1e-4,.040)],14,(.03,.03,.03),cap=False);W.pop();W.pop()
        W.bbox('cromo',(.10,-.028,.985),(.23,-.004,1.020),CR,.006,div=.05);W.bbox('cromo',(.13,-.040,.995),(.225,-.026,1.012),CR,.005,div=.05);W.push((-.20,.012,1.165));W.lathe('plas',[(.006,0),(.006,.03),(.009,.036),(.008,.046),(1e-4,.048)],10,(.03,.03,.03),cap=False);W.pop()
        x=np.linspace(-.24,.86,12)
        for z in(.62,.80): W.bbox('cromo',(-.23,-.006,z),(.84,.001,z+.006),CR,.002,div=.3)
        W.push((.55,-.001,.71),rx=math.pi/2);W.lathe('plas',[(.075,0),(.078,.006),(.070,.010)],22,(.025,.025,.025),cap=False);W.lathe('tela',[(.070,.008),(1e-4,.012)],22,(.05,.05,.05),cap=False);W.pop();W.pop()
        # trinco na borda
        W.bbox('ferro',(-.279,.90,.92),(-.262,.945,1.0),(.30,.30,.30),.004,div=.05)
    folha('porta');W.espelho();folha('portaD');W.pop();W.grp=G
    for sg in(1,-1):
        if sg<0: W.espelho()
        # soleira, batente, calha do teto
        W.bbox('lata',(-.26,.70,.435),(.89,.895,.455),AZ,.006,div=.15);W.bbox('cromo',(-.25,.80,.4545),(.88,.89,.4585),(.5,.5,.5),.002,div=.2);[W.bbox('ferro',(x,.80,.4585),(x+.006,.885,.4605),(.4,.4,.4),.001) for x in np.linspace(-.22,.84,34)]
        W.bbox('lata',(-.40,.74,.45),(-.285,.89,1.15),AZ,.01,div=.15);W.bbox('lata',(.915,.74,.45),(.965,.90,1.10),AZ,.01,div=.15);W.bbox('ferro',(-.287,.875,.93),(-.272,.90,.99),(.42,.42,.42),.004)
        for z in(.60,.98): W.push((.925,.895,z));W.lathe('ferro',[(.013,0),(.013,.08)],10,(.3,.3,.3));W.pop()
        z=np.linspace(0,1,24);x=.40-.80*z;s=np.full(24,sz(1.735));P=Sc(x,s);W.tube('cromo',P+[0,.004,.0],.0072,8,CR)
        # ===== para-lama dianteiro =====
        arcF=zs(circ(XF,.385,.468).union(sbox(XF-.468,.0,XF+.468,.385)),_f)
        pl=Polygon([(.934,sz(.40,_f)),(2.120,sz(.40,_f)),(2.146,sz(.62,_f)),(2.150,sz(1.0,_f)),(2.150,TF-.02),(.934,TF-.02)]).difference(arcF);pl=arred(pl,.008);W.painel('lata',pl,Sf,.038,.007,.03,rows=RW+[float(a) for a in np.linspace(_f[0][90],_f[0][90]+.13,6)],lado=-1)
        # labio da caixa de roda
        def labio(cx,S,T,r=.468,yo=.0):
            t=np.linspace(math.radians(-8),math.radians(188),44);c,q=np.cos(t),np.sin(t);X=cx+r*np.sign(c)*np.abs(c)**(2/2.35);Z=.385+r*np.sign(q)*np.abs(q)**(2/2.35);Z=np.maximum(Z,.37);P=S(X,np.array([sz(max(.361,min(a,1.05)),T) for a in Z]));P[:,1]+=.001;W.tube('lata',P,.0105,8,AZ)
            V=[];n=len(t);F=[];Y=np.array([.52,.86,.90,.955]);
            for a in range(n):
                for y in Y: V.append((X[a],y if y<.95 else P[a,1]-.006,Z[a]))
            V=np.array(V);N=np.repeat(np.stack([cx-X,X*0,.385-Z],1),4,0);N/=np.linalg.norm(N,axis=1,keepdims=True)
            for a in range(n-1):
                for b in range(3): k=a*4+b;F+=[(k,k+1,k+5),(k,k+5,k+4)]
            W.tris('fundo',V,N,F,(.03,.03,.03))
        labio(XF,Sf,_f);W.bbox('lata',(1.02,.955,.94),(1.10,.985,.97),AZ,.004) if 0 else None
        for z in(.712,.900):
            for xa,xb_ in(((.94,XF-.468) if z<.85 else (.94,XF-.445*0-.32)),((XF+.47,2.14) if z<.85 else (XF+.32,2.145))):
                x=np.linspace(xa,xb_,10);P=Sf(x,np.full(10,sz(z,_f)));n=np.cross([1.,0,0],Sf(x,np.full(10,sz(z,_f)+1e-3))-Sf(x,np.full(10,sz(z,_f)-1e-3)));n/=-np.linalg.norm(n,axis=1,keepdims=True);W.fita('cromo',P,n,.016,.0055,CR)
        # emblema lateral
        W.texto('cromo','COLTER',F1,.055,Sf(np.array([1.06]),np.array([sz(1.0,_f)]))[0]+[0,.001,0],(-1,0,0) if sg>0 else (1,0,0),(0,0,1),.006,CR,1.05) if 0 else None
        # refletor/pisca lateral
        W.push((2.045,.944,.665));W.bbox('cromo',(-.052,-.01,-.026),(.052,.006,.026),CR,.004,div=.05);W.bbox('ambar',(-.043,.0,-.018),(.043,.012,.018),(.75,.28,.02),.005,div=.05);W.pop()
        # ===== cacamba: lateral =====
        arcT=zs(circ(XT,.385,.468).union(sbox(XT-.468,.0,XT+.468,.385)),_b);lt=Polygon([(-2.655,sz(.42,_b)),(-.478,sz(.42,_b)),(-.478,TB-.06),(-2.655,TB-.06)]).difference(arcT);fu=cantos([(-.895,sz(.902,_b)+.010),(-.715,sz(.902,_b)+.010),(-.715,sz(1.045,_b)+.012),(-.895,sz(1.045,_b)+.012)],.022)
        if sg>0: lt=lt.difference(fu.buffer(.003))
        W.painel('lata',arred(lt,.008),Sb,.042,.007,.03,rows=RW+[float(np.interp(a,[0,1],[sz(1.09,_b),sz(1.09,_b)+.1])) for a in np.linspace(0,1,7)],lado=-1);labio(XT,Sb,_b)
        for z in(.712,.900):
            for xa,xb_ in(((-.482,XT+.468) if z<.85 else (-.482,XT+.32)),((XT-.47,-2.65) if z<.85 else (XT-.32,-2.65))):
                x=np.linspace(xb_,xa,10);P=Sb(x,np.full(10,sz(z,_b)));n=np.cross([1.,0,0],Sb(x,np.full(10,sz(z,_b)+1e-3))-Sb(x,np.full(10,sz(z,_b)-1e-3)));n/=-np.linalg.norm(n,axis=1,keepdims=True);W.fita('cromo',P,n,.016,.0055,CR)
        if sg>0:
            # bocal do tanque
            W.painel('fundo',fu.buffer(.03),lambda x,s:Sb(x,s)-np.stack([x*0,x*0+.075,x*0],1),.05,0,col=(.05,.05,.05));c=np.array(fu.buffer(.003).exterior.coords);a=Sb(c[:,0],c[:,1]);b=a-[0,.075,0];L=len(c);i=np.arange(L-1);n=np.stack([-(a[:,0]+.805),a[:,1]*0,-(a[:,2]-.985)],1);n/=np.linalg.norm(n,axis=1,keepdims=True);W.tris('lata',np.concatenate([a-[0,.012,0],b]),np.concatenate([n,n]),np.stack([i,i+1,i+1+L,i,i+1+L,i+L],1),AZ)
            W.push((-.805,.892,.975),rx=-math.pi/2+.35);W.lathe('ferro',[(.036,-.02),(.036,.028),(.033,.032),(.029,.032),(.029,-.02)],24,(.32,.31,.30),cap=False);W.lathe('fundo',[(.029,-.018),(1e-4,-.018)],20,(.004,.004,.004),cap=False);W.pop()
            W.grp='tampa';W.painel('lata',fu,Sb,.03,.004,.012,lado=-1);W.painel('lata',fu.buffer(-.006),lambda x,s:Sb(x,s)-np.stack([x*0,x*0+.012,x*0],1),.04,.003,.008,lado=1);W.bbox('ferro',(-.718,.930,.93),(-.700,.962,1.02),(.3,.3,.3),.004);W.bbox('cromo',(-.888,.973,.955),(-.862,.984,.995),CR,.004)
            W.grp='rosca';W.push((-.805,.892,.975),rx=-math.pi/2+.35);W.push((0,0,.032));W.lathe('plas',[(.030,-.012),(.030,0),(.040,.001),(.041,.013),(.037,.018),(1e-4,.019)],24,(.020,.020,.021),cap=False);[W.push((0,0,0),rz=k*math.pi/6) or W.bbox('plas',(.038,-.004,.0015),(.0435,.004,.014),(.020,.020,.021),.0015) or W.pop() for k in range(12)];W.bbox('plas',(-.030,-.006,.017),(.030,.006,.030),(.020,.020,.021),.004,div=.03);W.pop();W.pop();W.grp=G
        # rodas-caixa e paredes internas da cacamba
        W.bbox('lata',(-2.62,.845,.655),(-.515,.90,1.085),(.55,.55,.55),.008,faces='FTLR',div=.2);W.bbox('lata',(XT-.49,.63,.64),(XT+.49,.87,.895),(.55,.55,.55),.05,div=.12)
        for x in(-.62,-1.02,-2.08,-2.52): W.bbox('ferro',(x-.02,.895,1.112),(x+.02,.925,1.1535),(.02,.02,.02),.004)
        # lanterna traseira vertical
        W.bbox('lata',(-2.692,.795,.44),(-2.635,.955,1.125),AZ,.012,div=.1);W.push((-2.690,.878,.80));W.bbox('cromo',(-.016,-.060,-.175),(.004,.060,.175),CR,.006,div=.06)
        for z0,z1,c,mt in((-.165,-.060,(.62,.012,.010),'lant'),(-.055,.050,(.62,.012,.010),'freio'),(.055,.112,(.72,.26,.02),'ambar'),(.117,.165,(.75,.76,.76),'re')): W.bbox(mt,(-.030,-.050,z0),(-.012,.050,z1),c,.006,div=.05)
        W.pop()
        if sg<0: W.pop()
    # ===== capo =====
    def Sh(y,xn):   # u=y  v=x
        x=xn;c=1-(np.abs(y)/.80)**2.6;b=.017*(ss((.47-np.abs(y))/.13))+.012*ss((np.abs(y)-.62)/.04)*0;return np.stack([x,y,zcap(x)+.010+.030*c*(1-.35*ss((x-1.3)/.9))+b*ss((x-1.02)/.12)*(1-.5*ss((x-1.95)/.22))-.030*ss((x-2.02)/.17)**2],1)
    cap=cantos([(-.772,.990),(.772,.990),(.775,1.9),(.768,2.165),(-.768,2.165),(-.775,1.9)],[.03,.03,0,.03,.03,0]);W.painel('lata',cap,Sh,.027,.010,.03,lado=-1)
    W.texto('cromo','COLTER',F1,.062,(2.158,0,1.080),(0,1,0),(-.25,0,.97),.007,CR,1.25) if 0 else None
    # churrasqueira + limpadores
    W.bbox('fundo',(.885,-.80,1.075),(.985,.80,1.105),(.012,.012,.012),.006,div=.2)
    for y in np.linspace(-.72,.72,49): W.bbox('plas',(.905,y-.004,1.103),(.982,y+.004,1.117),(.03,.03,.031),.002,faces='FBT')
    W.tube('plas',[(.975,-.79,1.118),(.975,.79,1.118)],.009,8,(.03,.03,.031))
    # ===== frente =====
    fx=lambda y:2.214-.046*np.abs(y/.95)**4
    def Sn(y,z): return np.stack([fx(y)-.05*ss((z-.99)/.12)-.018*ss((.66-z)/.1),y,z],1)
    ffr=cantos([(-.936,.515),(.936,.515),(.946,.72),(.946,.95),(.925,1.092),(-.925,1.092),(-.946,.95),(-.946,.72)],[.04,.04,0,0,.05,.05,0,0]);gr=cantos([(-.555,.735),(.555,.735),(.555,1.020),(-.555,1.020)],.03);fb=[cantos([(q*.735-.150,.735),(q*.735+.150,.735),(q*.735+.150,1.020),(q*.735-.150,1.020)],.03) for q in(1,-1)]
    W.painel('lata',ffr.difference(gr).difference(fb[0]).difference(fb[1]),Sn,.035,.020,.05,lado=1)
    def moldura(p,w=.014):
        c=dens(np.array(p.exterior.coords),.03);P=Sn(c[:,0],c[:,1]);W.tubof('cromo',P+[.004,0,0],w*.62,10,CR)
    moldura(gr);[moldura(q) for q in fb]
    W.painel('fundo',gr.buffer(.02),lambda y,z:Sn(y,z)-np.stack([y*0+.085,y*0,y*0],1),.1,0,col=(.006,.006,.006))
    for z in np.linspace(.765,.990,6): y=np.linspace(-.545,.545,15);W.push((0,0,0));W.extr('cromo',[(0,0)],0,0) if 0 else None;P=Sn(y,np.full(15,z));W.fita('cromo',P-[.016,0,0],np.tile([1.,0,0],(15,1)),.020,.012,CR);W.pop()
    for y in np.linspace(-.44,.44,9): W.bbox('cromo',(2.165,y-.005,.745),(2.185,y+.005,1.010),(.42,.42,.43),.002,div=.1)
    W.bbox('cromo',(2.186,-.205,.842),(2.222,.205,.918),(.05,.05,.055),.008,div=.08);W.texto('cromo','COLTER',F1,.058,(2.2225,0,.879),(0,1,0),(0,0,1),.006,CR,1.18)
    for q in(1,-1):
        W.push((2.150,q*.735,.8775),ry=math.pi/2,rz=0)
        W.lathe('cromo',[(.132,.000),(.131,.030),(.122,.038),(.112,.042),(.104,.042),(.098,.030)],40,CR,cap=False);W.lathe('farolr',[(.098,.030),(.080,.000),(.045,-.022),(1e-4,-.030)],40,(.75,.76,.78),cap=False);W.lathe('farol',[(.0985,.036),(.085,.047),(.055,.056),(.025,.0605),(1e-4,.0615)],40,(1,1,1),cap=False);W.ball('lampada',(0,0,-.004),.013,(1,.93,.80),10,6)
        [W.ball('cromo',(.118*math.cos(t),.118*math.sin(t),.043),.0055,CR,8,5) for t in(.8,2.4,3.9,5.5)];W.pop()
        W.painel('plas',fb[0 if q>0 else 1].buffer(.012),lambda y,z:Sn(y,z)-np.stack([y*0+.030,y*0,y*0],1),.08,0,col=(.16,.16,.165))
        # seta sob o farol
        W.bbox('cromo',(2.160,q*.735-.125,.640),(2.212,q*.735+.125,.700),CR,.006,div=.05);W.bbox('ambar',(2.195,q*.735-.113,.650),(2.220,q*.735+.113,.690),(.75,.28,.02),.006,div=.05)
    # para-choque dianteiro cromado
    def choque(x0,sg,yy,prof,mat='cromo',col=CR):
        Y=np.concatenate([np.linspace(-yy,-yy+.18,8),np.linspace(-yy+.24,yy-.24,20),np.linspace(yy-.18,yy,8)]);xf=lambda y:x0+sg*(.0-.035*(np.abs(y)/yy)**2-.115*ss((np.abs(y)-yy+.16)/.16)**2);pr=np.array(prof);d=np.gradient(pr,axis=0);n=np.stack([d[:,1],-d[:,0]],1);n/=np.linalg.norm(n,axis=1,keepdims=True);V=[];N=[];F=[];K=len(pr)
        dx=np.gradient(xf(Y),Y)
        for i,y in enumerate(Y):
            for k in range(K): V.append((xf(y)+sg*pr[k,0],y,pr[k,1]));q=np.array([sg*n[k,0],-dx[i]*sg*n[k,0]*sg,n[k,1]]);N.append(q/np.linalg.norm(q))
        for i in range(len(Y)-1):
            for k in range(K-1): a=i*K+k;F+=[(a,a+1,a+K+1),(a,a+K+1,a+K)]
        W.tris(mat,V,N,F,col)
    pr=[(-.07,.425)]+[(-.02+.045*math.sin(t)*1.0,.505-.088*math.cos(t)) for t in np.linspace(.15,math.pi-.15,15)]+[(-.07,.585)];choque(2.325,1,.975,pr)
    for q in(.42,-.42): W.push((2.345,q,0));W.bbox('cromo',(-.03,-.032,.41),(.022,.032,.60),CR,.016,div=.05);W.bbox('borr',(.018,-.018,.43),(.030,.018,.58),BOR,.006,div=.06);W.pop();W.bbox('ferro',(2.05,q-.03,.46),(2.29,q+.03,.55),(.10,.10,.10),.008,div=.2)
    W.quad('carro',(2.361,-.155,.428),(0,.310,0),(0,0,.155),uv=UV['placa']);W.bbox('ferro',(2.35,-.158,.425),(2.360,.158,.586),(.4,.4,.4),.003)
    W.bbox('fundo',(2.02,-.86,.40),(2.10,.86,.62),(.02,.02,.02),.01,div=.3)
    # ===== para-brisa e vidro traseiro =====
    zb,zt=1.118,1.752;ye=lambda z:np.interp(z,_c[2][:np.argmax(_c[2])],_c[1][:np.argmax(_c[2])])
    def Sw(y,z): e=ye(z);xa=xA(BEL+(z-BEL)*1.0);return np.stack([xa+.052*(1-np.clip(np.abs(y)/e,0,1.2)**2)-.012,y,np.where(z>BEL,BEL+(z-BEL)*kz(xa),z)],1)
    wl=[(-ye(z)+.026,z) for z in np.linspace(zb+.008,zt-.02,12)];vp=arred(Polygon([(-a,b) for a,b in wl]+[(y,zt-.020+.022*(1-(y/.6)**2)) for y in np.linspace(.60,-.60,13)]+wl[::-1]).buffer(0),.05)
    W.painel('vidrop',vp,Sw,.08,0);c=dens(np.array(vp.exterior.coords),.04);P=Sw(c[:,0],c[:,1]);W.tubof('borr',P,.017,10,BOR);W.tubof('cromo',P+[.012,0,.008],.0058,8,CR)
    # limpadores
    for y0,y1 in((.50,-.12),(-.18,-.72)):
        a=np.array([.985,y0,1.128]);W.push(a);W.lathe('plas',[(.016,-.01),(.016,.012),(.010,.020),(1e-4,.021)],14,PT,cap=False);W.pop();yb=(y0+y1)/2;b=Sw(np.array([yb]),np.array([1.165]))[0]+[.016,0,.008];W.tube('plas',cr([a+[0,0,.012],(a+b)/2+[.012,0,.012],b],5),.0045,8,PT);y=np.linspace(y0-.03,y1,12);P=Sw(y,np.linspace(1.150,1.190,12))+[.010,0,.004];W.tube('borr',P,.0042,6,BOR)
    xt=lambda z:-.425-.0*z
    def Sr(y,z): return np.stack([np.full(len(y),-.431)+.022*(np.abs(y)/.75)**2+.045*ss((z-1.2)/.6),y,z],1)
    zz_=np.linspace(.46,1.70,30);ct=[(ye(z)-.004,z) for z in zz_];tp=[(y,1.800*1-.0-.018*(y/.6)**2-.030) for y in np.linspace(.60,-.60,9)];cb=Polygon(ct+tp+[(-a,b) for a,b in ct[::-1]]).buffer(0);jt=cantos([(-.60,1.215),(.60,1.215),(.545,1.655),(-.545,1.655)],.075);W.painel('lata',cb.difference(jt.buffer(.004)),Sr,.06,.012,.03,lado=-1)
    W.painel('vidro',jt.buffer(.01),Sr,.1,0,lado=-1);c=dens(np.array(jt.exterior.coords),.04);P=Sr(c[:,0],c[:,1]);W.tubof('borr',P,.014,10,BOR);W.tubof('cromo',P+[-.011,0,0],.005,8,CR)
    # luz de cacamba
    W.bbox('cromo',(-.42,-.06,1.700),(-.402,.06,1.740),CR,.005)
    # ===== cacamba: piso ondulado, frente, tampa traseira =====
    Y=np.linspace(-.86,.86,125);Z=.655+.007*ss(.5+1.6*np.sin(Y*math.pi/.0765));V=np.concatenate([np.stack([Y*0-.50,Y,Z],1),np.stack([Y*0-2.66,Y,Z],1)]);n=np.stack([Y*0,-np.gradient(Z,Y),Y*0+1],1);n/=np.linalg.norm(n,axis=1,keepdims=True);i=np.arange(124)
    for k in range(8):
        a,b=-.50-2.16*k/8,-.50-2.16*(k+1)/8;W.tris('lata',np.concatenate([np.stack([Y*0+a,Y,Z],1),np.stack([Y*0+b,Y,Z],1)]),np.concatenate([n,n]),np.stack([i,i+1,i+126,i,i+126,i+125],1),(.42,.42,.42))
    W.bbox('lata',(-.515,-.90,.62),(-.478,.90,1.150),(.9,.9,.9),.010,div=.12)
    def Sg(y,z): e=cantos([(-.70,.735),(.70,.735),(.70,1.045),(-.70,1.045)],.03);d=np.maximum(np.abs(y)-.66,np.abs(z-.89)-.115);return np.stack([-2.684+.010*ss((.02-d)/.02),y,z],1)
    W.painel('lata',cantos([(-.788,.655),(.788,.655),(.788,1.148),(-.788,1.148)],.02),Sg,.032,.010,.045,lado=-1);W.bbox('lata',(-2.645,-.78,.665),(-2.630,.78,1.140),(.6,.6,.6),.004,div=.12)
    W.texto('estampa','COLTER',F1,.215,(-2.6755,0,.885),(0,-1,0),(0,0,1),.012,(.66,.60,.46),1.10,1.15);W.push((-2.688,0,1.085));W.bbox('cromo',(-.012,-.075,-.022),(.006,.075,.022),CR,.007,div=.05);W.bbox('fundo',(-.0135,-.055,-.012),(-.010,.055,.008),(.01,.01,.01),.001);W.pop()
    pr2=[(-.08,.415),(-.005,.415),(.0,.42),(.0,.575),(-.005,.582),(-.12,.582)];choque(-2.80,-1,.955,pr2);W.quad('carro',(-2.8015,.155,.425),(0,-.310,0),(0,0,.145),uv=UV['placa']);W.push((-2.80,0,.578));W.bbox('cromo',(-.012,-.05,-.004),(.03,.05,.014),CR,.004);W.bbox('luzplaca',(-.006,-.03,-.008),(.012,.03,-.003),(1,.9,.7),.002);W.pop()
    W.bbox('fundo',(-2.80,-.80,.575),(-2.69,.80,.588),(.03,.03,.032),.003,div=.2);[W.bbox('borr',(-2.78,y-.05,.587),(-2.70,y+.05,.591),BOR,.002) for y in np.linspace(-.7,.7,9)]
    W.push((-2.86,0,.47));W.bbox('ferro',(0,-.04,-.012),(.12,.04,.006),(.12,.12,.12),.004);W.push((.03,0,.006));W.lathe('cromo',[(.012,0),(.012,.03),(.0,.03)],10,CR,cap=False);W.pop();W.ball('cromo',(.03,0,.055),.026,CR,14,9);W.pop()
    W.quad('carro',(-2.8012,-.42,.44),(0,-.36,0),(0,0,.09),uv=UV['adesivo'])
    # ===== chassi =====
    PR=(.028,.026,.024)
    for q in(.42,-.42): W.bbox('ferro',(-2.70,q-.035,.42),(2.25,q+.035,.545),PR,.008,div=.5);W.bbox('ferro',(XT-.62,q-.04,.355),(XT+.62,q+.04,.375),PR,.006,div=.2);W.tube('ferro',cr([(XT-.62,q,.42),(XT-.35,q,.375),(XT,q,.352),(XT+.35,q,.375),(XT+.62,q,.42)],5),.022,8,PR)
    for x in(-2.4,-.9,.1,1.1,1.9): W.bbox('ferro',(x-.05,-.42,.43),(x+.05,.42,.50),PR,.008,div=.5)
    W.tube('ferro',[(XT,-.70,RP),(XT,.70,RP)],.045,12,PR);W.push((XT,0,RP),ry=math.pi/2);W.lathe('ferro',[(1e-4,-.13),(.09,-.11),(.14,-.03),(.14,.03),(.09,.11),(1e-4,.16)],18,PR,cap=False);W.pop();W.tube('ferro',[(XT,0,RP),(.6,0,.44)],.032,12,PR);W.tube('ferro',[(XF,-.66,RP-.04),(XF,.66,RP-.04)],.035,10,PR);W.bbox('ferro',(.2,-.24,.34),(2.0,.24,.75),PR,.05,div=.4)
    W.tube('escape',cr([(1.1,-.30,.36),(.2,-.33,.33),(-.5,-.55,.33),(-.95,-.60,.33)],5),.026,10,(.16,.13,.10));W.push((-1.0,-.60,.33),ry=math.pi/2);W.lathe('escape',[(.03,-.04),(.075,-.02),(.08,.0),(.08,.40)],16,(.17,.14,.11));W.pop() if 0 else W.pop();W.tube('escape',cr([(-1.0,-.60,.33),(-1.5,-.60,.52),(-2.1,-.62,.40),(-2.62,-.70,.345),(-2.80,-.70,.335)],5),.027,12,(.16,.13,.10));W.push((-2.80,-.70,.335),ry=math.pi/2);W.lathe('cromo',[(.031,.10),(.031,-.02),(.027,-.02),(.026,.09)],16,CR,cap=False);W.pop()
    W.bbox('ferro',(-1.02,.12,.38),(-.50,.62,.60),PR,.03,div=.25)
    for q in(1,-1): W.bbox('borr',(XT-.60,q*.86-.13,.20),(XT-.59,q*.86+.13,.60),BOR,.004,div=.1)
import json
UV=json.load(open('/home/claude/npc/car/carro.json'))
VIN=(.085,.050,.030);VIN2=(.035,.024,.019)
def interior():
    W.grp='corpo'
    # piso, tunel, parede corta-fogo, tapete
    W.bbox('tapete',(-.40,-.80,.44),(.95,.80,.458),(.028,.024,.021),.006,div=.2);W.bbox('tapete',(-.38,-.17,.45),(1.0,.17,.545),(.028,.024,.021),.05,div=.12);W.bbox('tapete',(.93,-.80,.45),(1.0,.80,1.02),(.025,.022,.020),.02,div=.2);W.bbox('borr',(.30,.18,.457),(.86,.62,.466),BOR,.004,div=.2)
    for y in np.linspace(.22,.58,10): W.bbox('borr',(.33,y-.006,.465),(.83,y+.006,.469),BOR,.0015,div=.5)
    # banco inteirico com gomos
    def gomo(y): return .011*np.abs(np.sin(y*math.pi/.085))**.55
    def ponta(a):
        i=a*110
        if i>55: q=ponta(1-a);return 1-q[0],q[1]
        if i<7: t=i/7*math.pi/2;return .022*(1-math.cos(t)),max(1e-3,math.sin(t))
        return .022+(i-7)/48*.478,1.
    def assento(a,b):
        a,kk=ponta(a)
        t=b*math.pi*1.18-.30;y=-.735+1.47*a;ed=ss(min(a,1-a)/.045);cx,cz=-.03,.700;rx,rz=.275,.108;c,s=math.cos(t),math.sin(t);p=2.6;x=cx+rx*np.sign(c)*abs(c)**(2/p);z=cz+rz*np.sign(s)*abs(s)**(2/p)
        vv=ss((z-.72)/.04);z+=(gomo(y)*vv+.018*math.exp(-((x-.12)/.10)**2)*vv-.020*vv*(math.exp(-((y-.37)/.17)**2)+.35*math.exp(-((y+.37)/.17)**2))*math.exp(-((x+.05)/.17)**2))*1.0;return (cx+(x-cx)*(.6+.4*kk),y*(.985+.015*ed),cz+(.60+(z-.60)*(.90+.10*ed)-cz)*kk)
    W.grid('vinil',assento,110,26,(0,0,1,1),VIN,flip=True)
    def encosto(a,b):
        a,kk=ponta(a)
        t=b*math.pi*1.25-.55;y=-.735+1.47*a;ed=ss(min(a,1-a)/.045);c,s=math.cos(t),math.sin(t);p=3.0;u=.29*np.sign(s)*abs(s)**(2/p);w=.070*np.sign(c)*abs(c)**(2/p);w+=ss((w-.03)/.03)*(gomo(y)-.016*math.exp(-((y-.37)/.17)**2)*math.exp(-((u+.02)/.18)**2));u=u*(.75+.25*kk);w=w*kk;L=.27;an=.30;x=-.255-(u+.29)*math.sin(an)+w*math.cos(an);z=.765+(u+.29)*math.cos(an)+w*math.sin(an);return(x,y*(.985+.015*ed),z)
    W.grid('vinil',encosto,110,26,(0,0,1,1),VIN,flip=True);W.bbox('vinil',(-.41,-.70,.50),(-.20,.70,.74),VIN2,.03,div=.2);W.bbox('ferro',(-.27,-.68,.45),(.20,.68,.61),(.02,.02,.02),.02,div=.3)
    for q in(1,-1):
        for y in(.735*q,): pass
    # painel
    pr=cr([(.955,1.125),(.86,1.142),(.74,1.140),(.665,1.120),(.640,1.085),(.645,1.040),(.680,1.020)],6);W.extr('vinil',[(-a,b) for a,b in pr],0,1,VIN2) if 0 else None
    def dash(a,b): i=b*(len(pr)-1);k=min(int(i),len(pr)-2);x,z=pr[k]+(pr[k+1]-pr[k])*(i-k);y=-.805+1.61*a;h=.040*ss((.24-abs(y-.36))/.05);return(x-h*ss((b-.35)/.3)*(1-ss((b-.92)/.08))*1.4,y,z+h*.75*ss((b-.1)/.3)*(1-ss((b-.75)/.2)))
    W.grid('vinil',dash,60,30,(0,0,1,1),VIN2);W.bbox('latai',(.680,-.80,.835),(.76,.80,1.035),(.9,.9,.9),.015,div=.12)
    W.bbox('plas',(.660,.13,.880),(.70,.60,1.050),(.02,.02,.021),.012,div=.08);W.bbox('cromo',(.655,.145,.905),(.664,.585,1.048),CR,.004,div=.1);W.quad('painelE',(.6535,.578,.915),(0,-.426,0),(0,0,.128),uv=UV['painel'],e=(.55,0),div=(1,1))
    W.bbox('cromo',(.672,-.13,.905),(.690,.105,.985),CR,.004,div=.1);W.quad('painelE',(.6715,.100,.910),(0,-.225,0),(0,0,.070),uv=UV['radio'],e=(.35,0))
    for y in(.085,-.110): W.push((.672,y,.880),ry=-math.pi/2);W.lathe('cromo',[(.012,0),(.011,.016),(1e-4,.017)],14,CR,cap=False);W.pop()
    W.bbox('latai',(.672,-.66,.880),(.690,-.24,1.010),(.9,.9,.9),.006,div=.1);W.push((.671,-.45,.985),ry=-math.pi/2);W.lathe('cromo',[(.014,0),(.012,.010),(1e-4,.011)],14,CR,cap=False);W.pop()
    for y in(.24,.52): W.bbox('plas',(.665,y-.02,.852),(.69,y+.02,.872),(.02,.02,.02),.004)
    # coluna, pedais
    ax=np.array([.86,.0,-.50]);ax/=np.linalg.norm(ax);c0=np.array([.455,.36,1.035]);W.tube('plas',[c0+ax*.03,c0+ax*.17],.034,16,(.03,.03,.031));W.tube('plas',[c0+ax*.17,c0+ax*.60],.028,14,(.025,.025,.026))
    W.push(c0+ax*.10+[0,-.034,.0],rx=math.pi/2);W.lathe('cromo',[(.017,0),(.017,.010),(.008,.012),(1e-4,.012)],16,CR,cap=False);W.pop()
    for y,z,w in((.52,.60,.028),(.36,.63,.055),(.20,.58,.030)): W.bbox('borr',(.79,y-w,z-.045),(.808,y+w,z+.035),BOR,.006,div=.1);W.tube('ferro',cr([(.80,y,z),(.84,y,z+.10),(.92,y,z+.22)],4),.009,8,(.1,.1,.1))
    W.bbox('borr',(.74,.13,.47),(.86,.205,.50),BOR,.01)
    # forro do teto, para-sois, retrovisor
    Q=Polygon([(-.40,sz(1.735)),(.415,sz(1.735)),(.34,TC),(.415,2*TC-sz(1.735)),(-.40,2*TC-sz(1.735))]);W.painel('teto',Q,lambda x,s:Sc(x,s)-np.stack([x*0,.045*np.clip((TC-s)/.45,-1,1),x*0+.030],1),.06,.006,.02,col=(.26,.23,.18),lado=1)
    for q in(1,-1): W.bbox('teto',(.27,q*.36-.24,1.700),(.42,q*.36+.24,1.716),(.22,.19,.15),.007,div=.1)
    W.tube('cromo',[(.50,0,1.735),(.47,0,1.675)],.006,8,CR);W.push((.455,0,1.655),rz=.22,ry=.12);W.bbox('plas',(-.008,-.125,-.030),(.014,.125,.030),(.015,.015,.015),.010,div=.05);W.quad('espelho',(-.0085,.118,-.024),(0,-.236,0),(0,0,.048),div=(4,1));W.pop()
    W.bbox('cromo',(-.10,-.055,1.748),(.02,.055,1.762),CR,.005);W.bbox('luzteto',(-.09,-.045,1.738),(.01,.045,1.750),(1,.86,.62),.005)
    # rack traseiro com guarda-chuva, papelada no painel, copo de cafe
    W.bbox('paint',(.70,-.35,1.143),(.86,-.12,1.149),(.62,.58,.46),.001);W.push((.78,-.52,1.140),rz=.3);W.bbox('paint',(-.06,-.10,0),(.06,.10,.012),(.35,.05,.04),.003);W.pop()
    W.push((.26,.04,.545));W.lathe('paint',[(.028,0),(.038,.11)],18,(.72,.68,.58),cap=False);W.lathe('plas',[(.040,.108),(.040,.116),(.032,.118),(1e-4,.116)],18,(.04,.03,.03),cap=False);W.pop()
    # volante: aro, raios, botao  (grupo proprio, eixo em c0)
    W.grp='volante';t=np.linspace(0,2*math.pi,49);e1=np.array([0,1.,0]);e2=np.cross(ax,e1);n_=-ax
    P=[c0+.198*(math.cos(a)*e1+math.sin(a)*e2) for a in t];W.tube('plas',P,.0125,12,(.020,.020,.021));W.tube('cromo',[c0+.148*(math.cos(a)*e1+math.sin(a)*e2)+ax*.022 for a in t],.0042,8,CR)
    for a in(math.pi*.02,math.pi*.98): u=math.cos(a)*e1+math.sin(a)*e2;v=np.cross(n_,u);[W.tube('plas',cr([c0+ax*.035+u*.03+v*o,c0+ax*.030+u*.10+v*o,c0+u*.192+v*o*.6],4),.0085,8,(.03,.03,.031)) for o in(-.013,.013)]
    M=np.stack([e1,e2,n_],1);W.stack.append((M,c0+ax*.045));W.lathe('plas',[(.052,0),(.056,.012),(.050,.026),(.030,.033),(1e-4,.034)],28,(.024,.024,.025),cap=False);W.lathe('cromo',[(.024,.0325),(.022,.0365),(1e-4,.037)],24,CR,cap=False);W.pop()
    W.grp='alavanca';W.tube('cromo',cr([c0+ax*.075+[0,-.03,.01],c0+ax*.06+[-.005,-.12,.03],c0+ax*.05+[-.01,-.20,.045]],5),.0055,8,CR);W.ball('plas',c0+ax*.05+[-.01,-.215,.048],.015,(.02,.02,.02),12,8)
    W.grp='chave';W.push(c0+ax*.10+[0,-.046,.0]);W.bbox('cromo',(-.004,-.030,-.0015),(.004,0,.0015),CR,.001);W.bbox('cromo',(-.011,-.052,-.0018),(.011,-.028,.0018),CR,.0015,div=.05);W.tube('cromo',[(0,-.05,-.002),(0,-.052,-.05)],.0015,5,CR);W.bbox('paint',(-.011,-.055,-.088),(.011,-.051,-.05),(.4,.05,.03),.002);W.pop()
    # dados pendurados no retrovisor
    W.grp='pendulo';p0=np.array([.462,0,1.632])
    for y,l,rz_,k in((.012,.115,.5,0),(-.018,.145,1.2,1)):
        W.tube('paint',[p0,p0+[0,y*.6,-l]],.0016,5,(.5,.48,.42));W.push(p0+[0,y*1.3,-l-.024],rz=rz_,rx=.15);W.bbox('tecido',(-.024,-.024,-.024),(.024,.024,.024),(.62,.58,.50),.006,div=.05)
        for f_,n in(('x',1),('-x',2),('y',3),('-y',5)):
            for (a,b) in {1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],5:[(-1,-1),(1,1),(0,0),(-1,1),(1,-1)]}[n]:
                s_=-1 if f_[0]=='-' else 1;ax_=f_[-1];q=np.array([s_*.0243,a*.0115,b*.0115]) if ax_=='x' else np.array([a*.0115,s_*.0243,b*.0115]);h=np.array([.0008,.0045,.0045]) if ax_=='x' else np.array([.0045,.0008,.0045]);W.bbox('paint',q-h,q+h,(.02,.02,.02),.0006)
        W.pop()
def carga():
    W.grp='corpo'
    # caixa de ferramentas atravessada
    W.bbox('metal',(-.86,-.88,.95),(-.53,.88,1.175),(.50,.50,.51),.012,div=.14);W.bbox('metal',(-.875,-.90,1.175),(-.52,.90,1.200),(.54,.54,.55),.008,div=.14)
    for y in(.55,-.55): W.bbox('plas',(-.884,y-.06,1.10),(-.858,y+.06,1.155),(.02,.02,.02),.006);W.bbox('cromo',(-.889,y-.035,1.115),(-.880,y+.035,1.140),CR,.004)
    # estepe deitado, galao, corda, pa
    W.push((-1.55,-.22,.665),rz=.4);W.add(RODA_,rx=math.pi/2,p=(0,0,.12));W.pop()
    W.push((-2.32,.52,.662),rz=.2);W.bbox('pext',(-.17,-.08,0),(.17,.08,.42),(.30,.045,.035),.022,div=.06);[W.tube('pext',cr([(a-.05,0,.415),(a-.04,0,.455),(a+.04,0,.455),(a+.05,0,.415)],4),.008,8,(.30,.045,.035)) for a in(-.07,.05)];W.push((.12,0,.42),ry=.5);W.lathe('metal',[(.024,0),(.024,.03),(1e-4,.032)],14,(.4,.4,.4),cap=False);W.pop();[W.tube('pext',[(-.13,s*.081,.07),(.13,s*.081,.35)],.006,6,(.30,.045,.035)) or W.tube('pext',[(.13,s*.081,.07),(-.13,s*.081,.35)],.006,6,(.30,.045,.035)) for s in(-1,1)];W.pop()
    t=np.linspace(0,2*math.pi*7,170);W.push((-2.25,-.50,.665));W.tube('corda',np.stack([(.17-.004*t/6)*np.cos(t)+.010*np.sin(t*5.3),(.17-.004*t/6)*np.sin(t),.012+.0115*t/(2*math.pi)+.006*np.sin(t*3.1)],1),.0095,6,(.36,.27,.15));W.pop()
    W.tube('madeira',[(-2.55,.25,.70),(-1.10,-.70,.73)],.016,10,(.36,.24,.13));W.push((-1.05,-.73,.70),rz=2.6);W.bbox('metal',(-.02,-.10,0),(.26,.10,.008),(.25,.24,.23),.003);W.pop()
def roda():
    g=Geo();g.grp='roda';HW=.112
    # perfil do pneu (r,y): eixo y
    pf=[(.200,.092),(.215,.104),(.245,.114),(.285,.119),(.322,.113),(.346,.100),(.3585,.084),(.3635,.050),(.3640,.0),(.3635,-.050),(.3585,-.084),(.346,-.100),(.322,-.113),(.285,-.119),(.245,-.114),(.215,-.104),(.200,-.092)]
    P=cr(pf,3);g.push((0,0,0),rx=-math.pi/2);S=64
    d=np.gradient(P,axis=0);n=np.stack([-d[:,1],d[:,0]],1);n/=np.linalg.norm(n,axis=1,keepdims=True);V=[];N=[];F=[];K=len(P)
    for i in range(S+1):
        a=2*math.pi*i/S
        for k in range(K): V.append((P[k,0]*math.cos(a),P[k,0]*math.sin(a),P[k,1]));N.append((n[k,0]*math.cos(a),n[k,0]*math.sin(a),n[k,1]))
    for i in range(S):
        for k in range(K-1): a=i*K+k;F+=[(a,a+1,a+K+1),(a,a+K+1,a+K)]
    N=np.array(N);N*=np.sign((N*np.array(V)*[1,1,1]).sum(1).mean());g.tris('pneu',V,N,F,(.022,.022,.023))
    # blocos da banda de rodagem
    nb=46
    for i in range(nb):
        for y0,y1,of,rr in((-.092,-.058,0,.3705),(-.050,-.018,.5,.3725),(-.012,.012,.15,.3728),(.018,.050,.5,.3725),(.058,.092,0,.3705)):
            a=2*math.pi*(i+of)/nb;w=.0205;sk=.004*np.sign(y0+y1);c,s=math.cos(a),math.sin(a);X=lambda u,r,y:(r*c-u*s,r*s+u*c,y);r1=rr-(.006 if abs(y0+y1)>.12 else 0);yo=(y0,y1)
            t=[X(-w+sk,rr if y0>-.09 else r1,y0),X(w+sk,rr if y0>-.09 else r1,y0),X(w-sk,rr if y1<.09 else r1,y1),X(-w-sk,rr if y1<.09 else r1,y1)];b=[X(-w+sk,.355,y0),X(w+sk,.355,y0),X(w-sk,.355,y1),X(-w-sk,.355,y1)]
            for q in((t[0],t[1],t[2],t[3]),(b[0],b[1],t[1],t[0]),(b[1],b[2],t[2],t[1]),(b[2],b[3],t[3],t[2]),(b[3],b[0],t[0],t[3])):
                q=np.array(q);nn=np.cross(q[1]-q[0],q[2]-q[0]);nn/=np.linalg.norm(nn)+1e-12;ce=q.mean(0);nn*=np.sign(nn@(ce-np.array([.355*c,.355*s,(y0+y1)/2]))+1e-9);g.put('pneu',q[[0,1,2,0,2,3]],np.tile(nn,(6,1)),np.zeros((6,2)),(.020,.020,.021))
    # letras em relevo discretas: aneis no flanco
    for r in(.300,.262): g.lathe('pneu',[(r-.004,.1165 if r>.28 else .1155),(r,.1205 if r>.28 else .1185),(r+.004,.1165 if r>.28 else .1160)],64,(.03,.03,.031),cap=False)
    BR=(.70,.67,.58)
    g.lathe('rodabr',[(.203,.095),(.212,.100),(.211,.093),(.198,.088),(.192,.070),(.186,.030),(.186,-.095),(.205,-.098)],56,BR,cap=False)
    # disco com furos
    import shapely.geometry as sg
    disc=Point(0,0).buffer(.190,12).difference(Point(0,0).buffer(.062,7))
    for k in range(10): a=2*math.pi*k/10;disc=disc.difference(affinity.rotate(affinity.scale(Point(.150,0).buffer(1,4),.017,.024),math.degrees(a),origin=(0,0)))
    def Sd(x,y): r=np.hypot(x,y);return np.stack([x,y,.040+.024*np.exp(-((r-.118)/.030)**2)-.030*ss((r-.165)/.025)-.012*ss((.085-r)/.02)],1)
    g.painel('rodabr',disc,Sd,.026,.003,.010,BR);g.lathe('fundo',[(.186,-.02),(1e-4,-.02)],24,(.012,.011,.010),cap=False);g.lathe('ferro',[(.120,-.06),(.120,-.018)],24,(.05,.035,.025),cap=False)
    # calota central cromada e porcas
    g.lathe('cromo',[(.064,.030),(.066,.040),(.060,.062),(.050,.076),(.034,.083),(.0,.0845)][:-1]+[(1e-4,.0845)],40,CR,cap=False);g.lathe('cromo',[(.030,.0835),(.026,.0875),(1e-4,.088)],24,CR,cap=False)
    for k in range(5):
        a=2*math.pi*k/5+.3;g.push((.0885*math.cos(a),.0885*math.sin(a),.040));g.lathe('cromo',[(.0125,0),(.0125,.012),(.0085,.022),(1e-4,.0225)],6,(.5,.5,.5),smooth=False,cap=False);g.pop()
    g.push((.196*math.cos(1),.196*math.sin(1),.085));g.lathe('borr',[(.004,0),(.0035,.030),(1e-4,.031)],8,BOR,cap=False);g.pop()
    g.pop();return g
RODA_=roda()
A_N=lambda L:L[0].shape[1]
def tudo():
    caminhao();interior();carga();W.grp='roda';W.add(RODA_);D={}
    for (g,m_),L in W.tri.items():
        if g!='corpo' and g=='roda' and False: continue
        A=np.concatenate(L).reshape(-1,3,A_N(L));gn=np.cross(A[:,1,:3]-A[:,0,:3],A[:,2,:3]-A[:,0,:3]);fl=(gn*A[:,:,3:6].sum(1)).sum(1)<0;A[fl]=A[fl][:,::-1];ar=np.linalg.norm(gn,axis=1)>1e-10;D[(g,m_)]=A[ar].reshape(-1,A.shape[-1])
    return D
if __name__=='__main__':
    D=tudo();T=0
    for k in sorted(D): n=len(D[k])//3;T+=n;print(k,n,end=' | ')
    print('\ntotal',T);np.savez_compressed('/home/claude/npc/out/carro.npz',**{'|'.join(k):v for k,v in D.items()})

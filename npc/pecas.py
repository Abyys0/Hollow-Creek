# bico, suporte na bomba, cartao; AO do motorista; piscar; camadas de fio
import sys;sys.path.insert(0,'/home/claude/npc/car');sys.path.insert(0,'/home/claude/npc')
from malha import *;import json
W=Geo();PT=(.020,.020,.022);AL=(.50,.50,.51)
def bico():
    W.grp='bico'
    # corpo fundido, punho, bico, gatilho, guarda, junta giratoria. X frente, Z cima
    W.tube('metal',cr([(-.115,0,-.004),(-.06,0,.002),(.0,0,.004),(.055,0,.002),(.085,0,-.002)],6),.0165,14,AL);W.bbox('metal',(.062,-.026,-.034),(.150,.026,.026),AL,.016,div=.02);W.push((.106,0,.026));W.lathe('metal',[(.020,-.004),(.020,.010),(.015,.015),(1e-4,.016)],18,AL,cap=False);W.pop()
    W.tube('plas',cr([(-.105,0,-.004),(-.05,0,.003),(.01,0,.005),(.052,0,.003)],6),.0190,16,PT);W.bbox('plas',(.054,-.029,-.030),(.140,.029,.021),(.03,.09,.045),.015,div=.02)
    W.push((.150,0,-.004),ry=math.pi/2);W.lathe('metal',[(.018,-.01),(.018,.012),(.0145,.016),(.0145,.030)],18,AL,cap=False);W.lathe('borr',[(.028,.014),(.034,.022),(.031,.030),(.0145,.034)],20,(.02,.02,.02),cap=False);W.pop()
    S=cr([(.165,0,-.004),(.215,0,-.010),(.255,0,-.028),(.300,0,-.062),(.355,0,-.098)],7);W.tube('metal',S,.0112,14,(.62,.62,.63));d=un_(S[-1]-S[-2]);W.tube('fundo',[S[-1]-d*.001,S[-1]+d*.0006],.0088,12,(.004,.004,.004));[W.tube('metal',[S[k],S[k]+un_(S[k+1]-S[k])*.0022],.0122,12,(.5,.5,.5)) for k in range(14,24,2)]
    for y in(-.0085,.0085): W.tube('metal',cr([(.075,y,-.030),(.072,y,-.062),(.045,y,-.080),(-.040,y,-.076),(-.092,y,-.052),(-.108,y,-.014)],6),.0042,8,AL)
    W.grp='gatilho';W.bbox('metal',(-.070,-.0075,-.052),(.074,.0075,-.043),AL,.0035,div=.03);W.bbox('metal',(-.012,-.004,-.070),(-.004,.004,-.050),AL,.002)
    W.grp='bico';W.push((-.118,0,-.006),ry=-math.pi/2);W.lathe('metal',[(.019,-.008),(.021,.0),(.021,.014),(.016,.018),(.016,.030)],18,(.45,.45,.46),cap=False);W.pop()
def un_(v): return v/np.linalg.norm(v)
def suporte():
    # espaco do mundo; lado leste da bomba 3
    W.grp='suporte';x0=8.121;y=-11.232;F=.15
    W.bbox('plas',(x0,y-.085,.98),(x0+.022,y+.085,1.60),(.028,.028,.030),.010,div=.12);W.bbox('metal',(x0+.020,y-.060,1.32),(x0+.024,y+.060,1.52),(.4,.4,.41),.002,div=.1)
    for s in(-1,1): W.bbox('plas',(x0+.01,y+s*.052-.008,1.00),(x0+.098,y+s*.052+.008,1.20),(.028,.028,.030),.006,div=.08)
    W.bbox('plas',(x0+.082,y-.058,1.00),(x0+.098,y+.058,1.165),(.028,.028,.030),.006,div=.08);W.bbox('plas',(x0+.0,y-.055,.985),(x0+.096,y+.055,1.004),(.028,.028,.030),.004);W.quad('fundo',(x0+.0225,y+.046,1.004),(0,-.092,0),(0,0,.19),col=(.004,.004,.004))
    for z in(1.28,1.50): W.push((x0+.022,y+.07,z),ry=math.pi/2);W.lathe('metal',[(.006,0),(.005,.003),(1e-4,.0035)],10,(.5,.5,.5),cap=False);W.pop()
    # saida da mangueira no alto
    W.push((8.150,-11.33,1.93));W.lathe('metal',[(.022,.045),(.022,-.03),(.017,-.036),(.017,-.05)],18,(.5,.5,.5),cap=False);W.pop();W.bbox('metal',(8.118,-11.36,1.955),(8.172,-11.30,1.985),(.4,.4,.4),.006)
def cartao():
    W.grp='cartao';W.bbox('cartao',(-.0428,-.027,-.0005),(.0428,.027,.0005),(.10,.16,.34),.0004,div=1);W.quad('cartao',(-.0428,-.018,.0006),(.0856,0,0),(0,.009,0),col=(.02,.02,.02));W.quad('cartao',(-.034,.006,.0006),(.012,0,0),(0,.010,0),col=(.65,.52,.2));W.quad('cartao',(-.034,-.004,.0006),(.050,0,0),(0,.004,0),col=(.6,.62,.66))
bico();suporte();cartao();D={}
for (g,m),L in W.tri.items(): A=np.concatenate(L);T=A.reshape(-1,3,A.shape[1]);gn=np.cross(T[:,1,:3]-T[:,0,:3],T[:,2,:3]-T[:,0,:3]);ar=np.linalg.norm(gn,axis=1)>1e-12;D[g+'|'+m]=T[ar].reshape(-1,A.shape[1])
O={}
for k,A in D.items():
    q=np.round(np.hstack([A[:,:3]*4e4,A[:,3:6]*60,A[:,8:11]*200])).astype(np.int64);_,ix,inv=np.unique(q,axis=0,return_index=True,return_inverse=True);O[k+'|V']=np.hstack([A[ix][:,:11],np.ones((len(ix),1))]).astype(np.float32);O[k+'|I']=inv.reshape(-1).astype(np.uint32)
np.savez_compressed('out/pecas.npz',**O);print({k:len(v)//3 for k,v in D.items()})

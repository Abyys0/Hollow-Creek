# produtos novos + arrumacao das prateleiras por medida real (nada encosta, nada atravessa, nada passa da altura)
import math,random,numpy as np
import pecas as PC
from lib3d import *
PI=math.pi
def medida(t):
    P=np.concatenate([a[:,:3] for L in t.tri.values() for a in L]);return P.min(0),P.max(0)
def registra(TPL,DIM,novo,tbag,tbox,W):
    """cria os modelos novos em TPL. novo(): Build vazio"""
    U=lambda n,s=(0,0,1,1):W.uvr('q_box',n,s)
    def add(k,f): t=novo();f(t);TPL[k]=t.done()
    # sacos (2 amassados por estampa)
    B=dict(sa0=(.19,.26,.080),sa1=(.15,.20,.055),sa2=(.16,.21,.055),sa3=(.16,.20,.045),sa4=(.15,.20,.035),sa5=(.19,.26,.085),sa6=(.18,.25,.075),sa7=(.19,.25,.080),sa8=(.20,.27,.085),sa9=(.19,.26,.080),sa10=(.20,.27,.085),sa11=(.21,.28,.090),sa12=(.17,.23,.070),sa13=(.15,.19,.040))
    for k,(w,h,d) in B.items():
        for v in(0,1): TPL['%s_%d'%(k,v)]=tbag(k,w=w,h=h,d=d,seed=hash_(k)+v,mat='q_foil',nu=10,nv=12)
    # caixas
    C=dict(cb0=(.19,.27,.060),cb1=(.19,.27,.060),cb2=(.19,.27,.060),cb3=(.155,.215,.045),cb6=(.17,.235,.055),cb7=(.155,.215,.045),cb8=(.18,.25,.065),cb4=(.085,.090,.035),cb5=(.085,.090,.035),cb9=(.23,.115,.115),cb10=(.17,.235,.070),cb11=(.14,.110,.070),cb12=(.115,.082,.035),cb13=(.115,.065,.040))
    for k,(w,h,d) in C.items(): TPL[k]=tbox(k,w,h,d,k+'s' if k+'s' in W.atl['q_box']['r'] else None,mat='q_box')
    # latas
    for i in(0,1,2,5,6): add('la%d'%i,lambda t:PC.T_latinha(t,'q_box',U('la%d'%i),seg=14))
    for i in(3,4): add('la%d'%i,lambda t:PC.T_latinha(t,'q_box',U('la%d'%i),seg=14,fina=True))
    def conserva(t,i,r,h):
        seg=16;PC.girar(t,r*1.03);M=(.78,.78,.79);t.lathe('metal',[(r*.90,.002),(r*.97,0),(r*1.025,.001),(r*1.025,.004),(r*.985,.006)],seg,M,cap=False);n=9 if h>.07 else 4;pr=[(r*.985,.006)]
        for q in range(n): z=.012+(h-.024)*q/(n-1);pr.append((r*(.982 if q%2 and 1<q<n-1 else 1.0),z))
        pr.append((r*.985,h-.006));t.lathe('q_pap',pr,seg,uv=U('la%d'%i),cap=False);t.lathe('metal',[(r*.985,h-.006),(r*1.025,h-.004),(r*1.025,h-.001),(r*.985,h),(r*.95,h-.001),(r*.94,h-.0045),(r*.66,h-.0045),(r*.64,h-.003),(1e-4,h-.003)],seg,M,cap=False);t.pop()
    for i in range(7,12): add('la%d'%i,lambda t:conserva(t,i,.0375 if i!=11 else .042,.112 if i!=11 else .118))
    for i in(12,13): add('la%d'%i,lambda t:conserva(t,i,.042,.044))
    # garrafas
    G=lambda k,lab,liq,tp,fo,m='q_pap':add(k,lambda t:PC.T_garrafa(t,m,U(lab) if m[0]=='q' else W.uvr('prod',lab),liq,tp,fo,14))
    G('g_cola','lab0',(.10,.030,.012),(.75,.04,.04),'contorno','paper');G('g_lima','lab1',(.10,.44,.14),(.86,.86,.16),'contorno','paper');G('g_laranja','lab3',(.92,.40,.04),(1,.48,.08),'gomos','paper');G('g_raiz','lab5',(.16,.06,.02),(.28,.14,.05),'reta','paper')
    G('g_cereja','ro0',(.36,.02,.05),(.75,.05,.08),'contorno');G('g_uva','ro1',(.24,.03,.32),(.45,.10,.60),'gomos');G('g_creme','ro2',(.62,.40,.16),(.85,.80,.70),'vidro');G('g_cha','ro3',(.52,.22,.05),(.90,.60,.30),'reta');G('g_limao','ro4',(.90,.82,.30),(.95,.85,.15),'reta')
    G('g_trovao','ro5',(.05,.35,.80),(.10,.10,.12),'esporte');G('g_lava','ro5',(.88,.20,.04),(.70,.06,.05),'esporte');G('g_alpine','ro6',(.36,.52,.56),(.10,.45,.35),'agua');G('g_azul','lab2',(.30,.48,.62),(.20,.40,.75),'agua','paper');G('g_cafe','ro7',(.50,.32,.18),(.25,.14,.08),'vidro')
    G('d_cola','lab0',(.10,.030,.012),(.75,.04,.04),'dois','paper');G('d_lima','lab1',(.10,.44,.14),(.86,.86,.16),'dois','paper');G('d_laranja','lab3',(.92,.40,.04),(1,.48,.08),'dois','paper');G('d_uva','ro1',(.24,.03,.32),(.45,.10,.60),'dois')
    add('ketchup',lambda t:PC.T_bisnaga(t,'q_pap',U('ro8'),(.62,.03,.025),(.90,.90,.88),14));add('mostarda',lambda t:PC.T_bisnaga(t,'q_pap',U('ro9'),(.90,.66,.03),(.75,.06,.04),14));add('melado',lambda t:PC.T_bisnaga(t,'q_pap',U('ro10'),(.28,.11,.03),(.85,.75,.45),14))
    G('oleo','ro11',(.90,.72,.18),(.85,.20,.10),'reta');add('picles',lambda t:PC.T_pote(t,'q_pap',U('ro12'),(.22,.34,.08),(.10,.35,.12),.041,.135,16));add('salsa',lambda t:PC.T_pote(t,'q_pap',U('ro13'),(.55,.07,.03),(.80,.75,.65),.041,.112,16));add('amendoim',lambda t:PC.T_pote(t,'q_pap',U('ro14'),(.50,.26,.09),(.70,.08,.06),.040,.125,16,mat='plast'));add('geleia',lambda t:PC.T_pote(t,'q_pap',U('ro15'),(.22,.03,.20),(.55,.35,.75),.036,.110,16))
    def liq(t,lab,col,cap,r,h,q=False):
        t.push((0,r,0),rz=-PI/2-.17*2*PI);t.lathe('pet',[(r*.9,0),(r,.008),(r,h*.17)],16,col,cap=False);t.lathe('q_pap',[(r*1.006,h*.17),(r*1.006,h*.46)],16,uv=U(lab),cap=False);t.lathe('pet',[(r,h*.46),(r,h*.58),(r*.93,h*.64),(r*.55,h*.72),(r*.36,h*.78),(r*.34,h*.90)],16,col,cap=False);t.lathe('plast',[(r*.38,h*.86),(r*.40,h*.87),(r*.40,h*.99),(r*.36,h),(1e-4,h)],14,cap,cap=False);t.pop()
    add('w_coruja',lambda t:liq(t,'ro16',(.42,.18,.04),(.08,.07,.07),.041,.29));add('w_riacho',lambda t:liq(t,'ro17',(.34,.13,.03),(.35,.05,.04),.044,.27));add('w_siberia',lambda t:liq(t,'ro18',(.74,.78,.80),(.70,.72,.75),.040,.31))
    # doces
    COR=[(.86,.55,.10),(.30,.17,.07),(.75,.20,.45),(.12,.30,.70),(.30,.08,.38),(.60,.06,.05),(.06,.36,.28),(.55,.30,.60),(.10,.07,.06),(.22,.08,.30)]
    for i in range(10):
        for v in(0,1): add('exp%d_%d'%(i,v),lambda t:PC.T_disp(t,0,U('ba%d'%i),U('ba%d'%i),COR[i],seed=i*3+v,n=v*2))
        add('ba%d'%i,lambda t:PC.T_barrasolta(t,U('ba%d'%i)))
    for i in range(12): add('re%d'%i,lambda t:PC.T_revista(t,U('re%d'%i),i))
    for i,(k,(n,w,d,h)) in enumerate(PC.CX.items()): add(k,lambda t:PC.caixa(t,n,w,d,h,False,i,i%2));add(k+'a',lambda t:PC.caixa(t,n,w,d,h,True,i+9,(i+1)%2)) if k in('cxA','cxC') else None
    for i in range(3): add('sacola%d'%i,lambda t:PC.P_saco(t,i))
    add('gelo10',lambda t:PC.sacogelo(t))
    COR_U=[(.52,.30,.15),(.88,.78,.62),(.88,.42,.60),(.30,.48,.82),(.90,.78,.25),(.38,.66,.38)]
    for i,c in enumerate(COR_U): add('urso%d'%i,lambda t:PC.P_urso(t,c,b=tuple(min(1,.35+.68*q) for q in c),gravata=[(.70,.06,.08),(.15,.25,.60),(.85,.85,.80),(.85,.70,.10),(.20,.45,.25),(.75,.20,.45)][i],seg=14))
    add('ursoN',lambda t:PC.P_urso(t,(.050,.046,.052),b=(.17,.15,.15),olho=(.35,.02,.015),gravata=(.32,.03,.03),seg=16))
    for k,t in TPL.items(): DIM[k]=medida(t)
    for k in list(DIM):
        b=k.rsplit('_',1)
        if len(b)==2 and b[1] in '012' and b[0][:2] in('ba','sa','ex') and b[0]!='sacola':
            G_=[DIM[b[0]+'_%d'%i] for i in range(3) if b[0]+'_%d'%i in DIM];m=(np.min([g[0] for g in G_],0),np.max([g[1] for g in G_],0))
            for i in range(3):
                if b[0]+'_%d'%i in DIM: DIM[b[0]+'_%d'%i]=m
def hash_(k): return sum(ord(c)*(i+3) for i,c in enumerate(k))%97
CILINDRO=('la','g_','d_','can','bot','beer','w_','ketchup','mostarda','melado','oleo','picles','salsa','amendoim','geleia','liq','towel')
def fileira(W,DIM,R,L,z,kinds,H,D,full=.85,face=(2,4),tags=None,fundo=3,var=None,y=.012,empilha=True,gap=.0035,front=0.):
    """prateleira local: x 0..L, frente em y=0, fundo y=D, altura livre H"""
    ok=[k for k in kinds if DIM[var(k) if var else k][1][2]-DIM[var(k) if var else k][0][2]<H-.010 and DIM[var(k) if var else k][1][1]-DIM[var(k) if var else k][0][1]<D-y]
    if not ok: return 0
    x=.012;ult=None;n_=0
    while True:
        op=[k for k in ok if k!=ult] or ok;k=R.choice(op);ult=k;q=(lambda:var(k)) if var else (lambda:k);lo,hi=DIM[q()]
        w,d,h=hi-lo;cyl=k.startswith(CILINDRO);jt=.0 if cyl else .010;pw=w+gap+d*jt*1.2;pd=d+gap+w*jt*.6
        n=R.randint(*face);n=min(n,int((L-.008-x)/pw))
        if n<1:
            sm=[k2 for k2 in ok if DIM[var(k2) if var else k2][1][0]-DIM[var(k2) if var else k2][0][0]+.01<L-.008-x]
            if not sm: break
            ok=sm;ult=None;continue
        nd=min(fundo,int((D-y)/pd));lay=1
        if empilha and h<.13 and not k.startswith(('g_','exp','picles','salsa','geleia','amendoim')): lay=min(3 if h<.07 else 2,int((H-.012)/(h+.0012)))
        vazio=R.random()>full+.10;tot=0
        for i in range(n):
            # clientes tiram da frente: conta quantos sobraram na coluna
            fal=0
            if vazio: fal=nd-(1 if R.random()<.35 else 0)
            else:
                while fal<nd and R.random()>full: fal+=1
            if R.random()<.55 and fal<nd and fal>0 and full>.5: ini=0;fim=nd-fal       # puxado pra frente
            else: ini=fal;fim=nd
            for j in range(ini,fim):
                tp=lay if j>ini or lay==1 or R.random()<.75 else max(1,lay-1)
                for l in range(tp):
                    kk=q();lo,hi=DIM[kk];cx=x+pw*(i+.5);yy=y+front+j*pd+pd/2;a=R.uniform(-jt,jt)
                    c=(lo+hi)/2;ca,sa=math.cos(a),math.sin(a);W.ins(kk,(cx-(c[0]*ca-c[1]*sa),yy-(c[0]*sa+c[1]*ca),z-lo[2]+.0006+l*(h+.0010)),a);tot+=1;n_+=1
        if tags is not None: tags.append((x+.02,x+pw*n-.01))
        x+=pw*n+R.choice((.004,.004,.010))
        if x>L-.05: break
    return n_
def deita(W,DIM,k,x,y,z0,rz):
    """produto caido, deitado de costas no chao"""
    lo,hi=DIM[k];W.ins(k,(x,y,z0+hi[1]+.001),rz,-PI/2)
def empilhar(W,DIM,x,y,z,L):
    """L: lista (modelo, giro, dx, dy) de baixo pra cima"""
    for k,a,dx,dy in L: lo,hi=DIM[k];W.ins(k,(x+dx,y+dy,z-lo[2]+.0006),a);z+=hi[2]-lo[2]+.0012
    return z

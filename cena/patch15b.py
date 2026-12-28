s=open('posto.py').read()
def r(a,b):
    global s
    assert a in s,a[:100];s=s.replace(a,b)
def block(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i+1);s=s[:i]+new+s[j:]
YL=(.80,.56,.06)
# ---- balizadores de concreto com tinta descascando
r("""        W.cyl('gloss',(x,-2.0,F),.075,1.0,seg=14,col=(.85,.66,.05));W.ball('gloss',(x,-2.0,F+1.0),.075,(.85,.66,.05),14,6,(1,1,.6));solid""","""        bollard(x,-2.0,F,1.02);solid""")
r("    # calcada\n","""    # calcada
    def bollard(x,y,z,h,rr=.076,c=(.80,.56,.06)):
        W.push((x,y,z));n=9;W.lathe('pext',[(rr,h*k/n) for k in range(n+1)]+[(rr*.94,h+.022),(rr*.74,h+.043),(rr*.4,h+.056),(1e-4,h+.06)],20,c,cap=False)
        for zz in(h*.62,h*.80): W.lathe('gloss',[(rr+.0012,zz),(rr+.0012,zz+.055)],20,(.62,.60,.56),cap=False)
        W.lathe('conc',[(rr+.075,0),(rr+.060,.012),(rr+.012,.020),(rr,.024)],16,(.7,.68,.64),cap=False);W.pop()
""")
r("W.cyl('gloss',(x+sx,y,F),.06,.9,seg=12,col=(.80,.60,.05))","bollard(x+sx,y,F,.92,.062)")
# ---- telefone publico novo
i=s.index("    W.push((5.555,0,0));put('korean_public_payphone_01'");j=s.index("solid(-.42,-.6,.42,0)");
s=s[:i]+"""    # TELEFONE PUBLICO (modelado do zero)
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
    W.quad('decal',(.10,-.0365,1.72),(.24,0,0),(0,0,.09),uv=W.uvr('decal','scratch'));W.quad('decal',(-.33,-.0365,1.0),(.6,0,0),(0,0,.5),uv=W.uvr('decal','drip1'));W.quad('mech',(-.32,-.0364,1.70),(.13,0,0),(0,0,.055),uv=MU('ph_st'))
    W.tube('metal',[(.24,-.012,2.42),(.24,-.012,3.1)],.013,10,(.45,.45,.45));[W.bbox('metal',(.215,-.028,z_),(.265,.0,z_+.018),(.5,.5,.5),.003) for z_ in(2.55,2.95)];W.pop();SPOT['telefone']=[0,-.3,F+1.35];W.grp='Frente da loja';"""+s[j:]
s=s.replace("solid(-.42,-.6,.42,0)","solid(-.44,-.56,.42,0)")
# ---- bombas e pilastras
i=s.index("        # pilar\n");j=s.index("        W.push((x-1.6,y,F));W.box('gloss',(-.18,-.18,0)")
s=s[:i]+"""        # PILASTRA: tubo de aco pintado, enferrujando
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
        solid(px_-.3,y-.3,px_+.3,y+.3)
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
            W.bbox('plast',(-.285,f2-.022,.79),(.285,f2+.004,1.115),(.085,.085,.09),.010,div=.2);W.quad('mech',(-.27,f2-.0226,.80),(.20,0,0),(0,0,.29),uv=MU('pu_inst'));W.bbox('metal',(-.02,f2-.030,.99),(.13,f2-.020,1.075),SSt,.004);W.bbox('paint',(.0,f2-.0312,1.03),(.11,f2-.0295,1.038),(.01,.01,.01),.0004);W.quad('signs',(.155,f2-.0226,.95),(.115,0,0),(0,0,.14),uv=U('card'))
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
        solid(px-.52,y-.34,px+.52,y+.34)
        # lixeira de concreto com tampa
        W.push((x-1.6,y,F));W.bbox('conc',(-.21,-.21,0),(.21,.21,.78),(.70,.67,.60),.03,div=.16);W.bbox('pext',(-.225,-.225,.78),(.225,.225,.90),(.16,.09,.07),.04,div=.15)
        for q in(-1,1): W.push((0,q*.2275,.80),rz=0 if q<0 else PI);W.quad('paint',(-.14,.0,.0),(.28,0,0),(0,0,.075),col=(.008,.008,.008));W.push((0,-.004,.074),rx=-.35);W.bbox('metal',(-.138,-.002,-.07),(.138,.002,0),(.5,.5,.5),.0015);W.pop();W.pop()
        W.pop()
        # balde de rodo
        W.push((x-1.6+.40,y-.02,F+.0));W.bbox('plast',(-.09,-.12,.34),(.09,.12,.62),(.12,.20,.42),.02,div=.2);W.tube('metal',[(0,0,0),(0,0,.36)],.018,10,(.5,.5,.5));W.tube('metal',[(.03,.03,.5),(.07,.06,1.02)],.007,8,(.6,.6,.6));W.push((.071,.061,1.02),ry=.1);W.bbox('rub',(-.10,-.012,0),(.10,.012,.03),(.03,.03,.03),.003);W.pop();W.pop()
"""+s[j:]
# remove a lixeira antiga
i=s.index("        W.push((x-1.6,y,F));W.box('gloss',(-.18,-.18,0)");j=s.index("solid(x-1.8,y-.2,x-1.4,y+.2)");s=s[:i]+"        "+s[j:]
r("W.box('paint',(x-2.21,y-.56,.0),(x+2.21,y+.56,.09),col=(.72,.55,.08),faces='FBLR',div=.6)","W.bbox('pext',(x-2.215,y-.565,.0),(x+2.215,y+.565,.115),(.70,.48,.06),.02,faces='FBLR',div=.3)")
r("""        W.box('paint',(x-.33,y-.33,CZ-.1),(x+.33,y+.33,CZ),col=(.62,.62,.6),bev=.015)""","""        W.bbox('pext',(x-.36,y-.36,CZ-.085),(x+.36,y+.36,CZ),(.60,.60,.57),.018,div=.2);W.bbox('metal',(x-.30,y-.30,CZ-.100),(x+.30,y+.30,CZ-.080),(.35,.35,.35),.006)""")
# ---- luminarias com lente
r("""W.box('paint',(x-a,y-b,z-.02),(x+a,y+b,z),col=(.75,.75,.72),faces='FBLRD')""","""W.bbox('pext',(x-a,y-b,z-.022),(x+a,y+b,z+.01),(.72,.71,.66),.006,faces='FBLRD',div=.3)""")
i=s.index("        W.quad('emit',(x-a+.03,y+b-.03,z-.022)");j=s.index("        if st!='off': light('area',(x,y,z-.06)")
s=s[:i]+"""        o_,u_,v_=((x-a+.035,y+b-.035,z-.0235),(2*a-.07,0,0),(0,-2*b+.07,0)) if long=='y' else ((x-a+.035,y-b+.035,z-.0235),(0,2*b-.07,0),(2*a-.07,0,0))
        if long!='y': u_,v_=v_,u_;o_=(x-a+.035,y+b-.035,z-.0235);u_,v_=(2*a-.07,0,0),(0,-2*b+.07,0)
        W.quad('mechE' if st!='off' else 'mech',o_,u_,v_,uv=MU('lens'),col=tuple(min(1,q) for q in c) if st!='off' else (.42,.41,.36),e=e if st!='off' else (0,0))
"""+s[j:]
# ================= LUZ CINEMATOGRAFICA =================
i=s.index("    st={(-11.4,2):'off'");j=s.index("    # exit, cameras, dutos, sprinklers")
s=s[:i]+"""    # poucas luzes de teto acesas, o resto vem das geladeiras, do balcao e dos letreiros
    st={(-11.4,2):'off',(-8.8,2):'off',(-6.1,2):'off',(-3.5,2):'off',(-.9,2):'off',(2,2):'on',
        (-11.4,7.3):'dim',(-8.8,7.3):'off',(-6.1,7.3):'fl',(-3.5,7.3):'off',(-.9,7.3):'off',(2.6,7.3):'off',
        (-11.4,12.9):'off',(-8.8,12.9):'off',(-6.1,12.9):'off',(-3.5,12.9):'off',(-.9,12.9):'on',(3.6,12.9):'off'}
    for (x,y),s in st.items(): troffer(x,y,s,P=74 if s!='fl' else 82,c=(.80,1,.80))
    for x,y,s in((8.6,4.4,'off'),(11,4.4,'off'),(8.6,9.6,'off'),(11,12.6,'off')): troffer(x,y,s,c=(1,.93,.74),P=50)
    # pendentes de metal sobre o balcao (luz quente)
    for px,py in((6.95,2.7),(6.95,5.1),(9.2,7.1)):
        z=F+2.12;W.push((px,py,z));W.lathe('pext',[(.150,0),(.146,.006),(.128,.045),(.085,.088),(.045,.112),(.030,.150),(.030,.185),(.012,.195)],26,(.10,.055,.045),cap=False);W.lathe('gloss',[(.144,.004),(.124,.043),(.080,.084),(.030,.104),(1e-4,.106)],26,(.92,.84,.70),cap=False,e=(.55,0));W.ball('emit',(0,0,.050),.034,(1,.72,.40),14,8);W.pop();W.tube('rub',[(px,py,z+.19),(px,py,ZC)],.0045,6,(.03,.03,.03));W.push((px,py,ZC-.022));W.lathe('pext',[(.055,.022),(.050,.006),(.012,0)],16,(.10,.055,.045),cap=False);W.pop()
        light('spot',(px,py,z+.02),(0,0,-1),(.05,.05),88,(1,.62,.30),0,118);EM.append(('bulb',[px,py,z]))
"""+s[j:]
r("(1.3,.6),7,(1,.12,.10))","(1.3,.6),20,(1,.10,.08))")
r("light('area',(12.45,5.0,F+2.3),(-.25,0,-1),(.1,4.0),16,(1,.88,.68))","light('area',(12.45,5.0,F+2.3),(-.25,0,-1),(.1,4.0),20,(1,.74,.44))")
r("(.3,.35),5,(.12,.4,1))","(.3,.35),9,(.12,.4,1))");r("(.3,.35),6,(1,.1,.4))","(.3,.35),10,(1,.1,.4))");r("(.3,1.1),3.6,(1,.3,.25))","(.3,1.1),7,(1,.22,.16))")
r("light('area',(1.9,-.3,2.35),(0,-1,-.4),(3.4,.5),9,(1,.55,.4)) if 0 else None","light('area',(-12.98+.32,3.6+2.05,F+2.38),(1,0,-.45),(3.4,.5),13,(1,.42,.24))")
r("(.8,.8),7,(1,.4,.8))","(.8,.8),12,(1,.34,.78))");r("(.35,.5),3.2,(.3,.6,1))","(.35,.5),6,(.3,.6,1))");r("(.34,.18),2.6,(1,.1,.06))","(.34,.18),5,(1,.1,.06))")
# ---- cafe: garrafas termicas de inox com torneira
i=s.index("    for i in range(4):\n        x=-.55+i*.37;W.push((x,0,0));");j=s.index("    for i in range(5):\n        for h_ in range(3)")
s=s[:i]+"""    for i in range(4):
        x=-.55+i*.37;W.push((x,0,0));IN=(.66,.66,.67)
        W.bbox('plast',(-.135,-.15,0),(.135,.14,.035),(.06,.06,.065),.008,div=.2);W.lathe('metal',[(.118,.035),(.121,.045),(.121,.052),(.117,.060),(.117,.150),(.1185,.156),(.117,.162),(.117,.340),(.121,.348),(.121,.360),(.112,.372),(.085,.392),(.040,.402),(.040,.408),(1e-4,.410)],28,IN,cap=False);W.push((0,0,.408));W.lathe('plast',[(.030,0),(.034,.006),(.034,.022),(.026,.030),(1e-4,.031)],18,(.05,.05,.055),cap=False);W.pop()
        # torneira
        W.push((0,-.117,.092),rx=PI/2);W.lathe('metal',[(.018,-.004),(.018,.010),(.011,.014),(.011,.045)],14,IN,cap=False);W.pop();W.tube('metal',[(0,-.158,.092),(0,-.168,.086),(0,-.170,.060)],.010,10,IN);W.bbox('plast',(-.009,-.182,.098),(.009,-.150,.150),(.05,.05,.05) if i!=1 else (.62,.26,.03),.005)
        # visor de nivel e etiqueta
        W.tube('pet',[(.052,-.1115,.18),(.052,-.1115,.33)],.0058,8,(.10,.04,.015));[W.bbox('metal',(.040,-.120,z_),(.064,-.098,z_+.014),IN,.003) for z_ in(.168,.330)]
        W.quad('mech',(-.075,-.1225,.215),(.105,0,0),(0,0,.050),uv=MU('cf%d'%i));W.bbox('metal',(-.080,-.1220,.209),(.035,-.1165,.271),(.5,.5,.5),.002) if 0 else None
        W.ball('emit',(-.055,-.1215,.300),.0042,(1,.08,.04) if i!=2 else (.08,.08,.08),8,6);W.pop()
    W.bbox('metal',(-.72,-.22,-.002),(.72,-.155,.006),(.45,.45,.45),.002)
"""+s[j:]
# ---- bancada do caixa: objetos
r("    put('metal_stool_01',(8.6,4.6,F))","""    W.bbox('plast',(6.70,5.02,ct),(6.80,5.13,ct+.032),(.07,.07,.08),.006);W.push((6.75,5.075,ct+.034),rz=PI/2,rx=-.35+PI/2*0);W.bbox('plast',(-.045,-.07,0),(.045,.07,.022),(.09,.09,.10),.006);W.push((0,.0,.0225));W.quad('mech',(-.038,-.062,0),(.076,0,0),(0,.085,0),uv=MU('pu_key'));W.quad('mechE',(-.036,.030,0),(.072,0,0),(0,.032,0),uv=MU('pu_lcd',(0,.5,1,1)),e=(.6,0));W.pop();W.pop()
    W.push((6.84,4.25,ct),rz=PI/2);W.bbox('plast',(-.055,-.04,0),(.055,.04,.012),(.42,.05,.05),.005);W.quad('mech',(-.05,-.0412,.013),(.10,0,0),(0,.0,.058),uv=MU('penny'));W.bbox('plast',(-.052,-.0405,.012),(.052,-.0385,.072),(.8,.8,.78),.001)
    for k in range(9): a_=R.uniform(0,6.28);W.push((R.uniform(-.035,.035),R.uniform(-.024,.026),.0125+k*.0007),rz=a_);W.lathe('metal',[(.0095,0),(.0095,.0014),(1e-4,.0015)],12,(.50,.26,.13) if R.random()<.7 else (.7,.7,.7),cap=False);W.pop()
    W.pop()
    W.push((7.12,2.55,ct));W.lathe('plast',[(.036,0),(.040,.004),(.042,.10),(.039,.10),(.036,.006),(1e-4,.006)],18,(.10,.10,.12),cap=False)
    for k in range(7): a_=k*.9;W.tube('plast',[(0.018*math.cos(a_),.018*math.sin(a_),.01),(.034*math.cos(a_+.3),.034*math.sin(a_+.3),.155+.01*(k%3))],.0036,7,[(.05,.10,.45),(.05,.05,.05),(.6,.05,.05)][k%3])
    W.pop()
    for k in range(3): W.push((7.05+.02*k,5.35,ct+.0008*k),rz=.4+k*.3);W.quad('mech',(-.028,-.07,.001),(.056,0,0),(0,.14,0),uv=MU('tag%d'%(k+1)));W.pop()
    W.quad('rub',(6.62,4.98,ct+.0012),(.46,0,0),(0,.72,0),col=(.05,.05,.055),div=(2,3));W.extr('metal',[(0,0)],0,1) if 0 else None
    for a_,b_ in(((6.555,1.555,ct-.040),(6.562,7.445,ct-.0008)),((7.338,1.555,ct-.040),(7.345,6.76,ct-.0008))): W.bbox('metal',a_,b_,(.55,.54,.52),.002,div=.5)
    put('metal_stool_01',(8.6,4.6,F))""")
# tomadas e detalhes de parede
r("    # manchas em paredes/chao do salao","""    for x,y,z,rz in((-12.985,2.2,.35,PI/2),(12.985,8.6,.35,-PI/2),(9.95,14.985,.35,0),(5.24,18.0,1.15,-PI/2),(12.985,14.0,.35,-PI/2)): W.push((x,y,F+z),rz=rz);W.bbox('plast',(-.036,-.006,0),(.036,.0,.115),(.78,.75,.66),.003);W.quad('mech',(-.034,-.0066,.002),(.068,0,0),(0,0,.111),uv=MU('outlet'));W.pop()
    # manchas em paredes/chao do salao""")
# mureta/portas: puxadores e rodape continuam; carimbo final
open('posto.py','w').write(s);print('parte 2 ok')

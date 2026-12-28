from prod2 import *
import prod2
M={}
def add(k,im): M[k]=im.convert('RGB')
def N(w,h,c): return Image.new('RGB',(w,h),c)
R=random.Random(12)
def dirt(im,a=.3,seed=0):
    a*=.55
    A=np.asarray(im.convert('RGB')).astype(np.float32);h,w=A.shape[:2];r=np.random.RandomState(seed);n=np.zeros((h,w),np.float32)
    for s,k in((6,.2),(26,.35),(90,.45)): n+=k*cv2.resize((r.rand(max(2,h//s+2),max(2,w//s+2))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
    e=np.minimum.reduce([np.arange(w)[None]*np.ones((h,1)),w-1-np.arange(w)[None]*np.ones((h,1)),np.arange(h)[:,None]*np.ones((1,w)),h-1-np.arange(h)[:,None]*np.ones((1,w))])/(min(w,h)*.12)
    A*=(1-a*np.clip((n-.42)*2.4,0,1)-a*.6*np.clip(1-e,0,1)**2)[...,None];return Image.fromarray(A.clip(0,255).astype(np.uint8))
NM=['CRISPO CHIPS','HONEY HOOPS','BAKED BEANS','ZAP COLA','MOTOR-X','SMILE BAR','QUICK MAC','SUDZ','KETTLE KG','TOMATOES']
for i,n in enumerate(NM):
    im=N(200,84,(250,248,240) if i%4 else (255,224,60));sm(im,n,(8,5),17,K,'archivo-narrow');p='%d.%02d'%(R.randint(0,5),R.choice([99,79,49,29,89]));sm(im,'$',(10,34),26,K,'anton');sm(im,p,(26,24),54,K,'anton');barcode(im,122,30,72,46,i);add('tag%d'%i,dirt(im,.35,i))
# ---- telefone
im=grad(900,190,(24,70,170),(8,30,96));T(im,'PHONE','oswald',(250,14,880,176),W3,None,sh=False);d=ImageDraw.Draw(im);d.arc((52,34,212,194),200,340,fill=W3,width=30);d.rounded_rectangle((36,84,92,132),14,fill=W3);d.rounded_rectangle((172,84,228,132),14,fill=W3);add('ph_head',im)
im=N(560,360,(238,234,220));d=ImageDraw.Draw(im);d.rectangle((0,0,560,64),fill=(20,50,120));T(im,'HOLLOW CREEK TELEPHONE CO.','oswald',(14,8,546,56),W3,sh=False)
for i,t in enumerate(['1  LIFT HANDSET','2  WAIT FOR TONE','3  DEPOSIT 25c  LOCAL CALL','4  DIAL NUMBER','EMERGENCY  911  NO COIN']): T(im,t,'oswald',(22,78+i*54,480 if i<4 else 520,122+i*54),(20,20,20) if i<4 else (190,16,16),sh=False)
add('ph_inst',dirt(im,.45,3))
im=N(300,110,(244,240,226));sm(im,'THIS PHONE',(150,20),20,(40,40,40),'archivo-narrow',anchor='mm');T(im,'555-0113','special-elite',(20,34,280,100),K,sh=False);add('ph_num',dirt(im,.5,4))
for i,(a,b) in enumerate([('1',''),('2','ABC'),('3','DEF'),('4','GHI'),('5','JKL'),('6','MNO'),('7','PRS'),('8','TUV'),('9','WXY'),('*',''),('0','OPER'),('#','')]):
    im=grad(96,96,(206,206,204),(150,150,150));sm(im,a,(48,40 if b else 48),54,(18,18,18),'oswald',anchor='mm');sm(im,b,(48,80),18,(18,18,18),'archivo-narrow',anchor='mm');add('key%d'%i,dirt(im,.5,i))
im=N(320,70,(16,16,18));T(im,'NICKELS   DIMES   QUARTERS','oswald',(8,10,312,60),(220,220,214),sh=False);add('ph_coin',im);im=N(200,60,(150,150,150));T(im,'COIN RETURN','oswald',(8,8,192,52),K,sh=False);add('ph_ret',im)
im=grad(300,400,(240,206,40),(214,160,10));T(im,'HOLLOW CREEK','rye',(16,20,284,90),K,sh=False);T(im,'YELLOW BOOK','anton',(16,90,284,190),K,sh=False);T(im,'1994','anton',(60,220,240,330),(170,20,16),sh=False);add('ph_book',dirt(im,.5,7))
im=N(360,130,(250,236,60));T(im,'IT CALLS BACK','permanent-marker',(10,10,350,120),(20,20,20),rot=0,sh=False);add('ph_st',dirt(im,.6,8))
# ---- bombas
im=grad(1000,250,(196,22,24),(120,8,12));d=ImageDraw.Draw(im);P5=[]
for i in range(10): a=math.pi*i/5-math.pi/2;q=92 if i%2==0 else 40;P5.append((130+q*math.cos(a),128+q*math.sin(a)))
d.polygon(P5,fill=(255,214,80));T(im,'HOLLOW CREEK','alfa-slab-one',(236,30,980,180),(255,250,236),(240,214,160),(60,0,0),5);T(im,'GASOLINE  SINCE 1961','oswald',(330,184,880,236),(255,226,170),sh=False);add('pu_top',dirt(im,.3,9))
def lcd(rows,w=560,h=400):
    im=N(w,h,(12,13,14));d=ImageDraw.Draw(im)
    for i,(a,b) in enumerate(rows): y=16+i*(h-20)//len(rows);H=(h-20)//len(rows)-14;d.rectangle((16,y+22,w-16,y+H),fill=(128,142,110));sm(im,a,(18,y-2),22,(230,230,220),'oswald');T(im,'8'*len(b.replace('.',''))if 0 else b,'vt323',(w*.36,y+22,w-26,y+H),(16,22,14),sh=False)
    return im
add('pu_lcd',lcd([('THIS SALE  $','00.00'),('GALLONS','0.000')]));add('pu_lcd2',lcd([('THIS SALE  $','66.60'),('GALLONS','13.000')]))
for i,(n,g,p,c) in enumerate([('87','REGULAR','3.19',(240,240,236)),('89','PLUS','3.48',(40,96,190)),('93','SUPREME','3.79',(200,24,24))]):
    im=grad(260,380,(255,226,60),(240,190,20));d=ImageDraw.Draw(im);d.rectangle((0,0,260,70),fill=c);T(im,g,'oswald',(12,8,248,62),K if i==0 else W3,sh=False);T(im,n,'anton',(20,78,240,250),K,sh=False);sm(im,'MINIMUM OCTANE RATING',(130,262),18,K,'archivo-narrow',anchor='mm');sm(im,'(R+M)/2 METHOD',(130,284),17,K,'archivo-narrow',anchor='mm');d.rectangle((24,302,236,368),fill=(14,14,14));T(im,p,'vt323',(30,300,230,370),(255,70,30),sh=False);add('pu_g%d'%i,dirt(im,.35,i+20))
im=N(320,380,(30,31,34));d=ImageDraw.Draw(im)
for i,t in enumerate('123456789C0E'):
    x,y=20+i%3*98,20+i//3*88;d.rounded_rectangle((x,y,x+84,y+74),8,fill=(176,176,172) if t not in'CE' else ((190,40,30) if t=='C' else (40,130,60)));sm(im,{'C':'CLR','E':'ENTER'}.get(t,t),(x+42,y+37),44 if t not in'CE' else 24,K if t not in'CE' else W3,'oswald',anchor='mm')
add('pu_key',dirt(im,.5,31))
im=N(320,200,(20,21,24));T(im,'INSERT CARD','oswald',(20,14,300,64),W3,sh=False);d=ImageDraw.Draw(im);d.rectangle((40,92,280,112),fill=(0,0,0));d.polygon([(150,130),(170,130),(170,160),(184,160),(160,186),(136,160),(150,160)],fill=(90,220,110));add('pu_card',im)
im=N(420,560,(240,236,224));d=ImageDraw.Draw(im);d.rectangle((0,0,420,76),fill=(190,20,20));T(im,'PAY INSIDE AFTER DARK','anton',(12,8,408,70),W3,sh=False)
for i,t in enumerate(['NO SMOKING','TURN OFF ENGINE','DO NOT LEAVE PUMP','STAY BY YOUR VEHICLE','DO NOT RE-ENTER VEHICLE','STATIC SPARK MAY CAUSE FIRE']): T(im,t,'oswald',(20,92+i*58,400,140+i*58),K if i else (190,16,16),sh=False)
for i in range(6): d.line((24,456+i*15,24+R.uniform(250,370),456+i*15),fill=(110,108,100),width=3)
add('pu_inst',dirt(im,.5,40))
im=N(200,200,(236,120,30));T(im,'E10','anton',(10,10,190,120),K,sh=False);sm(im,'CONTAINS UP TO',(100,136),20,K,'oswald',anchor='mm');sm(im,'10% ETHANOL',(100,166),26,K,'oswald',anchor='mm');add('pu_e10',dirt(im,.5,41))
im=N(180,180,(70,130,70));T(im,'INSPECTED','oswald',(10,10,170,50),W3,sh=False);T(im,'94','anton',(20,50,160,140),W3,sh=False);sm(im,'WEIGHTS & MEASURES',(90,160),15,W3,'archivo-narrow',anchor='mm');add('pu_cal',dirt(im,.6,42))
for i in range(6): im=N(220,220,(250,246,234));d=ImageDraw.Draw(im);d.rectangle((8,8,212,212),outline=(180,20,20),width=10);T(im,str(i+1),'anton',(30,16,190,204),(180,20,20),sh=False);add('pn%d'%(i+1),dirt(im,.5,50+i))
im=N(300,380,(196,18,18));T(im,'EMERGENCY','anton',(12,14,288,90),W3,sh=False);T(im,'FUEL SHUTOFF','anton',(12,90,288,160),W3,sh=False);d=ImageDraw.Draw(im);d.ellipse((85,186,215,316),fill=(240,230,60),outline=K,width=6);T(im,'PUSH','anton',(100,220,200,284),K,sh=False);sm(im,'CALL 911',(150,348),34,W3,'oswald',anchor='mm');add('eshut',dirt(im,.4,60))
# ---- freezer
im=grad(1200,330,(24,104,190),(190,226,246));curve(im,220,W3,30,None,ph=.4,al=120);place(im,'sorvete',(800,10,1190,330),.4);T(im,'ICE CREAM','chango',(26,20,820,220),W3,(214,238,255),(10,40,120),9,st2=W3,sw2=4);T(im,'COLD TREATS  99c & UP','oswald',(40,232,640,300),(180,20,40),sh=False);add('fz_side',dirt(im,.4,70))
im=N(320,440,(248,246,238));d=ImageDraw.Draw(im);d.rectangle((0,0,320,70),fill=(200,24,50));T(im,'TREATS','chango',(16,8,304,62),W3,sh=False)
for i,(a,b) in enumerate([('VANILLA CONE','1.29'),('FUDGE BAR','.99'),('ICE POP','.79'),('SANDWICH','1.19'),('PINT','3.49')]): sm(im,a,(18,108+i*66),32,K,'oswald',anchor='lm');sm(im,b,(304,108+i*66),40,(190,20,30),'anton',anchor='rm')
add('fz_list',dirt(im,.4,71))
for i,(t,c) in enumerate([('REGULAR',(110,60,30)),('DECAF',(210,110,20)),('DARK ROAST',(24,20,20)),('HOT WATER',(160,24,20))]): im=N(260,120,c);T(im,t,'oswald',(12,14,248,106),W3,sh=False);add('cf%d'%i,dirt(im,.4,80+i))
im=N(220,120,(246,244,234));T(im,'PLEASE CLOSE DOOR','oswald',(10,10,210,60),(20,60,140),sh=False);T(im,'KEEP IT COLD','oswald',(20,62,200,110),(20,60,140),sh=False);add('closed',dirt(im,.5,90))
im=N(240,150,(248,246,236));T(im,'TAKE A PENNY','anton',(10,8,230,70),K,sh=False);T(im,'LEAVE A PENNY','anton',(10,74,230,140),(180,20,20),sh=False);add('penny',dirt(im,.5,91))
im=N(120,180,(214,208,190));d=ImageDraw.Draw(im);d.rounded_rectangle((8,8,112,172),10,outline=(170,164,146),width=3)
for y in(40,104): d.rounded_rectangle((34,y,86,y+44),8,fill=(196,190,170),outline=(140,134,118));d.rectangle((48,y+10,52,y+26),fill=K);d.rectangle((68,y+10,72,y+26),fill=K);d.ellipse((55,y+29,65,y+39),fill=K)
add('outlet',dirt(im,.7,92))
# lente de luminaria: 2 tubos, prismas, amarelado e insetos
h,w=768,384;y,x=np.mgrid[0:h,0:w].astype(np.float32);t=np.exp(-((x-w*.29)/46)**2)+np.exp(-((x-w*.71)/46)**2);e=np.clip(np.minimum(y,h-y)/90,0,1)**.7;p=.86+.14*(np.sin((x+y)*.62)*np.sin((x-y)*.62));L=(.42+.62*t)*(.45+.55*e)*p;c=np.dstack([L*1.0,L*(.985-.06*(1-e)),L*(.90-.22*(1-e))])
rr=np.random.RandomState(5)
for _ in range(16): cx,cy=rr.uniform(20,w-20),h-rr.exponential(70)-14 if rr.rand()<.7 else rr.uniform(20,h-20);r=rr.uniform(3,7);c*=(1-.8*np.exp(-(((x-cx)/r)**2+((y-cy)/(r*.7))**2)))[...,None]
add('lens',Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)))
im=grad(128,512,(255,255,255),(255,255,255));add('white',im.resize((32,32)))
RR,H=pack(M,2048,6);print(H,len(M));HH=2048 if H<=2048 else 3072
A=N(2048,HH,(60,60,60))
for k,(x,y,w,h) in RR.items(): A.paste(M[k].resize((w+12,h+12)),(x-6,y-6));A.paste(M[k],(x,y))
A.save('mech.png');json.dump({'size':[2048,HH],'r':RR},open('mech.json','w'))
# ---- texturas de detalhe (ladrilham)
n=1024;rs=np.random.RandomState(3)
def nz(s,seed,oc=5):
    r=np.random.RandomState(seed);o=np.zeros((n,n),np.float32);a=1;t=0
    for i in range(oc):
        g=r.rand(s,s).astype(np.float32);g=np.pad(g,((2,2),(2,2)),'wrap');k=n//s;b=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)[2*k:-2*k,2*k:-2*k][:n,:n];o+=a*cv2.resize(b,(n,n)) if b.shape!=(n,n) else a*b;t+=a;a*=.55;s*=2
        if s>512: break
    return o/t
sc=np.zeros((n,n),np.float32)
def scr(cnt,lmin,lmax,wd,v,ang=None):
    global sc
    L=np.zeros((n*3,n*3),np.uint8)
    for _ in range(cnt):
        a=rs.uniform(0,math.pi) if ang is None else ang+rs.normal(0,.08);l=rs.uniform(lmin,lmax);x,y=rs.uniform(n,2*n,2);cu=rs.uniform(-.0012,.0012);P=[];q=a
        for t in np.linspace(0,l,14): P.append((x+t*math.cos(q),y+t*math.sin(q)));q+=cu*l/14*8
        P=np.array(P)
        for ox in(-n,0,n):
            for oy in(-n,0,n): cv2.polylines(L,[np.int32((P+[ox,oy])*8)],False,int(rs.uniform(.4,1)*v),wd,cv2.LINE_AA,3)
    sc=np.maximum(sc,L[n:2*n,n:2*n].astype(np.float32)/255)
scr(420,20,140,1,150);scr(60,100,420,1,220);scr(16,60,260,2,255)
sm_=nz(4,11,6);ch=nz(8,21,7);pe=nz(128,31,3)
D=np.dstack([sc,np.clip((sm_-.5)*2.6+.5,0,1),np.clip((ch-.5)*2.6+.5,0,1)]);Image.fromarray((D*255).astype(np.uint8)).save('det.png')
hh=pe*.5+nz(16,41,5)*1.6-sc*.55;gx=(np.roll(hh,-1,1)-np.roll(hh,1,1))*3.2;gy=(np.roll(hh,-1,0)-np.roll(hh,1,0))*3.2;v=np.dstack([-gx,gy,np.ones_like(gx)]);v/=np.linalg.norm(v,axis=2,keepdims=True);Image.fromarray(((v*.5+.5)*255).astype(np.uint8)).save('detn.png')
# pegboard 8x8 furos por ladrilho (20 cm) e chapa perfurada
def holes(k,r,base,name,rough=0):
    m=512;y,x=np.mgrid[0:m,0:m].astype(np.float32);c=m/k;fx=(x%c)/c-.5;fy=(y%c)/c-.5;d=np.hypot(fx,fy);a=np.clip((d-r)*c/1.6+.5,0,1);im=np.dstack([a*base[i]+(1-a)*14 for i in range(3)]);Image.fromarray(im.astype(np.uint8)).save(name+'.png');H=cv2.GaussianBlur(a,(0,0),1.6);gx=np.gradient(H,axis=1)*9;gy=np.gradient(H,axis=0)*9;v=np.dstack([-gx,gy,np.ones_like(gx)]);v/=np.linalg.norm(v,axis=2,keepdims=True);Image.fromarray(((v*.5+.5)*255).astype(np.uint8)).save(name+'n.png')
holes(8,.13,(232,228,214),'peg');holes(24,.30,(226,226,224),'perf')
c=np.asarray(Image.open('ceiling.png').convert('L')).astype(np.float32)/255
g=np.zeros((1024,1024),np.float32)
for i in range(5): q=min(i*256,1023);g[:,max(0,q-6):q+6]=1
for i in range(3): q=min(i*512,1023);g[max(0,q-6):q+6]=1
hh=cv2.GaussianBlur(g,(0,0),1.5)*3+c*1.6;gx=np.gradient(hh,axis=1)*2.2;gy=np.gradient(hh,axis=0)*2.2;v=np.dstack([-gx,gy,np.ones_like(gx)]);v/=np.linalg.norm(v,axis=2,keepdims=True);Image.fromarray(((v*.5+.5)*255).astype(np.uint8)).save('ceiln.png')

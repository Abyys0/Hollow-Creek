from prod_v1 import *
import prod_v1 as prod
S={}
def add(k,im): S[k]=im
BR=(196,24,28);CR=(244,232,206);NV=(16,24,44)
def new(w,h,c): return Image.new('RGB',(w,h),c)
def rough(im,amt=.10,seed=0,sc=6):
    A=np.asarray(im.convert('RGB')).astype(np.float32);h,w=A.shape[:2];R=np.random.RandomState(seed);n=np.zeros((h,w),np.float32)
    for s_,a_ in((3,.16),(24,.24),(80,.3),(200,.3)):
        g=(R.rand(max(2,h//s_+2),max(2,w//s_+2))*255).astype(np.uint8);n+=a_*np.asarray(Image.fromarray(g).resize((w,h),Image.BICUBIC)).astype(np.float32)/255
    A*=(1-amt*1.1*np.clip((n-.35)*1.6,0,1))[...,None]*np.array([1,.995,.97],np.float32);return Image.fromarray(A.clip(0,255).astype(np.uint8))
# --- letreiro fachada: letras acesas, algumas queimadas
def letters(t,fn,h,lit,dead,bg,burn,w=None,sub=None):
    f=font(fn,h*.78);d0=ImageDraw.Draw(Image.new('RGB',(9,9)));W=int(d0.textlength(t,font=f)+h*.6);im=new(W,h,bg);x=h*.3
    for i,c in enumerate(t):
        L=Image.new('RGBA',(W,h),(0,0,0,0));d=ImageDraw.Draw(L);b=d.textbbox((0,0),t,font=f);y=(h-(b[3]-b[1]))/2-b[1];on=i not in burn
        d.text((x,y),c,font=f,fill=(lit if on else dead)+(255,),stroke_width=max(2,h//60),stroke_fill=((255,120,90) if on else (30,26,26))+(255,));im.paste(L,(0,0),L);x+=d0.textlength(c,font=f)
    return im
add('facade',letters('HOLLOW CREEK','lobster' if 0 else 'alfa-slab-one',256,(255,240,214),(70,60,56),(10,8,9),{4,8}))
add('foodmart',letters('FOOD MART','bebas-neue',160,(255,70,50),(60,24,22),(10,8,9),{6}))
# pylon
def pylon():
    im=grad(768,1024,(176,18,24),(110,8,14));d=ImageDraw.Draw(im);d.rectangle((0,0,767,1023),outline=(240,230,210),width=14)
    star(d,(384,120),86,5,(255,214,70),.45,-math.pi/2);text(im,'HOLLOW','alfa-slab-one',(40,190,728,320),CR,(40,0,0),6);text(im,'CREEK','alfa-slab-one',(110,315,658,440),CR,(40,0,0),6)
    d.rectangle((40,460,728,520),fill=CR);text(im,'GAS  *  FOOD MART  *  ATM','oswald',(56,464,712,516),BR)
    for i,(n,p) in enumerate([('REGULAR','3.19'),('PLUS','3.4 '),('DIESEL','3.8 ')]):
        y=540+i*122;d.rectangle((40,y,728,y+112),fill=(244,240,226) if i!=1 else (120,116,104));text(im,n,'oswald',(54,y+14,320,y+98),(20,20,20));d.rectangle((340,y+8,716,y+104),fill=(8,8,8))
        text(im,p.replace(' ','8') if i!=2 else '3.87','vt323',(350,y+4,640,y+108),(255,60,24) if i!=1 else (90,20,10));text(im,'9/10','oswald',(646,y+16,710,y+60),(255,60,24))
    text(im,'OPEN 24 HOURS','passion-one',(60,912,708,1000),(255,225,90),(60,0,0),4);return im
add('pylon',pylon())
def fascia():
    im=new(1536,192,(226,220,204));d=ImageDraw.Draw(im);d.rectangle((0,100,1536,164),fill=BR);d.rectangle((0,170,1536,180),fill=(230,170,40));star(d,(120,100),62,5,(230,170,40),.45,-math.pi/2);text(im,'HOLLOW CREEK','alfa-slab-one',(210,12,900,92),BR);text(im,'GASOLINE','oswald',(960,16,1300,90),NV);return rough(im,.35,3)
add('fascia',fascia())
def pump(ooo=False):
    im=new(448,832,(214,210,198));d=ImageDraw.Draw(im);d.rectangle((0,0,448,120),fill=BR);star(d,(66,60),42,5,(240,190,60),.45,-math.pi/2);text(im,'HOLLOW CREEK','alfa-slab-one',(118,26,436,94),CR)
    d.rectangle((40,146,408,360),fill=(24,26,28));
    for i,(a,b) in enumerate([('THIS SALE $','00.00'),('GALLONS','0.000')]):
        text(im,a,'archivo-narrow',(50,156+i*100,200,184+i*100),(200,200,200));d.rectangle((60,186+i*100,388,250+i*100),fill=(120,136,104));text(im,b,'vt323',(180,186+i*100,384,250+i*100),(20,28,18))
    for i,(n,g,c) in enumerate([('87','REGULAR',(250,250,250)),('89','PLUS',(60,110,200)),('93','SUPREME',(220,40,40))]):
        x=40+i*126;d.rounded_rectangle((x,384,x+116,520),10,fill=(250,220,70));text(im,n,'anton',(x+14,390,x+102,462),(20,20,20));text(im,g,'oswald',(x+10,464,x+106,486),(20,20,20));d.rounded_rectangle((x+20,490,x+96,514),5,fill=c)
    d.rectangle((40,540,250,690),fill=(40,42,46));
    for r in range(4):
        for c in range(3): d.rounded_rectangle((54+c*44,552+r*34,92+c*44,580+r*34),4,fill=(180,180,176))
    d.rectangle((190,556,240,680),fill=(12,12,12));d.rectangle((270,540,408,690),fill=(250,240,210));text(im,'PAY INSIDE','anton',(276,548,402,600),BR);text(im,'AFTER DARK','anton',(276,600,402,640),(20,20,20));text(im,'NO EXCEPTIONS','oswald',(276,646,402,680),(20,20,20))
    text(im,'WARNING: NO SMOKING - STOP ENGINE','oswald',(30,716,418,750),BR);text(im,'STATIC SPARK CAN CAUSE FIRE','archivo-narrow',(30,756,418,782),(50,50,50))
    im=rough(im,.35,5)
    if ooo:
        p=new(300,200,(246,244,234));text(p,'OUT OF','permanent-marker',(10,8,290,98),(20,20,20));text(p,'ORDER','permanent-marker',(10,96,290,190),(180,20,20));p=p.convert('RGBA').rotate(-5,Image.BICUBIC,expand=True);im.paste(p,(80,170),p)
    return im
add('pump',pump());add('pump_x',pump(True))
def neon():
    im=new(768,384,(0,0,0));L=Image.new('RGB',im.size);d=ImageDraw.Draw(L);d.rounded_rectangle((20,20,748,364),70,outline=(40,90,255),width=12);text(L,'OPEN','righteous',(80,60,688,324),(255,36,24))
    im=ImageChops.add(L.filter(ImageFilter.GaussianBlur(18)),L);H=Image.new('RGB',im.size);d=ImageDraw.Draw(H);d.rounded_rectangle((24,24,744,360),66,outline=(170,200,255),width=4);return ImageChops.add(im,H)
add('neon',neon())
# cartazes
def poster(w,h,a,b,lines,seed=0,m=None,mb=None):
    im=grad(w,h,a,b);burst(im,(w/2,h*.6),18,(255,255,255),26)
    if m: motif(im,m,mb or (30,h*.45,w-30,h*.85),seed)
    for t,f,(x0,y0,x1,y1),c,s in lines: text(im,t,f,(x0*w,y0*h,x1*w,y1*h),c,s,4 if s else 0)
    return rough(im,.45,seed)
add('p_dog',poster(384,512,(255,214,60),(240,120,20),[('HOT DOGS','alfa-slab-one',(.05,.04,.95,.24),BR,W3),('2 FOR','anton',(.08,.27,.45,.42),K,None),('$3','anton',(.4,.24,.95,.62),BR,W3),('ALL NIGHT LONG','oswald',(.08,.86,.92,.96),K,None)],1))
add('p_beer',poster(384,512,(20,60,130),(120,170,220),[('ICE COLD','bungee',(.05,.05,.95,.25),W3,(0,20,70)),('BEER','alfa-slab-one',(.05,.26,.95,.6),(255,226,90),(0,20,70)),('OLD MULE 12PK $8.99','oswald',(.05,.66,.95,.78),W3,None),('WE CARD EVERYONE','oswald',(.1,.86,.9,.94),W3,None)],2))
add('p_coffee',poster(384,512,(70,34,20),(24,10,6),[('COFFEE','rye',(.05,.05,.95,.27),(255,220,160),K),('99c','anton',(.12,.3,.88,.72),(255,240,220),(120,40,10)),('YOU WILL NEED IT','special-elite',(.06,.84,.94,.94),(230,200,160),None)],3))
add('p_lotto',poster(384,512,(20,140,70),(8,70,40),[('MIDNIGHT','bangers',(.05,.04,.95,.2),(255,230,60),K),('MILLIONS','bangers',(.05,.19,.95,.38),(255,230,60),K),('$88','anton',(.05,.4,.95,.74),W3,(0,60,20)),('MILLION','oswald',(.2,.74,.8,.85),W3,None),('SOMEBODY HAS TO WIN','oswald',(.05,.89,.95,.96),(255,230,60),None)],4))
def hiring():
    im=new(384,512,(246,240,222));d=ImageDraw.Draw(im);d.rectangle((0,0,384,120),fill=(20,20,20));text(im,'HELP WANTED','anton',(14,12,370,108),(255,60,40));text(im,'NIGHT SHIFT','alfa-slab-one',(20,140,364,214),(20,20,20));text(im,'$ 60 / HOUR','anton',(20,226,364,318),(170,20,20))
    for i,t in enumerate(['NO EXPERIENCE NEEDED','CASH AT SUNRISE','MUST FOLLOW THE RULES']): text(im,t,'special-elite',(26,334+i*40,358,362+i*40),(30,30,30))
    text(im,'ask inside. alone.','permanent-marker',(60,458,330,502),(20,40,140));return rough(im,.3,8)
add('p_hire',hiring())
def missing(n,l,seed,scr):
    im=new(384,512,(238,232,214));d=ImageDraw.Draw(im);text(im,'MISSING','anton',(20,10,364,100),(170,16,16));d.rectangle((82,108,302,344),fill=(142,138,128));R=random.Random(seed)
    cx=192;sk=(66,62,56);d.pieslice((100,268,284,470),180,360,fill=(48,46,42));d.rectangle((170,240,214,290),fill=sk);d.ellipse((140,136,244,274),fill=sk);d.pieslice((132,124,252,260),180,360,fill=(28,26,24));d.rectangle((82,345,302,480),fill=(238,232,214))
    if scr:
        for _ in range(60): x=R.uniform(136,236);y=R.uniform(160,250);d.line((x,y,x+R.uniform(-50,50),y+R.uniform(-24,24)),fill=(12,10,10),width=3)
    text(im,n,'oswald',(20,352,364,396),(20,20,20))
    for i,t in enumerate(l): text(im,t,'special-elite',(24,402+i*32,360,428+i*32),(40,36,32))
    return rough(im,.5,seed)
add('miss0',missing('DANIEL R. HOLT',['Night clerk, Hollow Creek','Last seen Oct 13, 3:00 AM','CALL RT. 9 SHERIFF'],1,False))
add('miss1',missing('MARY ANN COLE',['Night clerk, Hollow Creek','Last seen Nov 2, 3:00 AM','CALL RT. 9 SHERIFF'],2,False))
add('miss2',missing('T. WALKER',['Night clerk, Hollow Creek','Last seen: still here','CALL RT. 9 SHERIFF'],3,True))
# regras (o jogador precisa ler)
def paper(w,h,seed,c=(240,232,206)):
    im=rough(new(w,h,c),.34,seed);A=np.asarray(im).astype(np.float32);y,x=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(x,w-x),np.minimum(y,h-y));A*=(.74+.26*np.clip(e/70,0,1))[...,None]
    for q in(h//3,2*h//3): A[q-1:q+1]*=.86;A[q+1:q+4]*=1.05
    return Image.fromarray(A.clip(0,255).astype(np.uint8))
def para(im,t,fn,x,y,size,col,maxw,lh=1.12,rot=0):
    d=ImageDraw.Draw(im);f=font(fn,size);line='';L=[]
    for w in t.split():
        q=(line+' '+w).strip()
        if d.textlength(q,font=f)>maxw and line: L.append(line);line=w
        else: line=q
    L.append(line)
    for l in L: d.text((x,y),l,font=f,fill=col);y+=size*lh
    return y
def rules():
    w,h=1024,1408;im=paper(w,h,11);d=ImageDraw.Draw(im);text(im,'TURNO DA NOITE','special-elite',(70,40,954,130),(26,24,22));text(im,'REGRAS DA LOJA','special-elite',(200,126,824,190),(26,24,22));d.line((80,200,944,200),fill=(30,28,26),width=4)
    y=222;S=42
    for i,t in enumerate(['Não entre na câmara fria depois das 2h. Nem se alguém chamar lá de dentro.','Se o rádio ligar sozinho, saia de perto. Não escute o que ele está dizendo.','Se notar algo estranho no cliente, entregue o que ele pede. Nunca olhe nos olhos dele.','Depois das 3h, não faça barulho.','Se a luz cair, vá religar o quadro lá nos fundos. Não corra.','Se o telefone da entrada tocar de madrugada, deixe tocar. Não atenda.']):
        text(im,str(i+1)+'.','special-elite',(74,y-4,134,y+50),(160,20,20));y=para(im,t,'special-elite',150,y,S,(30,28,26),800,1.1)+22
    y0=y+4;text(im,'7.','special-elite',(74,y0-4,134,y0+50),(160,20,20));para(im,'Se você encontrar o antigo funcionário',"special-elite",150,y0,S,(30,28,26),800)
    L=Image.new('RGBA',(w,h),(0,0,0,0));l=ImageDraw.Draw(L);R=random.Random(4)
    for k in range(34): yy=y0+R.uniform(2,90);l.line((140+R.uniform(-10,30),yy,900+R.uniform(-40,40),yy+R.uniform(-22,22)),fill=(14,12,14,235),width=R.randint(5,9))
    im.paste(L,(0,0),L);y=y0+122;text(im,'Cumpra tudo e você recebe de manhã.','special-elite',(90,y,934,y+42),(30,28,26));text(im,'- O Patrão','reenie-beanie',(520,y+44,930,y+126),(20,30,110));text(im,'ele sabe o seu nome','rock-salt',(80,y+60,470,y+126),(150,14,14),rot=5)
    C=Image.new('RGBA',(w,h),(0,0,0,0));c=ImageDraw.Draw(C);c.ellipse((700,20,960,280),outline=(120,70,20,80),width=16);c.ellipse((708,30,950,268),outline=(120,70,20,40),width=6);C=C.filter(ImageFilter.GaussianBlur(3));im.paste(C,(0,0),C);return im
add('rules',rules())
def note():
    im=paper(640,832,21,(248,236,150));d=ImageDraw.Draw(im)
    for y in range(120,820,52): d.line((30,y,610,y),fill=(150,170,200),width=2)
    d.line((96,0,96,832),fill=(210,90,90),width=3)
    y=66
    for t in ['Noite 5','- repor as prateleiras do corredor 3','- passar pano perto das geladeiras','- trocar a lâmpada que pisca','- não olhe pro freezer','- se a porta dos fundos estiver aberta, feche. não foi você.']:
        y=para(im,t,'gochi-hand',112,y,44,(24,34,110) if 'freezer' not in t else (160,20,20),490,1.18)+6
    return im
add('note',note())
def tally():
    im=paper(512,384,31,(228,220,200));d=ImageDraw.Draw(im);R=random.Random(3);text(im,'NOITES','permanent-marker',(20,10,300,80),(30,30,30))
    for i in range(31):
        g,k=divmod(i,5);x=40+(g%4)*118+k*18;y=100+(g//4)*130
        if k<4: d.line((x,y,x+R.uniform(-4,4),y+90),fill=(30,28,28),width=6)
        else: d.line((x-84,y+80,x+6,y+6),fill=(30,28,28),width=6)
    return im
add('tally',tally())
def sign(w,h,bg,fg,lines,border=True,seed=0,r=.25):
    im=new(w,h,bg);d=ImageDraw.Draw(im)
    if border: d.rounded_rectangle((8,8,w-9,h-9),14,outline=fg,width=6)
    n=len(lines)
    for i,(t,f) in enumerate(lines): text(im,t,f,(26,22+i*(h-44)/n,w-26,22+(i+1)*(h-44)/n-4),fg)
    return rough(im,r,seed)
add('employees',sign(512,192,(236,232,220),BR,[('EMPLOYEES','anton'),('ONLY','anton')],1,1))
add('men',sign(256,256,(20,40,90),W3,[('MEN','anton')],1,2));add('women',sign(256,256,(20,40,90),W3,[('WOMEN','anton')],1,3))
add('hv',sign(384,256,(250,210,30),K,[('DANGER','anton'),('HIGH VOLTAGE','oswald')],1,4));add('nosmoke',sign(320,192,(240,240,236),BR,[('NO SMOKING','anton'),('WITHIN 50 FT','oswald')],1,5))
add('cooler_only',sign(512,192,(20,70,140),W3,[('WALK-IN COOLER','anton'),('KEEP DOOR CLOSED','oswald')],1,6));add('loiter',sign(320,256,(238,236,228),(20,20,20),[('NO LOITERING','anton'),('NO SOLICITING','oswald'),('AFTER 3 AM','oswald')],1,7))
add('smile',sign(384,256,(250,214,40),K,[('SMILE!','luckiest-guy'),("YOU'RE ON CAMERA",'oswald')],1,8));add('card',sign(256,256,(240,240,236),(20,30,120),[('WE','anton'),('CARD','anton')],1,9))
p=new(384,256,(246,244,234));text(p,'OUT OF','permanent-marker',(20,10,364,120),(20,20,20));text(p,'ORDER','permanent-marker',(20,120,364,240),(20,20,20));add('ooo',rough(p,.3,3))
ex=new(384,192,(20,2,2));text(ex,'EXIT','anton',(40,14,344,178),(255,40,24));add('exit',ex)
for i,(t,c) in enumerate([('SODA',(200,24,30)),('ENERGY',(60,160,40)),('WATER',(40,110,190)),('BEER',(190,130,20)),('DAIRY',(90,130,180))]):
    im=grad(640,112,c,[int(x*.55) for x in c]);text(im,t,'alfa-slab-one',(120,8,520,104),W3,K,3);add('top%d'%i,im)
for i,(n,l) in enumerate([(1,['CHIPS','SNACKS']),(2,['CEREAL','COOKIES']),(3,['CANNED','SOUPS']),(4,['CANDY','PET']),(5,['HOUSEHOLD','AUTO'])]):
    im=new(384,320,BR);d=ImageDraw.Draw(im);d.rectangle((8,8,375,311),outline=CR,width=6);text(im,str(n),'alfa-slab-one',(130,14,254,150),CR)
    for j,t in enumerate(l): text(im,t,'oswald',(30,158+j*72,354,222+j*72),CR)
    add('aisle%d'%n,rough(im,.25,i))
def panel(w,h,a,b,ls,seed=0,m=None): return poster(w,h,a,b,ls,seed,m)
add('soda',panel(640,256,(180,16,24),(90,4,10),[('ICE COLD FOUNTAIN','bungee',(.04,.08,.96,.42),W3,K),('ZAP COLA  -  FIZZWELL  -  Orange Jo','oswald',(.04,.55,.96,.86),(255,220,90),None)],1))
add('slush',panel(512,256,(20,110,220),(220,30,150),[('FROSTEEZ','luckiest-guy',(.04,.06,.96,.62),W3,(10,10,80)),('FROZEN DRINK','oswald',(.15,.68,.85,.92),W3,None)],2))
add('cof',panel(640,192,(60,28,16),(24,10,6),[('NITE SHIFT COFFEE','rye',(.04,.1,.96,.62),(255,216,150),K),('FRESH SINCE YESTERDAY','oswald',(.2,.66,.8,.9),W3,None)],3))
add('menu',panel(896,256,(30,10,10),(60,14,14),[('HOT FOOD','alfa-slab-one',(.02,.08,.36,.5),(255,214,70),K),('ROLLER DOG 1.79','oswald',(.4,.06,.98,.32),W3,None),('NACHOS 2.49','oswald',(.4,.36,.9,.62),W3,None),('BURRITO 1.99','oswald',(.4,.66,.9,.92),W3,None),('24 HRS','anton',(.06,.55,.32,.92),W3,None)],4))
add('claw',panel(512,192,(250,60,160),(110,20,200),[('LUCKY PAWS','chango',(.04,.08,.96,.66),(255,240,90),(60,0,90)),('ONE MORE TRY','oswald',(.2,.7,.8,.94),W3,None)],5))
add('ice',panel(768,256,(210,232,250),(90,160,230),[('ICE','alfa-slab-one',(.25,.06,.75,.94),(210,20,30),W3)],6))
def atm():
    im=new(384,320,(16,40,120));text(im,'ATM','bungee',(20,14,364,110),(120,220,255));text(im,'INSERT CARD','vt323',(30,130,354,190),W3);text(im,'FEE $4.50','vt323',(80,190,304,240),(255,220,90));text(im,'HELLO AGAIN','vt323',(60,250,324,306),(120,140,200));return im
add('atm',atm())
def pos():
    im=new(320,240,(8,20,14));
    for i,t in enumerate(['HOLLOW CREEK #09','CLERK: ______','NIGHT: 05','SALES: $0.00','02:47 AM']): text(im,t,'vt323',(16,10+i*44,300,50+i*44),(90,255,150))
    return im
add('pos',pos())
def lotto():
    im=new(640,448,(250,214,40));R=random.Random(1);d=ImageDraw.Draw(im)
    for r in range(3):
        for c in range(6):
            col=R.choice([(200,30,40),(30,120,200),(40,150,70),(150,40,170),(240,120,20)]);x=14+c*104;y=14+r*144;d.rectangle((x,y,x+96,y+134),fill=col);text(im,R.choice(['LUCKY 7','CASH','GOLD','WILD','CHERRY','5X']),'bangers',(x+4,y+8,x+92,y+58),(255,240,120),K,2);star(d,(x+48,y+94),30,9,(255,230,90));text(im,'$'+R.choice('1235'),'anton',(x+28,y+74,x+68,y+114),(160,10,10))
    return im
add('lotto',lotto())
def cal():
    im=new(384,512,(244,242,234));d=ImageDraw.Draw(im);d.rectangle((0,0,384,150),fill=(60,80,70));d.polygon([(0,150),(110,50),(190,120),(280,30),(384,150)],fill=(30,46,40));text(im,'NOVEMBER','oswald',(60,156,324,206),BR);R=random.Random(1)
    for i in range(30):
        x=14+((i+2)%7)*51;y=216+((i+2)//7)*56;d.rectangle((x,y,x+49,y+54),outline=(140,140,140));text(im,str(i+1),'oswald',(x+3,y+3,x+24,y+24),(30,30,30))
        if i<13: d.line((x+6,y+8,x+44,y+48),fill=(170,20,20),width=5);d.line((x+44,y+8,x+6,y+48),fill=(170,20,20),width=5)
    return im
add('cal',cal())
def keybd():
    im=new(384,160,(186,178,156));d=ImageDraw.Draw(im)
    for r in range(5):
        for c in range(15): d.rounded_rectangle((10+c*24.4,10+r*29,31+c*24.4,35+r*29),3,fill=(226,220,200),outline=(120,114,100))
    return im
add('keys',keybd())
def floormat():
    im=rough(new(512,256,(34,32,32)),.5,2);text(im,'WELCOME','anton',(60,50,452,206),(96,88,80));return im
add('mat',floormat())
def vent():
    im=new(256,256,(176,174,166));d=ImageDraw.Draw(im)
    for i in range(12): d.rectangle((16,18+i*19,240,28+i*19),fill=(20,20,20));d.line((16,29+i*19,240,29+i*19),fill=(214,212,204),width=2)
    return rough(im,.5,4)
add('vent',vent())
def grille():
    im=new(256,128,(30,30,32));d=ImageDraw.Draw(im)
    for i in range(10): d.rectangle((0,i*13,256,i*13+5),fill=(70,70,74))
    return im
add('grille',grille())
def shutter():
    im=new(320,128,(6,8,8));text(im,'CREEK 9.1 FM','vt323',(10,20,310,108),(255,120,30));return im
add('radio',shutter())
def clockdig():
    im=new(320,128,(10,2,2));text(im,'2:47','vt323',(10,2,310,126),(255,40,20));return im
add('clock',clockdig())
add('tob',panel(1200,144,(110,14,12),(70,8,8),[('TOBACCO  &  SPIRITS','alfa-slab-one',(.03,.12,.68,.88),(255,226,170),K),('WE CARD - NO EXCEPTIONS','oswald',(.71,.28,.97,.72),W3,None)],9))
import prod2 as Q
def pf(k,w,h,a,b,fo,fbox,items,dark=True,bandc=None):
    im=grad(w,h,a,b);G=Image.new('L',(w,h),0);ImageDraw.Draw(G).ellipse((-w*.1,h*.25,w*1.1,h*1.05),fill=150);G=G.filter(ImageFilter.GaussianBlur(50));im.paste(tuple(min(255,int(c*1.7)+12) for c in a),(0,0),G)
    if fo: Q.place(im,fo,tuple(int(v*(w if i%2==0 else h)) for i,v in enumerate(fbox)),.75)
    for t,f,(x0,y0,x1,y1),c1,c2,st,sw,rot in items: Q.T(im,t,f,(x0*w,y0*h,x1*w,y1*h),c1,c2,st,sw,rot=rot)
    add(k,rough(im,.30,len(k)))
pf('p_dog',384,512,(150,20,16),(50,6,6),'hotdog',(-.02,.36,1.02,.80),[('HOT DOGS','alfa-slab-one',(.04,.03,.96,.20),(255,240,200),(250,200,90),K,4,0),('2 FOR $3','anton',(.10,.20,.90,.40),W3,(255,230,120),K,5,-4),('ALL NIGHT LONG','oswald',(.10,.86,.90,.95),(255,230,180),None,None,0,0)])
pf('p_coffee',384,512,(70,36,20),(18,8,5),'copo',(.04,.34,.96,.86),[('COFFEE','rye',(.04,.03,.96,.21),(255,236,196),(214,160,90),K,4,0),('99c','anton',(.62,.22,.96,.42),W3,(255,220,120),K,5,8),('YOU WILL NEED IT','special-elite',(.06,.88,.94,.96),(235,206,166),None,None,0,0)])
pf('p_beer',384,512,(24,52,96),(6,14,34),None,None,[('ICE COLD','bungee',(.05,.05,.95,.22),W3,(170,210,250),(0,16,50),5,0),('BEER','alfa-slab-one',(.03,.24,.97,.58),(255,240,170),(240,170,40),K,7,-4),('OLD MULE 12PK','oswald',(.08,.64,.92,.74),W3,None,None,0,0),('$8.99','anton',(.22,.74,.78,.88),(255,224,90),(240,150,20),K,4,0),('WE CARD EVERYONE','oswald',(.12,.91,.88,.97),(200,215,235),None,None,0,0)])
def menu2():
    w,h=1100,300;im=grad(w,h,(34,12,10),(14,5,5));Q.place(im,'hotdog',(350,60,740,270),.7);Q.T(im,'HOT FOOD','alfa-slab-one',(16,24,350,170),(255,226,120),(236,150,30),K,5);Q.T(im,'24 HOURS','anton',(60,180,300,270),W3,None)
    for i,(a,b) in enumerate([('ROLLER DOG','1.79'),('NACHOS','2.49'),('BURRITO','1.99'),('CHILI','2.29')]): Q.sm(im,a,(752,52+i*66),46,(250,240,220),'oswald',anchor='lm');Q.sm(im,b,(1076,52+i*66),50,(255,214,90),'anton',anchor='rm')
    return im
add('menu',menu2())
add('white',new(32,32,(255,255,255)))
if __name__=='__main__':
    R,H=pack(S,4096,8);print(H,len(S));HH=4096 if H>3072 else 3072
    A=new(4096,HH,(60,60,60))
    for k,(x,y,w,h) in R.items(): A.paste(S[k].resize((w+16,h+16)),(x-8,y-8));A.paste(S[k],(x,y))
    A.save('signs.png');json.dump({'size':[4096,HH],'r':R},open('signs.json','w'));A.resize((2048,HH//2)).save('signs_s.png')

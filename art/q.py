# folha nova de embalagens e adesivos (1.6)
import math,random,json,numpy as np,cv2,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import prod2 as B
from prod2 import T,sm,place,food,FC,curve,grain,nutri,barcode,grad,fit,font,W3,K,hash
for n in 'pipoca amendoim mix gomas jerky bolas torresmo picles espaguete morango laranja limao uva waffle marsh racao arroz cogumelo'.split(): FC[n]=food(n,1.45,1.75 if n in('marsh','arroz','pipoca') else 2.15)
P={};D=lambda c,q:tuple(int(max(0,min(255,x*q))) for x in c)
SH='/home/claude/shots/'
def wash(im,c,al): return Image.blend(im,Image.new('RGB',im.size,c),al)
def tw(t,f): return ImageDraw.Draw(Image.new('L',(4,4))).textlength(t,font=f)
# ---------------- salgadinhos e doces de saco
def bag(k,n,sub,a,b,fn,fo,c1,c2,st,lay,acc=(255,214,40),st2=None,wt='NET WT 9 OZ (255g)'):
    w,h=512,680;s=hash(k)%1000;R=random.Random(s);im=grad(w,h,a,b);d=ImageDraw.Draw(im,'RGBA');dark=sum(b)<330
    if lay=='janela':
        for i in range(0,w,32): d.rectangle((i,0,i+15,h),fill=D(a,1.22)+(120,))
        m=Image.new('L',(w,h),0);dm=ImageDraw.Draw(m);dm.ellipse((46,300,w-46,628),fill=255);win=Image.new('RGB',(w,h),D(b,.35));place(win,fo,(-40,270,w+40,650),.6,cover=True);im.paste(win,(0,0),m);d=ImageDraw.Draw(im);d.ellipse((46,300,w-46,628),outline=acc,width=9);d.ellipse((60,314,w-60,614),outline=W3,width=2)
        T(im,n,fn,(24,84,w-24,236),c1,c2,st,8,arc=22,st2=st2,sw2=5 if st2 else 0);T(im,sub,'oswald',(70,246,w-70,284),acc if dark else K,sh=False)
    elif lay=='raios':
        c=(w/2,h*.66)
        for i in range(24): q=2*math.pi*i/24;d.polygon([c,(c[0]+900*math.cos(q),c[1]+900*math.sin(q)),(c[0]+900*math.cos(q+.13),c[1]+900*math.sin(q+.13))],fill=D(a,1.35)+(150,))
        d.ellipse((66,72,w-66,320),fill=acc);d.ellipse((78,84,w-78,308),outline=D(b,.8),width=5);T(im,n,fn,(84,112,w-84,262),c1,c2,st,7,rot=6,st2=st2,sw2=4 if st2 else 0);T(im,sub,'oswald',(120,262,w-120,296),K,sh=False);place(im,fo,(6,330,w-6,630),.75)
    elif lay=='tipo':
        ws=n.split('|');d.rectangle((0,h*.70,w,h*.72),fill=acc);hh=(h*.56)/len(ws)
        for i,t in enumerate(ws): T(im,t,fn,(18,54+i*hh,w-18,54+(i+.96)*hh),c1,c2,st,6 if st else 0,sh=False)
        place(im,fo,(w*.34,h*.60,w+30,h*.95),.6);T(im,sub,'oswald',(24,h*.745,w*.44,h*.79),W3 if dark else K,sh=False)
    elif lay=='kraft':
        A=np.asarray(im).astype(np.float32);n1=np.random.RandomState(s).normal(0,1,(h//2,w//2));n1=cv2.resize(cv2.GaussianBlur(n1,(0,0),1.1),(w,h));A+=n1[...,None]*22;im=Image.fromarray(A.clip(0,255).astype(np.uint8));d=ImageDraw.Draw(im);d.rectangle((54,70,w-54,330),fill=acc);d.rectangle((64,80,w-64,320),outline=st or K,width=3);T(im,n,fn,(76,98,w-76,236),c1,c2,None,0,sh=False);d.line((110,246,w-110,246),fill=st or K,width=2);T(im,sub,'special-elite',(80,256,w-80,300),st or K,sh=False);place(im,fo,(26,352,w-26,620),.75)
    elif lay=='xadrez':
        q=64
        for y in range(0,h,q):
            for x in range(0,w,q):
                if (x//q+y//q)%2: d.rectangle((x,y,x+q-1,y+q-1),fill=D(a,1.3)+(165,))
        d.polygon([(0,h*.16),(w,h*.09),(w,h*.42),(0,h*.49)],fill=acc);T(im,n,fn,(22,h*.12,w-22,h*.41),c1,c2,st,7,rot=6,st2=st2,sw2=4 if st2 else 0);T(im,sub,'oswald',(100,h*.455,w-60,h*.50),W3 if dark else K,sh=False,rot=6);place(im,fo,(10,h*.50,w-10,h*.93),.75)
    sm(im,wt,(w-26,h*.955),18,W3 if dark or lay!='kraft' else K,'archivo-narrow',anchor='rm')
    A=np.asarray(im).astype(np.float32);yy=np.arange(h)
    for q in(0,h-34): r=(yy>=q)&(yy<q+34);A[r]*=(.80+.20*((np.arange(r.sum())//5)%2))[:,None,None]
    P[k]=grain(Image.fromarray(A.clip(0,255).astype(np.uint8)),3,s)
    bk=grad(w,h,D(a,.82),D(b,.82));T(bk,n.replace('|',' '),fn,(80,h*.09,w-80,h*.19),c1,c2,st,4 if st else 0,sh=False);nutri(bk,40,int(h*.24),210,400,s);d=ImageDraw.Draw(bk)
    for i in range(20): y=h*.26+i*14;d.line((280,y,280+R.uniform(120,195),y),fill=(235,232,220),width=4)
    barcode(bk,300,int(h*.72),160,96,s);P[k+'b']=bk.resize((256,340),Image.LANCZOS)
bag('sa0','Big Top','BUTTER POPCORN',(206,26,30),(150,8,14),'shrikhand','pipoca',W3,(255,226,150),(90,0,6),'janela',(255,206,50))
bag('sa1','Nutsy\'s','ROASTED PEANUTS IN SALT',(38,92,60),(10,44,28),'lobster','amendoim',(255,240,190),(240,190,80),(8,34,20),'raios',(246,232,196),wt='NET WT 7 OZ (198g)')
bag('sa2','TRAIL BOSS','NUTS, RAISINS & CANDY',(196,152,96),(150,106,58),'rye','mix',(110,28,14),(70,14,8),(60,30,14),'kraft',(240,224,190))
bag('sa3','GUMMY GANG','FRUIT GUMMY BEARS',(30,170,190),(4,86,130),'luckiest-guy','gomas',W3,(255,240,120),(4,50,90),'janela',(255,90,150),W3,'NET WT 5 OZ (142g)')
bag('sa4','OLD|HICKORY','SMOKED BEEF JERKY',(40,28,24),(14,9,8),'alfa-slab-one','jerky',(240,150,50),(200,60,20),None,'tipo',(200,40,20),None,'NET WT 3.2 OZ (90g)')
bag('sa5','Moon Balls','BAKED CHEESE BALLS',(70,40,150),(26,10,80),'chango','bolas',(255,232,110),(250,150,20),(30,8,70),'raios',(150,110,240),W3)
bag('sa6','HOG|HEAVEN','FRIED PORK RINDS',(250,196,190),(236,120,120),'luckiest-guy','torresmo',(170,20,40),(110,6,24),W3,'tipo',(255,255,255))
bag('sa7','CLOUD 9','JUMBO MARSHMALLOWS',(150,206,246),(80,140,220),'chango','marsh',(240,70,130),(200,30,90),W3,'janela',W3,None,'NET WT 10 OZ (283g)')
bag('sa8','El Torito','RED CHILE TORTILLA',(20,120,90),(6,60,50),'bangers','tortilla',(255,236,90),(250,140,20),(90,14,8),'xadrez',(206,30,24),W3)
bag('sa9','PICKLE POP','DILL FLAVORED CHIPS',(186,214,70),(96,146,20),'bungee','picles',W3,(230,250,180),(20,70,14),'xadrez',(24,96,40))
bag('sa10','DELTA|BLUE','SEA SALT KETTLE CHIPS',(30,46,84),(8,14,34),'anton','chips',(226,234,246),(130,170,220),None,'tipo',(130,170,220))
bag('sa11','Kitty Crunch','DRY CAT FOOD - OCEAN FISH',(120,70,160),(60,24,100),'chango','racao',W3,(240,220,255),(40,10,70),'janela',(255,190,60),None,'NET WT 3 LB (1.36kg)')
bag('sa12','Mill & Son','LONG GRAIN WHITE RICE',(232,226,206),(206,194,160),'rye','arroz',(26,60,120),(12,34,80),(26,60,120),'kraft',(255,252,240),None,'NET WT 2 LB (907g)')
bag('sa13','SOUR WORMZ','SUGAR COATED GUMMIES',(250,230,40),(240,120,170),'creepster','gomas',(60,200,60),(10,120,40),K,'raios',(30,24,40),W3,'NET WT 5 OZ (142g)')
# ---------------- caixas
def cx(k,n,sub,a,b,fn,fo,c1,c2,st,band,lay=0,sz=(440,620),st2=None,ft='NET WT 13 OZ (368g)'):
    w,h=sz;im=grad(w,h,a,b,.2);s=hash(k)%1000;d=ImageDraw.Draw(im,'RGBA');lt=sum(a)>430
    if lay==0:
        d.ellipse((-w*.35,h*.42,w*1.35,h*1.5),fill=band);d.ellipse((-w*.35,h*.405,w*1.35,h*1.485),outline=W3+(255,),width=7);place(im,fo,(8,h*.47,w-8,h*.93),.7);T(im,n,fn,(16,h*.06,w-16,h*.31),c1,c2,st,7,rot=4,st2=st2,sw2=4 if st2 else 0);T(im,sub,'oswald',(40,h*.33,w-40,h*.375),K if lt else W3,sh=False)
    if lay==1:
        for i in range(0,h,28): d.rectangle((0,i,w,i+13),fill=D(a,1.12)+(130,))
        d.rounded_rectangle((26,40,w-26,h*.44),30,fill=band);d.rounded_rectangle((38,52,w-38,h*.44-12),22,outline=W3,width=4);T(im,n,fn,(48,66,w-48,h*.33),c1,c2,st,5 if st else 0,st2=st2,sw2=3 if st2 else 0);T(im,sub,'oswald',(60,h*.34,w-60,h*.39),W3,sh=False);place(im,fo,(0,h*.46,w,h*.95),.7)
    if lay==2:
        im.paste(band,(0,0,int(w*.27),h));d=ImageDraw.Draw(im);L=Image.new('RGB',(h-60,int(w*.24)),band);T(L,n,fn,(4,4,h-64,int(w*.24)-4),c1,c2,st,4 if st else 0,sh=False);im.paste(L.rotate(90,expand=True),(int(w*.015),30));place(im,fo,(w*.29,h*.36,w*.99,h*.80),.7);T(im,sub,'oswald',(w*.31,h*.10,w*.96,h*.17),K if lt else W3,sh=False);d.line((w*.33,h*.19,w*.94,h*.19),fill=band,width=4)
        for i,t in enumerate(('EASY TO MAKE','SERVES 4')): sm(im,t,(w*.63,h*.225+i*30),22,K if lt else W3,'barlow-condensed',anchor='mm')
    sm(im,ft,(w-18,h*.968),17,W3 if lay<2 and sum(band)<420 else K if lt else W3,'archivo-narrow',anchor='rm');P[k]=grain(im,2.5,s)
    W2=150;sd=grad(W2,h,D(a,.92),D(b,.9));ImageDraw.Draw(sd).rectangle((0,0,W2,h*.16),fill=band);T(sd,n,fn,(6,h*.03,W2-6,h*.13),c1,c2,st,2 if st else 0,sh=False);nutri(sd,8,int(h*.2),W2-16,int(h*.55),s);barcode(sd,14,int(h*.80),W2-28,int(h*.14),s);P[k+'s']=sd
cx('cb0','BERRY BLAST','STRAWBERRY CEREAL RINGS',(250,110,150),(200,30,80),'bangers','morango',W3,(255,220,230),(130,0,40),(255,240,244),0)
cx('cb1','WAFFLE-Os','MAPLE WAFFLE CEREAL',(255,214,110),(236,150,40),'chango','waffle',(150,60,10),(90,30,4),W3,(130,54,14),1)
cx('cb2','CITRUS KIDS','ORANGE CRUNCH CEREAL',(255,150,30),(220,80,6),'bangers','laranja',W3,(255,240,150),(120,30,0),(255,250,230),0)
cx('cb3','NOODLE NIGHT','SPAGHETTI & MEATBALL DINNER',(246,240,224),(226,210,176),'alfa-slab-one','espaguete',(255,240,200),(250,200,120),None,(160,24,20),2)
cx('cb4','Grape Escape','GRAPE GELATIN DESSERT',(150,80,200),(80,30,130),'shrikhand','uva',W3,(240,210,255),(50,10,90),(240,226,250),0,(400,420),ft='NET WT 6 OZ')
cx('cb5','LEMON LIME','GELATIN DESSERT',(190,230,90),(110,180,40),'luckiest-guy','limao',W3,(240,255,180),(30,90,10),(240,250,220),0,(400,420),ft='NET WT 6 OZ')
cx('cb6','PANCAKE JOE','BUTTERMILK MIX',(40,90,170),(16,40,100),'rye','waffle',(255,236,170),(240,180,80),(10,20,60),(176,30,30),1)
cx('cb7','Mushroom Hut','RICE & MUSHROOM PILAF',(210,196,160),(170,150,110),'rye','cogumelo',(255,246,220),(230,200,140),None,(84,60,34),2)
cx('cb8','Good Boy!','DOG BISCUITS',(230,40,40),(150,10,20),'chango','racao',W3,(255,226,170),(90,0,6),(255,214,70),0)
def liso(k,n,sub,a,b,fn,c1,c2,st,acc,sz,draw=None,side=True):
    w,h=sz;im=grad(w,h,a,b,.3);d=ImageDraw.Draw(im,'RGBA');draw and draw(im,d,w,h);T(im,n,fn,(w*.06,h*.10,w*.94,h*.46),c1,c2,st,5 if st else 0,sh=True);T(im,sub,'oswald',(w*.12,h*.50,w*.88,h*.60),acc,sh=False);P[k]=grain(im,2.5,hash(k)%99)
    if side: W2=150;sd=grad(W2,h,D(a,.95),D(b,.92));T(sd,n,fn,(6,h*.04,W2-6,h*.16),c1,c2,st,2 if st else 0,sh=False);nutri(sd,8,int(h*.2),W2-16,int(h*.5),hash(k)%99);barcode(sd,14,int(h*.78),W2-28,int(h*.16),3);P[k+'s']=sd
def ondas(c): return lambda im,d,w,h:[d.line([(x,h*(.72+.07*i)+h*.035*math.sin(x/w*9+i)) for x in range(0,w+6,6)],fill=c+(220,),width=max(3,h//60)) for i in range(4)]
def flor(c):
    def f(im,d,w,h):
        R=random.Random(4)
        for _ in range(16):
            x,y=R.uniform(0,w),R.uniform(h*.62,h);r=R.uniform(h*.03,h*.07)
            for k in range(6): q=k*1.047;d.ellipse((x+r*math.cos(q)-r*.6,y+r*math.sin(q)-r*.6,x+r*math.cos(q)+r*.6,y+r*math.sin(q)+r*.6),fill=c+(235,))
            d.ellipse((x-r*.5,y-r*.5,x+r*.5,y+r*.5),fill=(255,220,90,255))
    return f
liso('cb9','Softie','200 FACIAL TISSUES',(236,222,240),(196,160,214),'pacifico',(120,40,140),(80,16,100),W3,(90,30,110),(520,260),flor((250,150,190)))
liso('cb10','BRITE','DISHWASHER POWDER',(30,120,220),(8,50,140),'bungee',W3,(180,230,255),(0,24,90),(255,236,80),(400,560),ondas((255,255,255)))
liso('cb11','MIDNIGHT TEA','BLACK TEA - 40 BAGS',(28,24,60),(10,8,28),'righteous',(240,220,160),(200,150,70),None,(220,214,240),(420,330),lambda im,d,w,h:(d.ellipse((w*.70,h*.62,w*.88,h*.86),fill=(244,232,190,255)),d.ellipse((w*.75,h*.59,w*.93,h*.82),fill=(18,15,44,255))))
liso('cb12','AID+','ASSORTED BANDAGES',(250,250,250),(226,232,236),'anton',(200,20,24),(150,6,10),None,(40,40,44),(420,300),lambda im,d,w,h:(d.rectangle((w*.44,h*.64,w*.56,h*.96),fill=(206,24,28,255)),d.rectangle((w*.36,h*.75,w*.64,h*.86),fill=(206,24,28,255))))
liso('cb13','STRIKE','WOODEN MATCHES 250 CT',(200,40,24),(150,16,10),'racing-sans-one',(255,230,120),(250,170,30),(60,0,0),W3,(460,260),lambda im,d,w,h:d.polygon([(w*.5,h*.62),(w*.56,h*.80),(w*.53,h*.95),(w*.47,h*.95),(w*.44,h*.80)],fill=(255,170,30,255)))
# ---------------- latas e rotulos enrolados
def lata(k,n,sub,a,b,fn,c1,c2,st,band,fo=None,sz=(900,420),est=0,st2=None):
    w,h=sz;im=grad(w,h,a,b);s=hash(k)%1000;A=np.asarray(im).astype(np.float32);x=np.arange(w)/w;y=np.linspace(0,1,h)[:,None]
    if est==1: m=((x[None]*18+y*3)%1)<.42;A[m]=A[m]*.35+np.array(band)*.65
    if est==2: m=(np.abs(((x[None]*2+.32)%1)-.5)*2+np.abs(y-.42)*1.5)<.62;A[m]=np.array(band)
    if est==3:
        rs=np.random.RandomState(s);n1=cv2.resize(rs.normal(0,1,(14,40)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);m=n1>.45;A[m]=A[m]*.3+np.array(band)*.7
    if est==4: m=np.abs(y-.5)>.36;A[np.broadcast_to(m,(h,w))]=np.array(band)
    im=Image.fromarray(A.clip(0,255).astype(np.uint8));d=ImageDraw.Draw(im)
    if est==0: curve(im,h*.62,band,h*.08,h*.20,ph=.4);curve(im,h*.80,W3,h*.08,h*.02,ph=.4)
    d=ImageDraw.Draw(im)
    for q in range(2):
        cx_=w*(.17+.5*q);hw=w*.155
        if fo: place(im,fo,(int(cx_-hw),int(h*.46),int(cx_+hw),int(h*.96)),.5);T(im,n,fn,(cx_-hw,h*.07,cx_+hw,h*.36),c1,c2,st,4 if st else 0,st2=st2,sw2=3 if st2 else 0);sm(im,sub,(cx_,h*.415),h*.062,W3 if sum(a)<400 else K,'oswald',anchor='mm')
        else: T(im,n,fn,(cx_-hw*.97,h*.14,cx_+hw*.97,h*.62),c1,c2,st,4 if st else 0,rot=[8,0,0,-6,0][est],st2=st2,sw2=3 if st2 else 0);sm(im,sub,(cx_,h*.90),h*.062,W3 if sum(b)<400 and est!=4 else W3 if est==4 and sum(band)<400 else K,'oswald',anchor='mm')
    nutri(im,int(w*.345),int(h*.10),int(w*.125),int(h*.80),s);barcode(im,int(w*.855),int(h*.30),int(w*.125),int(h*.40),s);d=ImageDraw.Draw(im);d.rectangle((0,0,w,h*.018),fill=(190,190,190));d.rectangle((0,h*.982,w,h),fill=(190,190,190));P[k]=grain(im,2,s)
S_=dict(sz=(900,420))
lata('la0','CHERRY BOMB','CHERRY SODA',(150,6,40),(90,0,24),'bungee',W3,(255,200,210),(50,0,14),(30,6,14),est=1,**S_)
lata('la1','GRAPE HOLLER','GRAPE SODA',(110,40,160),(56,10,96),'chango',(250,236,255),(220,170,250),(36,0,64),(170,100,220),est=3,**S_)
lata('la2','DOC FROST','VANILLA CREAM SODA',(240,226,196),(214,190,146),'lobster',(120,50,20),(70,24,8),None,(150,90,50),est=2,st2=None,**S_)
lata('la3','HOWL','MAX ENERGY',(20,20,24),(6,6,8),'racing-sans-one',(255,80,20),(230,20,10),None,(120,10,8),est=3,**S_)
lata('la4','NITRO+','SUGAR FREE ENERGY',(226,230,236),(170,178,190),'bungee',(20,90,210),(8,40,130),None,(20,90,210),est=1,**S_)
lata('la5','STONE FORK','AMBER ALE',(170,80,24),(110,40,10),'rye',(255,236,190),(236,190,110),(50,16,4),(60,24,8),est=4,**S_)
lata('la6','IRON LAKE','DRAFT BEER',(214,220,226),(170,180,190),'alfa-slab-one',(24,70,50),(10,40,28),None,(24,80,56),est=4,**S_)
F_=dict(sz=(900,380))
lata('la7','NONNA','SPAGHETTI & MEATBALLS',(206,40,30),(150,14,10),'pacifico',W3,(255,236,190),(80,0,0),(150,14,10),'espaguete',est=9,**F_)
lata('la8','CREEKSIDE','CREAM OF MUSHROOM',(242,236,222),(214,200,172),'lobster',(120,70,30),(70,36,12),W3,(120,70,30),'cogumelo',est=9,**F_)
lata('la9','FIREHOUSE','HOT CHILI WITH BEANS',(60,14,10),(24,6,4),'bangers',(255,200,40),(250,90,10),K,(200,40,10),'beans',est=9,**F_)
lata('la10','SUN GROVE','ORANGE SEGMENTS',(60,140,200),(20,80,150),'righteous',(255,240,120),(255,180,30),(10,40,90),(255,150,30),'laranja',est=9,**F_)
lata('la11','Rover','CHUNKY BEEF DOG FOOD',(30,80,60),(10,44,32),'chango',(255,236,200),(240,190,110),(4,30,20),(200,40,30),'racao',est=9,**F_)
lata('la12','CAPTAIN','CHUNK LIGHT TUNA',(20,50,120),(8,24,70),'alfa-slab-one',W3,(200,224,250),(4,14,44),(230,60,30),est=0,sz=(900,150))
lata('la13','Mr. Whiskers','SALMON DINNER',(250,150,170),(230,96,130),'luckiest-guy',W3,(255,236,240),(130,20,60),(120,40,90),est=0,sz=(900,150))
L_=dict(sz=(900,250))
lata('ro0','CHERRY BOMB','CHERRY SODA 20 FL OZ',(150,6,40),(90,0,24),'bungee',W3,(255,200,210),(50,0,14),(30,6,14),est=1,**L_)
lata('ro1','GRAPE HOLLER','GRAPE SODA 20 FL OZ',(110,40,160),(56,10,96),'chango',(250,236,255),(220,170,250),(36,0,64),(170,100,220),est=3,**L_)
lata('ro2','DOC FROST','CREAM SODA 20 FL OZ',(240,226,196),(214,190,146),'lobster',(120,50,20),(70,24,8),None,(150,90,50),est=4,**L_)
lata('ro3','PORCH TEA','PEACH ICED TEA',(246,196,120),(220,140,60),'pacifico',(110,40,10),(70,20,4),W3,(200,80,40),est=2,**L_)
lata('ro4','SOUR JACK','LEMONADE',(255,236,80),(240,200,20),'luckiest-guy',(20,100,50),(6,60,30),W3,(20,120,60),est=1,**L_)
lata('ro5','THUNDER','SPORTS DRINK',(24,30,40),(8,10,16),'racing-sans-one',(120,240,255),(20,160,230),None,(20,140,220),est=3,**L_)
lata('ro6','ALPINE','NATURAL SPRING WATER',(236,244,250),(180,210,234),'righteous',(20,70,150),(8,34,90),None,(40,130,100),est=4,**L_)
lata('ro7','MORNING JO','COFFEE & MILK',(90,56,34),(50,28,14),'lobster',(255,240,214),(230,196,140),None,(210,170,120),est=2,**L_)
lata('ro8','REDTOP','TOMATO KETCHUP',(250,246,236),(230,222,204),'alfa-slab-one',(190,16,20),(130,4,8),None,(190,16,20),est=4,**L_)
lata('ro9','YELLOW DOG','PREPARED MUSTARD',(255,214,30),(240,180,0),'chango',(150,20,20),(100,6,6),W3,(150,20,20),est=4,**L_)
lata('ro10','CABIN','PANCAKE SYRUP',(120,50,16),(70,24,6),'rye',(255,236,180),(236,180,90),K,(200,140,60),est=2,**L_)
lata('ro11','GOLDEN FRY','VEGETABLE OIL',(255,226,110),(240,186,40),'passion-one',(30,90,50),(10,54,28),W3,(30,100,54),est=0,**L_)
lata('ro12','DILLY\'S','KOSHER DILL PICKLES',(40,110,50),(16,64,26),'luckiest-guy',(250,250,200),(210,230,110),(6,40,12),(250,220,60),est=0,**L_)
lata('ro13','Pancho','MEDIUM CHUNKY SALSA',(230,70,30),(170,24,10),'bangers',(255,240,120),(250,190,30),(80,6,0),(30,120,70),est=1,**L_)
lata('ro14','NUTTER BOB','CREAMY PEANUT BUTTER',(220,40,36),(160,14,14),'chango',W3,(255,230,190),(80,0,0),(30,80,170),est=0,**L_)
lata('ro15','AUNT IDA','GRAPE JELLY',(236,228,244),(206,190,222),'lobster',(90,30,130),(54,10,86),None,(120,60,160),est=2,**L_)
lata('ro16','NITE OWL','BLENDED WHISKEY',(30,26,22),(12,10,8),'rye',(230,196,120),(180,130,50),None,(120,90,40),est=4,**L_)
lata('ro17','BLACK CREEK','BOURBON',(236,226,200),(210,192,150),'alfa-slab-one',(30,24,20),(16,12,10),None,(110,20,16),est=4,**L_)
lata('ro18','SIBERIA','VODKA',(236,242,248),(200,212,226),'anton',(24,50,110),(10,24,64),None,(190,24,30),est=4,**L_)
# ---------------- barras de doce (embalagem) e displays
def barra(k,n,a,b,fn,c1,c2,st,acc,est=0):
    w,h=420,120;im=grad(w,h,a,b);d=ImageDraw.Draw(im,'RGBA')
    if est==1: [d.polygon([(x,0),(x+26,0),(x-20,h),(x-46,h)],fill=acc+(200,)) for x in range(0,w+60,64)]
    if est==2: d.ellipse((60,-40,w-60,h+40),fill=acc)
    if est==3: d.rectangle((0,h*.70,w,h),fill=acc)
    T(im,n,fn,(40,10,w-40,h-14),c1,c2,st,4 if st else 0,rot=3 if est!=3 else 0);A=np.asarray(im).astype(np.float32);x=np.arange(w);e=(x<24)|(x>w-24);A[:,e]*=(.72+.28*((x[e]//4)%2))[None,:,None];P[k]=Image.fromarray(A.clip(0,255).astype(np.uint8))
barra('ba0','SMILE BAR',(255,206,40),(240,150,10),'passion-one',(214,24,20),(140,6,8),W3,W3,2)
barra('ba1','NUTTY MILE',(120,64,24),(60,26,8),'alfa-slab-one',(255,226,110),(230,150,20),K,(40,14,4),1)
barra('ba2','CHEWZ',(236,64,146),(170,10,96),'shrikhand',W3,(255,214,236),(90,0,50),(255,140,200),1)
barra('ba3','BLIZZARD',(240,246,252),(170,200,230),'bungee',(20,80,190),(8,40,120),None,(20,90,200),3)
barra('ba4','Caramello Joe',(110,20,120),(60,4,70),'pacifico',(255,230,150),(240,180,60),None,(150,60,160),2)
barra('ba5','CRUNCHO',(200,20,24),(130,4,8),'racing-sans-one',W3,(230,230,240),(70,0,0),(30,50,150),3)
barra('ba6','MINT CONDITION',(20,120,90),(6,70,54),'righteous',W3,(190,250,220),None,(10,50,40),3)
barra('ba7','TOOTH FAIRY',(120,210,240),(60,140,210),'chango',W3,(255,230,250),(30,60,130),(255,150,200),1)
barra('ba8','Big Hank',(40,30,26),(16,10,8),'lobster',(255,170,50),(230,90,10),None,(150,30,10),3)
barra('ba9','SPARKLERS',(60,30,130),(24,8,70),'chango',(255,240,90),(255,170,30),K,(230,60,140),1)
# ---------------- revistas, capas com cenas do proprio jogo
def capa(k,t,fn,src,box,tint,al,c,chs,acc,dark=True,fo=None,num='NOV 1994  $2.95',boost=1.0):
    w,h=360,480
    if src:
        im=Image.open(SH+src).convert('RGB');W_,H_=im.size;im=im.crop([int(q*z) for q,z in zip(box,(W_,H_,W_,H_))]);s=max(w/im.width,h/im.height);im=im.resize((int(im.width*s)+1,int(im.height*s)+1),Image.LANCZOS);im=im.crop(((im.width-w)//2,(im.height-h)//2,(im.width-w)//2+w,(im.height-h)//2+h));A=(np.asarray(im)/255.)**(.62)*boost;im=Image.fromarray((A.clip(0,1)*255).astype(np.uint8));im=wash(im,tint,al)
    else: im=grad(w,h,tint,D(tint,.55),.3)
    if fo: place(im,fo,(6,h*.36,w-6,h*.86),.7)
    G=np.asarray(im).astype(np.float32);G[:120]*=np.linspace(.55,1,120)[:,None,None];G[-150:]*=np.linspace(1,.5,150)[:,None,None];im=Image.fromarray(G.clip(0,255).astype(np.uint8));T(im,t,fn,(10,10,w-10,104),c,None,K if dark else None,2 if dark else 0,sh=True);sm(im,num,(w-14,112),14,W3,'archivo-narrow',anchor='ra')
    y=h-150
    for i,(a,b) in enumerate(chs): T(im,a,'anton',(12,y+i*62,min(w-12,12+tw(a,font('anton',34))+10),y+i*62+38),acc if i==0 else W3,None,K,2,sh=False);sm(im,b,(16,y+i*62+42),17,W3,'archivo-narrow')
    barcode(im,w-96,h-62,84,50,hash(k)%99);P[k]=grain(im,3,hash(k)%99)
W_=(255,255,255)
capa('re0','TRUCKER','anton','g2.jpg',(.0,.05,.62,1),(90,40,10),.12,(255,220,40),[('BIG RIGS OF 1988','the 12 that would not die'),('LOST ON RT. 9','three drivers, no trucks')],(255,220,40))
capa('re1','WEIRD USA','creepster','p1.jpg' if 0 else 'r1.jpg',(.2,0,.8,1),(20,60,40),.22,(150,255,130),[('THE CLERK WHO NEVER CLOCKED OUT','a true story, page 34'),('IT KNOWS YOUR NAME','what your radio says at 3 AM')],(150,255,130))
capa('re2','HUNT & CREEK','rye','y5.jpg',(.0,0,.6,1),(40,60,30),.18,(255,240,200),[('WHAT LEAVES THESE TRACKS?','rangers will not answer'),('DEER SEASON','14 stands that pay off')],(255,190,70))
capa('re3','HOME COOK','lobster',None,None,(230,140,50),0,(255,250,235),[('37 EASY SUPPERS','ready before he wakes up'),('PIES!','the crust secret')],(255,240,120),fo='espaguete')
capa('re4','WAFFLE LIFE','pacifico',None,None,(70,130,190),0,(255,250,235),[('STACK IT HIGH','breakfast at midnight'),('SYRUP TEST','9 brands, 1 winner')],(255,230,120),fo='waffle')
capa('re5','ROADSIDE','bebas-neue','cp5.jpg',(.0,.15,1,.85),(150,60,20),.14,W_,[('LAST GAS FOR 60 MILES','the loneliest stops in America'),('NEON TOWNS','a photo essay')],(255,120,70))
capa('re6','NIGHT SHIFT','righteous','z8.jpg',(.2,.0,.8,1),(60,20,60),.10,(255,190,90),[('SLEEP IS FOR DAY PEOPLE','survive 11 to 7'),('IS YOUR BOSS REAL?','take the quiz')],(255,190,90))
capa('re7','CAR & BARN','racing-sans-one','g1.jpg',(.1,.1,.9,1),(20,40,70),.14,(255,90,40),[('BARN FINDS','what was under the tarp'),('OIL CHANGE','you are doing it wrong')],(255,90,40))
def puzzle():
    w,h=360,480;im=grad(w,h,(255,226,40),(250,150,20));d=ImageDraw.Draw(im);R=random.Random(3);T(im,'PUZZLES','bungee',(10,12,w-10,92),(200,20,40),(130,4,20),W3,4);q=24
    for y in range(13):
        for x in range(12):
            b=R.random()<.24;d.rectangle((36+x*q,124+y*q,36+x*q+q,124+y*q+q),fill=(16,16,18) if b else (252,250,244),outline=(16,16,18))
            if not b and R.random()<.3: sm(im,R.choice('ABCDEHILMNORSTUW'),(36+x*q+12,124+y*q+13),17,(30,40,150),'gochi-hand',anchor='mm')
    T(im,'150 CROSSWORDS  -  LARGE PRINT','oswald',(20,446,w-20,472),K,sh=False);P['re8']=grain(im,3)
puzzle()
def fofoca():
    w,h=360,480;im=grad(w,h,(246,60,140),(160,10,90),.5);d=ImageDraw.Draw(im,'RGBA')
    for i in range(18): q=i*.349;d.polygon([(180,300),(180+600*math.cos(q),300+600*math.sin(q)),(180+600*math.cos(q+.17),300+600*math.sin(q+.17))],fill=(255,120,190,120))
    for sx,c in((-1,(60,30,50)),(1,(90,40,30))):
        x=180+sx*62;d.ellipse((x-58,196,x+58,330),fill=c);d.ellipse((x-40,214,x+40,318),fill=(226,176,146));d.pieslice((x-78,306,x+78,520),180,360,fill=(30,30,60) if sx<0 else (220,30,40))
        for e in(-1,1): d.ellipse((x+e*16-7,256,x+e*16+7,266),fill=(30,20,20))
        d.arc((x-18,276,x+18,300),20,160,fill=(170,20,40),width=5)
    T(im,'STAR WEEK','shrikhand',(8,10,w-8,96),(255,250,120),(255,200,30),K,4);T(im,'THE BREAKUP','anton',(14,372,250,414),W3,None,K,3,sh=False);T(im,'"I SAW HIM AT THE GAS STATION"','oswald',(14,420,300,446),(255,240,90),None,K,2,sh=False);barcode(im,264,418,84,50,7);P['re9']=grain(im,3)
fofoca()
capa('re10','GARDEN HOUR','lobster',None,None,(60,130,70),0,(255,255,240),[('STRAWBERRIES IN NOVEMBER','yes, you can'),('SOIL TALK','what is buried there?')],(255,220,120),fo='morango')
capa('re11','FISH & GAME','alfa-slab-one','z4.jpg',(.0,.0,.6,1),(20,60,90),.35,(255,240,200),[('THE LAKE THAT GIVES THEM BACK','divers speak up'),('ICE FISHING','stay off the thin part')],(140,220,255))
# ---------------- jornal
def jornal():
    w,h=460,600;im=Image.new('RGB',(w,h),(216,210,194));d=ImageDraw.Draw(im);T(im,'Hollow Creek Gazette','rye',(14,10,w-14,60),(24,22,20),sh=False);d.line((14,66,w-14,66),fill=K,width=2);sm(im,'SUNDAY, NOVEMBER 13, 1994',(18,70),13,K,'archivo-narrow');sm(im,'35 CENTS',(w-18,70),13,K,'archivo-narrow',anchor='ra');d.line((14,90,w-14,90),fill=K,width=2);T(im,'THIRD CLERK VANISHES','anton',(14,96,w-14,156),(20,18,16),sh=False);sm(im,'SHERIFF: "WE HAVE NO ANSWERS, AND NOBODY TO ASK"',(w/2,160),16,K,'oswald',anchor='ma')
    a=Image.open(SH+'z9.jpg').convert('L').resize((250,150));A=(np.asarray(a)/255.)**.6;im.paste(Image.fromarray((A*190+20).astype(np.uint8)).convert('RGB'),(14,190));R=random.Random(5)
    def col(x,y,W,n):
        for i in range(n): yy=y+i*7.4;d.line((x,yy,x+W*(1 if (i+1)%9 else R.uniform(.3,.8)),yy),fill=(84,80,74),width=3)
    col(276,192,80,20);col(366,192,80,20);sm(im,'The station on Route 9, still open Saturday night.',(16,344),11,K,'archivo-narrow')
    for i in range(4): col(14+i*111,368,100,30)
    P['jornal']=grain(im,4)
jornal()
# ---------------- raspadinhas
def rasp(k,n,a,b,fn,c1,st,pr,win,mo):
    w,h=230,340;im=grad(w,h,a,b,.4);s=hash(k)%999;R=random.Random(s);d=ImageDraw.Draw(im,'RGBA')
    for i in range(20): q=i*.314;d.polygon([(w/2,h*.62),(w/2+400*math.cos(q),h*.62+400*math.sin(q)),(w/2+400*math.cos(q+.15),h*.62+400*math.sin(q+.15))],fill=D(a,1.35)+(110,))
    T(im,n,fn,(10,14,w-34,98),c1,None,st,4,rot=3);d=ImageDraw.Draw(im,'RGBA');T(im,'WIN UP TO','oswald',(50,98,w-50,118),W3,None,K,1,sh=False);T(im,win,'anton',(26,116,w-26,160),(255,240,80),(255,180,20),K,3)
    for i in range(6):
        x=28+(i%3)*60;y=172+(i//3)*60;d.rounded_rectangle((x,y,x+54,y+52),8,fill=(196,198,204,255),outline=(120,122,130,255),width=2)
        for q in range(7): d.line((x+4,y+6+q*7,x+50,y+2+q*7),fill=(224,226,232,170),width=2)
        if mo=='7': sm(im,'?',(x+27,y+26),34,(150,152,160),'anton',anchor='mm')
        elif mo=='$': sm(im,'$',(x+27,y+26),34,(150,152,160),'anton',anchor='mm')
        else: d.ellipse((x+14,y+13,x+40,y+39),outline=(150,152,160,255),width=4)
    d.ellipse((w-60,4,w-4,60),fill=(255,226,40,255),outline=(20,20,20,255),width=3);sm(im,pr,(w-32,32),28,(190,10,20),'anton',anchor='mm');sm(im,'HOLLOW CREEK STATE LOTTERY',(w/2,h-26),13,W3,'archivo-narrow',anchor='mm');[d.ellipse((x-3,h-8,x+3,h-2),fill=(30,30,30,255)) for x in range(6,w,12)];P[k]=grain(im,2)
rasp('rs0','LUCKY 7s',(200,20,30),(120,4,12),'shrikhand',(255,240,90),K,'$1','$7,777','7');rasp('rs1','CASH COW',(40,140,60),(10,80,30),'chango',W3,(0,40,10),'$2','$20,000','$');rasp('rs2','WILD CHERRY',(230,60,120),(150,10,70),'bangers',W3,(90,0,40),'$1','$5,000','o');rasp('rs3','GOLD RUSH',(230,170,40),(160,90,6),'rye',(90,30,0),(255,240,190),'$5','$100,000','$');rasp('rs4','BLUE MOON',(30,60,160),(8,20,90),'righteous',(200,230,255),(4,10,50),'$2','$25,000','o');rasp('rs5','DOUBLE DOWN',(30,30,36),(10,10,12),'racing-sans-one',(255,70,50),W3,'$3','$50,000','7');rasp('rs6','JACK FROST',(110,200,230),(40,120,190),'creepster',W3,(10,50,110),'$1','$10,000','o');rasp('rs7','HOT TAMALE',(240,100,20),(190,30,0),'luckiest-guy',(255,240,120),(100,10,0),'$2','$30,000','$');rasp('rs8','PURPLE REIGN',(120,40,170),(60,8,100),'lobster',(255,226,250),(40,0,70),'$5','$75,000','7');rasp('rs9','FINAL SHIFT',(16,20,18),(4,6,5),'special-elite',(220,30,30),None or K,'$9','ONE WAY OUT','o')
def fx(k,w,h,f): im=Image.new('RGB',(w,h));f(im,ImageDraw.Draw(im));P[k]=im
fx('rs_top',900,150,lambda im,d:(im.paste(grad(900,150,(250,200,30),(236,140,10)),(0,0)),T(im,'INSTANT TICKETS','alfa-slab-one',(30,14,870,104),(190,14,20),(120,4,8),W3,6),sm(im,'MUST BE 18 OR OLDER TO PLAY',(450,126),24,K,'oswald',anchor='mm')))
# ---------------- papelao
def kraft(w,h,s,c=(172,128,84)):
    rs=np.random.RandomState(s);A=np.ones((h,w,3),np.float32)*np.array(c);f=cv2.GaussianBlur(rs.normal(0,1,(h,w)).astype(np.float32),(0,0),.8);g=cv2.resize(rs.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);A+=(f*7+g*4)[...,None];A*=(1+.018*np.sin(np.arange(w)*2*math.pi/9))[None,:,None]
    im=Image.fromarray(A.clip(0,255).astype(np.uint8));d=ImageDraw.Draw(im,'RGBA')
    for _ in range(int(w*h/1300)): x,y=rs.randint(0,w),rs.randint(0,h);a=rs.uniform(0,3.1);l=rs.uniform(3,11);d.line((x,y,x+l*math.cos(a),y+l*math.sin(a)),fill=(90,58,30,60) if rs.rand()<.6 else (226,190,140,60),width=1)
    return im
def setas(d,x,y,s,c):
    for q in(0,1): X=x+q*s*.62;d.polygon([(X,y+s*.36),(X+s*.24,y),(X+s*.48,y+s*.36),(X+s*.33,y+s*.36),(X+s*.33,y+s*.82),(X+s*.15,y+s*.82),(X+s*.15,y+s*.36)],fill=c)
    d.rectangle((x,y+s*.88,x+s*1.1,y+s*.95),fill=c)
def taca(d,x,y,s,c): d.polygon([(x,y),(x+s*.6,y),(x+s*.5,y+s*.44),(x+s*.34,y+s*.5),(x+s*.34,y+s*.86),(x+s*.5,y+s*.95),(x+s*.1,y+s*.95),(x+s*.26,y+s*.86),(x+s*.26,y+s*.5),(x+s*.1,y+s*.44)],fill=c)
def carim(im): # tinta absorvida
    return im
def papelao(k,t,sub,fn,c,s,lay=0):
    w,h=560,400;im=kraft(w,h,s);L=Image.new('RGBA',(w,h),(0,0,0,0));d=ImageDraw.Draw(L);cc=c+(225,)
    if lay==0: f=fit(d,t,fn,w*.74,h*.30);d.text((w*.5,h*.33),t,font=f,fill=cc,anchor='mm');d.text((w*.5,h*.56),sub,font=font('oswald',26),fill=cc,anchor='mm');setas(d,w*.80,h*.72,70,cc);taca(d,w*.70,h*.73,70,cc);d.text((36,h*.84),'24 CT   GROSS WT 11.4 LB',font=font('archivo-narrow',20),fill=cc)
    if lay==1: d.rectangle((0,h*.22,w,h*.60),fill=cc);f=fit(d,t,fn,w*.84,h*.28);d.text((w*.5,h*.41),t,font=f,fill=(190,146,98,255),anchor='mm');d.text((36,h*.72),sub,font=font('oswald',28),fill=cc);setas(d,w*.80,h*.70,76,cc)
    if lay==2: d.rounded_rectangle((26,26,w-26,h-26),18,outline=cc,width=7);f=fit(d,t,fn,w*.70,h*.36);d.text((w*.5,h*.38),t,font=f,fill=cc,anchor='mm');d.text((w*.5,h*.66),sub,font=font('oswald',26),fill=cc,anchor='mm');d.text((w*.5,h*.82),'KEEP DRY - THIS SIDE UP',font=font('archivo-narrow',20),fill=cc,anchor='mm')
    n=np.random.RandomState(s+5).normal(0,1,(h,w)).astype(np.float32);n=cv2.GaussianBlur(n,(0,0),1.2);A=np.asarray(L).copy();A[...,3]=(A[...,3]*np.clip(.86+n*.7,.25,1)).astype(np.uint8);im.paste(Image.fromarray(A[...,:3]),(0,0),Image.fromarray(A[...,3]));P[k]=im
INK=(44,30,22);RD=(150,26,18);BL=(24,48,104);GR=(26,80,44)
papelao('cx0','ZAP COLA','24 / 12 FL OZ CANS','racing-sans-one',RD,1,1);papelao('cx1','CREEKSIDE FOODS','ASSORTED SOUPS  NO. 303','rye',GR,2,0);papelao('cx2','MOTOR-X','SAE 10W-40  12 QTS','racing-sans-one',INK,3,2);papelao('cx3','SOUR CREEK','SNACK CHIPS  -  FRAGILE','luckiest-guy',GR,4,0);papelao('cx4','TIDY','PAPER TOWELS  12 ROLLS','pacifico',BL,5,1);papelao('cx5','HOLLOW CREEK #09','STORE TRANSFER  -  DO NOT OPEN','special-elite',INK,6,2)
def lateral(k,s,q):
    w,h=400,400;im=kraft(w,h,s+30);d=ImageDraw.Draw(im)
    if q: d.rectangle((70,90,270,250),fill=(236,234,226));sm(im,'SHIP TO: HOLLOW CREEK #09',(82,100),15,K,'archivo-narrow');sm(im,'RT. 9, MILE 114',(82,120),15,K,'archivo-narrow');barcode(im,84,146,170,90,s);setas(d,300,300,60,INK)
    else: setas(d,290,280,70,INK);sm(im,'LOT %04d'%(s*731%9999),(40,340),24,INK,'special-elite')
    P[k]=im
lateral('cxs0',1,1);lateral('cxs1',2,0);P['cxt']=kraft(560,400,50);P['cxi']=kraft(300,300,60,(140,102,66))
def fita():
    w,h=400,64;A=np.ones((h,w,3),np.float32)*np.array((196,158,104));rs=np.random.RandomState(3);A+=cv2.GaussianBlur(rs.normal(0,1,(h,w)).astype(np.float32),(0,0),6)[...,None]*60;A+=(np.sin(np.arange(w)/3.)*3)[None,:,None];P['fita']=Image.fromarray(A.clip(0,255).astype(np.uint8))
fita()
# ---------------- gelo
def gelo():
    w,h=420,560;rs=np.random.RandomState(4);im=Image.new('RGB',(w,h),(150,176,196));d=ImageDraw.Draw(im,'RGBA')
    for i in range(420):
        x,y=rs.uniform(-20,w),rs.uniform(-20,h);r=rs.uniform(20,36);a=rs.uniform(0,3.1);p=[(x+r*math.cos(a+q*1.571),y+r*.86*math.sin(a+q*1.571)) for q in range(4)];g=int(rs.uniform(150,240));d.polygon(p,fill=(int(g*.86),int(g*.95),min(255,g+8),110),outline=(255,255,255,130));d.line((p[0],p[1]),fill=(255,255,255,200),width=2)
    im=im.filter(ImageFilter.GaussianBlur(.8));d=ImageDraw.Draw(im,'RGBA');d.rounded_rectangle((40,150,w-40,400),26,fill=(20,60,150,235));d.rounded_rectangle((50,160,w-50,390),20,outline=(255,255,255,255),width=4);T(im,'ICE','alfa-slab-one',(70,166,w-70,310),W3,(190,226,255),(6,24,80),7);T(im,'PURE & CLEAR','oswald',(90,318,w-90,346),(255,226,60),sh=False);sm(im,'10 LB (4.5kg)',(w/2,368),20,W3,'archivo-narrow',anchor='mm');P['gelo']=im
gelo()
def ice_topo():
    w,h=900,210;im=grad(w,h,(20,70,170),(8,34,110));T(im,'ICE','alfa-slab-one',(250,8,650,200),W3,(200,232,255),(150,16,20),9);d=ImageDraw.Draw(im,'RGBA');rs=np.random.RandomState(3)
    for sx in(0,1):
        for i in range(26): x=rs.uniform(10,220)+sx*670;y=rs.uniform(20,190);r=rs.uniform(16,34);a=rs.uniform(0,3);p=[(x+r*math.cos(a+q*1.571),y+r*math.sin(a+q*1.571)) for q in range(4)];d.polygon(p,fill=(190,226,255,90),outline=(255,255,255,220))
    P['ice_topo']=im
ice_topo()
fx('ice_ad',420,300,lambda im,d:(im.paste(grad(420,300,(240,246,250),(190,214,232)),(0,0)),T(im,'$1.29','anton',(30,16,390,150),(200,14,20),(150,4,8),W3,5),T(im,'10 LB BAG','oswald',(60,160,360,204),(20,60,150),sh=False),T(im,'PAY INSIDE FIRST','oswald',(60,222,360,262),K,sh=False)))
# ---------------- caixa eletronico
def atm():
    w,h=420,320;im=grad(w,h,(18,44,120),(8,20,70));d=ImageDraw.Draw(im)
    d.rectangle((0,0,w,44),fill=(230,232,240));sm(im,'FIRST COUNTY CASH',(w/2,22),26,(16,40,110),'oswald',anchor='mm');T(im,'PLEASE INSERT','vt323',(40,64,w-40,112),(200,255,210),sh=False);T(im,'YOUR CARD','vt323',(80,112,w-80,160),(200,255,210),sh=False);sm(im,'A $4.50 FEE WILL BE CHARGED',(w/2,190),24,(255,226,110),'vt323',anchor='mm');sm(im,'HELLO AGAIN',(w/2,226),26,(150,170,230),'vt323',anchor='mm')
    for i,t in enumerate(('< ENGLISH','ESPANOL >')): sm(im,t,(16 if i==0 else w-16,h-28),24,W3,'vt323',anchor='lm' if i==0 else 'rm')
    A=np.asarray(im).astype(np.float32);A[::3]*=.72;P['atm_tela']=Image.fromarray(A.astype(np.uint8))
atm()
fx('atm_topo',700,220,lambda im,d:(im.paste(grad(700,220,(20,90,200),(6,40,130)),(0,0)),T(im,'ATM','bungee',(30,20,420,200),W3,(180,226,255),(4,20,70),8),T(im,'24 HOUR','oswald',(440,40,680,100),(255,226,60),sh=False),T(im,'CASH','oswald',(440,110,680,180),W3,sh=False)))
fx('atm_adesivos',420,120,lambda im,d:(d.rectangle((0,0,420,120),fill=(236,236,232)),[ (d.rounded_rectangle((10+i*102,14,100+i*102,106),10,fill=c),T(im,t,f,(16+i*102,30,94+i*102,90),W3,sh=False)) for i,(t,c,f) in enumerate((('PLUSNET',(200,30,30),'racing-sans-one'),('CIRCLE',(20,60,150),'righteous'),('MONEYO',(20,120,70),'bungee'),('STAR',(230,150,20),'shrikhand')))]))
fx('atm_inst',300,200,lambda im,d:(d.rectangle((0,0,300,200),fill=(30,34,44)),[sm(im,t,(14,14+i*30),20,W3 if i else (255,220,80),'archivo-narrow') for i,t in enumerate(('HOW TO USE','1. INSERT CARD, STRIPE DOWN','2. ENTER YOUR PIN','3. SELECT AMOUNT','4. TAKE CASH AND CARD','5. DO NOT LOOK BEHIND YOU'))]))
def tecl(k,rows,w,h,cols=None):
    im=Image.new('RGB',(w,h),(40,42,48));nr=len(rows);nc=len(rows[0]);cw,ch=w/nc,h/nr
    for r,R_ in enumerate(rows):
        for c,t in enumerate(R_):
            col=(226,226,220);tc=K
            if t in('CANCEL','X'): col,tc=(200,30,28),W3
            if t in('CLEAR','<'): col,tc=(236,196,40),K
            if t in('ENTER','OK'): col,tc=(40,150,70),W3
            y,x=r*ch,c*cw;q=Image.new('RGB',(int(cw),int(ch)),col);T(q,t,'archivo-narrow',(cw*.14,ch*.18,cw*.86,ch*.84),tc,sh=False);P['%s_%d'%(k,r*nc+c)]=q.resize((72,72),Image.LANCZOS)
tecl('tk',[['1','2','3','CANCEL'],['4','5','6','CLEAR'],['7','8','9','ENTER'],['*','0','#',' ']],400,400)
fx('pin_lcd',260,80,lambda im,d:(im.paste(grad(260,80,(150,176,120),(120,146,96)),(0,0)),sm(im,'SLIDE CARD',(12,8),34,(20,30,16),'vt323'),sm(im,'SALE   $0.00',(12,40),34,(20,30,16),'vt323')))
# ---------------- cofre, dispensers, lixo, micro-ondas
def dial():
    s=256;im=Image.new('RGB',(s,s),(26,26,28));d=ImageDraw.Draw(im);c=s/2
    d.ellipse((4,4,s-4,s-4),fill=(18,18,20),outline=(150,150,150),width=3)
    for i in range(100): a=i*2*math.pi/100-math.pi/2;r0=c-10;r1=c-(34 if i%10==0 else 26 if i%5==0 else 20);d.line((c+r0*math.cos(a),c+r0*math.sin(a),c+r1*math.cos(a),c+r1*math.sin(a)),fill=(236,236,230),width=3 if i%10==0 else 2)
    for i in range(10): a=i*2*math.pi/10-math.pi/2;q=Image.new('RGBA',(40,40),(0,0,0,0));ImageDraw.Draw(q).text((20,20),str(i*10),font=font('archivo-narrow',22),fill=(236,236,230),anchor='mm');q=q.rotate(-i*36,Image.BICUBIC);im.paste(q,(int(c+(c-52)*math.cos(a)-20),int(c+(c-52)*math.sin(a)-20)),q)
    P['dial']=im
dial()
fx('cofre',300,110,lambda im,d:(im.paste(grad(300,110,(196,160,84),(130,96,40)),(0,0)),d.rectangle((6,6,293,103),outline=(70,46,16),width=3),T(im,'IRONGATE','alfa-slab-one',(18,14,282,66),(60,36,10),sh=False),sm(im,'SAFE & LOCK CO.  FIRE RATED',(150,84),18,(60,36,10),'oswald',anchor='mm')))
fx('push',220,90,lambda im,d:(d.rectangle((0,0,220,90),fill=(236,236,230)),T(im,'PUSH','anton',(40,10,180,80),(30,30,32),sh=False)))
fx('thanks',300,300,lambda im,d:(d.rectangle((0,0,300,300),fill=(150,14,16)),T(im,'THANK','lobster',(30,40,270,130),(250,236,206),sh=False),T(im,'YOU','lobster',(70,120,230,210),(250,236,206),sh=False),sm(im,'PLEASE USE THE TRASH CAN',(150,250),20,(250,236,206),'oswald',anchor='mm')))
fx('papel_ad',220,110,lambda im,d:(d.rectangle((0,0,220,110),fill=(196,198,198)),T(im,'PULL DOWN','oswald',(20,14,200,54),(40,44,50),sh=False),sm(im,'BOTH HANDS',(110,78),24,(40,44,50),'oswald',anchor='mm')))
fx('sabao',160,110,lambda im,d:(d.rectangle((0,0,160,110),fill=(230,232,232)),T(im,'SOAP','oswald',(20,14,140,60),(20,80,140),sh=False),sm(im,'PUSH',(80,82),24,(20,80,140),'oswald',anchor='mm')))
fx('mo_painel',150,330,lambda im,d:(d.rectangle((0,0,150,330),fill=(24,24,27)),d.rectangle((14,14,136,64),fill=(8,14,10)),sm(im,'2:47',(75,40),50,(60,255,140),'vt323',anchor='mm'),[(d.rounded_rectangle((14+(i%3)*42,80+(i//3)*40,50+(i%3)*42,112+(i//3)*40),6,fill=(70,72,78)),sm(im,'123456789*0#'[i],(32+(i%3)*42,96+(i//3)*40),22,W3,'archivo-narrow',anchor='mm')) for i in range(12)],d.rounded_rectangle((14,250,136,284),8,fill=(40,130,66)),sm(im,'START',(75,267),24,W3,'oswald',anchor='mm'),d.rounded_rectangle((14,290,136,322),8,fill=(160,34,30)),sm(im,'STOP',(75,306),24,W3,'oswald',anchor='mm')))
fx('basculante',420,200,lambda im,d:(d.rectangle((0,0,420,200),fill=(240,200,40)),d.rectangle((8,8,411,191),outline=K,width=5),T(im,'WARNING','anton',(30,16,390,80),K,sh=False),sm(im,'DO NOT PLAY ON OR AROUND',(210,112),28,K,'oswald',anchor='mm'),sm(im,'DO NOT SLEEP INSIDE',(210,152),28,K,'oswald',anchor='mm')))
fx('coletora',420,150,lambda im,d:(d.rectangle((0,0,420,150),fill=(40,66,46)),T(im,'RT. 9 DISPOSAL','alfa-slab-one',(16,16,404,90),(226,224,206),sh=False),sm(im,'555-0109',(210,116),34,(226,224,206),'oswald',anchor='mm')))
fx('dogs',420,120,lambda im,d:(im.paste(grad(420,120,(200,24,20),(130,6,8)),(0,0)),T(im,'ROLLER DOGS','bangers',(16,10,300,110),(255,236,120),(255,170,30),K,4),T(im,'$1.79','anton',(310,24,410,96),W3,sh=False)))
P['plain']=Image.new('RGB',(32,32),W3);P['caneca']=Image.new('RGB',(8,8),(200,200,200))
if __name__=='__main__':
    O={}
    for k,v in P.items():
        s=1.
        if k.startswith(('sa','cb')) and v.width>240: s=.80
        elif k.startswith(('la','ro')): s=.80
        O[k]=v.resize((max(8,int(v.width*s)),max(8,int(v.height*s))),Image.LANCZOS) if s!=1 else v
    R,H=B.pack(O,4096,8);H=-(-H//64)*64;print(H,len(O))
    A=Image.new('RGB',(4096,H),(90,90,90))
    for k,(x,y,w,h) in R.items(): A.paste(O[k].resize((w+16,h+16)),(x-8,y-8));A.paste(O[k],(x,y))
    A.save('q.png');json.dump({'size':[4096,H],'r':R},open('q.json','w'));A.resize((2048,H//2),Image.LANCZOS).save('q_s.png')

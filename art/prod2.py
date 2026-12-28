import math,random,json,zlib,numpy as np,cv2
hash=lambda k:zlib.crc32(str(k).encode())
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import prod_v1 as V
from prod_v1 import font,fit,grad,pack,P as OLD
FD='/home/claude/food/';W3=(255,255,255);K=(16,15,14)
def food(n,sat=1.55,g=2.0,crop=True):
    im=Image.open(FD+n+'.png').convert('RGBA');A=np.asarray(im).astype(np.float32)/255;c=np.power(A[...,:3],g)*1.12;l=c@np.array([.3,.59,.11],np.float32);c=np.clip(l[...,None]+(c-l[...,None])*sat,0,1);A=np.dstack([c,A[...,3]]);im=Image.fromarray((A*255).astype(np.uint8));return im.crop(im.getbbox()) if crop else im
FC={n:food(n) for n in 'barra beans chips choco cookie copo corn cracker flakes graos hotdog loops mac pretzel puffs ridge sopa sorvete tomate tortilla'.split()}
FC['copo']=food('copo',1.3,1.5)
def place(im,n,box,sh=.55,rot=0,cover=False):
    f=FC[n];x0,y0,x1,y1=map(int,box);s=(max if cover else min)((x1-x0)/f.width,(y1-y0)/f.height);f=f.resize((int(f.width*s),int(f.height*s)),Image.LANCZOS)
    if rot: f=f.rotate(rot,Image.BICUBIC,expand=True)
    x=(x0+x1-f.width)//2;y=y1-f.height if not cover else (y0+y1-f.height)//2
    if sh:
        S=Image.new('RGBA',im.size,(0,0,0,0));m=f.split()[3].point(lambda v:int(v*sh));S.paste((0,0,0,255),(x+int(6*s*1.5),y+int(16*s*1.5)),m);S=S.filter(ImageFilter.GaussianBlur(10));im.paste(S,(0,0),S)
    im.paste(f,(x,y),f)
def T(im,t,fn,box,c1,c2=None,st=None,sw=0,rot=0,sh=True,arc=0,wt=400,st2=None,sw2=0,hl=True):
    """texto com degrade, contorno duplo, brilho e sombra"""
    x0,y0,x1,y1=box;W,H=int(x1-x0),int(y1-y0);pd=int((sw+sw2)*2+10);d=ImageDraw.Draw(Image.new('L',(9,9)));f=fit(d,t,fn,W-2*(sw+sw2),H-2*(sw+sw2),wt);b=d.textbbox((0,0),t,font=f);w,h=b[2]-b[0]+2*pd,b[3]-b[1]+2*pd;o=(pd-b[0],pd-b[1])
    def m(s): M=Image.new('L',(w,h),0);ImageDraw.Draw(M).text(o,t,font=f,fill=255,stroke_width=s,stroke_fill=255);return M
    L=Image.new('RGBA',(w,h),(0,0,0,0))
    if st2: L.paste(st2+(255,),(0,0),m(sw+sw2))
    if st: L.paste(st+(255,),(0,0),m(sw))
    G=grad(w,h,c1,c2 or c1).convert('RGBA');M=m(0);L.paste(G,(0,0),M)
    if hl and c2:
        e=ImageChops.subtract(M,ImageChops.offset(M,0,max(1,h//40)));L.paste((255,255,255,255),(0,0),e.point(lambda v:int(v*.45)))
    if arc:
        A=np.asarray(L);n=max(4,abs(int(arc)));O=np.zeros((h+n,w,4),np.uint8);xs=np.arange(w);dy=(((xs/w*2-1)**2)*n).astype(int) if arc>0 else ((1-(xs/w*2-1)**2)*n).astype(int)
        for x in range(w): O[dy[x]:dy[x]+h,x]=A[:,x]
        L=Image.fromarray(O)
    if rot: L=L.rotate(rot,Image.BICUBIC,expand=True)
    px,py=int((x0+x1-L.width)/2),int((y0+y1-L.height)/2)
    if sh: S=Image.new('RGBA',im.size,(0,0,0,0));S.paste((0,0,0,170),(px+max(2,W//110),py+max(3,W//70)),L.split()[3]);S=S.filter(ImageFilter.GaussianBlur(max(2,W//120)));im.paste(S,(0,0),S)
    im.paste(L,(px,py),L)
def sm(im,t,xy,s,c,fn='barlow-condensed',wt=400,anchor='la'): ImageDraw.Draw(im).text(xy,t,font=font(fn,s,wt),fill=c,anchor=anchor)
def barcode(im,x,y,w,h,seed):
    d=ImageDraw.Draw(im);d.rectangle((x,y,x+w,y+h),fill=(248,248,244));R=random.Random(seed);p=x+w*.07
    while p<x+w*.93: q=R.choice([1,1,2,3])*w/95;d.rectangle((p,y+h*.07,p+q,y+h*(.8)),fill=(10,10,10));p+=q+R.choice([1,1,2,3])*w/95
    sm(im,'0 '+''.join(R.choice('0123456789') for _ in range(5))+' '+''.join(R.choice('0123456789') for _ in range(5)),(x+w/2,y+h*.99),h*.2,(10,10,10),anchor='mb')
def nutri(im,x,y,w,h,seed,bg=(248,247,242)):
    d=ImageDraw.Draw(im);R=random.Random(seed);d.rectangle((x,y,x+w,y+h),fill=bg,outline=(10,10,10),width=max(1,w//90));s=w*.155;p=x+w*.05;yy=y+w*.02;f=font('anton',s)
    d.text((p,yy),'Nutrition Facts',font=fit(d,'Nutrition Facts','anton',w*.9,s*1.3),fill=K);yy+=s*1.45;d.rectangle((p,yy,x+w*.95,yy+w*.035),fill=K);yy+=w*.055
    rows=['Serving Size 1 oz (28g)','Servings About 9','#','Calories %d'%R.randint(90,240),'#','Total Fat %dg'%R.randint(1,14),' Saturated Fat %dg'%R.randint(0,5),'Cholesterol 0mg','Sodium %dmg'%R.randint(40,460),'Total Carb %dg'%R.randint(12,30),' Dietary Fiber 1g',' Sugars %dg'%R.randint(0,16),'Protein 2g','#','Vitamin A 0%','Calcium 2%','Iron 4%']
    lh=(y+h-yy-w*.04)/(len(rows)+7);
    for r in rows:
        if r=='#': d.rectangle((p,yy,x+w*.95,yy+max(1,w*.018)),fill=K);yy+=lh*.4;continue
        d.text((p+(w*.05 if r[0]==' ' else 0),yy),r.strip(),font=font('archivo-narrow',lh*.86),fill=K);d.line((p,yy+lh*.97,x+w*.95,yy+lh*.97),fill=(90,90,90));yy+=lh
    for k in range(int((y+h-yy-w*.03)/(lh*.55))): d.line((p,yy+lh*.3,x+w*(.6+.34*R.random()),yy+lh*.3),fill=(110,110,110),width=max(1,int(lh*.18)));yy+=lh*.55
def grain(im,a=3,seed=0): A=np.asarray(im).astype(np.int16);n=np.random.RandomState(seed).normal(0,a,A.shape[:2]).astype(np.int16)[...,None];return Image.fromarray((A+n).clip(0,255).astype(np.uint8))
def curve(im,y,c,amp,h=None,ph=0,al=255):
    w=im.width;L=Image.new('RGBA',im.size,(0,0,0,0));P=[(x,y+amp*math.sin(x/w*math.pi*1.15+ph)) for x in range(0,w+9,8)];ImageDraw.Draw(L).polygon(P+[(w+9,im.height if h is None else P[-1][1]+h)]+([(0,im.height)] if h is None else [(x,yy+h) for x,yy in P[::-1]]),fill=c+(al,));im.paste(L,(0,0),L)
P={}
def bag(k,n,sub,a,b,fn,fo,c1,c2,st,acc,style=0,st2=W3):
    w,h=512,680;im=grad(w,h,a,b);s=hash(k)%1000
    D=lambda c,q:tuple(int(max(0,min(255,x*q))) for x in c)
    G=Image.new('L',(w,h),0);dg=ImageDraw.Draw(G);dg.ellipse((w*.02,h*.30,w*.98,h*.86),fill=150);G=G.filter(ImageFilter.GaussianBlur(70));im.paste(D(a,1.55),(0,0),G)
    if style==0: curve(im,h*.54,D(b,.55),34,ph=.3,al=210);curve(im,h*.52,acc,34,h*.020,ph=.3)
    if style==1:
        d=ImageDraw.Draw(im,'RGBA')
        for i in range(-3,9): d.polygon([(i*90,0),(i*90+34,0),(i*90-180,h),(i*90-214,h)],fill=D(a,1.25)+(46,))
        curve(im,h*.60,D(b,.45),-26,ph=0,al=230)
    if style==2:
        d=ImageDraw.Draw(im);d.rectangle((0,h*.10,w,h*.42),fill=acc);d.rectangle((0,h*.105,w,h*.115),fill=W3);d.rectangle((0,h*.405,w,h*.415),fill=W3)
    place(im,fo,(14,h*.50,w-14,h*.915),.7)
    T(im,n,fn,(20,h*.12,w-20,h*.36),c1,c2,st,8,rot=5 if style<2 else 0,arc=0 if style else 26,st2=st2,sw2=5)
    d=ImageDraw.Draw(im);tw=min(w*.84,d.textlength(sub,font=font('oswald',34))+50);d.polygon([(w/2-tw/2,h*.405),(w/2+tw/2+10,h*.395),(w/2+tw/2-6,h*.455),(w/2-tw/2-10,h*.463)],fill=K if sum(b)>160 else BRT);T(im,sub,'oswald',(w/2-tw/2+14,h*.40,w/2+tw/2-14,h*.458),W3 if sum(b)>160 else K,sh=False)
    sm(im,'NET WT 9 3/4 OZ (276.4g)',(w-26,h*.945),19,W3,'archivo-narrow',anchor='rm');sm(im,'CRISPY  SNACKS',(26,h*.945),17,W3,'archivo-narrow',anchor='lm')
    sm(im,'ARTIFICIALLY FLAVORED',(w/2,h*.478),15,W3,'archivo-narrow',anchor='mm')
    A=np.asarray(im).astype(np.float32);yy=np.arange(h)
    for q in(0,h-38): r=(yy>=q)&(yy<q+38);A[r]*=(.80+.20*((np.arange(r.sum())//5)%2))[:,None,None]
    P[k]=grain(Image.fromarray(A.clip(0,255).astype(np.uint8)),3,s)
    # verso
    bk=grad(w,h,D(a,.8),D(b,.8));T(bk,n,fn,(110,h*.09,w-110,h*.19),c1,c2,st,4,sh=False);nutri(bk,40,int(h*.24),210,400,s);d=ImageDraw.Draw(bk);R=random.Random(s)
    for i in range(20): y=h*.26+i*14;d.line((280,y,280+R.uniform(120,195),y),fill=(235,232,220),width=4)
    barcode(bk,300,int(h*.72),160,96,s);P[k+'b']=bk.resize((256,340),Image.LANCZOS)
BRT=(255,214,40)
bag('bag0',"Crispo's",'CLASSIC POTATO CHIPS',(252,200,20),(222,130,0),'lobster','chips',(230,30,24),(150,6,10),W3,(190,16,20),0,(150,8,12))
bag('bag1','RANCHERO','NACHO TORTILLA CHIPS',(196,24,14),(96,4,6),'bangers','tortilla',(255,236,90),(250,150,10),K,(250,170,20),1)
bag('bag2','PUFFEEZ','CHEESE PUFFS',(250,120,6),(196,52,0),'chango','puffs',W3,(255,224,150),(110,24,0),(120,30,0),0,(255,190,40))
bag('bag3','Twist & Salt','OLD FASHIONED PRETZELS',(30,58,120),(8,18,54),'pacifico','pretzel',(250,236,200),(214,170,90),(12,22,60),(196,150,70),2,(214,170,90))
bag('bag4','SOUR CREEK','SOUR CREAM & ONION',(46,150,72),(6,70,38),'luckiest-guy','ridge',W3,(210,240,200),(0,54,24),(240,240,220),1)
bag('bag5','KETTLE KING','DARK RUSSET CHIPS',(70,40,24),(20,10,6),'rye','ridge',(246,214,140),(190,130,50),K,(120,20,16),2,(190,130,50))
bag('bag6','INFERNO','XXTRA HOT TORTILLA',(40,12,12),(10,4,6),'bungee','tortilla',(255,190,30),(226,30,8),K,(226,40,10),1,(255,200,60))
bag('bag7','Good Dog!','BEEF FLAVOR DOG FOOD',(186,28,36),(96,8,18),'chango','graos',W3,(255,230,190),(70,0,8),(250,200,60),0)
def boxl(k,n,sub,a,b,fn,fo,c1,c2,st,band,sz=(440,620),call='GOOD SOURCE OF FIBER',st2=W3,rot=0):
    w,h=sz;im=grad(w,h,a,b,.25);s=hash(k)%1000;D=lambda c,q:tuple(int(max(0,min(255,x*q))) for x in c);wide=w>h
    G=Image.new('L',(w,h),0);ImageDraw.Draw(G).ellipse((-w*.1,h*.40,w*1.1,h*1.2),fill=170);G=G.filter(ImageFilter.GaussianBlur(int(w*.12)));im.paste(D(a,1.5),(0,0),G)
    curve(im,-h*.02,band,h*.05,h*(.36 if not wide else .30),ph=.35);curve(im,h*(.335 if not wide else .275),W3,h*.05,h*.012,ph=.35)
    if wide: place(im,fo,(w*.42,h*.34,w*.98,h*.96),.6);T(im,n,fn,(w*.03,h*.06,w*.97,h*.46),c1,c2,st,6,rot=2,st2=st2,sw2=4);sm(im,sub,(w*.05,h*.72),h*.09,W3 if sum(a)<420 else K,'oswald');sm(im,'NET WT 2.4 LB',(w*.05,h*.90),h*.055,W3 if sum(a)<420 else K,'archivo-narrow')
    else:
        place(im,fo,(8,h*.50,w-8,h*.93),.65);T(im,n,fn,(16,h*.055,w-16,h*.33),c1,c2,st,7,arc=18,rot=rot,st2=st2,sw2=4);T(im,sub,'oswald',(30,h*.405,w-30,h*.455),W3 if sum(a)<430 else K,sh=False)
        sm(im,'NET WT 14 OZ (396g)',(w-18,h*.965),17,W3 if sum(b)<430 else K,'archivo-narrow',anchor='rm');d=ImageDraw.Draw(im);d.rounded_rectangle((14,h*.945,150,h*.985),6,fill=band);sm(im,call,(82,h*.965),13,W3,'archivo-narrow',anchor='mm')
    P[k]=grain(im,2.5,s);W2=int(150*h/620) if not wide else 150;sd=grad(W2,h,D(a,.92),D(b,.9));ds=ImageDraw.Draw(sd);ds.rectangle((0,0,W2,h*.16),fill=band);T(sd,n,fn,(6,h*.03,W2-6,h*.13),c1,c2,st,2,sh=False);nutri(sd,8,int(h*.2),W2-16,int(h*.55),s);barcode(sd,14,int(h*.80),W2-28,int(h*.14),s);P[k+'s']=sd
boxl('box0','HONEY HOOPS','SWEETENED OAT CEREAL',(250,176,24),(206,100,4),'chango','loops',W3,(255,236,170),(120,40,0),(196,60,6))
boxl('box1','FROST BITES','SUGAR FROSTED FLAKES',(40,120,205),(8,42,120),'luckiest-guy','flakes',W3,(190,224,255),(6,30,90),(196,26,34))
boxl('box2','Grammy Pearl','CHOCOLATE CHIP COOKIES',(236,224,196),(206,180,136),'lobster','cookie',(255,240,214),(236,196,130),(90,8,24),(140,18,38),st2=(236,196,130))
boxl('box3','CHOCO GHOSTS','CHOCOLATEY CEREAL',(92,52,130),(34,14,62),'creepster','choco',(240,255,220),(170,226,120),K,(30,12,50),st2=(130,80,180))
boxl('box4','SALTEENS','SODA CRACKERS',(238,238,230),(190,206,220),'racing-sans-one','cracker',W3,(210,226,250),(14,34,110),(24,60,150),(400,540))
boxl('box5','QUICK MAC','MACARONI & CHEESE',(24,60,160),(6,22,84),'righteous','mac',(255,224,60),(250,160,10),K,(214,40,20),(280,540))
boxl('box6','SUDZ','LAUNDRY POWDER',(255,120,24),(220,50,40),'bungee','loops',W3,(200,230,255),(16,34,130),(24,56,170),(440,600))
boxl('box7','SMILE BAR','PEANUT & CARAMEL',(248,236,206),(226,190,110),'passion-one','barra',(214,24,20),(140,6,8),W3,(250,200,40),(560,330),st2=K)
boxl('box8','CHEWZ','BUBBLE GUM 36 CT',(236,64,146),(150,8,86),'shrikhand','loops',W3,(255,214,236),(90,0,50),(120,10,110),(560,330))
boxl('box9','NUTTY MILE','PEANUTS & NOUGAT',(120,64,24),(52,22,8),'alfa-slab-one','barra',(255,226,110),(230,150,20),K,(40,14,4),(560,330),st2=(230,150,20))
# sabao: troca comida por roda de espuma
def sudz():
    w,h=440,600;im=grad(w,h,(255,132,20),(222,44,36));y,x=np.mgrid[0:h,0:w].astype(np.float32);dx,dy=x-w/2,y-h*.68;r=np.hypot(dx,dy);a=np.arctan2(dy,dx)+r*.012;A=np.asarray(im).astype(np.float32);m=(np.sin(a*7)>0)&(r<250);A[m]=A[m]*.25+np.array([255,226,60])*.75;im=Image.fromarray(A.astype(np.uint8));R=random.Random(3);d=ImageDraw.Draw(im,'RGBA')
    for _ in range(70): q=R.uniform(6,34);cx,cy=R.uniform(0,w),R.uniform(h*.45,h);d.ellipse((cx-q,cy-q,cx+q,cy+q),fill=(255,255,255,70),outline=(255,255,255,190),width=2);d.ellipse((cx-q*.5,cy-q*.6,cx-q*.15,cy-q*.25),fill=(255,255,255,220))
    T(im,'SUDZ','bungee',(14,50,w-14,240),W3,(190,224,255),(16,34,130),9,rot=6,st2=W3,sw2=5);T(im,'LAUNDRY POWDER','oswald',(60,258,w-60,304),W3,None,(16,34,130),3);sm(im,'NET WT 33 OZ',(w-18,h-22),18,W3,'archivo-narrow',anchor='rm');P['box6']=grain(im)
sudz()
def wrap(k,n,sub,a,b,fn,fo,c1,c2,st,band,sz=(900,380),soda=False,st2=None):
    w,h=sz;im=grad(w,h,a,b);s=hash(k)%1000;d=ImageDraw.Draw(im);D=lambda c,q:tuple(int(max(0,min(255,x*q))) for x in c)
    if soda:
        A=np.asarray(im).astype(np.float32);x=np.arange(w)/w;A*=(1+.10*np.sin(x*2*math.pi*2+.6)**3)[None,:,None];im=Image.fromarray(A.clip(0,255).astype(np.uint8));curve(im,h*.60,band,h*.10,h*.16,ph=0);curve(im,h*.76,W3,h*.10,h*.03,ph=0);d=ImageDraw.Draw(im)
    for q in range(2):
        cx=w*(.17+.5*q);hw=w*.155
        if fo and not soda: d.rectangle((cx-hw,0,cx+hw,h*.40),fill=band);place(im,fo,(int(cx-hw*1.02),int(h*.42),int(cx+hw*1.02),int(h*.95)),.5)
        T(im,n,fn,(cx-hw*.97,h*(.06 if fo and not soda else .12),cx+hw*.97,h*(.36 if fo and not soda else .58)),c1,c2,st,4,rot=0 if fo and not soda else 9,st2=st2,sw2=3 if st2 else 0)
        sm(im,sub,(cx,h*(.415 if fo and not soda else .90)),h*.062,W3 if sum(a)<400 else K,'oswald',anchor='mm')
    x=int(w*.345);nutri(im,x,int(h*.10),int(w*.125),int(h*.80),s);barcode(im,int(w*.855),int(h*.30),int(w*.125),int(h*.40),s);d=ImageDraw.Draw(im);d.rectangle((0,0,w,h*.018),fill=(190,190,190));d.rectangle((0,h*.982,w,h),fill=(190,190,190));P[k]=grain(im,2,s)
wrap('can6','BAKED BEANS','IN TOMATO SAUCE',(228,214,176),(190,166,116),'alfa-slab-one','beans',(255,232,150),(240,180,60),K,(24,74,46))
wrap('can7','SWEET CORN','WHOLE KERNEL',(238,234,214),(206,206,170),'chango','corn',(255,240,120),(250,190,20),(0,50,14),(20,110,50))
wrap('can8','CREEKSIDE','CHICKEN NOODLE SOUP',(242,236,222),(222,210,186),'lobster','sopa',W3,(255,226,200),(110,0,8),(176,18,22))
wrap('can9','TOMATOES','CRUSHED - PEELED',(238,232,216),(214,200,170),'rye','tomate',(255,240,214),(240,200,150),(0,40,18),(18,84,46))
C=dict(sz=(900,420),soda=True)
wrap('can0','ZAP COLA','CLASSIC COLA',(188,12,20),(112,0,8),'racing-sans-one',None,W3,(224,224,230),(80,0,4),(60,0,6),**C)
wrap('can1','FIZZWELL','LEMON LIME',(20,146,70),(0,80,46),'righteous',None,W3,(226,250,150),(0,50,26),(230,226,40),**C)
wrap('can2','VOLTAGE','ENERGY DRINK',(26,28,34),(8,8,12),'bungee',None,(190,255,70),(60,190,10),K,(90,220,20),**C)
wrap('can3','OLD MULE','PREMIUM LAGER BEER',(236,226,200),(196,172,124),'rye',None,(160,24,20),(90,6,8),W3,(140,24,20),**C)
wrap('can4','Orange Jo','ORANGE SODA',(255,136,14),(222,74,0),'pacifico',None,W3,(255,232,170),(120,34,0),(255,210,60),**C)
wrap('can5','BLUE RIDGE','LIGHT BEER',(196,206,220),(120,140,176),'alfa-slab-one',None,(24,60,150),(8,24,90),W3,(24,60,150),**C)
L=dict(sz=(900,250),soda=True)
wrap('lab0','ZAP COLA','20 FL OZ',(188,12,20),(120,0,8),'racing-sans-one',None,W3,(224,224,230),(80,0,4),(60,0,6),**L)
wrap('lab1','FIZZWELL','LEMON LIME',(20,146,70),(0,84,48),'righteous',None,W3,(226,250,150),(0,50,26),(230,226,40),**L)
wrap('lab2','GLACIER','SPRING WATER',(212,232,246),(110,164,214),'anton',None,(18,60,140),(6,24,84),W3,(40,110,190),**L)
wrap('lab3','Orange Jo','ORANGE SODA',(255,136,14),(222,74,0),'pacifico',None,W3,(255,232,170),(120,34,0),(255,210,60),**L)
wrap('lab4','GRIT-ADE','THIRST KILLER',(22,34,96),(8,12,46),'bungee',None,(255,236,80),(250,160,10),K,(240,120,10),**L)
wrap('lab5','Root Cellar','ROOT BEER',(98,52,24),(46,20,8),'rye',None,(255,232,184),(220,170,90),K,(200,140,60),**L)
wrap('lab6','OLD MULE','PREMIUM LAGER',(238,228,204),(206,184,140),'rye',None,(160,24,20),(90,6,8),W3,(140,24,20),**L)
def milk(f):
    w,h=400,620;im=Image.new('RGB',(w,h),(240,241,240));d=ImageDraw.Draw(im)
    if f==0: d.rectangle((0,0,w,h*.17),fill=(26,72,150));curve(im,h*.66,(26,72,150),20,ph=.2);curve(im,h*.64,(120,180,230),20,h*.02,ph=.2);T(im,"MOO'S",'chango',(24,h*.21,w-24,h*.44),(40,100,190),(14,46,120),W3,6,st2=(26,72,150),sw2=3);T(im,'WHOLE MILK','oswald',(50,h*.47,w-50,h*.56),(190,20,28));sm(im,'GRADE A  PASTEURIZED  HOMOGENIZED',(w/2,h*.60),16,(60,60,60),'archivo-narrow',anchor='mm');sm(im,'HALF GALLON (1.89L)',(w/2,h*.92),24,W3,'oswald',anchor='mm')
    else:
        T(im,'MISSING','anton',(40,30,w-40,130),(180,16,18),sh=False);d.rectangle((95,150,w-95,390),fill=(128,126,120));L_=Image.new('L',(210,240),0);e=ImageDraw.Draw(L_);e.ellipse((58,28,152,150),fill=255);e.pieslice((14,140,196,360),180,360,fill=255);im.paste((44,43,42),(95,150),L_.filter(ImageFilter.GaussianBlur(4)))
        for i,t in enumerate(['HAVE YOU SEEN HIM?','LAST SEEN: NIGHT SHIFT','HOLLOW CREEK, RT. 9','CALL SHERIFF']): T(im,t,'special-elite',(34,406+i*44,w-34,442+i*44),(28,28,28),sh=False)
    P['milk%d'%f]=grain(im,2)
milk(0);milk(1)
def pet(k,n,sub,a,b,fn,c1,c2,st,sz,fo=None):
    w,h=sz;im=grad(w,h,a,b);T(im,n,fn,(10,h*.12,w-10,h*.36),c1,c2,st,5,rot=4,st2=W3,sw2=3);T(im,sub,'oswald',(20,h*.40,w-20,h*.47),W3 if sum(a)<430 else K,sh=False)
    if fo: place(im,fo,(10,h*.50,w-10,h*.92),.6)
    barcode(im,int(w*.60),int(h*.93)-30,int(w*.34),44,hash(k)%99) if not fo else None;P[k]=grain(im,3)
pet('oil','MOTOR-X','SAE 10W-40 MOTOR OIL',(34,34,40),(10,10,12),'racing-sans-one',(255,214,40),(240,140,0),(140,8,8),(330,430));d=ImageDraw.Draw(P['oil']);d.polygon([(0,300),(330,230),(330,262),(0,334)],fill=(190,20,16));d.polygon([(0,344),(330,272),(330,286),(0,360)],fill=(240,190,30))
pet('coffee','NITE SHIFT','DARK ROAST - GROUND',(74,28,18),(22,8,6),'righteous',(255,226,150),(210,140,50),K,(330,430),'graos')
pet('bread','BREAD-Y','ENRICHED WHITE BREAD',(248,248,244),(232,80,70),'chango',(40,90,190),(16,40,120),W3,(440,250))
pet('towel','TIDY','2-PLY PAPER TOWELS',(236,244,250),(150,192,232),'pacifico',(30,84,180),(10,40,120),W3,(420,420))
pet('ice0','SNOWBELL','VANILLA CONES 6 PK',(222,236,246),(120,170,214),'chango',(240,60,80),(160,10,40),W3,(430,330),'sorvete');pet('ice1','FUDGE HAUS','CHOCOLATE BARS 8 CT',(92,44,24),(34,14,8),'shrikhand',(255,232,190),(230,170,90),K,(430,330),'barra');pet('ice2','POLAR POPS','ASSORTED ICE POPS',(60,150,220),(16,60,150),'luckiest-guy',W3,(190,230,255),(8,30,90),(430,330),'sorvete')
for k,v in OLD.items():
    if k not in P: P[k]=v
P['plain']=Image.new('RGB',(32,32),W3)
P['kraft']=grain(Image.new('RGB',(64,64),(176,132,86)),7)
if __name__=='__main__':
    P={k:(v.resize((int(v.width*.94),int(v.height*.94)),Image.LANCZOS) if v.width>240 else v) for k,v in P.items()}
    R,H=pack(P,4096,8);print(H,len(P));assert H<=4096
    A=Image.new('RGB',(4096,4096),(90,90,90))
    for k,(x,y,w,h) in R.items(): A.paste(P[k].resize((w+16,h+16)),(x-8,y-8));A.paste(P[k],(x,y))
    A.save('prod.png');json.dump({'size':[4096,4096],'r':R},open('prod.json','w'));A.resize((2048,2048),Image.LANCZOS).save('prod_s.png')

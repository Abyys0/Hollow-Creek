import math,random,json
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import numpy as np
F='/home/claude/posto/node_modules/@fontsource/%s/files/%s-latin-%s-normal.woff'
def font(n,s,w=400): return ImageFont.truetype(F%(n,n,w),int(s))
def fit(d,t,fn,w,h,wt=400):
    s=h
    while s>6:
        f=font(fn,s,wt);b=d.textbbox((0,0),t,font=f)
        if b[2]-b[0]<=w and b[3]-b[1]<=h: return f
        s*=0.94
    return font(fn,6,wt)
def text(im,t,fn,box,fill,stroke=None,sw=0,wt=400,rot=0,shadow=None):
    x0,y0,x1,y1=box;W,H=int(x1-x0),int(y1-y0)
    L=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(L)
    f=fit(d,t,fn,W-2*sw-2,H-2*sw-2,wt);b=d.textbbox((0,0),t,font=f)
    p=((W-(b[2]-b[0]))/2-b[0],(H-(b[3]-b[1]))/2-b[1])
    if shadow: d.text((p[0]+sw*.7+2,p[1]+sw*.9+3),t,font=f,fill=shadow,stroke_width=sw,stroke_fill=shadow)
    d.text(p,t,font=f,fill=fill,stroke_width=sw,stroke_fill=stroke)
    if rot: L=L.rotate(rot,Image.BICUBIC,expand=True)
    im.paste(L,(int((x0+x1)/2-L.width/2),int((y0+y1)/2-L.height/2)),L)
def grad(w,h,a,b,ang=0):
    y,x=np.mgrid[0:h,0:w].astype(np.float32);t=(x/w*math.sin(ang)+y/h*math.cos(ang));t=(t-t.min())/(t.max()-t.min())
    a=np.array(a,np.float32);b=np.array(b,np.float32)
    return Image.fromarray((a+(b-a)*t[...,None]).astype(np.uint8)).convert('RGB')
def burst(im,c,n,col,al=60,r=2000):
    L=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(L)
    for i in range(n):
        a=2*math.pi*i/n;b=a+math.pi/n
        d.polygon([c,(c[0]+r*math.cos(a),c[1]+r*math.sin(a)),(c[0]+r*math.cos(b),c[1]+r*math.sin(b))],fill=col+(al,))
    im.paste(L,(0,0),L)
def star(d,c,r,n,fill,k=.72,rot=0):
    P=[]
    for i in range(2*n):
        a=math.pi*i/n+rot;q=r if i%2==0 else r*k
        P.append((c[0]+q*math.cos(a),c[1]+q*math.sin(a)))
    d.polygon(P,fill=fill)
def motif(im,k,box,seed=0):
    R=random.Random(seed);d=ImageDraw.Draw(im);x0,y0,x1,y1=box;w=x1-x0;h=y1-y0
    if k=='chips':
        for i in range(11):
            cx=R.uniform(x0+.15*w,x1-.15*w);cy=R.uniform(y0+.25*h,y1-.12*h);r=.17*w
            E=Image.new('RGBA',(int(r*2.6),)*2,(0,0,0,0));e=ImageDraw.Draw(E);m=r*.3
            e.ellipse((m,m+r*.35,m+2*r,m+1.55*r),fill=(196,132,32,255));e.ellipse((m+3,m+r*.35,m+2*r-3,m+1.45*r),fill=(243,196,82,255))
            e.ellipse((m+r*.5,m+r*.55,m+1.5*r,m+1.1*r),fill=(250,214,112,255))
            for _ in range(6): q=R.uniform(.5,1.5);z=R.uniform(.5,1.2);e.ellipse((m+r*q,m+r*z,m+r*q+4,m+r*z+4),fill=(176,96,24,255))
            E=E.rotate(R.uniform(0,360),Image.BICUBIC);im.paste(E,(int(cx-E.width/2),int(cy-E.height/2)),E)
    if k=='puffs':
        for i in range(26):
            cx=R.uniform(x0,x1);cy=R.uniform(y0+.2*h,y1);r=.08*w;d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(214,92,10));d.ellipse((cx-r*.8,cy-r*.9,cx+r*.6,cy+r*.5),fill=(255,150,34))
    if k=='tri':
        for i in range(12):
            cx=R.uniform(x0+.1*w,x1-.1*w);cy=R.uniform(y0+.25*h,y1-.1*h);a=R.uniform(0,6);r=.17*w
            P=[(cx+r*math.cos(a+t),cy+r*math.sin(a+t)) for t in(0,2.09,4.18)];d.polygon(P,fill=(236,164,48),outline=(150,82,14))
            for _ in range(5): q=cx+R.uniform(-.4,.4)*r;z=cy+R.uniform(-.4,.4)*r;d.ellipse((q,z,q+4,z+4),fill=(190,50,16))
    if k=='pretzel':
        for i in range(7):
            cx=R.uniform(x0+.15*w,x1-.15*w);cy=R.uniform(y0+.3*h,y1-.15*h);r=.11*w
            for ox in(-.6,.6): d.ellipse((cx+ox*r-r*.8,cy-r,cx+ox*r+r*.8,cy+r*.7),outline=(120,58,16),width=max(3,int(r*.32)))
    if k=='flakes':
        d.ellipse((x0+.05*w,y0+.45*h,x1-.05*w,y1+.15*h),fill=(236,240,250));d.ellipse((x0+.1*w,y0+.5*h,x1-.1*w,y0+.95*h),fill=(255,252,240))
        for i in range(40):
            a=R.uniform(0,6.3);q=R.uniform(0,.36);cx=(x0+x1)/2+w*q*math.cos(a);cy=y0+.7*h+h*.45*q*math.sin(a);r=.045*w
            d.ellipse((cx-r,cy-r*.7,cx+r,cy+r*.7),fill=R.choice([(222,140,40),(240,170,70),(204,60,60),(90,150,220)]))
    if k=='rings':
        for i in range(30):
            cx=R.uniform(x0,x1);cy=R.uniform(y0+.2*h,y1);r=.06*w;d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=R.choice([(240,60,90),(250,190,30),(70,190,90),(120,80,220)]),width=int(r*.7))
    if k=='cookie':
        for i in range(6):
            cx=x0+w*(.2+.3*(i%3));cy=y0+h*(.45+.35*(i//3));r=.17*w;d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(120,70,30));d.ellipse((cx-r*.93,cy-r*.95,cx+r*.9,cy+r*.85),fill=(204,146,78))
            for _ in range(9): a=R.uniform(0,6.3);q=R.uniform(0,.75)*r;d.ellipse((cx+q*math.cos(a)-5,cy+q*math.sin(a)-5,cx+q*math.cos(a)+5,cy+q*math.sin(a)+5),fill=(60,30,14))
    if k=='bean':
        d.rounded_rectangle((x0+.2*w,y0+.3*h,x1-.2*w,y1-.05*h),20,fill=(110,40,16))
        for i in range(26):
            cx=R.uniform(x0+.25*w,x1-.25*w);cy=R.uniform(y0+.35*h,y1-.12*h);d.ellipse((cx-13,cy-8,cx+13,cy+8),fill=(176,82,34),outline=(80,28,10))
    if k=='corn':
        for r_ in range(9):
            for c in range(16): d.rounded_rectangle((x0+w*(.1+c*.05),y0+h*(.3+r_*.07),x0+w*(.1+c*.05)+.043*w,y0+h*(.3+r_*.07)+.06*h),4,fill=(250,206,50),outline=(200,150,20))
    if k=='tomato':
        for i in range(3):
            cx=x0+w*(.25+.25*i);cy=y0+h*(.6+.1*(i%2));r=.18*w;d.ellipse((cx-r,cy-r*.9,cx+r,cy+r*.9),fill=(200,28,20));d.ellipse((cx-r*.6,cy-r*.65,cx-r*.1,cy-r*.3),fill=(240,110,90));star(d,(cx,cy-r*.8),r*.5,5,(50,120,40),.3)
    if k=='soup':
        d.ellipse((x0+.08*w,y0+.4*h,x1-.08*w,y1),fill=(240,236,224));d.ellipse((x0+.15*w,y0+.46*h,x1-.15*w,y1-.12*h),fill=(222,150,50))
        for i in range(18): a=R.uniform(0,6.3);q=R.uniform(0,.27);cx=(x0+x1)/2+w*q*math.cos(a);cy=y0+.68*h+h*.6*q*math.sin(a);d.rectangle((cx-8,cy-6,cx+8,cy+6),fill=R.choice([(240,110,30),(90,150,50),(250,230,170)]))
    if k=='paw':
        cx=(x0+x1)/2;cy=y0+.65*h;r=.18*w;d.ellipse((cx-r,cy-r*.7,cx+r,cy+r*.9),fill=(255,255,255))
        for a in(-1.0,-.35,.35,1.0): d.ellipse((cx+1.35*r*math.sin(a)-r*.36,cy-1.25*r*math.cos(a)-r*.4,cx+1.35*r*math.sin(a)+r*.36,cy-1.25*r*math.cos(a)+r*.36),fill=(255,255,255))
    if k=='smile':
        cx=(x0+x1)/2;cy=y0+.6*h;r=.32*min(w,h*1.2);d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(255,214,40),outline=(20,20,20),width=5)
        for s in(-1,1): d.ellipse((cx+s*r*.38-r*.1,cy-r*.45,cx+s*r*.38+r*.1,cy-r*.05),fill=(10,10,10))
        d.arc((cx-r*.65,cy-r*.6,cx+r*.65,cy+r*.7),10,170,fill=(10,10,10),width=8)
    if k=='wave':
        for j in range(3):
            P=[(x0+w*t/40,y0+h*(.55+.13*j)+h*.06*math.sin(t*.5+j*2)) for t in range(41)];d.line(P,fill=(255,255,255),width=int(.03*h)+2,joint='curve')
def tube(im,k=.55):
    w,h=im.size;x=np.linspace(-1,1,w);g=(1-k*np.abs(x)**3)[None,:,None];return Image.fromarray((np.asarray(im)*g).astype(np.uint8))
def bag(n,sub,a,b,fn,mo,tc=(255,255,255),sc=(20,20,20),seed=0):
    w,h=320,420;im=grad(w,h,a,b);burst(im,(w/2,h*.36),16,(255,255,255),38);motif(im,mo,(20,h*.45,w-20,h-30),seed);d=ImageDraw.Draw(im)
    text(im,n,fn,(12,44,w-12,190),tc,sc,7,rot=6,shadow=(0,0,0,120));d.rounded_rectangle((46,196,w-46,228),14,fill=sc);text(im,sub,'barlow-condensed',(54,199,w-54,225),(255,255,255) if sum(sc)<560 else tc,wt=400)
    text(im,'NET WT 9 3/4 OZ (276g)','archivo-narrow',(w*.5,h-34,w-12,h-18),(255,255,255))
    A=np.asarray(im).astype(np.float32);y,x=np.mgrid[0:h,0:w]
    R=np.random.RandomState(seed+3);wr=np.zeros((h,w));
    for i in range(7): t=R.uniform(-1,1);wr+=np.sin(x*R.uniform(.01,.05)+y*R.uniform(-.05,.05)+R.uniform(0,6))*.028
    A*=(1+wr)[...,None]
    for yy in(0,h-14):
        A[yy:yy+14]=A[yy:yy+14]*(.75+.25*((np.arange(w)//4)%2))[None,:,None]
    return Image.fromarray(A.clip(0,255).astype(np.uint8))
def boxl(n,sub,a,b,fn,mo,tc=(255,255,255),sc=(20,20,20),seed=0,sz=(300,420)):
    w,h=sz;im=grad(w,h,a,b,.4);burst(im,(w/2,h*.7),20,(255,255,255),30);motif(im,mo,(14,h*.4,w-14,h-16),seed);d=ImageDraw.Draw(im)
    text(im,n,fn,(10,16,w-10,h*.33),tc,sc,max(3,int(h*.014)),shadow=(0,0,0,110));text(im,sub,'barlow-condensed',(20,h*.335,w-20,h*.335+h*.065),tc,sc,1)
    star(d,(w*.84,h*.88),w*.11,12,(255,230,40));text(im,'NEW!','passion-one',(w*.75,h*.84,w*.93,h*.92),(200,20,20),rot=12);return im
def wrap(n,sub,a,b,fn,mo=None,tc=(255,255,255),sc=(20,20,20),sz=(512,256),seed=0):
    w,h=sz;im=grad(w,h,a,b)
    for k in range(2):
        o=k*w//2;c=im.crop((o,0,o+w//2,h));
        if mo: motif(c,mo,(10,h*.42,w//2-10,h-4),seed)
        text(c,n,fn,(12,h*.1,w//2-12,h*.55 if mo else h*.68),tc,sc,4,rot=0 if mo else 8)
        text(c,sub,'barlow-condensed',(26,h*(.56 if mo else .74),w//2-26,h*(.66 if mo else .86)),tc,sc,1);im.paste(c,(o,0))
    d=ImageDraw.Draw(im);d.rectangle((0,0,w,h*.04),fill=tc);d.rectangle((0,h*.96,w,h),fill=tc);return im
W3=(255,255,255);K=(18,18,18)
P={}
def add(k,im): P[k]=im
add('bag0',bag("Crispo's",'CLASSIC POTATO CHIPS',(250,206,30),(214,130,10),'lobster','chips',(190,20,20),W3,1))
add('bag1',bag('RANCHERO','TORTILLA CHIPS - NACHO',(200,24,20),(110,6,10),'bangers','tri',(255,220,40),K,2))
add('bag2',bag('PUFFEEZ','CHEESE FLAVORED PUFFS',(255,120,10),(200,50,0),'chango','puffs',W3,(90,20,0),3))
add('bag3',bag('Twist & Salt','OLD FASHIONED PRETZELS',(24,60,140),(8,22,70),'pacifico','pretzel',(250,230,190),(10,20,60),4))
add('bag4',bag('SOUR CRK','SOUR CREAM & ONION',(40,150,70),(6,74,40),'luckiest-guy','chips',W3,(0,50,20),5))
add('bag5',bag('KETTLE KING','DARK RUSSET CHIPS',(60,30,20),(20,10,8),'rye','chips',(240,200,120),K,6))
add('bag6',bag('INFERNO','XXTRA HOT TORTILLA',(20,10,14),(120,10,10),'bungee','tri',(255,70,20),(255,210,60),7))
add('bag7',bag('Good Dog!','BEEF FLAVOR DOG FOOD',(200,30,40),(120,10,24),'chango','paw',W3,(80,0,10),8))
add('box0',boxl('HONEY HOOPS','SWEETENED OAT CEREAL',(255,196,40),(230,120,10),'chango','rings',(150,50,0),W3,1))
add('box1',boxl('FROST BITES','SUGAR FROSTED FLAKES',(40,130,220),(10,50,140),'luckiest-guy','flakes',W3,(0,30,100),2))
add('box2',boxl('Grammy Pearl','BUTTER COOKIES',(180,30,60),(110,10,36),'lobster','cookie',(255,236,200),(90,0,20),3))
add('box3',boxl('CHOCO GHOSTS','CHOCOLATEY CEREAL',(80,40,110),(36,14,60),'creepster','rings',(255,240,255),K,4))
add('box4',boxl('SALTEENS','SODA CRACKERS',(236,236,226),(180,196,210),'racing-sans-one','cookie',(20,50,140),W3,5))
add('box5',boxl('QUICK MAC','MACARONI & CHEESE',(20,60,170),(6,24,90),'righteous','corn',(255,210,40),K,6))
add('box6',boxl('SUDZ','LAUNDRY POWDER',(255,110,20),(230,40,60),'bungee','wave',W3,(20,40,140),7))
add('box7',boxl('SMILE BAR','KEEP SMILING - 24 CT',(250,240,220),(240,200,120),'passion-one','smile',(200,20,20),W3,8,(420,260)))
add('box8',boxl('CHEWZ','BUBBLE GUM 36 CT',(240,60,150),(180,10,100),'shrikhand','rings',W3,(100,0,50),9,(420,260)))
add('box9',boxl('NUTTY MILE','PEANUT & CARAMEL',(110,56,20),(60,26,8),'alfa-slab-one','cookie',(255,220,90),K,10,(420,260)))
add('can0',tube(wrap('ZAP COLA','ORIGINAL',(196,14,24),(130,0,10),'racing-sans-one'),0)); 
add('can1',wrap('FIZZWELL','LEMON LIME',(20,150,70),(0,90,50),'righteous',None,W3,(0,60,30)))
add('can2',wrap('VOLTAGE','ENERGY DRINK',(16,16,20),(40,44,56),'bungee',None,(140,255,40),K))
add('can3',wrap('OLD MULE','PREMIUM LAGER BEER',(238,230,210),(200,180,140),'rye',None,(140,24,20),W3))
add('can4',wrap('Orange Jo','ORANGE SODA',(255,130,10),(230,80,0),'pacifico',None,W3,(140,40,0)))
add('can5',wrap('BLUE RIDGE','LIGHT BEER',(30,70,160),(150,180,220),'alfa-slab-one',None,W3,(10,30,90)))
add('can6',wrap('BAKED BEANS','IN TOMATO SAUCE',(40,90,60),(16,50,34),'alfa-slab-one','bean',(255,226,120),K,seed=2))
add('can7',wrap('SWEET CORN','WHOLE KERNEL',(40,130,60),(10,80,30),'chango','corn',W3,(0,60,10),seed=3))
add('can8',wrap('CREEKSIDE','CHICKEN NOODLE SOUP',(236,230,220),(236,230,220),'lobster','soup',(190,20,20),W3,seed=4))
add('can9',wrap('TOMATOES','CRUSHED - PEELED',(230,220,200),(230,220,200),'rye','tomato',(20,80,40),W3,seed=5))
add('lab0',wrap('ZAP COLA','20 FL OZ',(196,14,24),(150,0,10),'racing-sans-one',sz=(512,150)))
add('lab1',wrap('FIZZWELL','LEMON LIME',(20,150,70),(0,90,50),'righteous',None,W3,(0,60,30),(512,150)))
add('lab2',wrap('GLACIER','SPRING WATER',(200,226,246),(90,150,210),'anton',None,(10,40,110),W3,(512,150)))
add('lab3',wrap('Orange Jo','ORANGE SODA',(255,140,20),(230,80,0),'pacifico',None,W3,(140,40,0),(512,150)))
add('lab4',wrap('GRIT-ADE','THIRST KILLER',(20,30,90),(10,14,50),'bungee',None,(255,230,40),K,(512,150)))
add('lab5',wrap('Root Cellar','ROOT BEER',(90,46,20),(50,22,8),'rye',None,(255,226,170),K,(512,150)))
add('lab6',wrap('OLD MULE','PREMIUM LAGER',(236,226,200),(210,190,150),'rye',None,(140,24,20),W3,(512,150)))
# leite com DESAPARECIDO
def milk(face):
    w,h=260,400;im=Image.new('RGB',(w,h),(238,240,242));d=ImageDraw.Draw(im)
    if face==0:
        d.rectangle((0,0,w,h*.2),fill=(30,80,170));text(im,"MOO'S",'chango',(16,h*.24,w-16,h*.48),(30,80,170),W3,3);text(im,'WHOLE MILK','anton',(30,h*.5,w-30,h*.6),(200,20,30));motif(im,'wave',(0,h*.55,w,h),0);d.rectangle((0,h*.86,w,h),fill=(30,80,170));text(im,'HALF GALLON','barlow-condensed',(50,h*.88,w-50,h*.95),W3)
    else:
        text(im,'MISSING','anton',(24,20,w-24,86),(180,20,20));d.rectangle((62,96,w-62,250),fill=(120,120,120));d.ellipse((98,112,162,196),fill=(46,46,46));d.pieslice((74,186,186,320),180,360,fill=(46,46,46));d.rectangle((62,251,w-62,330),fill=(238,240,242))
        for i,t in enumerate(['HAVE YOU SEEN HIM?','LAST SEEN: NIGHT SHIFT','HOLLOW CREEK, RT. 9']): text(im,t,'special-elite',(20,262+i*36,w-20,288+i*36),(30,30,30))
    return im
add('milk0',milk(0));add('milk1',milk(1))
cig=[('Kingsley','rye',(236,232,224),(160,20,24)),('DUSTY TRAIL','alfa-slab-one',(196,150,90),(60,30,10)),('NORTHERN','anton',(20,110,70),(240,240,240)),('Belmont Row','lobster',(24,40,100),(230,210,140)),('ASHLAND','bebas-neue',(180,20,30),(255,255,255)),('MIDNITE','righteous',(18,18,24),(200,200,210))]
for i,(n,f,c,t) in enumerate(cig):
    im=Image.new('RGB',(130,200),c);d=ImageDraw.Draw(im);d.rectangle((0,0,130,52),fill=t);d.line((0,58,130,58),fill=t,width=3);text(im,n,f,(8,76,122,126),t);d.polygon([(65,140),(85,160),(65,180),(45,160)],fill=t);add(f'cig{i}',im)
mags=[('TRUCKER','anton',(200,30,20),['BIG RIGS OF 88','LOST ON RT. 9']),('STAR WEEK','shrikhand',(230,60,140),['WHO WORE IT?','THE BREAKUP']),('HUNT & CREEK','rye',(60,80,30),['WHAT LEAVES','THESE TRACKS?']),('PUZZLES','bungee',(30,90,200),['150 CROSSWORDS','LARGE PRINT']),('WEIRD USA','creepster',(20,20,30),['THE CLERK WHO','NEVER CLOCKED OUT']),('HOME COOK','lobster',(220,130,30),['37 PIES','EASY SUPPERS'])]
for i,(n,f,c,l) in enumerate(mags):
    im=grad(230,300,[min(255,int(x*1.25)) for x in c],[int(x*.4) for x in c]);d=ImageDraw.Draw(im);R=random.Random(i);d.ellipse((60,100,170,210),fill=tuple(int(x*.7) for x in c));d.pieslice((20,190,210,400),180,360,fill=tuple(int(x*.55) for x in c))
    text(im,n,f,(8,8,222,72),W3,K,3)
    for j,t in enumerate(l): text(im,t,'oswald',(10,214+j*36,190,244+j*36),(255,230,90),K,2)
    add(f'mag{i}',im)
im=Image.new('RGB',(300,230),(210,204,190));d=ImageDraw.Draw(im);text(im,'Hollow Creek Gazette','rye',(8,6,292,40),(20,20,20));d.line((8,44,292,44),fill=(20,20,20),width=2);text(im,'THIRD CLERK VANISHES','anton',(8,48,292,88),(20,20,20));d.rectangle((10,96,140,190),fill=(90,88,82));d.rectangle((30,130,120,170),fill=(50,48,44));d.rectangle((40,120,48,170),fill=(150,146,136))
for c in(150,224):
    for y in range(98,224,7): d.line((c,y,c+random.Random(y+c).randint(48,66),y),fill=(80,76,70),width=2)
add('news',im)
im=boxl('BREAD-Y','SOFT WHITE BREAD',(250,250,250),(230,60,60),'chango','smile',(30,80,190),W3,3,(360,200));add('bread',im)
im=boxl('MOTOR-X','10W-40 MOTOR OIL',(20,20,24),(60,60,70),'racing-sans-one','wave',(255,200,20),(160,10,10),3,(260,320));add('oil',im)
im=boxl('NITE SHIFT','GROUND COFFEE',(60,20,16),(24,8,8),'monoton','bean',(255,210,120),K,3,(260,320));add('coffee',im)
im=boxl('TIDY','PAPER TOWELS',(230,240,250),(130,180,230),'pacifico','wave',(20,70,170),W3,3,(300,300));add('towel',im)
im=Image.new('RGB',(32,32),(255,255,255));add('plain',im)
def pack(P,W,pad=6):
    it=sorted(P.items(),key=lambda k:-k[1].height);x=y=pad;rh=0;R={}
    for k,im in it:
        if x+im.width+pad>W: x=pad;y+=rh+pad*2;rh=0
        R[k]=(x,y,im.width,im.height);x+=im.width+pad*2;rh=max(rh,im.height)
    H=y+rh+pad;return R,H
if __name__=='__main__':
    R,H=pack(P,4096);H2=2048;print(H,len(P));assert H<=H2
    A=Image.new('RGB',(4096,H2),(90,90,90))
    for k,(x,y,w,h) in R.items():
        big=P[k].resize((w+12,h+12));A.paste(big,(x-6,y-6));A.paste(P[k],(x,y))
    A.save('prod.png');json.dump({'size':[4096,H2],'r':R},open('prod.json','w'));A.resize((2048,1024)).save('prod_s.png')

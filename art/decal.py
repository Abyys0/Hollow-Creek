import numpy as np,json,random,math
from PIL import Image,ImageDraw,ImageFilter
from prod import pack,font
D={}
def noise(w,h,s,seed):
    R=np.random.RandomState(seed);n=np.zeros((h,w),np.float32);a=1;t=0
    while s>=2:
        g=(R.rand(max(2,h//s+2),max(2,w//s+2))*255).astype(np.uint8);n+=a*np.asarray(Image.fromarray(g).resize((w,h),Image.BICUBIC),np.float32)/255;t+=a;a*=.55;s//=2
    return n/t
def mk(rgb,a): 
    h,w=a.shape;A=np.zeros((h,w,4),np.uint8);A[...,:3]=rgb;A[...,3]=(a.clip(0,1)*255).astype(np.uint8);return Image.fromarray(A)
def blob(w,h,rgb,seed,op=.6,soft=.25,ring=.0):
    y,x=np.mgrid[0:h,0:w];r=np.hypot((x-w/2)/(w/2),(y-h/2)/(h/2));n=noise(w,h,w//3,seed);d=.78-r+(n-.5)*.9;a=np.clip(d/soft,0,1)
    if ring: a=a*(1-ring)+ring*np.exp(-((d-.05)/.05)**2)*1.2
    e=np.clip((1-r)*6,0,1);return mk(rgb,a*op*e*(.6+.6*noise(w,h,24,seed+9)))
D['stain0']=blob(512,512,(38,26,14),1,.55,.4,.35);D['stain1']=blob(512,384,(28,20,10),2,.6,.5,.3);D['oil']=blob(512,512,(6,6,8),3,.85,.3);D['damp']=blob(512,384,(60,52,20),5,.5,.5,.4);D['mold']=blob(384,384,(14,22,12),6,.7,.6)
def drips(seed,w=384,h=512,rgb=(34,22,12),op=.7):
    R=random.Random(seed);a=np.zeros((h,w),np.float32);x=np.arange(w)
    for i in range(26):
        cx=R.uniform(20,w-20);L=R.uniform(.2,.95)*h;s=R.uniform(2,9)
        for yy in range(int(L)): 
            c=cx+math.sin(yy*.02+i)*3;a[yy]+=np.exp(-((x-c)/s)**2)*(1-yy/L)**.7*R.uniform(.25,.5)
    a*=np.clip(np.minimum(x,w-x)/40,0,1)[None];return mk(rgb,np.clip(a,0,1)*op*(.5+noise(w,h,32,seed)))
D['drip0']=drips(1);D['drip1']=drips(5,512,384,(46,30,14))
def hand(rgb,seed,op,smear=0,long=1.0):
    im=Image.new('L',(384,512),0);d=ImageDraw.Draw(im);d.ellipse((112,250,272,430),fill=235)
    for bx,by,a,L,w in[(128,300,-.32,150*long,34),(162,268,-.1,180*long,34),(202,262,.06,186*long,34),(238,276,.24,160*long,32),(266,366,.95,118,38)]:
        for t in np.linspace(0,1,40): r=w/2*(1.05-.25*t);x=bx+math.sin(a)*L*t;y=by-math.cos(a)*L*t;d.ellipse((x-r,y-r,x+r,y+r),fill=235)
    im=im.filter(ImageFilter.GaussianBlur(5));a=np.asarray(im,np.float32)/255
    if smear:
        s=a.copy()
        for k in range(1,smear): s[k:]=np.maximum(s[k:],a[:-k]*(1-k/smear)*.7)
        a=s
    return mk(rgb,a*op*np.clip(noise(384,512,40,seed)*1.9-.3,0,1.2))
D['hand0']=hand((214,226,232),2,.55,90,1.25);D['hand1']=hand((26,16,10),4,.8,150,1.35)
# rosto quase invisivel numa mancha de umidade
def face():
    w,h=384,512;n=noise(w,h,90,12);y,x=np.mgrid[0:h,0:w];r=np.hypot((x-192)/150,(y-250)/210);a=np.clip((.95-r+(n-.5)*.7)/.35,0,1)*.42
    for cx,cy,sx,sy,k in[(138,215,30,24,.55),(246,215,30,24,.55),(192,350,36,58,.5),(192,280,12,34,.12)]: a+=k*np.exp(-((x-cx)/sx)**2-((y-cy)/sy)**2)
    return mk((36,28,14),a*(.5+.7*noise(w,h,30,3)))
D['face']=face()
def tire(seed):
    w,h=1024,160;y,x=np.mgrid[0:h,0:w];a=np.zeros((h,w))
    for c in(44,116): a+=np.exp(-((y-c-8*np.sin(x*.004+seed))/15)**4)*(.55+.45*(((x+((y//10)%2)*9)//11)%2))
    return mk((6,6,7),a*.7*np.clip(np.minimum(x,w-x)/220,0,1)*(noise(w,h,60,seed)*1.4))
D['tire']=tire(1)
def cracks():
    im=Image.new('L',(512,512),0);d=ImageDraw.Draw(im);R=random.Random(9)
    def go(x,y,a,L,w):
        while L>0 and 0<x<512 and 0<y<512:
            nx=x+math.cos(a)*9;ny=y+math.sin(a)*9;d.line((x,y,nx,ny),fill=230,width=max(1,int(w)));x,y=nx,ny;a+=R.uniform(-.45,.45);L-=9
            if R.random()<.09 and w>1: go(x,y,a+R.choice([-1,1])*R.uniform(.5,1.2),L*.6,w*.6)
    for k in range(5): go(256,256,k*1.25+R.uniform(-.3,.3),300,4)
    return mk((8,8,8),np.asarray(im.filter(ImageFilter.GaussianBlur(.8)),np.float32)/255*.85)
D['crack']=cracks()
def paint(kind):
    w,h=(1024,64) if kind=='line' else (512,768);im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im)
    if kind=='line': d.rectangle((6,8,w-7,h-9),fill=255)
    else: d.polygon([(256,20),(470,300),(330,300),(330,748),(182,748),(182,300),(42,300)],fill=255)
    a=np.asarray(im,np.float32)/255;return mk((206,200,182),a*.75*np.clip((noise(w,h,48,7)-.36)*7,0,1))
D['line']=paint('line');D['arrow']=paint('arrow')
im=Image.new('L',(512,192),0);d=ImageDraw.Draw(im);R=random.Random(5)
for i in range(47):
    g,k=divmod(i,5);x=24+(g%6)*80+k*12;y=14+(g//6)*88
    d.line((x,y,x+R.uniform(-3,3),y+66),fill=220,width=3) if k<4 else d.line((x-58,y+58,x+4,y+6),fill=220,width=3)
D['scratch']=mk((222,220,210),np.asarray(im,np.float32)/255*.8)
D['dust']=mk((150,140,120),noise(512,512,64,20)**2*.8*np.clip(1.2-np.hypot(*(np.mgrid[0:512,0:512]-256))/256,0,1))
im=Image.new('L',(768,256),0);d=ImageDraw.Draw(im);d.text((40,40),'NÃO OLHE',font=font('rock-salt',84),fill=230);im=im.filter(ImageFilter.GaussianBlur(2.2));D['fogtxt']=mk((20,26,30),np.asarray(im,np.float32)/255*.55)
R_,H=pack(D,2048,8);print(H);HH=2560
A=np.zeros((HH,2048,4),np.uint8)
for k,(x,y,w,h) in R_.items(): A[y:y+h,x:x+w]=np.asarray(D[k])
Image.fromarray(A).save('decal.png');json.dump({'size':[2048,HH],'r':R_},open('decal.json','w'))
b=Image.new('RGBA',(2048,HH),(130,130,126,255));b.alpha_composite(Image.fromarray(A));b.convert('RGB').resize((1024,HH//2)).save('decal_s.png')
# forro: 2x2 placas 61x122 + estrutura T; 1 tile = 2.44 x 2.44 m
w=1024;n=noise(w,w,256,1);A=np.full((w,w,3),(206,203,190),np.float32);R=np.random.RandomState(1)
sp=(R.rand(w,w)>.985).astype(np.float32);sp=np.asarray(Image.fromarray((sp*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)),np.float32)/255
A*=(1-.9*np.clip(sp*2,0,1)*.45)[...,None];A*=(.93+.1*noise(w,w,16,2))[...,None]
for i in range(4):
    for j in range(2): A[j*512:(j+1)*512,i*256:(i+1)*256]*=R.uniform(.9,1.02)
st=np.clip((noise(w,w,300,8)-.56)*7,0,1);A=A*(1-.38*st[...,None])+np.array([96,66,30])*.38*st[...,None]
H=np.zeros((w,w),np.float32)
for i in range(5): c=min(i*256,w);A[:,max(0,c-5):c+5]=(222,220,212);H[:,max(0,c-5):c+5]=1
for j in range(3): c=min(j*512,w);A[max(0,c-5):c+5]=(222,220,212);H[max(0,c-5):c+5]=1
Image.fromarray(A.clip(0,255).astype(np.uint8)).save('ceiling.png')

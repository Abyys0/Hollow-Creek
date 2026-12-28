# texturas do protagonista
import pickle,numpy as np,cv2,glob,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from uvr import uvr
A='/home/claude/npc/mh/';g=lambda p:sorted(glob.glob(A+p))[0];O=pickle.load(open('out/m0.pkl','rb'))['O'];R=np.random.default_rng(11)
ld=lambda p:np.asarray(Image.open(p).convert('RGB')).astype(np.float32)/255
sv=lambda n,a:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save('out/%s.png'%n)
def nz(h,w,s,k=4):
    o=np.zeros((h,w),np.float32);a=1
    for i in range(k): m=max(2,int(s*2**i));o+=a*cv2.resize(R.random((max(2,m*h//w),m)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);a*=.5
    o-=o.min();return o/o.max()
def dil(a,m,n=16):
    a=a.copy();m=m.astype(np.uint8);k=np.ones((3,3),np.uint8)
    for _ in range(n): d=cv2.dilate(a,k);m2=cv2.dilate(m,k);nv=(m2>0)&(m==0);a[nv]=d[nv];m=m2
    return a
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def normal(h,k):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*k;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*k;n=np.stack([-gx,gy,np.ones_like(h)],-1);return n/np.linalg.norm(n,axis=-1,keepdims=True)*.5+.5
def pele():
    N=2048;c=O['cab'];m=O['mao'];U=np.r_[c['U'],m['U']];F=np.r_[c['F'],m['F']+len(c['U'])];V=np.r_[c['V'],m['V']];No=np.r_[c['N'],m['N']];P,M=uvr(U,F,np.hstack([V,No]),N,N);p=P[...,:3];x=np.abs(p[...,0]);y=p[...,1];z=p[...,2]
    s=ld(g('skins/middleage_caucasian_male/*diffuse.png'));cab=M&(z>1.36)&(x<.13)
    # tom: base jovem, menos amarelo; bochecha/nariz/orelha rosados, testa e queixo mais neutros
    lo=cv2.GaussianBlur(s,(0,0),24);hi=s-lo;med=np.array([.80,.605,.495],np.float32);lo2=lo*.55+med*.45*(lo.mean(-1,keepdims=True)/med.mean());s=lo2+hi*1.0
    d=lambda cx,cy,cz,r:np.exp(-(((x-cx)**2+(y-cy)**2+(z-cz)**2)/r**2))
    rs=.55*d(.040,-.140,1.605,.022)+.7*d(.0,-.175,1.600,.013)+.8*d(.085,-.045,1.615,.026)+.25*d(.03,-.15,1.60,.03)
    s*=1-rs[...,None]*np.array([.03,.17,.15]);olh=d(.030,-.148,1.622,.011)+.6*d(.018,-.150,1.622,.009);s*=1-np.clip(olh,0,1)[...,None]*np.array([.11,.16,.10])
    # sardas discretas, pintas, manchinhas
    n=nz(N,N,260,2);sar=ss(.70,.80,n)*(d(.035,-.15,1.61,.035)+.35);s*=1-(sar*.10*cab)[...,None]*np.array([.7,1,1.2])
    for q in((.041,-.148,1.585),(-.055,-.115,1.60),(.012,-.158,1.69),(.03,-.10,1.53)):
        e=np.exp(-((p[...,0]-q[0])**2+(y-q[1])**2+(z-q[2])**2)/.0011**2);s=s*(1-.6*e[...,None])+np.array([.24,.13,.09])*.6*e[...,None]
    s*=(.93+.14*nz(N,N,60,4))[...,None];s*=(.96+.08*nz(N,N,700,2))[...,None]
    # barba por fazer: sombra fria + pelinhos
    jaw=ss(1.622,1.588,z+np.clip((.055-x)/.055,0,1)*.018)*ss(-.040,-.058,y)*ss(1.505,1.535,z+np.clip(x-.03,0,1)*.3)
    big=np.exp(-((z-1.579)/.0065)**2)*ss(.031,.024,x)*ss(-.14,-.15,y);bo=np.exp(-((x/.0245)**4+((z-1.5665)/.0085)**2*1.0))*ss(-.145,-.152,y);b=np.clip(np.maximum(jaw,big)*(1-np.clip(bo*1.5,0,1)),0,1)*cab;b=cv2.GaussianBlur(b.astype(np.float32),(0,0),4);np.save('out/barba.npy',b.astype(np.float16))
    s=s*(1-.17*b[...,None])+np.array([.40,.37,.36])*.17*b[...,None]
    im=np.zeros((N,N),np.uint8);ys,xs=np.nonzero(b>.05);k=R.integers(0,len(ys),26000)
    for i in k:
        Y,X=ys[i],xs[i]
        if R.random()>b[Y,X]*.95: continue
        a=R.normal(0,.6);l=R.uniform(.8,2.6);cv2.line(im,(int(X*16),int(Y*16)),(int((X+l*np.cos(a))*16),int((Y+l*np.sin(a))*16)),int(R.integers(70,210)),1,cv2.LINE_AA,4)
    f=im[...,None].astype(np.float32)/255*.42;s=s*(1-f)+np.array([.17,.12,.09])*f
    # couro cabeludo e sobrancelha: sombra de raiz
    import cabelo as K
    sc=K.couro(p)*M;sc=cv2.GaussianBlur(sc.astype(np.float32),(0,0),3);s=s*(1-.80*sc[...,None])+np.array([.115,.080,.058])*(.7+.6*nz(N,N,500,2)[...,None])*.80*sc[...,None]
    br=K.sobr(p)*cab;br=cv2.GaussianBlur(br.astype(np.float32),(0,0),2.2);s=s*(1-.42*br[...,None])+np.array([.17,.115,.085])*.42*br[...,None]
    # maos: juntas rosadas, unhas
    mao=M&(np.abs(p[...,0])>.44);s=np.where(mao[...,None],s*(1-.10*nz(N,N,40,3)[...,None]*np.array([.2,1,1.])),s)
    s=dil((np.clip(s,0,1)*255).astype(np.uint8),M,14).astype(np.float32)/255;sv('h_pele',s)
    # poros (ladrilho)
    n=512;h=np.zeros((n,n),np.float32)
    for i in range(5200):
        X,Y=R.integers(0,n,2);r=R.uniform(.9,1.9);d_=R.uniform(.35,1)
        for dx in range(-4,5):
            for dy in range(-4,5): h[(Y+dy)%n,(X+dx)%n]-=d_*np.exp(-(dx*dx+dy*dy)/(r*r))
    t=np.tile(nz(n,n,64,3),(1,1));h+=t*.6;sv('h_poros',normal(np.roll(h,3,0),1.5))
def camisa():
    c=O['camisa'];U=c['U'].copy();lo=np.array([.010,.590]);sz=np.array([.920,.396]);u=(U-lo)/sz;W,H=1792,832;P,M=uvr(u,c['F'],np.hstack([c['C'],c['V']]),W,H);cu,ba,go=P[...,0]*.05,P[...,1]*.05,P[...,2]*.05;p=P[...,3:]
    vin=np.array([98,23,31],np.float32)/255;cre=np.array([222,208,176],np.float32)/255;n=nz(H,W,10,5);a=np.ones((H,W,3),np.float32)*vin*(.86+.28*n)[...,None]
    a=a*(1-.10*ss(1.0,.9,p[...,2])[...,None]);desb=ss(.55,.9,nz(H,W,5,4));a=a*(1-.10*desb[...,None])+np.array([.62,.36,.36])*.10*desb[...,None]
    # punho em ribana com friso creme
    rib=.90+.10*np.sin(cu/.0016*np.pi*2);a*=np.where(cu<.022,rib,1)[...,None]*np.where(np.abs(cu-.0225)<.0007,.55,1)[...,None];f=(ss(.0085,.0092,cu)*ss(.0132,.0125,cu))[...,None];a=a*(1-f)+cre*(.92+.1*n)[...,None]*f
    # bainha: costura dupla
    for q in(.017,.0205): l=np.exp(-((ba-q)/.0005)**2);pt=(np.sin(p[...,0]/.0034*np.pi*2)*np.cos(p[...,1]/.0034*np.pi)>-.35);a*=(1-.45*l*pt)[...,None]
    a*=np.where(ba<.0022,.75,1)[...,None]
    a*=(1-.35*np.exp(-(go/.006)**2))[...,None]
    # uso: mancha de cafe leve perto da barriga, suor/poeira
    a*=(1-.10*ss(.62,.9,nz(H,W,18,4)))[...,None]
    sv('h_camisa',dil((np.clip(a,0,1)*255).astype(np.uint8),M,20).astype(np.float32)/255);np.save('out/uvcam.npy',np.r_[lo,sz])
    # malha pique (ladrilho 2x2 celulas por 16px) -> normal
    n_=256;Y,X=np.mgrid[0:n_,0:n_]*(16*2*np.pi/n_);h=np.cos(X)*np.cos(Y)*.5+.28*np.cos(2*X)+.10*np.cos(2*Y);h+=cv2.resize(R.random((64,64)).astype(np.float32),(n_,n_))*.3;sv('h_pique',normal(np.tile(h.astype(np.float32),(1,1)),2.2))
def jeans():
    c=O['jeans'];u0=np.array([.008,.010]);sz=np.array([.756,.556]);W,H=1360,1000;s=ld(g('clothes/male_casualsuit06/*diffuse.png'));nm=ld(g('clothes/male_casualsuit06/*normal.png'));ao=np.asarray(Image.open(g('clothes/male_casualsuit06/*ao.png')).convert('L').resize((2048,2048))).astype(np.float32)/255
    cr=lambda a:cv2.resize(a[int((1-u0[1]-sz[1])*2048):int((1-u0[1])*2048),int(u0[0]*2048):int((u0[0]+sz[0])*2048)],(W,H),interpolation=cv2.INTER_AREA);s,nm,ao=cr(s),cr(nm),cr(ao);P,M=uvr((c['U']-u0)/sz,c['F'],c['V'],W,H);z=P[...,2]
    lum=s.mean(-1,keepdims=True);s=lum+(s-lum)*.80;s=s**1.18*np.array([.70,.74,.80]);tr=((np.arange(W)[None]+np.arange(H)[:,None]*1)%4<2)*.05+.975;s*=tr[...,None]
    n=nz(H,W,12,5);suj=ss(.42,.09,z)*ss(.30,.75,n);s=s*(1-.45*suj[...,None])+np.array([.17,.145,.115])*.45*suj[...,None];s*=(.45+.55*ao)[...,None]*(.88+.24*n)[...,None]
    sv('h_jeans',dil((np.clip(s,0,1)*255).astype(np.uint8),M,20).astype(np.float32)/255);sv('h_jeansn',nm);np.save('out/uvjea.npy',np.r_[u0,sz])
def tenis():
    N=1024;c=O['tenis'];P,M=uvr(c['U'],c['F'],np.hstack([c['V'],c['N']]),N,N);x=np.abs(P[...,0])-.1975;y=P[...,1];z=P[...,2];nzv=P[...,5];t=(.0526-y)/.2766;hs=.0125+.004*np.clip((t-.85)/.15,0,1)+.004*np.clip((.12-t)/.12,0,1)
    n=nz(N,N,14,5);sx=np.where(P[...,0]>0,1,-1);lona=np.array([.105,.105,.112],np.float32)*(.78+.45*n)[...,None];tr=.98+.04*((np.sin(y/.0011*np.pi)*np.sin((x+z)/.0011*np.pi))>0);lona*=tr[...,None]
    def linha(d,w): return np.exp(-(d/w)**2)
    pont=lambda s_:(np.sin(s_/.0028*2*np.pi)>-.3)
    # costuras: biqueira, laterais, calcanhar
    arco=t-(.735-((x/.045)**2)*.10);cost=linha(arco*.2766,.0006)*pont(x)+linha((arco*.2766)-.0032,.0006)*pont(x);cost=np.maximum(cost,linha(np.abs(x)-(.0262+.008*np.clip(.72-t,0,.3)),.0006)*pont(y)*(t<.72)*(t>.44)*(nzv>.1));cost=np.maximum(cost,linha(t*.2766-.030,.0006)*pont(z)*(z<.075));a=lona*(1-.0*cost[...,None])+np.array([.52,.50,.44])*(cost*.75)[...,None]
    a*=np.where((t>.735)&(z>hs),1.10,1.)[...,None];lingua=(np.abs(x)<.0215)&(t>.42)&(t<.70)&(nzv>.2);a=np.where(lingua[...,None],a*.72,a)
    a*=(1-.55*linha(np.abs(x)-.0222,.0016)*(t>.43)*(t<.70)*(nzv>.1))[...,None]
    gasto=ss(.55,.85,nz(N,N,40,4))*ss(.80,.95,t)*.45;a=a*(1-gasto[...,None])+np.array([.27,.26,.25])*gasto[...,None]
    # sola de borracha creme com friso
    so=ss(hs+.0008,hs-.0004,z);suj=nz(N,N,22,5);bor=np.array([.74,.70,.60],np.float32)*(.62+.45*suj)[...,None];bor*=(1-.45*linha(z-(hs-.0040),.0007))[...,None];bor*=(1-.55*ss(.004,-.012,z)*.8)[...,None];bor=bor*(1-.35*ss(.5,.9,suj)[...,None])+np.array([.24,.20,.16])*.35*ss(.5,.9,suj)[...,None];a=a*(1-so[...,None])+bor*so[...,None];a*=(1-.55*linha(z-hs,.0011))[...,None]
    b=(nzv<-.6);a=np.where(b[...,None],np.array([.20,.17,.14])*(.6+.8*suj)[...,None],a);meia=(z>.085)&(t<.52);a=np.where(((z>.088)&(t<.46))[...,None],np.array([.30,.30,.31])*(.8+.3*n)[...,None],a)
    sv('h_tenis',dil((np.clip(a,0,1)**.92*255).astype(np.uint8),M,14).astype(np.float32)/255)
def acess():
    N=1024;k=2;im=Image.new('RGBA',(N*k,N*k),(0,0,0,0));d=ImageDraw.Draw(im);FB=[f for f in os.popen('fc-list : file').read().replace(':','').split('\n') if f.strip()];ff=lambda key:next((f.strip() for f in FB if all(q in f for q in key)),None)
    SB=ff(('Serif','Bold')) or ff(('Bold',));SS=ff(('LiberationSans','Bold')) or ff(('Sans','Bold')) or SB;fn=lambda f,z:ImageFont.truetype(f,int(z*k));bx=lambda u,v,w,h:[int(u*N*k),int((1-v-h)*N*k),int((u+w)*N*k),int((1-v)*N*k)]
    # cracha
    x0,y0,x1,y1=bx(.02,.02,.60,.219);d.rectangle((x0,y0,x1,y1),fill=(232,228,216,255));hb=int((y1-y0)*.36);d.rectangle((x0,y0,x1,y0+hb),fill=(116,24,30,255));w=x1-x0;c=(x0+x1)//2
    d.text((c,y0+hb*.52),'HOLLOW CREEK 24H',font=fn(SB,48),fill=(240,226,190,255),anchor='mm');d.text((x0+22*k,y0+hb+(y1-y0-hb)*.5),'CLERK',font=fn(SS,34),fill=(60,54,50,255),anchor='lm')
    rx=np.random.default_rng(3);d.rounded_rectangle((x0+175*k,y0+hb+20*k,x1-24*k,y1-20*k),6*k,fill=(206,198,178,255))   # onde ficava o nome: etiqueta arrancada
    for i in range(420):
        a=x0+175*k+rx.random()*(w-205*k);b=y0+hb+22*k+rx.random()*(y1-y0-hb-46*k);t=int(rx.integers(150,226));l=rx.uniform(4,34)*k;an=rx.normal(.12,.25);d.line((a,b,min(a+l*np.cos(an),x1-26*k),b+l*np.sin(an)*.6),fill=(t,t-8,t-26,255),width=int(rx.integers(1,4)))
    for a in range(5): d.line((x0+(190+a*3)*k,y0+hb+(26+a*18)*k,x1-(40+a*9)*k,y0+hb+(40+a*15)*k),fill=(120,112,98,255),width=2)
    d.rectangle(bx(.96,.96,.04,.04),fill=(214,210,198,255))
    # bordado do peito
    x0,y0,x1,y1=bx(.02,.52,.60,.30);cx,cy=(x0+x1)//2,(y0+y1)//2;cr=(228,212,172,255);d.ellipse((x0+8*k,y0+8*k,x1-8*k,y1-8*k),fill=(58,14,18,255),outline=cr,width=9*k);d.arc((x0+26*k,y0+26*k,x1-26*k,y1-26*k),0,360,fill=(196,150,70,255),width=4*k)
    d.text((cx,cy-54*k),'HOLLOW CREEK',font=fn(SB,46),fill=cr,anchor='mm');d.text((cx,cy+26*k),'24H',font=fn(SB,104),fill=(214,164,76,255),anchor='mm');d.text((cx,cy+100*k),'GAS  &  GROCERY',font=fn(SS,26),fill=cr,anchor='mm')
    # visor do relogio
    x0,y0,x1,y1=bx(.02,.27,.30,.24);d.rectangle((x0,y0,x1,y1),fill=(24,26,28,255));d.rounded_rectangle((x0+14*k,y0+44*k,x1-14*k,y1-34*k),8*k,fill=(142,152,120,255));d.text(((x0+x1)//2,y0+24*k),'QUARTZ  WR',font=fn(SS,21),fill=(190,192,190,255),anchor='mm')
    seg={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','7':'abc','5':'afgcd','A':'abcefg','M':''};
    def dig(ch,x,y,w_,h_,t):
        S=dict(a=(0,0,1,0),b=(1,0,1,.5),c=(1,.5,1,1),d=(0,1,1,1),e=(0,.5,0,1),f=(0,0,0,.5),g=(0,.5,1,.5))
        for q in seg[ch]: a=S[q];d.line((x+a[0]*w_,y+a[1]*h_,x+a[2]*w_,y+a[3]*h_),fill=(28,32,24,255),width=int(t))
    X=x0+44*k;Y=y0+92*k
    for ch in('3','0','7'):
        dig(ch,X,Y,46*k,92*k,11*k);X+=70*k
        if ch=='3' and X<x0+130*k: d.rectangle((X-6*k,Y+24*k,X+4*k,Y+34*k),fill=(28,32,24,255));d.rectangle((X-6*k,Y+58*k,X+4*k,Y+68*k),fill=(28,32,24,255));X+=20*k
    d.text((x0+40*k,y0+66*k),'AM',font=fn(SS,22),fill=(28,32,24,255),anchor='mm');d.text((x1-34*k,y0+66*k),'TH 24',font=fn(SS,20),fill=(28,32,24,255),anchor='rm');d.text(((x0+x1)//2,y1-17*k),'LIGHT     MODE',font=fn(SS,16),fill=(170,170,168,255),anchor='mm')
    im=im.resize((N,N),Image.LANCZOS);a=np.asarray(im).astype(np.float32)/255
    # trama do bordado
    y0,x0=int((1-.52-.30)*N),int(.02*N);h,w=int(.30*N),int(.60*N);tr=(.80+.30*((np.arange(w)[None]*.55+np.arange(h)[:,None]*.9)%4<2))*(.94+.1*R.random((h,w)));a[y0:y0+h,x0:x0+w,:3]*=tr[...,None]
    # faixa da gola
    x0,x1=int(.70*N)-6,int(.98*N)+6;t=(np.arange(x0,x1)/N-.70)/.28*.05;vin=np.array([90,19,27],np.float32)/255;cre=np.array([224,210,178],np.float32)/255;f=ss(.0046,.0052,t)*ss(.0092,.0086,t);col=vin*(1-f[:,None])+cre*f[:,None];col=np.repeat(col[None],N,0);rib=.92+.10*np.sin(np.arange(N)/N*330*2*np.pi)[:,None];n=nz(N,x1-x0,8,5);col*=(rib*(.90+.2*n))[...,None];cost=np.exp(-((t-.0022)/.0004)**2);col*=(1-.35*cost)[None,:,None];a[:,x0:x1,:3]=col;a[:,x0:x1,3]=1
    Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8),'RGBA').save('out/h_acess.png')
def olho():
    a=np.asarray(Image.open(g('eyes/materials/brown_eye.png')).convert('RGBA')).astype(np.float32)/255;b=np.asarray(Image.open(g('eyes/materials/brownlight_eye.png')).convert('RGBA')).astype(np.float32)/255;c=a*.52+b*.48;l=c[...,:3].mean(-1,keepdims=True);q=l+(c[...,:3]-l)*.62;br=ss(.45,.7,l);q=q*(1-br)+q*br*np.array([.97,.93,.90]);c[...,:3]=np.clip(q*np.array([1.02,.98,.90]),0,1);Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8),'RGBA').resize((512,512),Image.LANCZOS).save('out/h_olho.png')
if __name__=='__main__':
    import sys
    for n in(sys.argv[1:] or('pele','camisa','jeans','tenis','acess','olho')): globals()[n]();print(n)

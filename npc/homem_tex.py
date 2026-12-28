import numpy as np,cv2,glob
from PIL import Image,ImageDraw,ImageFont,ImageFilter
A='mh/';g=lambda p:glob.glob(A+p)[0];R=np.random.default_rng(4)
def nz(n,s,k=4):
    o=np.zeros((n,n),np.float32);a=1
    for i in range(k): m=max(2,int(s*2**i));o+=a*cv2.resize(R.random((m,m)).astype(np.float32),(n,n),interpolation=cv2.INTER_CUBIC);a*=.5
    return (o-o.min())/(o.max()-o.min())
# mascaras de barba e cabelo (uv 2048)
C=1057
def poly(P):
    im=Image.new('L',(2048,2048));d=ImageDraw.Draw(im);d.polygon([(x,C+v) for v,x in P],fill=255);d.polygon([(x,C-v) for v,x in P],fill=255);return np.asarray(im).astype(np.float32)/255
barba=np.maximum(poly([(0,1816),(18,1812),(42,1816),(62,1832),(72,1850),(100,1846),(150,1822),(192,1776),(212,1722),(218,1690),(243,1690),(248,1745),(252,1800),(246,1850),(205,1915),(125,1966),(0,1982)]),0)
yy,xx=np.mgrid[0:2048,0:2048];boca=((xx-1861)/23)**2+((yy-C)/47)**2<1;barba[boca]=0
barba=cv2.GaussianBlur(barba,(0,0),5)*(.62+.5*nz(2048,40));barba=np.clip(barba,0,1);barba[boca]=0
cabelo=poly([(196,1500),(206,1610),(216,1690),(240,1708),(256,1700),(262,1672),(330,1662),(352,1700),(368,1760),(420,1770),(440,1500)]);cabelo=cv2.GaussianBlur(cabelo,(0,0),5)
np.save('out/masc.npy',np.stack([barba,cabelo],-1).astype(np.float32))
s=np.asarray(Image.open(g('skins/old_caucasian_male/*diffuse.png')).convert('RGB')).astype(np.float32)/255
def bl(cx,cv_,rx,ry): return np.exp(-(((xx-cx)/rx)**2+((yy-cv_)/ry)**2))
verm=bl(1785,C,26,30)*.9+bl(1775,C-105,45,42)*.6+bl(1775,C+105,45,42)*.6+bl(1725,765,40,30)*.6+bl(1725,1349,40,30)*.6
s*=1-.22*verm[...,None]*np.array([.05,.34,.36]);olh=bl(1735,C-72,22,34)+bl(1735,C+72,22,34);s*=1-.26*olh[...,None]*np.array([.65,.85,.70])
det=nz(2048,90,3)[...,None];s*=.86+.20*det;lum=s.mean(-1,keepdims=True);s=lum+(s-lum)*.78
hi=s-cv2.GaussianBlur(s,(0,0),6);s=np.clip(s+hi*.45,0,1);s*=np.array([.93,.90,.87])
fio=(R.random((2048,2048))<.42).astype(np.float32);fio=cv2.GaussianBlur(fio,(0,0),.7)[...,None]
_b=.62*barba[...,None]*(.45+.7*fio);s=s*(1-_b)+np.array([.36,.33,.305])*_b;s=s*(1-.90*cabelo[...,None])+np.array([.15,.135,.12])*(.6+.7*fio)*.90*cabelo[...,None]
# maos sujas de graxa
ma=np.clip(nz(2048,60)*2-1.15,0,1)*.6*((yy>1640)&(xx>740)&(xx<1580));s*=1-.45*ma[...,None]
Image.fromarray((np.clip(s,0,1)*255).astype(np.uint8)).save('out/pele.png')
# bone: tecido -> lona escura desbotada, frente clara com emblema proprio
a=np.asarray(Image.open(g('clothes/toigo_maga_hat/*.jpg')).convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(np.float32)/255
L=a[...,0].copy();L[a.min(-1)>.35]=np.nan;L=np.where(np.isnan(L),.60,L);t=L/.60
t[int(.875*1024):int(.955*1024),int(.38*1024):int(.62*1024)]=t[int(.795*1024):int(.795*1024)+int(.955*1024)-int(.875*1024),int(.38*1024):int(.62*1024)]
c=np.ones((1024,1024,3),np.float32)*np.array([.115,.150,.135]);Y,X=np.mgrid[0:1024,0:1024]/1024.
ang=np.arctan2(X-.5,Y-.60);fr=(np.abs(ang)<.50)&(Y>.6);c[fr]=np.array([.60,.555,.455]);vis=(Y<.52);c[vis]=np.array([.095,.125,.112])
mesh=(np.sin(X*1024*.9)*np.sin(Y*1024*.9)>.15);c[(~fr)&(~vis)]*=np.where(mesh,.55,1.15)[(~fr)&(~vis)][:,None]
c*=t[...,None]**.8;c*=(.72+.4*nz(1024,6)[...,None]);su=np.exp(-((np.hypot(X-.5,(Y-.6))-.40)/.03)**2)*(Y>.6);c*=1-.45*su[...,None]
im=Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8));k=4;p=Image.new('RGBA',(230*k,150*k));d=ImageDraw.Draw(p)
fn=lambda z:ImageFont.truetype(FT,z*k)
import subprocess,os
FT=[f for f in subprocess.run("fc-list :bold file | cut -d: -f1",shell=True,capture_output=True,text=True).stdout.split('\n') if 'erif' in f and 'old' in f][0]
d.ellipse((2*k,2*k,228*k,148*k),fill=(96,30,22,255));d.ellipse((8*k,8*k,222*k,142*k),outline=(214,190,130,255),width=3*k);tx=lambda y,s_,z:d.text((115*k,y*k),s_,font=fn(z),fill=(226,206,152,255),anchor='mm');tx(44,'HOLLOW CREEK',20);tx(77,'GRAIN',36);tx(110,'& FEED CO.',18)
p=p.resize((230,150),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.4));q=np.asarray(p).astype(np.float32)/255;x0,y0=512-115,int(.905*1024)-75;B=np.asarray(im).astype(np.float32)/255;tr=(.8+.4*(np.sin(np.arange(150)[:,None]*1.9+np.arange(230)*.6)>0)*.5)[...,None];al=q[...,3:]*.96;B[y0:y0+150,x0:x0+230]=B[y0:y0+150,x0:x0+230]*(1-al)+q[...,:3]*tr*al*.9
Image.fromarray((np.clip(B,0,1)*255).astype(np.uint8)).save('out/bone.png')
# roupa: mais usada
r=np.asarray(Image.open(g('clothes/male_casualsuit05/*diffuse.png')).convert('RGB')).astype(np.float32)/255;ao=np.asarray(Image.open(g('clothes/male_casualsuit05/*ao.png')).convert('L')).astype(np.float32)/255;n=nz(2048,14,5)[...,None]
blue=np.clip((r[...,2]-r[...,0])*5,0,1)[...,None];gr=np.clip(1-np.abs(r.max(-1)-r.min(-1))*9,0,1)[...,None]*(1-blue)
r=r*(1-blue)+blue*(r*np.array([.60,.62,.66]));r=r*(1-gr*.75)+gr*.75*(r.mean(-1,keepdims=True)*np.array([1.30,1.02,.70]))
r*=(.62+.5*n);r*=(.45+.55*ao[...,None]);Image.fromarray((np.clip(r,0,1)*255).astype(np.uint8)).save('out/roupa.png')
b=np.asarray(Image.open('mh/clothes/toigo_ankle_boots_male/BootsAnkleM.png').convert('RGB').resize((1024,1024))).astype(np.float32)/255;b*=np.array([1.05,.92,.80])*(.34+.36*nz(1024,10,5)[...,None]);Image.fromarray((np.clip(b,0,1)*255).astype(np.uint8)).save('out/bota.png')
# fios para barba/cabelo em camadas: r altura, g tom
N=512;h=np.zeros((N,N,3),np.float32)
for i in range(15000):
    x,y=R.integers(0,N,2);v=.35+.65*R.random();to=R.random()
    for dx,dy,w in((0,0,1),(1,0,.8),(0,1,.8),(1,1,.65)):
        X_,Y_=(x+dx)%N,(y+dy)%N
        if v*w>h[Y_,X_,0]: h[Y_,X_]=(v*w,to,0)
Image.fromarray((h*255).astype(np.uint8)).save('out/fios.png')

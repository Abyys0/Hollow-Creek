# utilidades de audio offline (48 kHz)
import numpy as np,soundfile as sf,subprocess,os,scipy.signal as ss
SR=48000;R=np.random.default_rng(1994)
def t(d): return np.arange(int(d*SR))/SR
def ld(p,sr=SR,mono=True):
    x,s=sf.read(p,always_2d=True);x=x.astype(np.float64)
    if mono: x=x.mean(1)
    if s!=sr: x=ss.resample_poly(x,sr,s,axis=0)
    return x
def bp(x,lo,hi,o=2): s=ss.butter(o,[lo,hi],'bandpass',fs=SR,output='sos');return ss.sosfilt(s,x,axis=0)
def lp(x,f,o=2): return ss.sosfilt(ss.butter(o,f,'lowpass',fs=SR,output='sos'),x,axis=0)
def hp(x,f,o=2): return ss.sosfilt(ss.butter(o,f,'highpass',fs=SR,output='sos'),x,axis=0)
def peq(x,f,g,q=1.):
    A=10**(g/40);w=2*np.pi*f/SR;a=np.sin(w)/(2*q);b=[1+a*A,-2*np.cos(w),1-a*A];c=[1+a/A,-2*np.cos(w),1-a/A];return ss.lfilter(b,c,x,axis=0)
def shelf(x,f,g,hi=True):
    A=10**(g/40);w=2*np.pi*f/SR;a=np.sin(w)/2*np.sqrt(2);c=np.cos(w);s=1 if hi else -1
    b=[A*((A+1)+s*(A-1)*c+2*np.sqrt(A)*a),-2*s*A*((A-1)+s*(A+1)*c),A*((A+1)+s*(A-1)*c-2*np.sqrt(A)*a)];d=[(A+1)-s*(A-1)*c+2*np.sqrt(A)*a,2*s*((A-1)-s*(A+1)*c),(A+1)-s*(A-1)*c-2*np.sqrt(A)*a]
    return ss.lfilter(b,d,x,axis=0)
def res(x,f,q,g=1.):
    """ressonador passa-banda com ganho 0 dB no pico"""
    w=2*np.pi*f/SR;al=np.sin(w)/(2*q);b=np.array([al,0,-al]);a=np.array([1+al,-2*np.cos(w),1-al]);return g*ss.lfilter(b/a[0],a/a[0],x,axis=0)
def wn(n): return R.standard_normal(n)
def pink(n):
    f=np.fft.rfft(wn(n));k=np.arange(len(f));k[0]=1;return np.fft.irfft(f/np.sqrt(k),n)*30
def brown(n): x=np.cumsum(wn(n));return hp(x,8,1)/300
def env_ar(n,a,r):
    e=np.ones(n);na=max(1,int(a*SR));e[:na]=np.linspace(0,1,na);nr=int(r*SR);
    if nr: e[-nr:]*=np.linspace(1,0,nr)**2
    return e
def suave(n,taxa,lo=0,hi=1,ordem=3):
    """envelope aleatorio suave (ruido lento)"""
    k=max(4,int(n/SR*taxa)+4);v=R.random(k);x=np.interp(np.linspace(0,k-1,n),np.arange(k),v)
    for _ in range(ordem): x=lp(np.r_[x[::-1],x,x[::-1]],taxa*1.5,1)[n:2*n]
    x=(x-x.min())/(np.ptp(x)+1e-9);return lo+(hi-lo)*x
def loop(x,xf=2.):
    """emenda sem estalo: cruza o fim no inicio (potencia constante)"""
    n=int(xf*SR);a=x[:-n].copy();e=x[-n:];k=np.linspace(0,np.pi/2,n);k=k.reshape(-1,*[1]*(x.ndim-1));a[:n]=a[:n]*np.sin(k)+e*np.cos(k);return a
def rms(x): return np.sqrt(np.mean(x**2)+1e-20)
def lufs(x):
    """loudness K ponderada (aprox. bs1770, sem gating)"""
    y=x if x.ndim>1 else x[:,None];y=shelf(y,1500,4,True);y=hp(y,38,2);return -0.691+10*np.log10(np.mean(np.sum(y**2,1)/ (1 if x.ndim==1 else 1))+1e-20)
def norm(x,alvo=-23.):
    return x*10**((alvo-lufs(x))/20)
def pico(x,p=-1.): m=np.abs(x).max();return x*min(1,10**(p/20)/m) if m>0 else x
def sat(x,k=1.): return np.tanh(x*k)/np.tanh(k)
def salva(n,x,kbps=None,mono=None,alvo=None,pk=-1.):
    if alvo is not None: x=norm(x,alvo)
    x=pico(x,pk);os.makedirs('wav',exist_ok=True);w='wav/%s.wav'%n;sf.write(w,x.astype(np.float32),SR,subtype='FLOAT')
    ch=1 if x.ndim==1 else x.shape[1];kb=kbps or (64 if ch==1 else 112)
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-c:a','libopus','-b:a','%dk'%kb,'-vbr','on','-application','audio','-frame_duration','20','out/%s.ogg'%n],check=True);return x
def conv(x,ir): return ss.fftconvolve(x,ir,axes=0)[:len(x)] if x.ndim==ir.ndim else ss.fftconvolve(x[:,None] if x.ndim==1 else x,ir if ir.ndim==2 else ir[:,None],axes=0)[:len(x)]
def estereo(m,larg=.6,atraso=.012):
    """mono -> estereo largo (decorrelacao)"""
    d=int(atraso*SR);a=m;b=np.r_[np.zeros(d),m[:-d]];b=ss.lfilter([.6,0,0,1],[1,0,0,.6],b);return np.stack([a*(1-larg*.3)+b*larg*.3,b*(1-larg*.3)+a*larg*.3],1)
def mix(*xs):
    n=max(len(x) for x in xs);ch=max(1 if x.ndim==1 else x.shape[1] for x in xs);o=np.zeros((n,ch)) if ch>1 else np.zeros(n)
    for x in xs:
        if ch>1 and x.ndim==1: x=np.stack([x,x],1)
        o[:len(x)]+=x
    return o
def coloca(o,x,i):
    i=int(i)
    if i>=len(o): return
    e=min(len(o),i+len(x));o[i:e]+=x[:e-i]
def cut(x,d,f=.1):
    n=int(d*SR);x=np.r_[x,np.zeros(max(0,n-len(x)))][:n];nf=int(f*SR);x[-nf:]*=np.linspace(1,0,nf)**2;return x

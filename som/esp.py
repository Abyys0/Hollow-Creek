# folha de espectrogramas para conferir os sons
import sys,numpy as np,soundfile as sf,scipy.signal as ss
from PIL import Image,ImageDraw
def img(p,W=900,H=150,seg=None):
    x,s=sf.read(p,always_2d=True);x=x.mean(1)
    if seg: x=x[int(seg[0]*s):int(seg[1]*s)]
    f,t,S=ss.spectrogram(x,s,nperseg=1024,noverlap=768);S=10*np.log10(S+1e-14);fl=np.geomspace(30,s/2,H);rows=np.array([np.interp(fl,f,S[:,i]) for i in range(S.shape[1])]).T[::-1]
    v=np.clip((rows+110)/80,0,1);a=(np.stack([v**.6,v**1.6,v**3.5*.6+v*.3],-1)*255).astype(np.uint8);im=Image.fromarray(a).resize((W,H));
    env=np.abs(x);k=max(1,len(env)//W);env=env[:k*W].reshape(W,-1).max(1);d=ImageDraw.Draw(im)
    for i in range(W): d.line((i,H-1,i,H-1-int(min(1,env[i])*40)),fill=(90,255,90))
    d.text((4,2),'%s  %.1fs  pico %.2f  rms %.1f dB'%(p.split('/')[-1],len(x)/s,np.abs(x).max(),20*np.log10(np.sqrt(np.mean(x**2))+1e-9)),fill=(255,255,255));return im
if __name__=='__main__':
  L=sys.argv[1:];ims=[img(p) for p in L];S=Image.new('RGB',(900,150*len(ims)))
  for i,m in enumerate(ims): S.paste(m,(0,150*i))
  S.save('/home/claude/pv.jpg',quality=88)

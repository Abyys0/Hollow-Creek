# troca so o protagonista dentro do dados.bin ja pronto
import struct,json,io,sys,numpy as np
from PIL import Image
raw=open('dados.bin','rb').read();n=struct.unpack('<I',raw[:4])[0];H=json.loads(raw[4:4+n]);B=raw[4+n:]
dele=[k for k in H['blobs'] if k.startswith(('n:j','t:h_','s:','x:','e1:','e2:','e3:','n:rq_')) or k in('n:rot','n:canais')]
for k in dele: del H['blobs'][k]
for k in [k for k in H['tex'] if k.startswith('h_')]: del H['tex'][k]
BL=[];off=0;nb={}
def put(k,b):
    global off;b=bytes(b);pad=(-len(b))%4;nb[k]=(off,len(b));BL.append(b+b'\0'*pad);off+=len(b)+pad
for k,(o,l) in H['blobs'].items(): put(k,B[o:o+l])
a=off
def webp(im,q): o=io.BytesIO();im.save(o,'WEBP',quality=q,method=5);return o.getvalue()
def T(k,im,q=84,s=1,r=1,lm=0): put('t:'+k,webp(im,q));H['tex'][k]=dict(s=s,r=r,lm=lm)
sys.path.insert(0,'/home/claude/heroi');from pacote import pacote_heroi
H['heroi']=pacote_heroi(put,T);b0=off
# animacao do cliente (so os canais; malhas iguais)
import gzip;A=np.load('/home/claude/npc/out/anim.npz');Q=(A['R']*32767).round().astype('<i2');put('n:rot',gzip.compress(Q.tobytes(),7))
ch=np.stack([*A['P'].T,*A['TR'].T,*A['TQ'].T,A['porta'],A['tampa'],A['vol'],A['ester'],A['dist'],A['V'],A['AC'],A['marcha'],A['chave'],*A['NP'].T,*A['NQ'].T,A['h'],A['BX'],A['BY']],1).astype('<f4');put('n:canais',gzip.compress(ch.tobytes(),7))
H['npc']['anim']=dict(n=len(Q),nb=Q.shape[1],nc=ch.shape[1],fps=30,TS=float(A['TS']),TP=float(A['TP']),passos=np.round(A['passos'],3).tolist())
# objetos novos feitos em codigo (macanetas, balde/esfregao, evaporador)
X=np.load('/home/claude/extras/out/extras.npz');XJ=json.load(open('/home/claude/extras/out/extras.json'));H['extras']=dict(m=[],fans=XJ['fans'],cortina=XJ['cortina'])
i8=lambda a:(np.clip(a,-1,1)*127).round().astype(np.int8);u8=lambda a:(np.clip(a,0,1)*255).round().astype(np.uint8);alg=lambda b:b+b'\0'*((-len(b))%4)
for xi,kk in enumerate(sorted({k.rsplit('|',1)[0] for k in X.files})):
    if kk in('int|agua','int|espuma','int|bolha','int|fio'): continue  # balde e esfregao agora sao objetos da etapa 2
    V=X[kk+'|V'];Nn=X[kk+'|N'];Cc=X[kk+'|C'];Aa=X[kk+'|A'];Ff=X[kk+'|F'];lo=V.min(0);sz=np.maximum(np.ptp(V,axis=0),1e-6);q=((V-lo)/sz*65535).round().astype('<u2')
    bb=alg(q.tobytes())+alg(np.hstack([i8(Nn),i8(Aa[:,None])]).tobytes())+alg(np.hstack([u8(Cc**(1/2.2)),np.zeros((len(V),1),np.uint8)]).tobytes())+alg(Ff.astype('<u4').tobytes())
    put('x:%d'%xi,gzip.compress(bb,7));g_,m_=kk.split('|');H['extras']['m'].append(dict(b='x:%d'%xi,nv=len(V),ni=int(Ff.size),lo=lo.tolist(),sz=sz.tolist(),g=g_,m=m_))
X=np.load('/home/claude/extras/out/etapa1.npz');H['etapa1']=json.load(open('/home/claude/extras/out/etapa1.json'));H['etapa1']['m']=[]
for xi,kk in enumerate(sorted({k.rsplit('|',1)[0] for k in X.files})):
    V=X[kk+'|V'];Nn=X[kk+'|N'];Cc=X[kk+'|C'];Aa=X[kk+'|A'];Ff=X[kk+'|F'];lo=V.min(0);sz=np.maximum(np.ptp(V,axis=0),1e-6);q=((V-lo)/sz*65535).round().astype('<u2')
    bb=alg(q.tobytes())+alg(np.hstack([i8(Nn),i8(Aa[:,None])]).tobytes())+alg(np.hstack([u8(Cc**(1/2.2)),np.zeros((len(V),1),np.uint8)]).tobytes())+alg(Ff.astype('<u4').tobytes())
    put('e1:%d'%xi,gzip.compress(bb,7));g_,m_=kk.split('|');H['etapa1']['m'].append(dict(b='e1:%d'%xi,nv=len(V),ni=int(Ff.size),lo=lo.tolist(),sz=sz.tolist(),g=g_,m=m_))
X=np.load('/home/claude/extras/out/etapa2.npz');H['etapa2']=json.load(open('/home/claude/extras/out/etapa2.json'));H['etapa2']['m']=[]
for xi,kk in enumerate(sorted({k.rsplit('|',1)[0] for k in X.files})):
    V=X[kk+'|V'];Nn=X[kk+'|N'];Cc=X[kk+'|C'];Aa=X[kk+'|A'];Ff=X[kk+'|F'];lo=V.min(0);sz=np.maximum(np.ptp(V,axis=0),1e-6);q=((V-lo)/sz*65535).round().astype('<u2')
    bb=alg(q.tobytes())+alg(np.hstack([i8(Nn),i8(Aa[:,None])]).tobytes())+alg(np.hstack([u8(Cc**(1/2.2)),np.zeros((len(V),1),np.uint8)]).tobytes())+alg(Ff.astype('<u4').tobytes())
    put('e2:%d'%xi,gzip.compress(bb,7));g_,m_=kk.split('|');H['etapa2']['m'].append(dict(b='e2:%d'%xi,nv=len(V),ni=int(Ff.size),lo=lo.tolist(),sz=sz.tolist(),g=g_,m=m_))
X=np.load('/home/claude/extras/out/etapa3.npz');H['etapa3']=json.load(open('/home/claude/extras/out/etapa3.json'));H['etapa3']['m']=[]
for xi,kk in enumerate(sorted({k.rsplit('|',1)[0] for k in X.files})):
    V=X[kk+'|V'];Nn=X[kk+'|N'];Cc=X[kk+'|C'];Aa=X[kk+'|A'];Ff=X[kk+'|F'];lo=V.min(0);sz=np.maximum(np.ptp(V,axis=0),1e-6);q=((V-lo)/sz*65535).round().astype('<u2')
    bb=alg(q.tobytes())+alg(np.hstack([i8(Nn),i8(Aa[:,None])]).tobytes())+alg(np.hstack([u8(Cc**(1/2.2)),np.zeros((len(V),1),np.uint8)]).tobytes())+alg(Ff.astype('<u4').tobytes())
    put('e3:%d'%xi,gzip.compress(bb,7));g_,m_=kk.split('|');H['etapa3']['m'].append(dict(b='e3:%d'%xi,nv=len(V),ni=int(Ff.size),lo=lo.tolist(),sz=sz.tolist(),g=g_,m=m_))
# ciclos do Ray andando dentro da loja (parado e andando), no esqueleto do cliente
C=np.load('/home/claude/npc/out/ciclos_ray.npz');H['npc']['cic']={}
for n in('parado','anda'): Q=C[n+'_Q'];put('n:rq_'+n,gzip.compress((Q*32767).round().astype('<i2').tobytes(),7));H['npc']['cic'][n]=dict(n=len(Q),p=np.round(C[n+'_P'],4).tolist())
H['inst']['nomes']=json.load(open('/home/claude/assets/geo.json'))['tpl']
print('extras',len(H['extras']['m']),'etapa1',len(H['etapa1']['m']),'etapa2',len(H['etapa2']['m']))
import glob,os
for f in sorted(glob.glob('/home/claude/som/out/*.ogg')): put('s:'+os.path.basename(f)[:-4],open(f,'rb').read())
print('som MB',(off-b0)/1e6)
H['blobs']=nb;h=json.dumps(H).encode();h+=b' '*((-len(h))%4);D=struct.pack('<I',len(h))+h+b''.join(BL);open('dados.bin','wb').write(D);print('dados MB',len(D)/1e6,'heroi MB',(off-a)/1e6)

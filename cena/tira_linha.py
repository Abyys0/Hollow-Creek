# tira o friso vertical da parede da camara fria que passava na frente da porta do quadro (x=-11, y=20)
import struct,json,gzip,numpy as np
raw=open('dados.bin','rb').read();n=struct.unpack('<I',raw[:4])[0];H=json.loads(raw[4:4+n]);B=raw[4+n:]
al=lambda k:(k+3)&~3
tot=0;novo={}
for mi,e in enumerate(H['mesh']):
    k='m:%d'%mi;o,l=H['blobs'][k];b=gzip.decompress(B[o:o+l]);nv=e['nv'];ni=e['ni']
    P=np.frombuffer(b[:nv*12],'<f4').reshape(-1,3);ip=len(b)-al(ni*4);I=np.frombuffer(b[ip:ip+ni*4],'<u4').reshape(-1,3)
    c=P[I].mean(1);q=(not e['z'].startswith('dyn'))&(np.ptp(P[I][:,:,0],1)<.05)&(c[:,0]>-11.03)&(c[:,0]<-10.97)&(c[:,2]>-20.03)&(c[:,2]<-19.97)&(c[:,1]>-.5)&(c[:,1]<3.5)
    if q.any():
        I2=I[~q];print(k,e['m'],e['z'],'tri tirados',int(q.sum()),'bbox',P[I[q]].reshape(-1,3).min(0).round(3),P[I[q]].reshape(-1,3).max(0).round(3));tot+=q.sum()
        b2=b[:ip]+I2.astype('<u4').tobytes();b2+=b'\0'*((-len(b2))%4);novo[k]=gzip.compress(b2,7);e['ni']=int(I2.size)
print('total',tot)
if tot:
    BL=[];off=0;nb={}
    for k,(o,l) in H['blobs'].items():
        d=novo.get(k,B[o:o+l]);pad=(-len(d))%4;nb[k]=(off,len(d));BL.append(d+b'\0'*pad);off+=len(d)+pad
    H['blobs']=nb;h=json.dumps(H).encode();h+=b' '*((-len(h))%4);open('dados.bin','wb').write(struct.pack('<I',len(h))+h+b''.join(BL))

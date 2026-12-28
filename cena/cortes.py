# tira do pacote o que foi refeito em codigo (extras): alca quadrada das portas, agua/fios do balde, evaporador velho, cortina fixa
import struct,json,gzip,numpy as np
raw=open('dados.bin','rb').read();n=struct.unpack('<I',raw[:4])[0];H=json.loads(raw[4:4+n]);B=raw[4+n:]
C=json.load(open('/home/claude/extras/out/extras.json'))['cortes'];al=lambda k:(k+3)&~3;novo={};tot={}
for mi,e in enumerate(H['mesh']):
    k='m:%d'%mi;o,l=H['blobs'][k];b=gzip.decompress(B[o:o+l]);nv=e['nv'];ni=e['ni']
    P=np.frombuffer(b[:nv*12],'<f4').reshape(-1,3);Pb=np.stack([P[:,0],-P[:,2],P[:,1]],1);ip=len(b)-al(ni*4);I=np.frombuffer(b[ip:ip+ni*4],'<u4').reshape(-1,3)
    T=Pb[I];c=T.mean(1);q=np.zeros(len(I),bool)
    if e['z'].startswith('dyn:') and e['m']=='metal':
        for h in C['handles']:
            if e['z']!='dyn:'+h['n']: continue
            D=h['D'];R=np.array([[np.cos(-D),-np.sin(-D),0],[np.sin(-D),np.cos(-D),0],[0,0,1]]);L=(T-np.array(h['o']))@R.T;w=h['w']
            inb=(L[:,:,0]>w-.142)&(L[:,:,0]<w-.048)&(L[:,:,2]>.965)&(L[:,:,2]<1.035)&(np.abs(L[:,:,1])>.0212)&(np.abs(L[:,:,1])<.0765)
            q|=inb.all(1)&(np.abs(L[:,:,1]).max(1)>.03)
    elif not e['z'].startswith('dyn:'):
        for bx in C['boxes']:
            if bx['m']!='*' and bx['m']!=e['m']: continue
            a=np.array(bx['box'][:3]);z=np.array(bx['box'][3:]);q|=((c>a)&(c<z)).all(1)
    if q.any():
        I2=I[~q];tot[k+' '+e['m']+' '+e['z']]=int(q.sum());b2=b[:ip]+I2.astype('<u4').tobytes();b2+=b'\0'*((-len(b2))%4);novo[k]=gzip.compress(b2,7);e['ni']=int(I2.size)
print(tot)
if novo:
    BL=[];off=0;nb={}
    for k,(o,l) in H['blobs'].items():
        d=novo.get(k,B[o:o+l]);pad=(-len(d))%4;nb[k]=(off,len(d));BL.append(d+b'\0'*pad);off+=len(d)+pad
    H['blobs']=nb;h=json.dumps(H).encode();h+=b' '*((-len(h))%4);open('dados.bin','wb').write(struct.pack('<I',len(h))+h+b''.join(BL))

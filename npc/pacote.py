# junta picape, motorista, pecas e animacao ao pacote do jogo
import numpy as np,gzip,glob,cv2,json
from PIL import Image
P='/home/claude/npc/'
al=lambda b:b+b'\0'*((-len(b))%4)
i8=lambda a:(np.clip(a,-1,1)*127).round().astype(np.int8);u8=lambda a:(np.clip(a,0,1)*255).round().astype(np.uint8)
def malha(put,nome,V,N,A,C,U,F,extra=()):
    lo=V.min(0);sz=np.maximum(np.ptp(V,axis=0),1e-6);q=((V-lo)/sz*65535).round().astype('<u2')
    b=al(q.tobytes())+al(np.hstack([i8(N),i8(A[:,None])]).tobytes())+al(np.hstack([u8(np.clip(C,0,1)**(1/2.2)),np.zeros((len(V),1),np.uint8)]).tobytes())
    if U is not None: b+=al(U.astype('<f4').tobytes())
    for e in extra: b+=al(e.tobytes())
    b+=al(F.astype('<u4').tobytes());put('n:'+nome,gzip.compress(b,7));return dict(b='n:'+nome,nv=len(V),ni=int(F.size),lo=lo.tolist(),sz=sz.tolist(),uv=U is not None)
def dil(im,m,n=24):
    a=np.asarray(im).copy();k=np.ones((3,3),np.uint8);m=m.astype(np.uint8)
    for _ in range(n):
        d=cv2.dilate(a,k);m2=cv2.dilate(m,k);nv=(m2>0)&(m==0);a[nv]=d[nv];m=m2
    return Image.fromarray(a)
def pacote(put,T):
    H=dict(carro=[],homem=[],pecas=[]);D=np.load(P+'out/carro_ao.npz');j=0;ks=sorted({k.rsplit('|',1)[0] for k in D.files})
    for k in ks:
        g,m=k.split('|');V=D[k+'|V'];F=D[k+'|I'];tx=m in('carro','painelE');h=malha(put,'c%d'%j,V[:,:3],V[:,3:6],V[:,11],V[:,8:11],V[:,6:8] if tx else None,F);h.update(g=g,m=m);H['carro'].append(h);j+=1
    D=np.load(P+'out/pecas.npz')
    for k in sorted({k.rsplit('|',1)[0] for k in D.files}):
        g,m=k.split('|');V=D[k+'|V'];h=malha(put,'p%d'%j,V[:,:3],V[:,3:6],V[:,11],V[:,8:11],None,D[k+'|I']);h.update(g=g,m=m);H['pecas'].append(h);j+=1
    D=np.load(P+'out/homem_final.npz')
    for p in('pele','roupa','bone','bota','olho','sobranc','cilio','fios'):
        n=len(D[p+'_V']);B=D[p+'_B'] if p+'_B' in D.files else np.zeros((n,3),np.float32);W=(D[p+'_W']*255).round().astype(np.uint8);h=malha(put,'h'+p,D[p+'_V'],D[p+'_N'],D[p+'_A'],np.ones((n,3)),D[p+'_U'],D[p+'_F'],(D[p+'_K'],W,B.astype('<f4')));h.update(m=p);H['homem'].append(h)
    H['osso']=dict(par=D['par'].tolist(),head=np.round(D['head'],5).tolist(),nm=[str(x) for x in D['names']])
    A=np.load(P+'out/anim.npz');Q=(A['R']*32767).round().astype('<i2');N=len(Q);put('n:rot',gzip.compress(Q.tobytes(),7));n=len(A['porta'])
    ch=np.stack([*A['P'].T,*A['TR'].T,*A['TQ'].T,A['porta'],A['tampa'],A['vol'],A['ester'],A['dist'],A['V'],A['AC'],A['marcha'],A['chave'],*A['NP'].T,*A['NQ'].T,A['h'],A['BX'],A['BY']],1).astype('<f4');put('n:canais',gzip.compress(ch.tobytes(),7))
    H['anim']=dict(n=N,nb=Q.shape[1],nc=ch.shape[1],fps=30,TS=float(A['TS']),TP=float(A['TP']),passos=np.round(A['passos'],3).tolist())
    g=lambda p:glob.glob(P+'mh/'+p)[0];r=Image.open(P+'out/roupa.png').convert('RGB');ra=np.asarray(Image.open(g('clothes/male_casualsuit05/*diffuse.png')).convert('RGB')).sum(-1)>12
    T('n_pele',Image.open(P+'out/pele.png').convert('RGB'),84);T('n_roupa',dil(r,ra),82);T('n_roupan',Image.open(g('clothes/male_casualsuit05/*normal.png')).convert('RGB').resize((1536,1536),Image.LANCZOS),82,s=0);T('n_bone',Image.open(P+'out/bone.png').convert('RGB'),86);T('n_bota',Image.open(P+'out/bota.png').convert('RGB'),80)
    T('n_olho',Image.open(g('eyes/materials/grey_eye.png')).convert('RGBA').resize((512,512),Image.LANCZOS),88)
    for k,p in(('n_sobr','eyebrows/eyebrow009/*.png'),('n_cil','eyelashes/eyelashes01/*.png')): im=Image.open(g(p)).convert('RGBA');im.thumbnail((512,512));T(k,im,84)
    T('n_fios',Image.open(P+'out/fios.png').convert('RGB'),92,s=0);T('n_carro',Image.open(P+'car/carro.png').convert('RGB'),88)
    print('npc: malhas',len(H['carro'])+len(H['homem'])+len(H['pecas']),'quadros',N);return H

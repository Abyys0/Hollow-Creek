import numpy as np,json,os,gzip,struct,io,cv2,base64,sys
from PIL import Image
U='/home/claude/assets/';A='/home/claude/art/'
g=np.load(U+'geo.npz');J=json.load(open(U+'geo.json'));vt=np.load(U+'vert.npz');mats=json.load(open(U+'mats.json'))
EXT={'Terreno','Calcada','Fachada','Cobertura das bombas','Bombas','Luz da cobertura','Totem','Postes','Frente da loja','Carro coberto','Lateral e fundos'};BOH={'Corredor','Quadro de luz','Estoque','Banheiro','Escritorio'}
BL=[];off=0;blobs={};
def put(n,b):
    global off;b=bytes(b);pad=(-len(b))%4;blobs[n]=(off,len(b));BL.append(b+b'\0'*pad);off+=len(b)+pad
def webp(im,q): o=io.BytesIO();Image.fromarray(im).save(o,'WEBP',quality=q,method=4) if not isinstance(im,Image.Image) else im.save(o,'WEBP',quality=q,method=4);return o.getvalue()
tex={}
def T(n,im,q=84,s=1,r=1,lm=0): put('t:'+n,webp(im,q));tex[n]=dict(s=s,r=r,lm=lm)
def load(p,sz=None):
    im=Image.open(p).convert('RGB');return im.resize((sz,sz),Image.LANCZOS) if sz and im.width!=sz else im
# ---- lightmaps
lm={}
def lmap(g_,p):
    a=np.load(U+f'lm_{g_}{p}.npy').astype(np.float32)[::-1];a=np.nan_to_num(a);a=np.maximum(a,0)
    nz=a.max(-1);m=float(np.percentile(nz[nz>0],99.97)) if (nz>0).any() else .01;m=max(m,.02);m=min(m,9.)
    v=np.log(a+.0015).astype(np.float32);on=nz>0;y1=int(np.nonzero(on.any(1))[0].min());y1=max(0,y1-8);w=v[y1:].copy();md=cv2.medianBlur(w,3);w=np.where(np.abs(w-md)>.5,md,w)
    for sc,ss in((.42,2.6),(.24,4.0)): w=cv2.bilateralFilter(w,0 if 0 else 11,sc,ss)
    w3=w
    for _ in range(3): w3=cv2.bilateralFilter(w3,17,.95,5.5)
    lin=np.exp(w);mk=on[y1:].astype(np.float32);G=lambda x,q:cv2.GaussianBlur(x,(0,0),q)
    mm=G((lin.max(-1)*mk),9)/(G(mk,9)+1e-3);dk=np.clip((.11-mm)/.06,0,1)[...,None];k3=np.clip((.62-mm)/.25,0,1)[...,None];lin=np.exp(w*(1-k3)+w3*k3);g2=G(lin*mk[...,None],5)/(G(mk,5)[...,None]+1e-3)
    w=np.log(np.maximum(lin*(1-dk)+g2*dk,1e-4))
    v[y1:]=w;a=np.where(on[...,None],np.exp(v)-.0015,0);s=np.sqrt(np.clip(a/m,0,1));s8=(s*255+np.random.rand(*s.shape[:2],1)*.0).round().astype(np.uint8)
    lm[g_+p]=m;return s8
for g_ in'IE':
    for p in'AB':
        im=lmap(g_,p)
        if p=='B': im=cv2.resize(im,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
        T(f'lm_{g_}{p}',im,93 if p=='A' else 86,s=0,r=0,lm=1)
allA=[vt[k] for k in vt.files if k.endswith('_A')];allB=[vt[k] for k in vt.files if k.endswith('_B')]
f=lambda L:float(min(8,max(.05,np.percentile(np.concatenate(L).max(-1),99.9))))
lm['VA']=f(allA);lm['VB']=f(allB);print('escalas',lm)
# ---- materiais
TEX=dict(asphalt='asphalt_02',road='clean_asphalt',conc='concrete_floor_02',gar='garage_floor',brick='painted_worn_brick',floor='floor_tiles_06',wall='painted_plaster_wall',wall2='white_plaster_02',tilew='long_white_tiles',tilef='square_tiles',metalg='green_metal_rust',dirt='forest_ground_04',lam='laminate_floor_02',carpet='dirty_carpet',corr='box_profile_metal_sheet',dmet='metal_plate_02')
GAIN=dict(brick=1.7,metalg=4.,lam=1.7,carpet=3.,corr=3.);FL=dict(asphalt=['WET','PLANAR'],road=['WET','PLANAR'],floor=['PLANAR','FLOOR','GRIME=.42'],gar=['PLANAR','FLOOR','GRIME=.5'],tilef=['PLANAR','FLOOR','GRIME=.5'],wall=['GRIME=.42','WALL'],wall2=['GRIME=.55','WALL'],tilew=['GRIME=.4','WALL'],brick=['GRIME=.5'],conc=['GRIME=.4'],carpet=['GRIME=.5'],dirt=['GRIME=.4'])
NS=dict(floor=.35,asphalt=.9,wall=.6,wall2=.7,lam=.12,tilew=.8,tilef=.6,conc=.8)
M={}
for k,n in TEX.items():
    b=2048 if k=='floor' else 1024
    T(k+'_d',load(U+f'tex/{n}_diff.jpg',2048 if k in('floor','asphalt') else 1024),84);T(k+'_n',load(U+f'tex/{n}_nor.jpg',1024),86,s=0);T(k+'_a',load(U+f'tex/{n}_arm.jpg',512),80,s=0)
    M[k]=dict(t=k+'_d',nt=k+'_n',a=k+'_a',n=NS.get(k,1),d=int(k in GAIN),g=GAIN.get(k,1),f=FL.get(k,[]))
    if k not in('metalg','dmet','corr'): M[k]['f']=M[k]['f']+['NOMET']
    if k=='carpet': M[k].pop('a');M[k]['r']=.95
T('ceil',Image.open(A+'ceiling.png').convert('RGB'),84);M['ceil']=dict(t='ceil',r=.95,f=['GRIME=.3'])
T('prod',Image.open(A+'prod.png').convert('RGB').crop((0,0,4096,2048)),86,r=0);T('signs',Image.open(A+'signs.png').convert('RGB'),86,r=0);T('decal',Image.open(A+'decal.png'),88,r=0)
tr=np.zeros((1024,1536,4),np.uint8)
for i in range(3):
    im=np.asarray(Image.open(U+f'arv{i}.png').convert('RGBA'));tr[:,i*512:(i+1)*512]=im
a=tr[...,3:].astype(np.float32)/255;rgb=tr[...,:3].astype(np.float32);bl=cv2.GaussianBlur(rgb*a,(0,0),9)/(cv2.GaussianBlur(np.repeat(a,3,2),(0,0),9)+1e-3);tr[...,:3]=np.where(a>.5,rgb,np.clip(bl,0,255)).astype(np.uint8)
T('trees',Image.fromarray(tr),84,r=0)
M.update(prod=dict(t='prod',r=.34),signs=dict(t='signs',r=.5),signE=dict(t='signs',f=['EMIT']),emit=dict(f=['EMIT']),paint=dict(r=.5),gloss=dict(r=.2),metal=dict(r=.33,m=1),rub=dict(r=.7),fab=dict(r=.95),strip=dict(r=.25,f=['ALPHA']))
for i in range(4): M[f'cctv{i}']={}
BIG={'CashRegister_01','boombox','covered_car','korean_public_payphone_01','power_box_01','television_02','metal_office_desk','WetFloorSign_01','modern_arm_chair_01_pillow','cardboard_box_01','power_box_01'}
used={m for o in J['objs'] for m in o['mats'] if m.startswith('M:')};seen={}
for m in sorted(used):
    k=m[2:];d=(mats.get(k) or mats.get(k+'.001'))['imgs'];sz=1024 if k in BIG else 512;e={}
    for s,(key,q,sr,z) in dict(t=('Base Color',82,1,sz),nt=('Normal',82,0,sz if k in BIG else 512),a=('Roughness',78,0,512 if k in BIG else 256)).items():
        p=d.get(key)
        if not p: continue
        p=p.replace('\\','/')
        if p not in seen: n='m%d'%len(seen);seen[p]=n;T(n,load(U+p,z),q,s=sr)
        e[s]=seen[p]
    M[m]=e
# ---- malhas
R={}
for o in J['objs']:
    V=g[o['id']+'_V'];F=g[o['id']+'_F'];mi=g[o['id']+'_M'];gr=o['grp'];lk=o['kind'][1] if o['kind'][0]=='L' else 'V'
    z=gr if gr.startswith('dyn:') else 'ext' if gr in EXT or (lk=='E') else 'boh' if gr in BOH else 'int'
    la=vt[o['id']+'_A'].astype(np.float32) if o['id']+'_A' in vt.files else np.zeros((len(V),3),np.float32);lb=vt[o['id']+'_B'].astype(np.float32) if o['id']+'_B' in vt.files else np.zeros((len(V),3),np.float32)
    for j,m in enumerate(o['mats']):
        f_=F[mi==j]
        if not len(f_): continue
        u,inv=np.unique(f_,return_inverse=True);R.setdefault((m,z,lk),[]).append((V[u],la[u],lb[u],inv.reshape(-1,3)))
for d in J['meta']['doors']:
    if d['n']=='camara': d['a']=1.5
mesh=[]
u8=lambda a:(np.clip(a,0,1)*255).round().astype(np.uint8);one=lambda n:np.zeros((n,1),np.uint8)
def al(b): return b+b'\0'*((-len(b))%4)
for (m,z,lk),L in sorted(R.items(),key=lambda k:(k[0][1],k[0][0])):
    V=np.concatenate([l[0] for l in L]);la=np.concatenate([l[1] for l in L]);lb=np.concatenate([l[2] for l in L]);n=0;I=[]
    for l in L: I.append(l[3]+n);n+=len(l[0])
    I=np.concatenate(I).astype(np.uint32);p=np.stack([V[:,0],V[:,2],-V[:,1]],1).astype('<f4');nr=np.stack([V[:,3],V[:,5],-V[:,4],V[:,3]*0],1);nr=(np.clip(nr,-1,1)*127).round().astype(np.int8)
    if m=='emit': q=(V[:,11]==0)&(V[:,8:11].max(1)>.9);V[q,11]=np.where(V[q,9]>.9,1.8,8.)
    e=np.clip(np.sqrt(np.maximum(V[:,11],0)*1240),0,127).round().astype(np.uint8)+(V[:,12]>.5).astype(np.uint8)*128
    # malhas de luz por vertice nunca totalmente pretas por contato
    b=al(p.tobytes())+al(V[:,6:8].astype('<f4').tobytes())+al(nr.tobytes())+al(np.hstack([u8(V[:,8:11]),e[:,None]]).tobytes())
    if lk=='V': b+=al(np.hstack([u8(np.sqrt(np.clip(la/lm['VA'],0,1))),one(n)]).tobytes())+al(np.hstack([u8(np.sqrt(np.clip(lb/lm['VB'],0,1))),one(n)]).tobytes())
    else: b+=al((np.clip(V[:,13:15],0,1)*65535).round().astype('<u2').tobytes())
    b+=al(I.ravel().astype('<u4').tobytes());put('m:%d'%len(mesh),gzip.compress(b,7));mesh.append(dict(m=m,z=z,l=lk,nv=n,ni=int(I.size)))
print(len(mesh),'malhas',sum(e['ni'] for e in mesh)//3,'tris')
# ---- volumes
G=json.load(open('vol.json'));vol={}
for k,q in G.items():
    nx,ny,nz=q['n'];a=np.fromfile(f'v_{k}.bin',np.float32).reshape(nz,ny,nx,6)
    from scipy.ndimage import median_filter,gaussian_filter
    for c in range(6): a[...,c]=np.minimum(a[...,c],median_filter(a[...,c],3)*1.6+1e-4)
    a=np.stack([gaussian_filter(a[...,c],(.6,.7,.7)) for c in range(6)],-1);sA=float(min(6,np.percentile(a[...,:3].max(-1),99.97)));sB=float(max(.05,min(4,np.percentile(a[...,3:].max(-1),99.97))))
    for t,s,c in(('A',sA,a[...,:3]),('B',sB,a[...,3:])):
        d=np.sqrt(np.clip(c/s,0,1))*255+np.random.rand(*c.shape)*.9;d=np.concatenate([d.clip(0,255).astype(np.uint8),np.zeros(c.shape[:3]+(1,),np.uint8)],-1);put(f'v:{k}{t}',gzip.compress(d.tobytes(),7))
    vol[k]=dict(o=q['o'],h=q['h'],n=q['n'],sA=sA,sB=sB)
print(vol)
H=json.dumps(dict(blobs=blobs,tex=tex,mat=M,mesh=mesh,lm=lm,vol=vol,meta=J['meta'])).encode();H+=b' '*((-len(H))%4)
D=struct.pack('<I',len(H))+H+b''.join(BL);open('dados.bin','wb').write(D);print('dados MB',len(D)/1e6,{k:round(sum(v[1] for n,v in blobs.items() if n.startswith(k))/1e6,1) for k in('t:','m:','v:')})

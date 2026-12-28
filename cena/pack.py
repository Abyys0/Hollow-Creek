import numpy as np,json,os,gzip,struct,io,cv2,base64,sys
from PIL import Image
U='/home/claude/assets/';A='/home/claude/art/'
g=np.load(U+'geo.npz');J=json.load(open(U+'geo.json'));vt=np.load(U+'vert.npz');mats=json.load(open(U+'mats.json'))
EXT={'Terreno','Calcada','Fachada','Cobertura das bombas','Bombas','Luz da cobertura','Totem','Postes','Frente da loja','Carro coberto','Lateral e fundos','Telefone publico'};BOH={'Corredor','Quadro de luz','Estoque','Banheiro','Escritorio'}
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
T('ceil',Image.open(A+'ceiling.png').convert('RGB'),84);T('ceiln',Image.open(A+'ceiln.png').convert('RGB'),86,s=0);M['ceil']=dict(t='ceil',nt='ceiln',n=.9,r=.95,f=['GRIME=.45'])
T('det',Image.open(A+'det.png').convert('RGB'),88,s=0);T('detn',Image.open(A+'detn.png').convert('RGB'),90,s=0);T('rust',load(U+'tex/rust_coarse_01_diff.jpg',1024),84)
for q_ in('peg','perf'): T(q_,Image.open(A+q_+'.png').convert('RGB'),88);T(q_+'n',Image.open(A+q_+'n.png').convert('RGB'),88,s=0)
T('prod',Image.open(A+'prod.png').convert('RGB'),88,r=0);T('mech',Image.open(A+'mech.png').convert('RGB'),88,r=0);T('signs',Image.open(A+'signs.png').convert('RGB'),86,r=0);T('decal',Image.open(A+'decal.png'),88,r=0);T('q',Image.open(A+'q.png').convert('RGB'),88,r=0)
import mata
FA,SO,ME,IN,CI=mata.gera();T('mata',FA,86,r=0);T('solo',SO,84,r=0)
fl=[]
for k,m_ in enumerate(ME):
    V=m_['V'];N=(np.clip(V[:,3:6],-1,1)*127).round().astype(np.int8);b=V[:,:3].astype('<f4').tobytes()+V[:,6:8].astype('<f4').tobytes()+np.hstack([N,N[:,:1]*0]).tobytes()+(np.clip(np.hstack([V[:,8:9],V[:,9:10]*2,V[:,10:11],V[:,:1]*0]),0,1)*255).round().astype(np.uint8).tobytes()+m_['I'].astype('<u4').tobytes();put('f:%d'%k,gzip.compress(b,7));fl.append(dict(nv=len(V),ni=len(m_['I']),t=m_['t'],lod=m_['lod']))
put('f:i',gzip.compress(np.array(IN,'<f4').tobytes(),7));MATA=dict(mesh=fl,n=len(IN));J['meta']['cir']=[[round(float(q),3) for q in c] for c in CI];print('mata',len(IN),'arvores com colisao',len(CI))
import colis;put('c:m',gzip.compress(colis.mapa(),9))
# dt: limiar de lascado, riscos, relevo, repeticao(1/m)
M.update(prod=dict(t='prod',r=.36,f=['PACK']),paper=dict(t='prod',r=.60,f=['PACK']),foil=dict(t='prod',r=.24,f=['FOIL']),pet=dict(r=.10,f=['PET']),
 q_box=dict(t='q',r=.36,f=['PACK']),q_pap=dict(t='q',r=.60,f=['PACK']),q_foil=dict(t='q',r=.24,f=['FOIL']),q_sig=dict(t='q',r=.45),q_E=dict(t='q',f=['EMIT']),
 signs=dict(t='signs',r=.5),mech=dict(t='mech',r=.42),signE=dict(t='signs',f=['EMIT']),mechE=dict(t='mech',f=['EMIT']),emit=dict(f=['EMIT']),
 paint=dict(r=.5,dt=[1.11,.5,.11,1.1],f=['DET']),pext=dict(r=.42,dt=[1.0,.4,.30,.85],f=['DET','RUST']),pnl=dict(r=.40,dt=[1.04,.9,.13,1.0],f=['DET']),plast=dict(r=.38,dt=[2.,.6,.20,2.2],f=['DET']),gloss=dict(r=.22,dt=[2.,.5,.07,1.2],f=['DET']),
 metal=dict(r=.30,m=1,dt=[1.,1.,.12,1.3],f=['DET','STEEL']),rub=dict(r=.72,dt=[2.,.4,.35,3.],f=['DET']),fab=dict(r=.95),gelo=dict(r=.42,dt=[2.,.0,.55,2.6],f=['DET','GELO']),
 peg=dict(t='peg',nt='pegn',n=1.,r=.5,f=['GRIME=.35']),perf=dict(t='perf',nt='perfn',n=1.,r=.35,m=.6),strip=dict(r=.25,f=['ALPHA']))
for i in range(4): M[f'cctv{i}']={}
BIG={'CashRegister_01','boombox','covered_car','korean_public_payphone_01','power_box_01','television_02','metal_office_desk','WetFloorSign_01','modern_arm_chair_01_pillow','cardboard_box_01','power_box_01'}
used={m for o in J['objs'] for m in o['mats'] if m.startswith('M:')}|{m for L in J['tplm'].values() for m in L if m.startswith('M:')};seen={}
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
    if len(la)!=len(V): la=np.full((len(V),3),.3,np.float32);lb=la*0
    if gr=='Salao: avulsos':   # cabo do esfregao: as duas pontas ficam dentro de outras pecas e gravavam preto
        q_=(np.abs(V[:,0]+1.0)<.6)&(np.abs(V[:,1]-13.6)<.75)&(V[:,2]>.55)&(V[:,8]>.5)&(V[:,9]>.38)&(V[:,9]<.50);r_=(np.abs(V[:,0]+1.0)<.3)&(np.abs(V[:,1]-13.35)<.4)&(V[:,2]>.35)&(V[:,2]<.8)&(la.max(1)>.02)
        if q_.any() and r_.any(): la=la.copy();la[q_]=la[r_].mean(0);print('cabo',int(q_.sum()),la[r_].mean(0))
    for j,m in enumerate(o['mats']):
        f_=F[mi==j]
        if not len(f_): continue
        u,inv=np.unique(f_,return_inverse=True);R.setdefault((m,z,lk),[]).append((V[u],la[u],lb[u],inv.reshape(-1,3)))
# ---- tanques da raspadinha: troca os cilindros chapados por cubas arredondadas com gelo batendo
def cubas():
    k=('emit','int','V');L=R[k];cen={}
    for i,(V,la,lb,I) in enumerate(L):
        c=V[I].mean(1);q=(c[:,0]<-11.9)&(c[:,1]>10.2)&(c[:,1]<11.4)&(c[:,2]>1.2)&(c[:,2]<2.2)
        for t in I[q]: cen.setdefault(int(round((V[t,1].mean()-10.75)/.32)),[]).append(V[t])
        L[i]=(V,la,lb,I[~q])
    print('cubas',{a:(len(b),np.concatenate(b)[:,:3].min(0).round(2),np.concatenate(b)[:,:3].max(0).round(2)) for a,b in cen.items()})
    P=np.concatenate([np.concatenate(b) for b in cen.values()]);x0,x1=P[:,0].min(),P[:,0].max();zc=(P[:,2].min()+P[:,2].max())/2
    Q=[];F=[];B=[];BF=[]
    def surf(G,col,uv,out,fo):
        nu,nv=G.shape[:2];du=np.gradient(G,axis=0);dv=np.gradient(G,axis=1);n=np.cross(du,dv);n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-9
        W=np.zeros((nu*nv,15),np.float32);W[:,:3]=G.reshape(-1,3);W[:,3:6]=n.reshape(-1,3);W[:,6:8]=uv.reshape(-1,2);W[:,8:11]=col;o=sum(len(q) for q in out);out.append(W)
        for i in range(nu-1):
            for j in range(nv-1): a=o+i*nv+j;fo+=[(a,a+1,a+nv+1),(a,a+nv+1,a+nv)]
    def box(lo,hi,col,bev=.006):
        lo,hi=np.array(lo),np.array(hi)
        for ax in range(3):
            for sg in(0,1):
                u,v=(ax+1)%3,(ax+2)%3;G=np.zeros((2,2,3));
                for i in(0,1):
                    for j in(0,1): G[i,j,ax]=hi[ax] if sg else lo[ax];G[i,j,u]=[lo[u]+bev,hi[u]-bev][i];G[i,j,v]=[lo[v]+bev,hi[v]-bev][j]
                o=sum(len(q) for q in B);W=np.zeros((4,15),np.float32);W[:,:3]=G.reshape(-1,3);W[:,3+ax]=1 if sg else -1;W[:,8:11]=col;B.append(W);BF.extend([(o,o+1,o+3),(o,o+3,o+2)])
    for a,b in cen.items():
        yc=np.concatenate(b)[:,1];yc=(yc.min()+yc.max())/2;c=np.concatenate(b)[:,8:11];c=c[c.sum(1).argmax()]
        N=48;prof=[(0,1.),(.55,1.),(.80,1.),(.90,.985),(.96,.93),(.99,.82),(1.,.62),(1.,.3),(1.,.001)];th=np.linspace(0,2*np.pi,N+1);G=np.zeros((len(prof),N+1,3));U_=np.zeros((len(prof),N+1,2));sg=lambda x,p:np.sign(x)*np.abs(x)**p
        for i,(d,r) in enumerate(prof):
            G[i,:,0]=x0+(x1-x0+.02)*d;G[i,:,1]=yc+.138*r*sg(np.cos(th),.62);G[i,:,2]=zc+.172*r*sg(np.sin(th),.62);U_[i,:,0]=d;U_[i,:,1]=.5+.5*r*sg(np.sin(th),.62)
        surf(G,c,U_,Q,F)
        xf=x1+.02;K=(.055,.055,.06)
        box((x0,yc-.150,zc-.186),(xf-.035,yc+.150,zc-.150),K);box((x0,yc-.146,zc+.160),(xf-.05,yc+.146,zc+.182),K)
        box((xf-.02,yc-.040,zc-.165),(xf+.055,yc+.040,zc-.075),K,.008);box((xf+.012,yc-.020,zc-.215),(xf+.046,yc+.020,zc-.160),K,.004);box((xf+.028,yc-.012,zc-.080),(xf+.044,yc+.012,zc+.015),K,.003);box((xf+.020,yc-.024,zc+.008),(xf+.054,yc+.024,zc+.034),np.minimum(c*.8+.05,1),.005)
    for key,q,f in((('slush','int','V'),Q,F),(('gloss','int','V'),B,BF)):
        q=np.concatenate(q);l=np.tile(np.float32([.055,.062,.085]),(len(q),1));l*=(.6+.9*np.clip(q[:,3:4],0,1)+.5*np.clip(q[:,5:6],0,1));R.setdefault(key,[]).append((q,l,l*.0,np.array(f,np.int64)))
cubas()
M['slush']=dict(r=.08,f=['SLUSH','EMIT'])
# bomba 3, lado da loja: bico e mangueira passam a ser moveis
for k,L in R.items():
    if k[0] in('plast','metal','rub'):
        for i,(V,la,lb,I) in enumerate(L):
            c=V[I].mean(1);q=(c[:,0]>8.156)&(c[:,0]<8.6)&(c[:,1]>-11.42)&(c[:,1]<-10.9)&(c[:,2]>.24)&(c[:,2]<1.96)
            if q.any(): print('bico fixo removido',k,int(q.sum()));L[i]=(V,la,lb,I[~q])
for d in J['meta']['doors']:
    if d['t']=='swing': d['a']=abs(d['a'])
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
    if lk=='V': b+=al(np.hstack([u8(np.sqrt(np.clip(la/lm['VA'],0,1))),(np.clip(V[:,13:14],0,1)*255).astype(np.uint8)]).tobytes())+al(np.hstack([u8(np.sqrt(np.clip(lb/lm['VB'],0,1))),one(n)]).tobytes())
    else: b+=al((np.clip(V[:,13:15],0,1)*65535).round().astype('<u2').tobytes())
    b+=al(I.ravel().astype('<u4').tobytes());put('m:%d'%len(mesh),gzip.compress(b,7));mesh.append(dict(m=m,z=z,l=lk,nv=n,ni=int(I.size)))
print(len(mesh),'malhas',sum(e['ni'] for e in mesh)//3,'tris')
# ---- copias
T_=g['I_T'];IM=g['I_M'];np_=len(T_);pb=np.fromfile('probe.bin',np.float32).reshape(np_,2,6,6)
z0=pb.max((2,3))<1e-5
for l in(0,1): pb[z0[:,l],l]=pb[z0[:,l],1-l]*.6
# fundo de prateleira nunca vira silhueta preta: puxa parte da luz do vizinho mais claro da mesma altura
from scipy.spatial import cKDTree
PC_=IM[:,:,3];kt=cKDTree(PC_*np.array([1,1,3.],np.float32));lum=pb[...,:3].mean(2)@np.array([.3,.6,.1],np.float32);ind=(np.abs(PC_[:,0])<13)&(PC_[:,1]>0)&(PC_[:,1]<16);n_=0
viz=kt.query_ball_point(PC_*np.array([1,1,3.],np.float32),.42);novo=pb.copy()
for k_ in np.nonzero(ind)[0]:
    v_=np.array(viz[k_])
    for l_ in(0,1):
        dz_=np.linalg.norm(PC_[v_]-PC_[k_],axis=1);w_=.80*np.exp(-dz_*1.7);q_=int(np.argmax(lum[v_,l_]*w_));b_=v_[q_];f0=float(w_[q_]);a_=f0*lum[b_,l_]
        if b_!=k_ and lum[k_,l_]<a_: f_=1-lum[k_,l_]/a_;novo[k_,l_]=pb[k_,l_]+pb[b_,l_]*f0*f_;n_+=1
pb=novo;print('sondas clareadas',n_)
sA=float(np.percentile(pb[...,:3].max((1,2,3)),99.3));lb=pb[...,3:]@np.array([.3,.6,.1],np.float32);sB=float(max(.05,np.percentile(lb.max((1,2)),99.5)))
q=np.zeros((np_,2,6,4),np.float32);q[...,:3]=np.sqrt(np.clip((pb[...,:3]+.0016)/sA,0,1));q[...,3]=np.sqrt(np.clip(lb/sB,0,1));q=(q*255).round().astype(np.uint8).reshape(-1,4);W_=1024;h_=-(-len(q)//W_);qq=np.zeros((h_*W_,4),np.uint8);qq[:len(q)]=q;put('i:p',gzip.compress(qq.tobytes(),7));put('i:m',gzip.compress(IM.astype('<f4').tobytes(),7))
zg=lambda n:'ext' if n in EXT else 'boh' if n in BOH else 'int'
zi=[zg(n) for n in J['igrp']];im=[];import leve;LV=leve.gera(J['tpl'])
for t,name in enumerate(J['tpl']):
    V=g[f'T_{name}_V'];F=g[f'T_{name}_F'];mi=g[f'T_{name}_M'];ids=np.nonzero(T_==t)[0];zd={}
    for k in ids: zd.setdefault(zi[k],[]).append(int(k))
    lo,hi=float(V[:,2].min()),float(V[:,2].max())
    for j,m in enumerate(J['tplm'][name]):
        f_=F[mi==j]
        if not len(f_): continue
        u,inv=np.unique(f_,return_inverse=True);v=V[u].copy()
        if m=='pet' and name in('g_alpine','g_azul'): c0=(.36,.52,.56) if name=='g_alpine' else (.30,.48,.62);v[:,8:11]=np.where(v[:,8:9]<.79,np.float32(c0),v[:,8:11])
        nr=np.hstack([v[:,3:6],v[:,3:4]*0]);nr=(np.clip(nr,-1,1)*127).round().astype(np.int8);I=inv.astype('<u4')
        b=al(v[:,:3].astype('<f4').tobytes())+al(v[:,6:8].astype('<f4').tobytes())+al(nr.tobytes())+al(np.hstack([u8(v[:,8:11]),(np.clip(v[:,13:14],0,1)*127).astype(np.uint8)]).tobytes())+al(I.tobytes());put('T:%d'%len(im),gzip.compress(b,7));im.append(dict(m=m,nv=len(v),ni=int(I.size),z=zd,h=[lo,max(.01,hi-lo)],t=t))
        if m in LV[name]:
            v,I=LV[name][m];nr=np.hstack([v[:,3:6],v[:,3:4]*0]);nr=(np.clip(nr,-1,1)*127).round().astype(np.int8);I=I.reshape(-1).astype('<u4')
            b=al(v[:,:3].astype('<f4').tobytes())+al(v[:,6:8].astype('<f4').tobytes())+al(nr.tobytes())+al(np.hstack([u8(v[:,8:11]),(np.clip(v[:,13:14],0,1)*127).astype(np.uint8)]).tobytes())+al(I.tobytes());put('L:%d'%(len(im)-1),gzip.compress(b,7));im[-1]['l']=[len(v),int(I.size)]
inst=dict(sA=sA,sB=sB,mesh=im);print('copias',np_,'malhas',len(im),sA,sB)
# ---- volumes
G=json.load(open('vol.json'));vol={}
for k,q in G.items():
    nx,ny,nz=q['n'];a=np.fromfile(f'v_{k}.bin',np.float32).reshape(nz,ny,nx,9)
    from scipy.ndimage import median_filter,gaussian_filter
    mo=np.stack([gaussian_filter(np.clip(a[...,6+c],-8,8),(.7,.8,.8)) for c in range(3)],-1);lu=np.linalg.norm(mo,axis=-1);tt=gaussian_filter(np.minimum((a[...,:3]+a[...,3:6])@np.array([.3,.6,.1],np.float32),8),(.7,.8,.8));dd=np.concatenate([mo/(lu[...,None]+1e-7)*.5+.5,np.clip(lu/(tt+1e-6),0,1)[...,None]],-1);put(f'v:{k}D',gzip.compress((dd*255).round().astype(np.uint8).tobytes(),7));a=a[...,:6]
    for c in range(6): a[...,c]=np.minimum(a[...,c],median_filter(a[...,c],3)*1.6+1e-4)
    a=np.stack([gaussian_filter(a[...,c],(.6,.7,.7)) for c in range(6)],-1);sA=float(min(6,np.percentile(a[...,:3].max(-1),99.97)));sB=float(max(.05,min(4,np.percentile(a[...,3:].max(-1),99.97))))
    for t,s,c in(('A',sA,a[...,:3]),('B',sB,a[...,3:])):
        d=np.sqrt(np.clip(c/s,0,1))*255+np.random.rand(*c.shape)*.9;d=np.concatenate([d.clip(0,255).astype(np.uint8),np.zeros(c.shape[:3]+(1,),np.uint8)],-1);put(f'v:{k}{t}',gzip.compress(d.tobytes(),7))
    vol[k]=dict(o=q['o'],h=q['h'],n=q['n'],sA=sA,sB=sB)
print(vol)
sys.path.insert(0,'/home/claude/npc');from pacote import pacote;NPC=pacote(put,T)
H=json.dumps(dict(npc=NPC,blobs=blobs,tex=tex,mat=M,mesh=mesh,lm=lm,vol=vol,meta=J['meta'],inst=inst,mata=MATA)).encode();H+=b' '*((-len(H))%4)
D=struct.pack('<I',len(H))+H+b''.join(BL);open('dados.bin','wb').write(D);print('dados MB',len(D)/1e6,{k:round(sum(v[1] for n,v in blobs.items() if n.startswith(k))/1e6,1) for k in('t:','m:','v:','T:','i:','f:','c:','L:')})
import os;os.system('python3 junta.py')  # poe o protagonista

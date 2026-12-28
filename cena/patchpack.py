s=open('pack.py').read()
def r(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
r("T('ceil',Image.open(A+'ceiling.png').convert('RGB'),84);M['ceil']=dict(t='ceil',r=.95,f=['GRIME=.3'])","T('ceil',Image.open(A+'ceiling.png').convert('RGB'),84);T('ceiln',Image.open(A+'ceiln.png').convert('RGB'),86,s=0);M['ceil']=dict(t='ceil',nt='ceiln',n=.9,r=.95,f=['GRIME=.45'])\nT('det',Image.open(A+'det.png').convert('RGB'),88,s=0);T('detn',Image.open(A+'detn.png').convert('RGB'),90,s=0);T('rust',load(U+'tex/rust_coarse_01_diff.jpg',1024),84)\nfor q_ in('peg','perf'): T(q_,Image.open(A+q_+'.png').convert('RGB'),88);T(q_+'n',Image.open(A+q_+'n.png').convert('RGB'),88,s=0)")
r("T('prod',Image.open(A+'prod.png').convert('RGB').crop((0,0,4096,2048)),86,r=0)","T('prod',Image.open(A+'prod.png').convert('RGB'),88,r=0);T('mech',Image.open(A+'mech.png').convert('RGB'),88,r=0)")
i=s.index("M.update(prod=dict(");j=s.index("for i in range(4): M[f'cctv{i}']={}")
s=s[:i]+"""# dt: limiar de lascado, riscos, relevo, repeticao(1/m)
M.update(prod=dict(t='prod',r=.36,f=['PACK']),paper=dict(t='prod',r=.60,f=['PACK']),foil=dict(t='prod',r=.24,f=['FOIL']),pet=dict(r=.10,f=['PET']),
 signs=dict(t='signs',r=.5),mech=dict(t='mech',r=.42),signE=dict(t='signs',f=['EMIT']),mechE=dict(t='mech',f=['EMIT']),emit=dict(f=['EMIT']),
 paint=dict(r=.5,dt=[.93,.5,.22,1.1],f=['DET']),pext=dict(r=.42,dt=[.80,.4,.30,.85],f=['DET','RUST']),pnl=dict(r=.40,dt=[.90,.9,.13,1.0],f=['DET']),plast=dict(r=.38,dt=[2.,.6,.20,2.2],f=['DET']),gloss=dict(r=.22,dt=[2.,.5,.07,1.2],f=['DET']),
 metal=dict(r=.30,m=1,dt=[1.,1.,.12,1.3],f=['DET','STEEL']),rub=dict(r=.72,dt=[2.,.4,.35,3.],f=['DET']),fab=dict(r=.95),gelo=dict(r=.42,dt=[2.,.0,.55,2.6],f=['DET','GELO']),
 peg=dict(t='peg',nt='pegn',n=1.,r=.5,f=['GRIME=.35']),perf=dict(t='perf',nt='perfn',n=1.,r=.35,m=.6),strip=dict(r=.25,f=['ALPHA']))
"""+s[j:]
r("used={m for o in J['objs'] for m in o['mats'] if m.startswith('M:')}","used={m for o in J['objs'] for m in o['mats'] if m.startswith('M:')}|{m for L in J['tplm'].values() for m in L if m.startswith('M:')}")
r("'Carro coberto','Lateral e fundos'};BOH","'Carro coberto','Lateral e fundos','Telefone publico'};BOH")
r("al(np.hstack([u8(np.sqrt(np.clip(la/lm['VA'],0,1))),one(n)]).tobytes())","al(np.hstack([u8(np.sqrt(np.clip(la/lm['VA'],0,1))),(np.clip(V[:,13:14],0,1)*255).astype(np.uint8)]).tobytes())")
i=s.index("# ---- volumes")
s=s[:i]+"""# ---- copias
T_=g['I_T'];IM=g['I_M'];np_=len(T_);pb=np.fromfile('probe.bin',np.float32).reshape(np_,2,6,6)
z0=pb.max((2,3))<1e-5
for l in(0,1): pb[z0[:,l],l]=pb[z0[:,l],1-l]*.6
sA=float(np.percentile(pb[...,:3].max((1,2,3)),99.3));lb=pb[...,3:]@np.array([.3,.6,.1],np.float32);sB=float(max(.05,np.percentile(lb.max((1,2)),99.5)))
q=np.zeros((np_,2,6,4),np.float32);q[...,:3]=np.sqrt(np.clip((pb[...,:3]+.0016)/sA,0,1));q[...,3]=np.sqrt(np.clip(lb/sB,0,1));q=(q*255).round().astype(np.uint8).reshape(-1,4);W_=1024;h_=-(-len(q)//W_);qq=np.zeros((h_*W_,4),np.uint8);qq[:len(q)]=q;put('i:p',gzip.compress(qq.tobytes(),7));put('i:m',gzip.compress(IM.astype('<f4').tobytes(),7))
zg=lambda n:'ext' if n in EXT else 'boh' if n in BOH else 'int'
zi=[zg(n) for n in J['igrp']];im=[]
for t,name in enumerate(J['tpl']):
    V=g[f'T_{name}_V'];F=g[f'T_{name}_F'];mi=g[f'T_{name}_M'];ids=np.nonzero(T_==t)[0];zd={}
    for k in ids: zd.setdefault(zi[k],[]).append(int(k))
    lo,hi=float(V[:,2].min()),float(V[:,2].max())
    for j,m in enumerate(J['tplm'][name]):
        f_=F[mi==j]
        if not len(f_): continue
        u,inv=np.unique(f_,return_inverse=True);v=V[u];nr=np.hstack([v[:,3:6],v[:,3:4]*0]);nr=(np.clip(nr,-1,1)*127).round().astype(np.int8);I=inv.astype('<u4')
        b=al(v[:,:3].astype('<f4').tobytes())+al(v[:,6:8].astype('<f4').tobytes())+al(nr.tobytes())+al(np.hstack([u8(v[:,8:11]),(np.clip(v[:,13:14],0,1)*127).astype(np.uint8)]).tobytes())+al(I.tobytes());put('T:%d'%len(im),gzip.compress(b,7));im.append(dict(m=m,nv=len(v),ni=int(I.size),z=zd,h=[lo,max(.01,hi-lo)]))
inst=dict(sA=sA,sB=sB,mesh=im);print('copias',np_,'malhas',len(im),sA,sB)
"""+s[i:]
r("reshape(nz,ny,nx,6)","reshape(nz,ny,nx,9)")
r("    for c in range(6): a[...,c]=np.minimum","    mo=np.stack([gaussian_filter(np.clip(a[...,6+c],-8,8),(.7,.8,.8)) for c in range(3)],-1);lu=np.linalg.norm(mo,axis=-1);tt=gaussian_filter(np.minimum((a[...,:3]+a[...,3:6])@np.array([.3,.6,.1],np.float32),8),(.7,.8,.8));dd=np.concatenate([mo/(lu[...,None]+1e-7)*.5+.5,np.clip(lu/(tt+1e-6),0,1)[...,None]],-1);put(f'v:{k}D',gzip.compress((dd*255).round().astype(np.uint8).tobytes(),7));a=a[...,:6]\n    for c in range(6): a[...,c]=np.minimum")
r("meta=J['meta'])).encode()","meta=J['meta'],inst=inst)).encode()");r("for k in('t:','m:','v:')","for k in('t:','m:','v:','T:','i:')")
open('pack.py','w').write(s);print('ok')

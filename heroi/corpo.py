# protagonista: base anatomica MakeHuman (CC0) esculpida por alvos proprios. metros, z pra cima, frente em -y
import json,gzip,os,glob,numpy as np
M='/home/claude/npc/ext/mpfb2/src/mpfb/data/';A='/home/claude/npc/mh/'
def obj(p):
    V=[];T=[];F=[];FT=[];G=[];g=''
    for l in open(p,errors='ignore'):
        s=l.split()
        if not s: continue
        if s[0]=='v': V.append([float(x) for x in s[1:4]])
        elif s[0]=='vt': T.append([float(x) for x in s[1:3]])
        elif s[0]=='g': g=s[1] if len(s)>1 else ''
        elif s[0]=='f': q=[x.split('/') for x in s[1:]];F.append([int(x[0])-1 for x in q]);FT.append([int(x[1])-1 if len(x)>1 and x[1] else 0 for x in q]);G.append(g)
    return np.array(V,float),np.array(T,float) if T else np.zeros((1,2)),F,FT,G
BV,BT,BF,BFT,BG=obj(M+'3dobjs/base.obj')
def tgt(n,w):
    if not w: return
    for l in gzip.open(M+'targets/'+n+'.target.gz','rt'):
        s=l.split()
        if len(s)==4 and s[0][0]!='#': BV[int(s[0])]+=w*np.array([float(x) for x in s[1:]])
md='macrodetails/'
def lr(n,w): return [(n%'l',w),(n%'r',w)]
ALVOS=[(md+'caucasian-male-young',1.),(md+'universal-male-young-averagemuscle-averageweight',.62),(md+'universal-male-young-averagemuscle-minweight',.30),(md+'universal-male-young-maxmuscle-minweight',.08),

 # rosto: maxilar definido, macas, nariz reto com leve calombo, olhos fundos de quem dorme mal
 ('head/head-oval',.32),('head/head-square',.22),('head/head-scale-horiz-decr',.10),('head/head-fat-decr',.30),('head/head-back-scale-depth-incr',.12),
 ('chin/chin-prominent-incr',.18),('chin/chin-width-incr',.22),('chin/chin-bones-incr',.35),('chin/chin-height-incr',.10),('chin/chin-cleft-incr',.12),
 *lr('cheek/%s-cheek-bones-incr',.35),*lr('cheek/%s-cheek-inner-decr',.30),*lr('cheek/%s-cheek-volume-decr',.22),
 ('nose/nose-scale-horiz-decr',.12),('nose/nose-hump-incr',.16),('nose/nose-point-width-decr',.22),('nose/nose-scale-vert-incr',.10),('nose/nose-width2-decr',.15),('nose/nose-point-up',.10),
 *lr('eyes/%s-eye-scale-incr',.18),*lr('eyes/%s-eye-height2-decr',.10),*lr('eyes/%s-eye-bag-incr',.26),*lr('eyes/%s-eye-push2-in',.12),*lr('eyes/%s-eye-eyefold-convex',.10),
 ('eyebrows/eyebrows-trans-forward',.20),('eyebrows/eyebrows-trans-down',.22),('eyebrows/eyebrows-angle-down',.10),
 ('mouth/mouth-scale-horiz-incr',.10),('mouth/mouth-lowerlip-volume-incr',.18),('mouth/mouth-upperlip-volume-incr',.05),('mouth/mouth-cupidsbow-incr',.20),('mouth/mouth-angles-down',.10),('mouth/mouth-philtrum-volume-incr',.15),
 ('neck/neck-scale-horiz-incr',.10),('neck/neck-double-decr',.30),('forehead/forehead-scale-vert-decr',.10),
 # assimetria leve
 ('asym/asym-brown-1-r',.28),('asym/asym-jaw-1-l',.18),('asym/asym-mouth-1-r',.22),('asym/asym-nose-1-l',.20),('asym/asym-eye-1-l',.18)]
FALTA=[]
for n,w in ALVOS:
    if os.path.exists(M+'targets/'+n+'.target.gz'): tgt(n,w)
    else: FALTA.append(n)
gv={}
for f,g in zip(BF,BG): gv.setdefault(g,set()).update(f)
cen={g:BV[sorted(v)].mean(0) for g,v in gv.items() if g.startswith('joint')};z0=cen['joint-ground'][1]
S=1.637/(BV[sorted(gv['helper-l-eye'])].mean(0)[1]-z0)
cv=lambda P:np.stack([P[...,0]*S,-P[...,2]*S,(P[...,1]-z0)*S],-1)
rig=json.load(open(M+'rigs/standard/rig.game_engine.json'));wg=json.load(open(M+'rigs/standard/weights.game_engine.json'))['weights'];names=[]
def add(n):
    if n in names: return
    p=rig[n]['parent']
    if p: add(p)
    names.append(n)
for n in rig: add(n)
bi={n:i for i,n in enumerate(names)};par=[bi[rig[n]['parent']] if rig[n]['parent'] else -1 for n in names]
head=np.array([cv(cen[rig[n]['head']['cube_name']]) for n in names]);tail=np.array([cv(cen[rig[n]['tail']['cube_name']]) if rig[n]['tail'].get('cube_name') else head[i]+[0,.1,0] for i,n in enumerate(names)])
BW=np.zeros((len(BV),len(names)))
for n,L in wg.items():
    for v,w in L: BW[v,bi[n]]=w
BW/=BW.sum(1,keepdims=True)+1e-12
def clo(d,f=None,base=None):
    D=(base or A)+d+'/';mh=f or [x for x in os.listdir(D) if x.endswith('.mhclo')][0];sc={};R=[];de=set();mode='';ob=''
    for l in open(D+mh,errors='ignore'):
        s=l.split()
        if not s or s[0][0]=='#': continue
        if s[0] in('x_scale','y_scale','z_scale'): a,b,c=int(s[1]),int(s[2]),float(s[3]);ax='xyz'.index(s[0][0]);sc[ax]=abs(BV[a][ax]-BV[b][ax])/c
        elif s[0]=='obj_file': ob=s[1]
        elif s[0]=='verts': mode='v'
        elif s[0]=='delete_verts': mode='d'
        elif mode=='d':
            i=0
            while i<len(s):
                if i+2<len(s) and s[i+1]=='-': de.update(range(int(s[i]),int(s[i+2])+1));i+=3
                else:
                    if s[i].isdigit(): de.add(int(s[i]))
                    i+=1
        elif mode=='v' and s[0].lstrip('-').isdigit(): R.append([float(x) for x in s])
        elif s[0] not in('material','vertexboneweights_file','name','tag','uuid','z_depth'): mode='' if mode=='v' else mode
    _,T,F,FT,_=obj(D+ob);k=np.array([sc.get(i,1) for i in range(3)]);P=[];W=[]
    for r in R:
        if len(r)==1: i=int(r[0]);P.append(BV[i]);W.append(BW[i])
        else: i=[int(x) for x in r[:3]];w=np.array(r[3:6]);P.append(w@BV[i]+np.array(r[6:9])*k);W.append(np.clip(w,0,None)@BW[i])
    W=np.array(W);W/=W.sum(1,keepdims=True)+1e-12;return np.array(P),T,F,FT,W,de
if __name__=='__main__':
    b=cv(BV[sorted(gv['body'])]);print('altura',b.max(0),b.min(0),'faltam',FALTA);j=lambda n:head[bi[n]].round(3)
    print('cabeca',j('head'),'pescoco',j('neck_01'),'ombro',j('upperarm_l'),'mao',j('hand_l'));e=cv(BV[sorted(gv.get('helper-l-eye',gv['body']))]).mean(0);print('olho',e.round(3),[g for g in gv if 'eye' in g][:8])

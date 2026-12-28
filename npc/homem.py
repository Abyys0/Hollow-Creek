# motorista: corpo MakeHuman (CC0) + roupa CC0, tudo em metros, z pra cima, olhando para -y
import json,gzip,os,numpy as np,bpy,sys
M='/home/claude/npc/ext/mpfb2/src/mpfb/data/';A='/home/claude/npc/mh/'
def obj(p):
    V=[];T=[];F=[];FT=[];G=[];g='';
    for l in open(p,errors='ignore'):
        s=l.split()
        if not s: continue
        if s[0]=='v': V.append([float(x) for x in s[1:4]])
        elif s[0]=='vt': T.append([float(x) for x in s[1:3]])
        elif s[0]=='g': g=s[1] if len(s)>1 else ''
        elif s[0]=='f':
            q=[x.split('/') for x in s[1:]];F.append([int(x[0])-1 for x in q]);FT.append([int(x[1])-1 if len(x)>1 and x[1] else 0 for x in q]);G.append(g)
    return np.array(V,float),np.array(T,float) if T else np.zeros((1,2)),F,FT,G
BV,BT,BF,BFT,BG=obj(M+'3dobjs/base.obj')
def tgt(n,w):
    for l in gzip.open(M+'targets/'+n+'.target.gz','rt'):
        s=l.split()
        if len(s)==4 and s[0][0]!='#': BV[int(s[0])]+=w*np.array([float(x) for x in s[1:]])
md='macrodetails/'
for n,w in((md+'caucasian-male-old',.72),(md+'caucasian-male-young',.28),
 (md+'universal-male-old-averagemuscle-averageweight',.42),(md+'universal-male-old-averagemuscle-maxweight',.26),(md+'universal-male-young-averagemuscle-averageweight',.32),
 (md+'height/male-old-averagemuscle-averageweight-maxheight',.18),(md+'proportions/male-old-averagemuscle-averageweight-uncommonproportions',.12) if os.path.exists(M+'targets/'+md+'proportions/male-old-averagemuscle-averageweight-uncommonproportions.target.gz') else (md+'height/male-old-averagemuscle-averageweight-maxheight',.0),
 ('head/head-fat-incr',.22),('head/head-rectangular',.45),('head/head-age-incr',.35),('neck/neck-double-incr',.45),('neck/neck-scale-horiz-incr',.3),
 ('nose/nose-hump-incr',.55),('nose/nose-point-down',.35),('nose/nose-nostrils-width-incr',.35),
 ('eyes/l-eye-bag-incr',.7),('eyes/r-eye-bag-incr',.8),('eyes/l-eye-eyefold-down',.55),('eyes/r-eye-eyefold-down',.7),('eyes/l-eye-height2-decr',.35),('eyes/r-eye-height2-decr',.45),
 ('mouth/mouth-laugh-lines-in',.6),('mouth/mouth-angles-down',.35),('mouth/mouth-upperlip-volume-decr',.4),('cheek/l-cheek-bones-incr',.3),('cheek/r-cheek-bones-incr',.3),('cheek/l-cheek-inner-decr',.35),('cheek/r-cheek-inner-decr',.35),('chin/chin-width-incr',.3),('chin/chin-prominent-incr',.2),
 ('asym/asym-brown-1-l',.5),('asym/asym-jaw-1-r',.35),('asym/asym-mouth-1-l',.4),('asym/asym-nose-1-r',.5),
 ('eyebrows/eyebrows-trans-down',.35),('forehead/forehead-temple-decr',.3),('stomach/stomach-pregnant-incr',.22),('hands/l-hand-fingers-diameter-incr',.35),('hands/r-hand-fingers-diameter-incr',.35)):
    if w: tgt(n,w)
# grupos auxiliares
gv={}
for f,g in zip(BF,BG): gv.setdefault(g,set()).update(f)
cen={g:BV[sorted(v)].mean(0) for g,v in gv.items() if g.startswith('joint')}
S=.1;z0=cen['joint-ground'][1]
cv=lambda P:np.stack([P[...,0]*S,-P[...,2]*S,(P[...,1]-z0)*S],-1)
rig=json.load(open(M+'rigs/standard/rig.game_engine.json'));wg=json.load(open(M+'rigs/standard/weights.game_engine.json'))['weights']
names=[];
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
def clo(d,f=None):
    D=A+d+'/';mh=f or [x for x in os.listdir(D) if x.endswith('.mhclo')][0];sc={};R=[];de=set();mode='';ob=''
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
        else: mode='' if mode=='v' else mode
    _,T,F,FT,_=obj(D+ob);k=np.array([sc.get(i,1) for i in range(3)]);P=[];W=[]
    for r in R:
        if len(r)==1: i=int(r[0]);P.append(BV[i]);W.append(BW[i])
        else: i=[int(x) for x in r[:3]];w=np.array(r[3:6]);P.append(w@BV[i]+np.array(r[6:9])*k);W.append(np.clip(w,0,None)@BW[i])
    W=np.array(W);W/=W.sum(1,keepdims=True)+1e-12
    return np.array(P),T,F,FT,W,de
PARTS={}
suit=clo('clothes/male_casualsuit05');cap=clo('clothes/toigo_maga_hat');boot=clo('clothes/toigo_ankle_boots_male')
brow=clo('eyebrows/eyebrow009');lash=clo('eyelashes/eyelashes01');eye=clo('eyes/high-poly');hair=clo('hair/short02')
dele=set()|suit[5]|boot[5]
bf=[(f,t) for f,t,g in zip(BF,BFT,BG) if g=='body' and not all(v in dele for v in f)]
_kb=[i for i,n in enumerate(names) if n.startswith(('hand','index','middle','ring','pinky','thumb','head','neck'))];_vis=(BW[:,_kb].sum(1)>.02)|(cv(BV)[:,2]>cv(cen['joint-neck'])[2]-.13)&(np.abs(cv(BV)[:,0])<.12)
bf=[(f,t) for f,t in bf if any(_vis[v] for v in f)]
PARTS['pele']=(BV,BT,[f for f,_ in bf],[t for _,t in bf],BW,0)
for n,p,s in(('roupa',suit,1),('bone',cap,0),('bota',boot,0),('sobranc',brow,0),('cilio',lash,0),('olho',eye,0)): PARTS[n]=(p[0],p[1],p[2],p[3],p[4],s)
if __name__=='__main__':
    print('altura',cv(BV[sorted(gv['body'])]).max(0),cv(BV[sorted(gv['body'])]).min(0));print({k:(len(v[0]),len(v[2])) for k,v in PARTS.items()})
def build(sub=True):
    """objetos blender com grupos de vertices"""
    O={}
    for n,(V,T,F,FT,W,s) in PARTS.items():
        use=sorted({v for f in F for v in f});mp={v:i for i,v in enumerate(use)};me=bpy.data.meshes.new(n);me.from_pydata(cv(V[use]).tolist(),[],[[mp[v] for v in f] for f in F]);uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',np.array([T[t] for f in FT for t in f],np.float32).ravel());me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
        w=W[use]
        for j,b in enumerate(names):
            ix=np.nonzero(w[:,j]>.004)[0]
            if len(ix):
                g=o.vertex_groups.new(name=b)
                for i in ix: g.add([int(i)],float(w[i,j]),'REPLACE')
        if s and sub: m=o.modifiers.new('sub','SUBSURF');m.levels=m.render_levels=1;m.boundary_smooth='PRESERVE_CORNERS'
        O[n]=o
    return O

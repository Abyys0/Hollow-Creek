import json,numpy as np,subprocess,sys
import posto
AT='/home/claude/art';atl={k:json.load(open(AT+'/%s.json'%k)) for k in('prod','signs','decal','mech','q')};atl.update({x:atl['q'] for x in('q_box','q_pap','q_foil','q_sig','q_E')});atl['signE']=atl['signs'];atl['mechE']=atl['mech'];atl['foil']=atl['paper']=atl['prod'];lib=np.load('/mnt/user-data/uploads/Posto 24h/trabalho/lib.npz')
W,M=posto.build(atl,lib);bad={'decal','emit','signE','mechE','strip','q_E'}
T=[a[:,:3] for (g,m),L in W.tri.items() if m not in bad and not m.startswith('cctv') for a in L]
for (g,m),L in W.quads.items():
    for q in L: T.append(q[0][[0,1,2,0,2,3]].astype(np.float32))
# copias entram como caixas simplificadas; sondas na frente de cada produto (embaixo e em cima)
BX={}
for k,t in W.templates.items():
    P=np.concatenate([a[:,:3] for L in t.tri.values() for a in L]);BX[k]=(P.min(0),P.max(0))
ix=np.array([0,2,1,1,2,3,4,5,6,5,7,6,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,2,4,6,1,3,5,3,7,5]);PT=[]
for k,A,g in W.insts:
    lo,hi=BX[k];c=(lo+hi)/2;h=(hi-lo)/2*np.array([.90,.86,.97]);C=np.array([[c[0]+sx*h[0],c[1]+sy*h[1],c[2]+sz*h[2]] for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]);T.append((C@A[:,:3].T+A[:,3])[ix].astype(np.float32))
    for q in(.14,.90): PT.append(A[:,:3]@np.array([c[0],lo[1]-.016,lo[2]+(hi[2]-lo[2])*q])+A[:,3])
PT=np.array(PT,np.float32);open('p.bin','wb').write(np.int32(len(PT)).tobytes()+PT.tobytes())
T=np.concatenate(T).astype(np.float32);open('t.bin','wb').write(np.int32(len(T)//3).tobytes()+T.tobytes())
with open('l.txt','w') as f:
    for l in M['lights']: f.write(' '.join(map(str,[{'area':0,'point':1,'spot':2}[l['k']],*l['p'],*l['d'],*l['s'],l['P'],*l['c'],l['g'],l['sp']]))+'\n')
G=dict(ext=dict(o=[-34,-38,0],h=.4,n=[170,170,24],cf=3),int=dict(o=[-13,0,.15],h=.2,n=[130,117,17],cf=3))
for k,g in G.items():
    print(k,subprocess.run(['./vol','t.bin','l.txt',f'v_{k}.bin',*map(str,g['o']),str(g['h']),*map(str,g['n']),str(g['cf'])],capture_output=True,text=True))
    a=np.fromfile(f'v_{k}.bin',np.float32).reshape(g['n'][2],g['n'][1],g['n'][0],9);print(np.percentile(a[...,:3].max(-1),[50,90,99,99.9,100]),np.percentile(a[...,3:6].max(-1),[90,99,99.9,100]))
json.dump(G,open('vol.json','w'))
print(subprocess.run(['./vol','t.bin','l.txt','probe.bin','p.bin'],capture_output=True,text=True).stdout);a=np.fromfile('probe.bin',np.float32).reshape(-1,6,6);print(np.percentile(a[...,:3].max((1,2)),[1,10,50,90,99,100]))

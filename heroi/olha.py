import pickle,numpy as np,sys;from ver import *;from esq import *
d=pickle.load(open('out/m0.pkl','rb'));O=d['O'];MB=np.concatenate([d['R'],(d['P']-np.einsum('nij,nj->ni',d['R'],HD))[:,:,None]],2)
CB=dict(gola=(.36,.05,.07),visor=(.5,.6,.4),refletor=(.9,.9,.8),jeans=(.12,.2,.35),camisa=(.36,.05,.07),logo=(.8,.7,.4),cracha=(.9,.9,.9),cracha_b=(.9,.9,.9),tenis=(.7,.7,.7),cab=(.75,.5,.4),mao=(.75,.5,.4),olho=(.9,.9,.9),sob=(.1,.07,.05),cil=(.05,.05,.05))
def pos(o): T=(MB[o['K']]*o['W'][:,:,None,None]).sum(1);return np.einsum('nij,nj->ni',T[:,:,:3],o['V'])+T[:,:,3]
ms=[]
for n,o in O.items():
    F=o['F'].astype(int);c=np.float32(CB[n]) if n in CB else o['C'][F].mean(1)**.7
    if n in('sob','cil'): continue
    ms.append((pos(o),F,c))
def pr(vs,W=560,H=700):
    r=[]
    for e,a,f in vs: r.append(vista(ms,e,a,f,W,H))
    return np.hstack(r)
if __name__=='__main__': Image.fromarray(pr([((.0,-1.1,1.5),(0,0,1.42),24),((.75,-.8,1.6),(0,0,1.43),24),((-.3,-3,1.3),(0,0,.9),36),((.7,.9,1.7),(0,0,1.43),24)])).save('/home/claude/pv.jpg')

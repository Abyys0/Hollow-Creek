import sys;from veranim import *;import pose0
def imgs(curls,lans=None,tilt=None):
    L=[]
    for cu in curls:
        st=pose0.st0();st['pel']=HD[BI['pelvis']];st['mao']['r']=(np.array([-.285,-.06,.80]),un(np.array([0.,-.16,-1])),np.array([1.,0,0]),np.array([-.35,1,0.]),cu);R,P=pose(st);ms=[m for m,k in zip(quadro(R,P),CB) if k in('mao','lanterna','refletor')];h=P[BI['middle_01_r']];row=[vista(ms,h+np.array(e)*.45,h+np.array([.0,0,-.02]),26,420,420) for e in((1,-.2,.1),(-1,-.2,.1),(.1,-1,.2),(.3,1,.1),(.4,-.3,1.2))];L.append(np.hstack(row))
    return np.vstack(L)
if __name__=='__main__':
    from ciclos import GRIP
    Image.fromarray(imgs([GRIP])).save('/home/claude/pv.jpg')

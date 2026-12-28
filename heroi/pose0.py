from esq import *
def st0(ab=.0):
    H=HD;return dict(pel=np.array([0,H[BI['pelvis']][1],H[BI['pelvis']][2]]),Rp=np.eye(3),esp=(0,0,0),cab=np.eye(3),mao={q:(np.array([(.285 if q=='l' else -.285),-.06,.80]),np.array([.0,-.16,-1]),np.array([-1.,0,0]) if q=='l' else np.array([1.,0,0]),np.array([.35 if q=='l' else -.35,1,0.]),MAO['solta']) for q in'lr'},pe={q:(np.array([.11 if q=='l' else -.11,HD[BI['foot_l']][1],ANK]),rot([0,0,1],.12 if q=='l' else -.12),0,FW0) for q in'lr'})

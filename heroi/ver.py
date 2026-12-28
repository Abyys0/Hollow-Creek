import sys;sys.path.append('/home/claude/npc')
from ver_ras import *
def tri(F): F=np.asarray(F);return np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]) if F.shape[1]==4 else F
def vista(ms,eye,at,fov=30,W=500,H=700):
    i=Img(W,H,cam(eye,at,fov,H))
    for V,F,c in ms: i.tri(V[tri(F)],np.float32(c))
    return np.asarray(i.pil())

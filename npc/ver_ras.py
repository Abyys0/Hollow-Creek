import numpy as np,ctypes
from PIL import Image,ImageDraw
L=ctypes.CDLL('/home/claude/npc/ras.so');fp=np.ctypeslib.ndpointer(np.float32,flags='C')
L.ras.argtypes=[fp,fp,ctypes.c_int,fp,ctypes.c_int,ctypes.c_int,fp,fp]
def cam(eye,at,fov=45,H=400):
    eye=np.array(eye,float);z=np.array(at,float)-eye;z/=np.linalg.norm(z);x=np.cross(z,[0,0,1]);x/=np.linalg.norm(x);y=np.cross(x,z);R=np.stack([x,y,z]);return np.concatenate([np.hstack([R,-(R@eye)[:,None]]).ravel(),[H*.5/np.tan(np.radians(fov/2))]]).astype(np.float32)
LU=np.array([.4,-.5,.8]);LU/=np.linalg.norm(LU)
class Img:
    def __init__(s,W,H,M): s.W,s.H,s.M=W,H,M;s.Z=np.zeros(W*H,np.float32);s.O=np.tile(np.float32([.30,.33,.36]),W*H)
    def tri(s,P,C):
        P=np.ascontiguousarray(P,np.float32);n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;d=np.abs(n@LU)*.35+np.clip(n@LU,0,1)*.2+.40+.12*n[:,2];C=np.ascontiguousarray(np.broadcast_to(C,(len(P),3))*d[:,None],np.float32);L.ras(P.reshape(-1),C.reshape(-1),len(P),s.M,s.W,s.H,s.Z,s.O)
    def pil(s,t=None):
        i=Image.fromarray((np.clip(s.O.reshape(s.H,s.W,3),0,1)**.6*255).astype(np.uint8))
        if t: ImageDraw.Draw(i).text((5,4),t,fill=(255,240,120))
        return i

import numpy as np,ctypes
L=ctypes.CDLL('/home/claude/heroi/libuvr.so');fp=np.ctypeslib.ndpointer(np.float32,flags='C');bp=np.ctypeslib.ndpointer(np.uint8,flags='C');L.uvr.argtypes=[fp,fp,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_int,fp,bp]
def uvr(U,F,A,W,H):
    F=F.astype(int);u=np.ascontiguousarray(U[F],np.float32).reshape(-1);a=np.ascontiguousarray(A[F],np.float32);n=A.shape[1];O=np.zeros(W*H*n,np.float32);M=np.zeros(W*H,np.uint8);L.uvr(u,a.reshape(-1),len(F),n,W,H,O,M);return O.reshape(H,W,n),M.reshape(H,W)>0

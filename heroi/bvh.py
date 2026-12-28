# captura de movimento CMU -> ciclos para o esqueleto do jogo
import numpy as np
from scipy.spatial.transform import Rotation as Ro
def le(p):
    L=open(p).read().split('\n');J=[];st=[];i=0;ch=0
    while not L[i].startswith('MOTION'):
        s=L[i].split();i+=1
        if not s: continue
        if s[0] in('ROOT','JOINT'): J.append(dict(n=s[1],p=st[-1] if st else -1,c=None));st.append(len(J)-1)
        elif s[0]=='End': st.append(-9)
        elif s[0]=='OFFSET' and st and st[-1]!=-9: J[st[-1]]['o']=np.array([float(x) for x in s[1:4]])
        elif s[0]=='CHANNELS': J[st[-1]]['c']=(ch,s[2:]);ch+=int(s[1])
        elif s[0]=='}': st.pop()
    n=int(L[i+1].split()[1]);dt=float(L[i+2].split()[2]);D=np.array([[float(x) for x in l.split()] for l in L[i+3:i+3+n] if l.strip()]);F=len(D);P=np.zeros((F,len(J),3));R=np.zeros((F,len(J),3,3))
    for k,j in enumerate(J):
        a,c=j['c'];ro=[x for x in c if 'rot' in x];r=Ro.from_euler(''.join(x[0] for x in ro).upper(),D[:,[a+c.index(x) for x in ro]],degrees=True).as_matrix()
        if j['p']<0: P[:,k]=D[:,a:a+3];R[:,k]=r
        else: q=j['p'];P[:,k]=P[:,q]+np.einsum('fij,j->fi',R[:,q],j['o']);R[:,k]=np.einsum('fij,fjk->fik',R[:,q],r)
    return [j['n'] for j in J],P,R,dt
if __name__=='__main__':
    import sys
    for f in ('016/16_15','016/16_16','016/16_21','016/16_31','016/16_32','016/16_47','016/16_58','016/16_35','016/16_36','016/16_45','016/16_55','002/02_01','002/02_03','007/07_01','008/08_01','035/35_01'):
        try: n,P,R,dt=le('/home/claude/npc/ext/cmu-mocap/data/'+f+'.bvh')
        except Exception as e: print(f,e);continue
        h=P[:,0];v=np.linalg.norm(np.diff(h[:,[0,2]],axis=0),axis=1)/dt;l=np.linalg.norm(P[0,n.index('LeftUpLeg')]-P[0,n.index('LeftLeg')])+np.linalg.norm(P[0,n.index('LeftLeg')]-P[0,n.index('LeftFoot')]);print(f,len(P),round(dt,4),'vel/perna',round(float(np.median(v)/l),2),'perna',round(float(l),2))
    print(n)

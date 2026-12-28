import pickle,numpy as np,subprocess,os
NX,NY,X0,Y0,C=2520,2680,-31.5,-33.5,.025
def gera():
    tri,quads,insts,tpl,M=pickle.load(open('/home/claude/v16/w.pkl','rb'));T=[a[:,:3] for (g,m),L in tri.items() if not g.startswith('dyn') and m not in('decal','strip') for a in L]
    T+=[q[0][[0,1,2,0,2,3]].astype(np.float32) for (g,m),L in quads.items() for q in L if m not in('asphalt','road','dirt','floor','ceil')]
    B={k:np.concatenate([a[:,:3] for L in t.tri.values() for a in L]) for k,t in tpl.items()};T+=[(B[k]@A[:,:3].T+A[:,3]).astype(np.float32) for k,A,g in insts]
    np.concatenate(T).astype('<f4').tofile('/tmp/colt.bin');subprocess.run(['/home/claude/cena/colis','/tmp/colt.bin','/tmp/col.bin'],check=True);os.remove('/tmp/colt.bin');return np.fromfile('/tmp/col.bin',np.uint8).reshape(NY,NX),M
def mapa():
    m,_=gera();return m.tobytes()
if __name__=='__main__':
    import cv2
    m,M=gera();cv2.imwrite('/home/claude/v16/col.png',(m*120)[::-1])
    # espaco livre: circulo do jogador r=.22 (alto) e .12 (baixo) + paredes; tudo que e visitavel precisa ser alcancavel
    s=np.zeros_like(m)
    for a,b,c,d,*_ in M['solids']: s[max(0,int((b-Y0)/C)):max(0,int((d-Y0)/C)),max(0,int((a-X0)/C)):max(0,int((c-X0)/C))]=1
    d2=cv2.distanceTransform(((m<2)&(s==0)).astype(np.uint8),cv2.DIST_L2,5)*C;d1=cv2.distanceTransform((m!=1).astype(np.uint8),cv2.DIST_L2,5)*C;L=((d2>.22)&(d1>.12)).astype(np.uint8)
    n,lab=cv2.connectedComponents(L,connectivity=4);p=lambda x,y:lab[int((y-Y0)/C),int((x-X0)/C)];r0=p(-9,-24.4);print('regiao',r0,'livre',L.mean())
    for q in M['places']: print(q['n'],p(*q['p'][:2])==r0,round(float(d2[int((q['p'][1]-Y0)/C),int((q['p'][0]-X0)/C)]),2))
    for n_,(x,y) in dict(caixa=(8.6,3.4),box=(8.3,17.7),estoque=(-1,21.4),ilha=(-11.8,6),beco=(-3,26.5),cama=(-6,17),mata=(28,5),mataN=(0,31.5)).items(): print(n_,p(x,y)==r0)
    # placas flutuantes: obstaculos altos sem nada embaixo nao importam; mostra ilhas pequenas perdidas

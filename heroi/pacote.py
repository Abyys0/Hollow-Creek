# protagonista -> pacote do jogo
import numpy as np,gzip,sys
from PIL import Image
sys.path.append('/home/claude/npc')
import importlib.util as iu
_s=iu.spec_from_file_location('npcpac','/home/claude/npc/pacote.py');_m=iu.module_from_spec(_s);_s.loader.exec_module(_m);malha=_m.malha
P='/home/claude/heroi/out/'
def pacote_heroi(put,T):
    D=np.load(P+'final.npz');H=dict(malhas=[])
    for m in('camisa','jeans','tenis','mao','acess','cor','lanterna','refletor','cab','olho','cil','cabelo','sobr'):
        q=lambda k:D[m+'|'+k];w=np.round(q('W')*255).astype(np.uint8);h=malha(put,'j'+m,q('V'),q('N'),np.clip(q('A'),0,1),np.clip(q('C'),0,1),q('U'),q('F'),(q('K'),w,q('B').astype('<f4')));h['m']=m;H['malhas'].append(h)
    H['osso']=dict(par=D['par'].tolist(),head=np.round(D['head'],5).tolist(),nm=[str(x) for x in D['names']]);H['lant']=dict(c=np.round(D['lc'],5).tolist(),d=np.round(D['ld'],5).tolist(),p=np.round(D['lp'],5).tolist())
    C=np.load(P+'ciclos.npz');H['cic']={}
    for n in('parado','anda','corre','agacha','agachado'): Q=C[n+'_Q'];put('n:jq_'+n,gzip.compress((Q*32767).round().astype('<i2').tobytes(),7));H['cic'][n]=dict(n=len(Q),p=np.round(C[n+'_P'],4).tolist())
    im=lambda n:Image.open(P+n+'.png')
    T('h_pele',im('h_pele').convert('RGB'),86);T('h_camisa',im('h_camisa').convert('RGB'),86);T('h_jeans',im('h_jeans').convert('RGB'),84);T('h_jeansn',im('h_jeansn').convert('RGB'),84,s=0);T('h_tenis',im('h_tenis').convert('RGB'),84);T('h_acess',im('h_acess').convert('RGBA'),90);T('h_olho',im('h_olho').convert('RGBA'),90);T('h_fios',im('h_fios').convert('RGBA'),92,s=0);T('h_poros',im('h_poros').convert('RGB'),90,s=0);T('h_pique',im('h_pique').convert('RGB'),90,s=0)
    return H

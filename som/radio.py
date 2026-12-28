# programa do radio: valsa velha original, estacao de numeros, estatica -> laco longo com cara de AM de 1994
from u import *
import mido,subprocess
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
def midi(trilhas,bpm,nome):
    """trilhas: lista de (programa, canal, [(inicio_batidas, dur_batidas, nota, vel)])"""
    m=mido.MidiFile(ticks_per_beat=480);tk=mido.MidiTrack();m.tracks.append(tk);tk.append(mido.MetaMessage('set_tempo',tempo=int(6e7/bpm)))
    ev=[]
    for prog,ch,notas,extra in trilhas:
        ev.append((0,0,mido.Message('program_change',program=prog,channel=ch)))
        for cc,v in extra: ev.append((0,0,mido.Message('control_change',control=cc,value=v,channel=ch)))
        for a,d,n,v in notas: ev.append((int(a*480),1,mido.Message('note_on',note=int(n),velocity=int(v),channel=ch)));ev.append((int((a+d)*480),0,mido.Message('note_off',note=int(n),velocity=0,channel=ch)))
    ev.sort(key=lambda e:(e[0],e[1]));t=0
    for tt,_,msg in ev: msg.time=tt-t;t=tt;tk.append(msg)
    m.save('wav/%s.mid'%nome);subprocess.run(['fluidsynth','-ni','-q','-g','0.5','-R','1','-C','1','-r',str(SR),'-F','wav/%s_raw.wav'%nome,SF,'wav/%s.mid'%nome],check=True,capture_output=True);x=ld('wav/%s_raw.wav'%nome);return x
CH={'Dm':[50,62,65,69],'Gm':[43,62,67,70],'A7':[45,61,64,67],'Bb':[46,62,65,70],'Em7b5':[40,62,67,70],'F':[41,60,65,69],'C7':[48,60,64,70],'A7b9':[45,61,67,70],'Bbm':[46,61,65,70],'Dm/A':[45,62,65,69]}
PROG=['Dm','Dm','Gm','Gm','A7','A7','Dm','Dm','Bb','Bb','Gm','Gm','Em7b5','A7','Dm','A7','F','F','C7','C7','Bb','Gm','A7','A7b9','Dm','Dm','Gm','Bbm','Dm/A','A7','Dm','Dm']
MEL=[[(74,2),(72,1)],[(69,3)],[(70,2),(74,1)],[(79,3)],[(76,2),(73,1)],[(69,2),(67,1)],[(65,2),(64,1)],[(62,3)],
     [(65,2),(70,1)],[(74,3)],[(74,2),(72,1)],[(70,3)],[(67,2),(70,1)],[(73,2),(76,1)],[(77,2),(76,1)],[(74,1),(73,1),(76,1)],
     [(72,2),(69,1)],[(77,3)],[(76,2),(72,1)],[(70,3)],[(74,2),(77,1)],[(79,2),(74,1)],[(73,2),(76,1)],[(70,3)],
     [(74,2),(72,1)],[(69,3)],[(70,2),(74,1)],[(73,3)],[(69,2),(65,1)],[(64,2),(61,1)],[(62,3)],[(62,3)]]
r=np.random.default_rng(66)
def valsa(bpm=66,trans=0,caixa=False,nome='valsa'):
    bx=[];pd=[];ml=[];vb=[];cb=[]
    for b,c in enumerate(PROG):
        t0=b*3;nn=CH[c]
        bx.append((t0,1.0,nn[0]-12+12*(nn[0]<40)+trans,62+r.integers(-5,5)));
        for k in(1,2):
            for q in nn[1:]: bx.append((t0+k+r.normal(0,.015),.7,q-12+trans,40+r.integers(-6,6)))
        for q in nn[1:]: pd.append((t0,3.05,q+trans,38))
        t=t0
        for n_,d in MEL[b]:
            ml.append((t+r.normal(0,.012),d*.96,n_+trans+(12 if caixa else 0),70+r.integers(-8,8)));vb.append((t,d,n_+trans-12,34));t+=d
    if caixa: return midi([(10,0,ml,[(91,30)]),(48,1,[(a,d,n-12,v*.7) for a,d,n,v in pd],[(91,60)])],bpm,nome)
    return midi([(0,0,bx,[(91,40)]),(49,1,pd,[(91,70),(11,90)]),(8,2,ml,[(91,50)]),(11,3,vb,[(91,40)]),(71,4,[(a,d,n,v*.45) for a,d,n,v in ml],[(91,40)])],bpm,nome)
def gira(x,taxa=.55,prof=.0025,flut=.0006):
    """wow e flutter: resampling com velocidade variavel"""
    n=len(x);tt=np.arange(n)/SR;v=1+prof*np.sin(2*np.pi*taxa*tt+r.random()*6)+flut*np.sin(2*np.pi*7.3*tt)+prof*.6*(suave(n,.3)-.5);pos=np.cumsum(v);pos=pos[pos<n-2];return np.interp(pos,np.arange(n),x)
def am(x,band=(260,3100),drive=2.2,chiado=.035,fade=True,q=None):
    """transmissao AM ruim: banda estreita, saturacao, desvanecimento, estalos, assobio"""
    n=len(x);y=bp(x,*band,3);y=sat(y/np.abs(y).max()*drive,1.2);fd=suave(n,.12,.45,1.,3) if fade else np.ones(n);y=y*fd
    st=bp(wn(n),400,4500,2)*chiado*(1.5-fd)*(1 if q is None else 1+2.5*(1-q[:n]));cr=np.zeros(n);m=int(n/SR*9)
    for i in r.integers(0,n-500,m): cr[i:i+40]+=r.normal(0,1,40)*np.exp(-np.arange(40)/6)*r.lognormal(-1.5,.8)
    st+=bp(cr,500,5000)*.6;ft=np.cumsum(1800+700*np.sin(np.arange(n)/SR*.07*2*np.pi)+300*suave(n,.05))/SR;wh=np.sin(2*np.pi*ft)*.004*suave(n,.08,0,1)**2
    y=y+st+wh;y=res(y,820,1.4,.5)+res(y,2100,2.,.25)+y*.6;return hp(y,180,2)
def estatica(d,dens=1.):
    n=int(d*SR);y=bp(wn(n),300,4000,2)*.045*(1+.5*suave(n,.6));cr=np.zeros(n)
    for i in r.integers(0,n-500,int(d*40*dens)): cr[i:i+60]+=r.normal(0,1,60)*np.exp(-np.arange(60)/9)*r.lognormal(-1.8,.9)
    tt=np.arange(n)/SR;sw=np.cumsum(np.interp(tt,[0,d],[r.uniform(600,2500),r.uniform(600,2500)]))/SR;y+=np.sin(2*np.pi*sw)*.012*suave(n,.4)**2+bp(cr,400,5000)*.5;return y
def voz(txt,arq,vel=95,tom=28,v='en-us+f4'):
    subprocess.run(['espeak-ng','-v',v,'-s',str(vel),'-p',str(tom),'-g','8','-w','wav/%s.wav'%arq,txt],check=True);x=ld('wav/%s.wav'%arq);return x/np.abs(x).max()
if __name__=='__main__':
    A=valsa();A=gira(A);B=valsa(54,-5,True,'ninar');B=gira(B,.33,.006,.001)
    # quebra a canção de ninar: notas faltando e queda de rotacao no fim
    n=len(B);tt=np.arange(n)/SR;q=np.ones(n)
    for i in r.integers(0,n-SR,5): q[i:i+int(.4*SR)]*=.15
    q=lp(q,8,1);B=B*q
    def cai(x,d=4.):
        n=len(x);k=int(d*SR);v=np.r_[np.ones(n-k),np.linspace(1,.35,k)];p=np.cumsum(v);p=p[p<n-2];y=np.interp(p,np.arange(n),x);return y*np.r_[np.ones(len(y)-int(1.5*SR)),np.linspace(1,0,int(1.5*SR))]
    A=cai(A[:int(len(A)*.97)],5)
    # estacao de numeros
    sig=valsa(60,12,True,'sinal')[:int(9.5*SR)];sig=gira(sig,.8,.004)
    nums='four. seven. one.    nine. nine. three.    zero. two. six.'
    v1=voz('Attention.','v0',90,22);v2=voz(nums,'v1',80,20);v3=voz('Hollow Creek. three. oh. seven.','v2',82,18);v4=voz('Do not look at their eyes.','v3',72,10,'en-us+m3')
    def nv(x,semi): 
        import pedalboard as pb;return pb.Pedalboard([pb.PitchShift(semitones=semi)])(x.astype(np.float32)[None],SR)[0]
    v4=nv(v4,-4);v2=nv(v2,-1.5)
    ce=lambda s:np.zeros(int(s*SR))
    num=np.concatenate([sig*.8,ce(.8),sig[:int(4.7*SR)]*.8,ce(1.2),v1*.7,ce(1.0),v2*.7,ce(1.4),v3*.7,ce(2.0),v2*.7,ce(2.5),v4*.75,ce(1.5)])
    num=num+np.sin(2*np.pi*1000*np.arange(len(num))/SR)*.0  
    # sussurro ao contrario no meio da estatica
    rv=voz('they are already inside the store. they are already inside.','v4',70,5,'en-us+whisper')[::-1];rv=bp(rv,500,3500)*.5
    drone=np.sin(2*np.pi*55*t(22))*.0;sp=ld('ext/sp/etc/samples/ambi_haunted_hum.flac');sp=np.tile(sp,int(22*SR/len(sp))+1)[:int(22*SR)]*suave(int(22*SR),.2,.2,1)
    meio=estatica(22,1.3);coloca(meio,rv*.35,int(6*SR));meio+=bp(sp,100,2000)*.2
    partes=[estatica(5),am(A,drive=2.0)*.9,estatica(3.5,1.6),am(num,(300,2800),2.8,.06)*.9,meio,estatica(2),am(B,(240,3000),1.8,.04,q=np.r_[q,np.ones(max(0,len(B)-len(q)))])*.9,estatica(6,1.4)]
    # emenda com cruzamentos
    out=partes[0]
    for p in partes[1:]:
        k=int(1.2*SR);w=np.linspace(0,1,k);out=np.r_[out[:-k],out[-k:]*(1-w)+p[:k]*w,p[k:]]
    out=loop(out,2.5);x=salva('radio',out,alvo=-20,kbps=64);print('radio s',len(x)/SR)

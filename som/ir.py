# respostas de sala por zona (so reflexoes: o som direto vem do panner do jogo)
from u import *
import pyroomacoustics as pra
BANDAS=np.array([125,250,500,1000,2000,4000,8000])
def tail(n,t60,ini,seed):
    """cauda difusa estereo com T60 por banda"""
    r=np.random.default_rng(seed);o=np.zeros((n,2));tt=np.arange(n)/SR
    for c in range(2):
        w=r.standard_normal(n);acc=np.zeros(n)
        for i,(f,T) in enumerate(zip(BANDAS,t60)):
            lo=f/np.sqrt(2);hi=min(f*np.sqrt(2),23000);b=bp(w,lo,hi,2) if i>0 else lp(w,hi,3);acc+=b*np.exp(-6.91*tt/T)
        o[:,c]=acc
    fi=np.clip((tt-ini)/.035,0,1);return o*fi[:,None]**2
def sala(n,dim,mat,t60,larg=.17,ordem=8,mix_t=.07,ganho_tail=1.,dur=None,ar=True):
    room=pra.ShoeBox(dim,fs=SR,materials=pra.make_materials(**mat),max_order=ordem,air_absorption=ar)
    src=np.array(dim)*[.37,.41,.45];src[2]=1.4;room.add_source(src)
    c=np.array(dim)*[.61,.57,0];c[2]=1.62;mic=np.array([c+[-larg/2,0,0],c+[larg/2,0,0]]).T;room.add_microphone_array(mic);room.compute_rir()
    e=[np.asarray(room.rir[i][0]) for i in range(2)];L=max(len(x) for x in e);E_=np.zeros((L,2))
    for i in range(2): E_[:len(e[i]),i]=e[i]
    d=np.linalg.norm(src-c);i0=int((d/343)*SR)+40+60;E_[:i0+12]=0      # tira o direto
    dur=dur or max(t60)*1.25;N=int(dur*SR);early=np.zeros((N,2));m=min(N,L);early[:m]=E_[:m];tc=np.arange(N)/SR;early*=np.clip((mix_t+.02-tc)/.04,0,1)[:,None]
    tl=tail(N,t60,mix_t*.7,hash(n)%999);re=rms(early[int(.005*SR):int(mix_t*SR)])+1e-9;tl*=re/rms(tl[int(mix_t*SR):int((mix_t+.02)*SR)])*.8*ganho_tail
    ir=early+tl;ir/=np.sqrt(np.sum(ir**2)/2);ir*=.6;sf.write('wav/ir_%s.wav'%n,ir.astype(np.float32),SR,subtype='FLOAT')
    subprocess.run(['ffmpeg','-v','error','-y','-i','wav/ir_%s.wav'%n,'-c:a','libopus','-b:a','96k','out/ir_%s.ogg'%n],check=True);print(n,'T60',t60,'dur',dur)
M=lambda **k:k
if __name__=='__main__':
    sala('loja',[26.1,15.0,3.9],M(ceiling='ceiling_fissured_tile',floor='linoleum_on_concrete',east='plasterboard',west='plasterboard',north='glass_window',south='plasterboard'),[1.0,.95,.85,.80,.72,.6,.45],ordem=7)
    sala('banheiro',[3.9,4.0,3.0],M(ceiling='plasterboard',floor='ceramic_tiles',east='ceramic_tiles',west='ceramic_tiles',north='ceramic_tiles',south='ceramic_tiles'),[1.3,1.35,1.4,1.4,1.3,1.1,.85],ordem=14)
    sala('corredor',[2.15,8.2,3.0],M(ceiling='plasterboard',floor='concrete_floor',east='rough_concrete',west='rough_concrete',north='rough_concrete',south='rough_concrete'),[1.1,1.0,.95,.9,.85,.7,.5],ordem=14)
    sala('camara',[16.0,5.0,2.8],M(ceiling='ceiling_metal_panel',floor='concrete_floor',east='hard_surface',west='hard_surface',north='hard_surface',south='hard_surface'),[1.4,1.3,1.25,1.2,1.1,.95,.75],ordem=10)
    sala('estoque',[12.0,3.2,3.5],M(ceiling='rough_concrete',floor='concrete_floor',east='rough_concrete',west='rough_concrete',north='rough_concrete',south='rough_concrete'),[.9,.85,.75,.70,.62,.52,.40],ordem=12)
    sala('escritorio',[7.7,4.1,2.8],M(ceiling='ceiling_fissured_tile',floor='carpet_cotton',east='plasterboard',west='plasterboard',north='plasterboard',south='plasterboard'),[.55,.45,.38,.34,.32,.30,.26],ordem=12)
    # exterior: rebatida curta na marquise e no predio + cauda escura da mata
    N=int(3.2*SR);o=np.zeros((N,2));r=np.random.default_rng(7)
    for d,g,pan in((.012,.45,-.3),(.019,.38,.4),(.034,.30,.1),(.047,.22,-.5),(.071,.20,.6),(.093,.12,-.2),(.14,.10,.3),(.21,.07,-.4),(.29,.06,.5)):
        i=int(d*SR);k=lp(r.standard_normal(64)*np.exp(-np.arange(64)/10),6000)*g;o[i:i+64,0]+=k*(1-pan)*.7;o[i:i+64,1]+=k*(1+pan)*.7
    tl=tail(N,[2.6,2.4,2.1,1.8,1.4,1.0,.6],.06,11);tl[:,0]=lp(tl[:,0],5000);tl[:,1]=lp(tl[:,1],5000);o+=tl/rms(tl[int(.1*SR):int(.2*SR)])*.045;o/=np.sqrt(np.sum(o**2)/2);o*=.6
    sf.write('wav/ir_fora.wav',o.astype(np.float32),SR,subtype='FLOAT');subprocess.run(['ffmpeg','-v','error','-y','-i','wav/ir_fora.wav','-c:a','libopus','-b:a','96k','out/ir_fora.ogg'],check=True)

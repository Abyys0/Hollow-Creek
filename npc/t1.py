import rend;rend.clean();import homem,glob
O=homem.build();A=homem.A;g=lambda p:glob.glob(A+p)[0]
M=dict(pele=rend.mat('p',g('skins/old_caucasian_male/*diffuse.png'),rough=.5),roupa=rend.mat('r',g('clothes/male_casualsuit05/*diffuse.png'),rough=.85,nrm=g('clothes/male_casualsuit05/*normal.png')),bone=rend.mat('b',g('clothes/toigo_maga_hat/*.jpg')),bota=rend.mat('bo',g('clothes/toigo_ankle_boots_male/BootsAnkleM.png'),nrm=g('clothes/toigo_ankle_boots_male/BootsAnkle-norm.png')),sobranc=rend.mat('s',g('eyebrows/eyebrow009/*.png'),alpha=True),cilio=rend.mat('c',g('eyelashes/eyelashes01/*.png'),alpha=True),olho=rend.mat('o',g('eyes/materials/grey_eye.png'),rough=.1,alpha=True),cabelo=rend.mat('h',g('hair/short02/*diffuse.png'),alpha=True))
for k,o in O.items(): o.data.materials.append(M[k])
rend.scene();rend.shot('out/h1.png',(1.2,-4,1.4),(0,0,.95),50);rend.scene.__defaults__;import bpy
bpy.context.scene.render.resolution_x=900
rend.shot('out/h2.png',(.35,-1.0,1.72),(0,-.05,1.66),55)

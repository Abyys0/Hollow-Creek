import json,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
N=1024;im=Image.new('RGB',(N,N),(20,20,20));d=ImageDraw.Draw(im);R={};F1='alfa-slab-one.ttf';F2='oswald.ttf';f=lambda p,s:ImageFont.truetype(p,s)
def put(n,x,y,i): im.paste(i,(x,y));R[n]=(x/N,1-(y+i.size[1])/N,(x+i.size[0])/N,1-y/N)
# placa
p=Image.new('RGB',(480,240),(206,202,188));q=ImageDraw.Draw(p)
for y in range(240): q.line((0,y,480,y),fill=(int(150+56*min(1,y/110)),int(172+30*min(1,y/110)),int(196-8*min(1,y/110))))
q.polygon([(0,96),(60,60),(110,88),(180,40),(240,84),(320,48),(390,90),(440,66),(480,92),(480,112),(0,112)],fill=(128,150,150));q.rounded_rectangle((5,5,474,234),14,outline=(30,52,96),width=5);q.text((240,34),'HOLLOW COUNTY',font=f(F2,34),fill=(24,44,92),anchor='mm');q.text((243,131),'7KT·402',font=f(F2,118),fill=(150,150,150),anchor='mm');q.text((240,128),'7KT·402',font=f(F2,118),fill=(22,38,84),anchor='mm');q.text((240,214),'THE QUIET STATE',font=f(F2,24),fill=(24,44,92),anchor='mm')
for x in(70,410):
    for y in(24,216): q.ellipse((x-8,y-8,x+8,y+8),fill=(70,68,64))
q.rectangle((420,170,462,200),fill=(170,60,30));q.text((441,185),'94',font=f(F2,22),fill=(240,230,200),anchor='mm')
a=np.asarray(p).astype(float);r=np.random.default_rng(1);z=np.asarray(Image.fromarray((r.random((12,24))*255).astype(np.uint8)).resize((480,240),Image.BICUBIC))/255.;a*=(.62+.45*z)[...,None];put('placa',8,8,Image.fromarray(a.clip(0,255).astype(np.uint8)))
# painel de instrumentos
p=Image.new('RGB',(720,230),(6,8,7));q=ImageDraw.Draw(p);G=(150,235,190)
def rel(cx,cy,ra,n,t,lab,v,sub):
    q.ellipse((cx-ra,cy-ra,cx+ra,cy+ra),outline=(50,80,64),width=3)
    for i in range(n*5+1):
        an=np.radians(225-270*i/(n*5));L=.80 if i%5==0 else .89;q.line((cx+ra*L*np.cos(an),cy-ra*L*np.sin(an),cx+ra*.95*np.cos(an),cy-ra*.95*np.sin(an)),fill=G,width=3 if i%5==0 else 1)
    for i,l in enumerate(lab): an=np.radians(225-270*i/(len(lab)-1));q.text((cx+ra*.63*np.cos(an),cy-ra*.63*np.sin(an)),l,font=f(F2,int(ra*.19)),fill=G,anchor='mm')
    q.text((cx,cy+ra*.48),sub,font=f(F2,int(ra*.17)),fill=G,anchor='mm')
    if v is not None: an=np.radians(225-270*v);q.line((cx,cy,cx+ra*.78*np.cos(an),cy-ra*.78*np.sin(an)),fill=(255,96,30),width=5);q.ellipse((cx-9,cy-9,cx+9,cy+9),fill=(25,25,25))
rel(150,115,104,10,0,[str(i*10) for i in range(11)],None,'MPH');rel(360,70,58,4,0,['E','½','F'],.17,'FUEL');rel(360,175,50,4,0,['C','','H'],.45,'TEMP');rel(560,115,104,4,0,['0','20','40','60','80'],.5,'OIL')
q.rectangle((105,150,195,172),fill=(18,22,20));q.text((150,161),'187 402',font=f(F2,20),fill=(210,220,210),anchor='mm');put('painel',8,260,p.filter(ImageFilter.GaussianBlur(.5)))
p=Image.new('RGB',(280,90),(10,10,11));q=ImageDraw.Draw(p);q.rectangle((14,12,266,46),fill=(28,60,44));q.text((140,29),'54 60 70 80 100 130 160',font=f(F2,22),fill=(190,240,205),anchor='mm');q.rectangle((170,12,174,46),fill=(255,80,30))
for i in range(5): q.rounded_rectangle((18+i*50,56,58+i*50,80),4,fill=(120,118,112))
put('radio',740,260,p)
p=Image.new('RGB',(480,120),(150,34,26));q=ImageDraw.Draw(p);q.text((240,42),'HOLLOW CREEK',font=f(F1,46),fill=(232,222,196),anchor='mm');q.text((240,90),"COUNTY FAIR 1991",font=f(F2,34),fill=(232,222,196),anchor='mm');a=np.asarray(p).astype(float);z=np.asarray(Image.fromarray((r.random((9,30))*255).astype(np.uint8)).resize((480,120),Image.BICUBIC))/255.;a=a*(.55+.5*z)[...,None]+60*(1-z)[...,None];put('adesivo',500,8,Image.fromarray(a.clip(0,255).astype(np.uint8)))
im.save('carro.png');json.dump(R,open('carro.json','w'))

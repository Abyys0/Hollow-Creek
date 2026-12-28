import base64,re
S='/home/claude/posto/';h=open(S+'src/index.html').read();j=open(S+'game.js').read().replace('</script','<\\/script')
f=''
for fam,p in(('Alfa Slab One','alfa-slab-one'),('Oswald','oswald')): f+="@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2')}"%(fam,base64.b64encode(open(S+f'node_modules/@fontsource/{p}/files/{p}-latin-400-normal.woff2','rb').read()).decode())
h=h.replace('/*FONTES*/',f);d=base64.b64encode(open('dados.bin','rb').read()).decode()
a,b=h.split('/*DADOS*/');c,e=b.split('/*JOGO*/');o=a+d+c+j+e
open('/mnt/user-data/outputs/Posto 24h/Posto 24h.html','w').write(o);print(len(o)/1e6,'MB')

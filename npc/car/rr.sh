cd /home/claude/npc/car; python3 caminhao.py | tail -1 && (python3 ver.py 0 dhb; python3 ver.py 0.95 egi) >/tmp/v.log 2>&1; grep -i error /tmp/v.log; python3 -c "
from PIL import Image
S=Image.new('RGB',(2000,1800))
for i,k in enumerate('dhbegi'): S.paste(Image.open('/home/claude/npc/out/c_%s.png'%k).convert('RGB'),(i%2*1000,i//2*600))
S.save('/home/claude/npc/out/c.jpg')"

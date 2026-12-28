python3 teste1.py "$1" "$2" "$3" 2>&1 | tail -1
python3 - <<'P'
from PIL import Image
a=Image.open('/home/claude/heroi/out/t1.png').convert('RGB');b=Image.open('/home/claude/heroi/out/t2.png').convert('RGB');S=Image.new('RGB',(1540,900));S.paste(a,(0,0));S.paste(b,(640,0));S.save('/home/claude/pv.jpg')
P

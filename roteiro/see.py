import pymupdf,sys
from PIL import Image
d=pymupdf.open('r.pdf');a,b=int(sys.argv[1]),int(sys.argv[2]);dpi=int(sys.argv[3]) if len(sys.argv)>3 else 80
I=[]
for i in range(a-1,b):
    p=d[i].get_pixmap(dpi=dpi);I.append(Image.frombytes('RGB',(p.width,p.height),p.samples))
w,h=I[0].size;c=min(4,len(I));S=Image.new('RGB',(c*(w+8),(len(I)+c-1)//c*(h+8)),(90,90,90))
for k,im in enumerate(I): S.paste(im,(k%c*(w+8),k//c*(h+8)))
S.save('see.png');print(len(d),S.size)

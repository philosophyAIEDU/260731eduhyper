import sys,os
from PIL import Image,ImageDraw,ImageFont
src='C:/Users/user/261014dongshin/260731eduhyper/1_작업할 영상'
rows=[l.strip().split('|',1) for l in open('srcmap.txt',encoding='utf-8') if l.strip()]
f=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',56)
os.makedirs('thumbs',exist_ok=True)
ims=[]
for n,name in rows:
    im=Image.open(os.path.join(src,name)).convert('RGB'); im.thumbnail((640,640))
    c=Image.new('RGB',(640,640),(90,90,90)); c.paste(im,((640-im.width)//2,(640-im.height)//2))
    d=ImageDraw.Draw(c); d.rectangle([0,0,90,66],fill='white'); d.text((6,2),n,fill='red',font=f)
    c.save(f'thumbs/{n}.jpg',quality=85); ims.append(c)
for s in range(0,len(ims),12):
    sheet=Image.new('RGB',(640*4,640*3),'black')
    for k,c in enumerate(ims[s:s+12]): sheet.paste(c,((k%4)*640,(k//4)*640))
    sheet.save(f'sheet{s//12+1}.jpg',quality=80)

import os
from PIL import Image
src='C:/Users/user/261014dongshin/260731eduhyper/1_작업할 영상/'
m=dict(l.strip().split('|',1) for l in open('srcmap.txt',encoding='utf-8'))
out='../../../remotion/public/nanobanana3-prof/img/'
for l in open('order.txt',encoding='utf-8'):
    n,old,*_=l.split()
    im=Image.open(src+m[old]).convert('RGB'); im.thumbnail((2400,2400),Image.LANCZOS)
    im.save(out+n+'.jpg',quality=90); print(n,im.size)

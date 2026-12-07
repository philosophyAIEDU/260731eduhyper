import cv2, numpy as np, json, os, shutil
V='../../../remotion/public/chicago-univ/screen.mp4'
def box(f):
    g=cv2.cvtColor(f[934:1028,:],cv2.COLOR_BGR2GRAY)
    col=(g[7:12]<30).all(0)&(g[87:91]<30).all(0)
    best=(0,0);s=None
    for x,v in enumerate(list(col)+[False]):
        if v and s is None: s=x
        if not v and s is not None:
            if x-s>best[1]-best[0]: best=(s,x)
            s=None
    if best[1]-best[0]<150: return None,g
    return best,g
cap=cv2.VideoCapture(V); fps=cap.get(5); step=3
sig=[];i=0
while True:
    if not cap.grab(): break
    if i%step==0:
        _,f=cap.retrieve(); b,g=box(f)
        if b:
            m=(g[:,b[0]:b[1]]>200).astype(np.float32)
            m=cv2.resize(m,(160,16),interpolation=cv2.INTER_AREA)
            sig.append((i/fps,b,m))
        else: sig.append((i/fps,None,None))
    i+=1
cues=[];cur=None
for t,b,m in sig:
    if b is None:
        if cur: cues.append(cur);cur=None
        continue
    if cur is not None:
        same=abs(b[0]-cur['b'][0])<12 and abs(b[1]-cur['b'][1])<12 and np.abs(m-cur['m']).mean()<0.06
        if same: cur['e']=t; continue
        cues.append(cur)
    cur={'s':t,'e':t,'b':b,'m':m}
if cur: cues.append(cur)
cues=[c for c in cues if c['e']-c['s']>=0.25]
print(len(cues))
shutil.rmtree('caps2',ignore_errors=True);os.makedirs('caps2')
cap=cv2.VideoCapture(V);out=[]
for k,c in enumerate(cues):
    cap.set(cv2.CAP_PROP_POS_MSEC,(c['s']+c['e'])/2*1000);ok,f=cap.read()
    b,g=box(f); b=b or c['b']
    crop=255-g[:,b[0]:b[1]]
    crop=cv2.copyMakeBorder(crop,20,20,20,20,cv2.BORDER_CONSTANT,value=255)
    cv2.imwrite(f'caps2/{k:04d}.png',crop)
    out.append({'k':k,'s':round(c['s'],2),'e':round(c['e']+0.1,2)})
json.dump(out,open('caps.json','w'))

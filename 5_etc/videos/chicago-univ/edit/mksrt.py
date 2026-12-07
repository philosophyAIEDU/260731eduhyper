import json,re
a=json.load(open('ocr1.json',encoding='utf-8-sig'));c=json.load(open('caps.json'))
T={int(x['f']):x['text'] for x in a}
OV={0:'AI 시대, 우리는 학생들에게 무엇을 가르쳐야 할까요?',2:'With AI, Without AI, About AI를 함께',16:'챕터 원',18:'26년 12월 3일,',19:'시카고대학교는 AI 연구와 교육에 관한 공개 연속 강연 프로그램을 소개하는 기사를 발표했습니다',26:'With AI, AI와 함께 사고하며',28:'Without AI, AI 없이',
30:'About AI, AI의 가능성과 한계를',
32:'인상적인 점은 시카고대학교가 AI의 적극적인 활용과 AI 없이 이루어진 학습을',36:'챕터 투',41:'잠정적으로 네 가지로 분류하여 소개하셨습니다',
42:'Support: AI 조교, AI 튜터, 연습문제 생성 등을 통한 학습 지원',43:'두 번째 Assessment:',86:'그걸 또 교수님이 보고',94:'교수님이 그걸 보시고',96:'그러니까 AI를 단순히 반대한다,',
108:'그리고 챕터 쓰리',113:'Writing Without AI: Supporting Foundational... Foundational Knowledge, Critical Thinking, and Independence OF Mind',
125:'검토해 보고',140:'남겨둬야 되는 어려움,',150:'그리고 챕터 포 어바웃 AI',195:'내가 갖고 있는 도메인 지식을 이제 AI로 확장시키도록 도와주시면 좋을 것 같고',
196:'어바웃',214:'AI 없이 글을 한번 딱 써보고',220:'뭔가 느끼는 바가 있는 거죠',230:'내가 직접 써보고',257:'생각할 수 있는 공간을',332:'AI를 써보다 보면',
345:'그리고 고정 댓글에',326:'그래서 학생들이 아 AI라는 게',347:'우리 교수님들께 유용한 AI 관련된 정보와 인사이트 공유해 드리도록 하겠습니다'}
DROP={84,321}
P=r'를|의|로|와|가|도|에|는|은|만|랑|한테|에게|에서|를요|이|,| |$|\?|\.'
def fix(s):
    s=s.replace('′',',').replace('lndependence','Independence')
    s=re.sub(r'(?<![가-힣A-Za-z])시(?=(?:'+P+'))','AI',s)
    s=re.sub(r'\s*[-=]$','',s).strip()
    return s
cues=[]
for x in c:
    k=x['k']
    if k in DROP: continue
    t=OV.get(k) or fix(T.get(k,''))
    if k in OV: t=OV[k]
    cues.append([x['s'],x['e'],t])
for i in range(len(cues)-1):
    if cues[i+1][0]-cues[i][1]<1.0: cues[i][1]=cues[i+1][0]
for i in [0]:
    pass
# merge dup ends
def f(t):
    ms=round(t*1000);return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
open('../../../remotion/public/chicago-univ/captions.srt','w',encoding='utf-8').write('\n\n'.join(f'{i+1}\n{f(s)} --> {f(e)}\n{t}' for i,(s,e,t) in enumerate(cues))+'\n')
open('cues.txt','w',encoding='utf-8').write('\n'.join(f'{i+1}|{s:.1f}|{t}' for i,(s,e,t) in enumerate(cues)))
print(len(cues))

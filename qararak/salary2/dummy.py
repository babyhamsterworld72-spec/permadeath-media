import json,re,sys
W=open(sys.argv[1],encoding='utf-8').read().split()
out=[];t=0.08
for w in W:
    d=0.11+0.055*len(re.sub(r'[^\w]','',w))
    out.append([w,round(t,3),round(t+d,3)]);t+=d+0.05
    if re.search(r'[…\.!؟?:،]$',w):t+=0.28
s=27.0/out[-1][2]
out=[[w,round(a*s,3),round(b*s,3)] for w,a,b in out]
json.dump(out,open('words.json','w',encoding='utf-8'),ensure_ascii=False)
open('wordsT.js','w',encoding='utf-8').write('window.WORDS='+json.dumps(out,ensure_ascii=False)+';')
print(len(out),out[-1],s)

# usage: python3 mk_replies_gen.py NN  (reads ../epNN/replies.json {title, A, B, E, aT, bT})
import json,re,sys
N=sys.argv[1];D=f'../ep{N}';J=json.load(open(f'{D}/replies.json'))
A,B,E=J['A'],J['B'],J['E'];T=J['title']
DATA=[{"id":"a","title":"اختاروا A: "+J['aT'],"items":A},{"id":"b","title":"اختاروا B: "+J['bT'],"items":B},{"id":"e","title":"ردود عامة وعاطفية وتفاعل","items":E}]
assert [len(c['items']) for c in DATA]==[40,40,20],[len(c['items']) for c in DATA]
assert len(set(A+B+E))==100,len(set(A+B+E))
s=open('../ep11/ep11_replies_100.html').read()
s=re.sub(r'const DATA=.*?;\nlet used',lambda m:'const DATA='+json.dumps(DATA,ensure_ascii=False)+';\nlet used',s,flags=re.S)
s=s.replace('"used11"',f'"used{N}"').replace('جوال اللي فصلني',T)
assert T in s and f'used{N}' in s
open(f'{D}/ep{N}_replies_100.html','w').write(s)
n=0;out=[]
for c in DATA:
    out.append(f"\n== {c['title']} ==\n")
    for t in c['items']:n+=1;out.append(f"{n}) {t}\n")
open(f'{D}/ep{N}_replies_100.txt','w').write('\n'.join(out));print('replies ok',N)

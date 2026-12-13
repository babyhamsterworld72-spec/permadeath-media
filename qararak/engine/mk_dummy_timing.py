# estimate word timings from script (no voice yet). usage: mk_dummy_timing.py N [scale]
import sys,json,re
N=sys.argv[1];sc=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
lines=open(f'../ep{N}/script.txt').read().strip().split('\n')
t=0.12;out=[]
for k,l in enumerate(lines):
    ws=[];
    for w in l.split():
        n=len(re.sub(r'[^\w]','',w));d=(0.055*n+0.09)*sc
        if w in('A:','B:'):d=.32*sc
        ws.append({'w':w,'s':round(t,3),'e':round(t+d,3)});t+=d+.02
        if w.endswith('…') or w.endswith(':') or w.endswith('،'):t+=.14*sc
    out.append({'id':f'L{k}','text':l,'start':ws[0]['s'],'end':ws[-1]['e'],'words':ws});t+=.38
dur=round(t+1.6,2)
T={'lines':out,'duration':dur,'vo_offset':0.1,'speed':1.05,'dummy':True}
open(f'timing{N}.js','w').write('var TIMING='+json.dumps(T,ensure_ascii=False)+';')
json.dump(T,open(f'../ep{N}/timing.json','w'),ensure_ascii=False)
print(N,dur,out[-1]['end'])

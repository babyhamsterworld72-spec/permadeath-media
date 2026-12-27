# align.py NN words.json silences.json rate : voice word times -> vo/NN.json (same words as the script line, sped up by `rate`, +0.1 s lead)
import json,re,sys
from build import EP
n=int(sys.argv[1]);W=json.load(open(sys.argv[2]));SIL=json.load(open(sys.argv[3]));rate=float(sys.argv[4]);LEAD=.1
lines=[l.replace('*','') for l in EP[n][1]];tok=[(k,w) for k,l in enumerate(lines) for w in l.split()]
if len(W)!=len(tok):sys.exit(f'{n}: script {len(tok)} words, voice {len(W)}\n'+' '.join(f'{a[1]}|{b[0]}' for a,b in zip(tok,W)))
st=[w[1] for w in W];en=[w[2] for w in W]
# a word that follows a pause starts exactly when the pause ends; the word before it ends when the pause starts
for a,b in SIL:
    i=min((i for i in range(1,len(W))),key=lambda i:abs(st[i]-b)+(0 if tok[i-1][1][-1] in '…:؟.،' else .35))
    if abs(st[i]-b)<.45:st[i]=b;en[i-1]=min(en[i-1],a) if en[i-1]>a and a>st[i-1] else en[i-1]
for i in range(1,len(st)):st[i]=max(st[i],st[i-1]+.06)
for i in range(len(st)):en[i]=max(st[i]+.05,min(en[i],st[i+1] if i+1<len(st) else en[i]))
f=lambda t:round(t/rate+LEAD,3);out=[]
for k,l in enumerate(lines):
    ix=[i for i,t in enumerate(tok) if t[0]==k];ws=[dict(w=tok[i][1],s=f(st[i]),e=f(en[i])) for i in ix]
    out.append(dict(id=f'L{k}',text=l,start=ws[0]['s'],end=ws[-1]['e'],words=ws));print(f"{ws[0]['s']:6.2f}-{ws[-1]['e']:6.2f} {l}")
json.dump(dict(lines=out,duration=round(float(sys.argv[5])/rate+LEAD+.35,2)),open(f'vo/{n:02d}.json','w'),ensure_ascii=False)

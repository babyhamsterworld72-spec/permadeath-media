# usage: python3 align_silence.py <epdir> : estimate per-word times from pauses (no STT). writes <epdir>/words_raw.json
import sys,subprocess,re,json,numpy as np
ep=sys.argv[1];a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{ep}/voice_take1.mp3','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,dtype=np.int16)/32768
hop=160;e=np.array([np.sqrt(np.mean(a[i:i+400]**2)) for i in range(0,len(a)-400,hop)]);db=20*np.log10(e+1e-9);thr=max(db.max()-32,-48);sp=db>thr
t=lambda i:i*hop/16000
# silences >=0.16s inside speech
s0=np.argmax(sp);s1=len(sp)-np.argmax(sp[::-1]);sil=[];i=s0
while i<s1:
    if not sp[i]:
        j=i
        while j<s1 and not sp[j]:j+=1
        if t(j)-t(i)>=.1:sil.append((t(i),t(j)))
        i=j
    else:i+=1
lines=open(f'{ep}/script.txt').read().strip().split('\n')
toks=[w for l in lines for w in l.split()]
# phrase breaks after tokens ending with punctuation; also line ends
brk=[k for k,w in enumerate(toks) if re.search(r'[…\.،,؟\?:!]$',w) or w in('A:','B:')]
lineEnd=set(np.cumsum([len(l.split()) for l in lines])-1)
brk=sorted(set(brk)|lineEnd);brk=[k for k in brk if k<len(toks)-1]
# DP: map breaks to an ordered subset of silences so phrase durations fit char counts
wl=lambda w:max(1,len(re.sub(r'[^\w]','',w)))+(2 if w in('A:','B:') else 0)
ph=[];prev=-1
for k in brk+[len(toks)-1]:ph.append(sum(wl(w) for w in toks[prev+1:k+1]));prev=k
n=len(brk);m=len(sil);T0,T1=t(s0),t(s1);rate=(T1-T0-sum(e-b for b,e in sil)*.7)/sum(ph)
INF=1e18;import functools
cost=lambda st,en,c:((en-st)-rate*c)**2/max(.5,rate*c)
D=[[INF]*(m+1) for _ in range(n+1)];Pb=[[None]*(m+1) for _ in range(n+1)];D[0][0]=0
cs=np.concatenate([[0],np.cumsum(ph)])
pen=lambda j,q:sum(12*(sil[r][1]-sil[r][0])**2 for r in range(j,q))
for i in range(n):
    for j in range(m+1):
        if D[i][j]>=INF:continue
        st=T0 if j==0 else sil[j-1][1]
        for i2 in range(i+1,n+1):
            c=cs[i2]-cs[i];sk=.6*(i2-i-1)
            for q in range(j,m):
                v=D[i][j]+cost(st,sil[q][0],c)+pen(j,q)+sk
                if v<D[i2][q+1]:D[i2][q+1]=v;Pb[i2][q+1]=(i,j)
fin=lambda i,j:D[i][j]+cost(T0 if j==0 else sil[j-1][1],T1,cs[n+1]-cs[i])+pen(j,m)+.6*(n-i)
best=min(((i,j) for i in range(n+1) for j in range(m+1) if D[i][j]<INF),key=lambda ij:fin(*ij))
chosen=[];i,j=best
while i>0:chosen.append((i-1,j-1));i,j=Pb[i][j]
chosen=chosen[::-1];brk=[brk[i] for i,_ in chosen];idx=[q for _,q in chosen]
pick=[sil[q] for q in idx]
segs=[];start=T0;prev=-1
for k,s_ in zip(brk,pick):segs.append((prev+1,k,start,s_[0]));start=s_[1];prev=k
segs.append((prev+1,len(toks)-1,start,T1))
W=[]
wl=lambda w:max(1,len(re.sub(r'[^\w]','',w)))+ (2 if w in('A:','B:') else 0)
for a0,a1,st,en in segs:
    ws=toks[a0:a1+1];L=sum(wl(w) for w in ws);c=st
    for w in ws:d=(en-st)*wl(w)/L;W.append({'text':w,'type':'word','start':round(c,3),'end':round(c+d-.02,3)});c+=d
import os
if os.environ.get("DBG"):print([(round(a,2),round(b,2)) for a,b in sil]);print([toks[k] for k in brk]);print([(round(a,2),round(b,2)) for a,b in pick])
json.dump({'words':W},open(f'{ep}/words_raw.json','w'),ensure_ascii=False);print('words',len(W),'breaks',len(brk),'silences',len(sil),'speech',round(t(s0),2),round(t(s1),2))

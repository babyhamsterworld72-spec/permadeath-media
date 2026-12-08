# original procedural score + sfx for ep47b «أم سعدين»
import numpy as np,wave,json
SR=44100;T=json.load(open('tl.json'));D=T['DUR'];ws=T['ws'];SC=T['SC'];C0=T['CARD0']
exec(open('/home/user/intro/sfx.py').read().split("V=sys.argv")[0].replace('import numpy as np,wave,sys',''))
N=int((D+.5)*SR)
def mk():return np.zeros(N)
mus,sfx=mk(),mk()
def at(buf,t,s,g=1):
    i=int(t*SR)
    if i>=N or i<0:return
    s=s[:N-i];buf[i:i+len(s)]+=s*g
def lp(x,a):
    y=np.zeros_like(x);p=0.
    for i in range(len(x)):p+=a*(x[i]-p);y[i]=p
    return y
hz=lambda m:440*2**((m-69)/12)
def saw(f,n):t=np.arange(n)/SR;return 2*((f*t)%1)-1
def pluck(m,d,b):
    n=int(d*SR);f=hz(m);s=saw(f,n)+.5*saw(f*1.005,n);s=lp(s,.05+.3*b);e=np.exp(-np.arange(n)/(.09*SR));e[:60]*=np.linspace(0,1,60);return s*e*.5
def bassn(m,d):n=int(d*SR);tt=np.arange(n)/SR;f=hz(m);s=np.tanh(2.2*np.sin(2*np.pi*f*tt));return s*np.minimum(1,tt/.005)*np.exp(-tt/.12)*.45
def subhit(d=1.4):n=int(d*SR);tt=np.arange(n)/SR;f=38+70*np.exp(-tt*14);return (np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-tt/.5)+np.random.randn(n)*np.exp(-tt/.012)*.6)*.95
def kick():n=int(.35*SR);tt=np.arange(n)/SR;f=45+110*np.exp(-tt*30);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/.12)
def hat(o=False):n=int((.18 if o else .05)*SR);s=np.random.randn(n);s=s-lp(s,.5);return s*np.exp(-np.arange(n)/((.06 if o else .012)*SR))*.35
def pad(d,notes,g=.1):
    n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*hz(m)*tt+np.sin(tt*.3+m)) for m in notes);e=np.minimum(1,tt/.6)*np.minimum(1,(d-tt)/.6);return s*e*g
pat=[56,63,68,71,56,63,68,64]
# frame 0: sub hit + tense arp under the first seconds, then pad bed
at(mus,0,subhit(),.4)
t=0;k=0
while t<SC[1]-.1:at(mus,t,pluck(pat[k%8],.15,.5),.22);t+=.15;k+=1
for tb in np.arange(0,SC[1],.3):at(mus,tb,bassn(32,.25),.35)
at(mus,SC[1],pad(C0-SC[1],[44,51,56]),.5)
for tb in np.arange(SC[1],C0-.3,.6):at(mus,tb,bassn(32,.3),.2)
# split moment: sub hit; scream: hit; whisper: music drops (duck pad region)
at(mus,SC[3],subhit(1.0),.7);at(mus,SC[6],subhit(1.0),.5)
a,b=int(SC[5]*SR),int(SC[6]*SR);mus[a:b]*=.35
# end card: arp + beat
t=C0;k=0
while t<D-.3:at(mus,t,pluck(pat[k%8],.15,.7),.45);t+=.15;k+=1
at(mus,C0,subhit(1.2),.8)
for j,tb in enumerate(np.arange(C0,D-.3,.2)):
    if j%4==0:at(mus,tb,kick(),.8)
    at(mus,tb+.1,hat(j%4==3),.5);at(mus,tb,bassn([32,32,35,31][(j//2)%4],.19),.5)
a,b=int((C0)*SR),int((ws[-1]+0.9)*SR);mus[a:b]*=np.linspace(.35,.6,b-a)
# SFX
Wv=json.load(open('words.json'));sp=[(a/1.05,b/1.05) for _,a,b in Wv]
for k_ in T['KN']:at(sfx,k_,knock(),.5 if any(a-.05<=k_<=b+.05 for a,b in sp) else 1.2)
for s0 in SC[1:]:at(sfx,s0-.18,whoosh(.22),.45)
def buzz(d=.6):n=int(d*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*180*tt)*(np.sin(2*np.pi*25*tt)>0)*env(n,.01,.3)*.4
at(sfx,ws[16]-.2,buzz(),.8);at(sfx,ws[16]+.5,buzz(),.8)
for hb in np.arange(SC[5],SC[6],.8):at(sfx,hb,heart(),.3)
at(sfx,ws[51]-.05,ding(),.8);at(sfx,ws[54],boom(.9,45),.45)
# door handle creak (filtered noise sweep)
n=int(1.2*SR);tt=np.arange(n)/SR;cr=np.sin(2*np.pi*np.cumsum(300+200*np.sin(tt*9))/SR)*np.random.rand(n)*np.sin(np.pi*tt/1.2)*.5;at(sfx,ws[59]+.1,cr,.4)
at(sfx,C0-.8,riser(.8),.45)
def nrm(b,p):b=b[:int(D*SR)];return b/np.max(np.abs(b))*p
for nm,b,p in [('music.wav',mus,.85),('sfx.wav',sfx,.8)]:
    o=nrm(b,p);fd=int(.4*SR);o[-fd:]*=np.linspace(1,0,fd)
    w=wave.open(nm,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype(np.int16).tobytes());w.close()
print('ok')

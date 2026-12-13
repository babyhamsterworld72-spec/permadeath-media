# procedural score + sfx for salary part 2
import numpy as np,wave,json
SR=44100;T=json.load(open('tl.json'));D=T['END'];ws=T['ws'];I=T['I'];SC=[s[0] for s in T['SC']];C0=T['CARD0']
exec(open('/home/user/intro/sfx.py').read().split("V=sys.argv")[0].replace('import numpy as np,wave,sys',''))
N=int((D+.5)*SR);mus=np.zeros(N);sfx=np.zeros(N)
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
def pluck(m,d,b):n=int(d*SR);f=hz(m);s=saw(f,n)+.5*saw(f*1.005,n);s=lp(s,.05+.3*b);e=np.exp(-np.arange(n)/(.09*SR));e[:60]*=np.linspace(0,1,60);return s*e*.5
def bassn(m,d):n=int(d*SR);tt=np.arange(n)/SR;f=hz(m);s=np.tanh(2.2*np.sin(2*np.pi*f*tt));return s*np.minimum(1,tt/.005)*np.exp(-tt/.12)*.45
def subhit(d=1.4):n=int(d*SR);tt=np.arange(n)/SR;f=38+70*np.exp(-tt*14);return (np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-tt/.5)+np.random.randn(n)*np.exp(-tt/.012)*.6)*.95
def kick():n=int(.35*SR);tt=np.arange(n)/SR;f=45+110*np.exp(-tt*30);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/.12)
def hat(o=False):n=int((.18 if o else .05)*SR);s=np.random.randn(n);s=s-lp(s,.5);return s*np.exp(-np.arange(n)/((.06 if o else .012)*SR))*.35
def pad(d,notes,g=.1):n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*hz(m)*tt+np.sin(tt*.3+m)) for m in notes);e=np.minimum(1,tt/.6)*np.minimum(1,(d-tt)/.6);return s*e*g
def vib(d=1.2):n=int(d*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*150*tt)*(np.sin(2*np.pi*18*tt)>0)*(np.sin(2*np.pi*1.6*tt)>-.3)*.35
def ring(d=1.6):n=int(d*SR);tt=np.arange(n)/SR;s=(np.sin(2*np.pi*1400*tt)+np.sin(2*np.pi*1750*tt))*(np.sin(2*np.pi*20*tt)>0)*.18;return s*((tt%0.8)<0.45)
def siren(d=2.5):n=int(d*SR);tt=np.arange(n)/SR;f=650+250*np.sin(2*np.pi*.9*tt);s=np.sin(2*np.pi*np.cumsum(f)/SR);return lp(s,.2)*np.minimum(1,tt/.4)*np.minimum(1,(d-tt)/.6)*.3
def stampS():n=int(.3*SR);tt=np.arange(n)/SR;return (np.random.randn(n)*np.exp(-tt/.02)*.7+np.sin(2*np.pi*70*tt)*np.exp(-tt/.08))*1.0
def scratch(d=.5):n=int(d*SR);s=np.random.randn(n);s=s-lp(s,.3);return s*np.sin(np.linspace(0,np.pi,n))*.25
def door(d=1.0):n=int(d*SR);tt=np.arange(n)/SR;cr=np.sin(2*np.pi*np.cumsum(260+140*np.sin(tt*7))/SR)*np.random.rand(n)*np.sin(np.pi*tt/d)*.4;return cr
def whisper(d=.8):n=int(d*SR);s=np.random.randn(n);s=s-lp(s,.4);return s*np.sin(np.linspace(0,np.pi,n))**2*.18
pat=[57,64,69,72,57,64,69,65]
# hook: arp + bass pulses until call
t=0;k=0
while t<ws[I['police']]-.1:at(mus,t,pluck(pat[k%8],.15,.5),.2);t+=.15;k+=1
at(mus,ws[I['police']]-.05,subhit(),.8)
at(mus,SC[1],pad(C0-SC[1],[45,52,57]),.45)
for tb in np.arange(SC[1],C0-.3,.6):at(mus,tb,bassn(33,.3),.22)
at(mus,SC[3],subhit(1.0),.45)
# whisper: drop music; reveal hit
a,b=int(SC[5]*SR),int(SC[6]*SR);mus[a:b]*=.3
at(mus,ws[I['ma2']]-.1,subhit(1.2),.8);at(mus,SC[6],subhit(1.0),.6)
for hb in np.arange(SC[6],C0-.2,.75):at(sfx,hb,heart(),.35)
# end card beat
t=C0;k=0
while t<D-.3:at(mus,t,pluck(pat[k%8],.15,.7),.42);t+=.15;k+=1
at(mus,C0,subhit(1.2),.8)
for j,tb in enumerate(np.arange(C0,D-.3,.2)):
    if j%4==0:at(mus,tb,kick(),.8)
    at(mus,tb+.1,hat(j%4==3),.5);at(mus,tb,bassn([33,33,36,31][(j//2)%4],.19),.5)
# SFX
at(sfx,.05,ding(),.5)
at(sfx,ws[I['police']]-.5,vib(),.7);at(sfx,ws[I['police']]-.1,ring(),.5)
at(sfx,SC[1]-.1,siren(SC[2]-SC[1]+.4),.6)
at(sfx,ws[I['bal']],stampS(),1.0)
at(sfx,ws[I['sariq']]+.2,tick(1200),.6)
for i in range(6):at(sfx,SC[2]+.1+i*(ws[I['walhin']]-.1-SC[2])/6,scratch(.25),.8)
at(sfx,ws[I['haram']]-.05,stampS(),1.0)
at(sfx,ws[I['arq']]-.05,ding(),.7);at(sfx,ws[I['waqqi']]-.05,scratch(.4),.6)
at(sfx,ws[I['dakhal']]-.2,door(),.8)
at(sfx,SC[5],whisper(),.8)
for s0 in SC[1:]:at(sfx,s0-.18,whoosh(.22),.45)
for i in range(12):at(sfx,ws[I['arb']]+i*.08,tick(1500+i*40),.35)
at(sfx,C0-.8,riser(.8),.5)
def nrm(b,p):b=b[:int(D*SR)];return b/np.max(np.abs(b))*p
for nm,b,p in [('music.wav',mus,.85),('sfx.wav',sfx,.8)]:
    o=nrm(b,p);fd=int(.4*SR);o[-fd:]*=np.linspace(1,0,fd)
    w=wave.open(nm,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype(np.int16).tobytes());w.close()
print('ok')

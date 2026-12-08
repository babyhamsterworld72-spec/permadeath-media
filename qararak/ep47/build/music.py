# Original procedural score (royalty-safe), dark G# minor, modeled on the reference's structure:
# 0-1.62 pulsing arp build -> 1.62 massive sub hit (1.5s decay) -> 2.4+ dark beat under vote card -> quiet bed -> end card beat
import numpy as np,wave,json
SR=44100;T=json.load(open('tl.json'));D=T['DUR'];IN=T['IN'];C0=T['CARD0']
N=int((D+.5)*SR);out=np.zeros(N)
def at(t,s,g=1):
    i=int(t*SR)
    if i>=N:return
    s=s[:N-i];out[i:i+len(s)]+=s*g
def lp(x,a):  # one-pole lowpass, a in (0,1)
    y=np.zeros_like(x);p=0.
    for i in range(len(x)):p+=a*(x[i]-p);y[i]=p
    return y
def hz(m):return 440*2**((m-69)/12)
def saw(f,n):t=np.arange(n)/SR;ph=(f*t)%1;return 2*ph-1
def pluck(m,d,bright):
    n=int(d*SR);f=hz(m);s=saw(f,n)+.5*saw(f*1.005,n)+.4*np.sin(2*np.pi*f/2*np.arange(n)/SR)
    s=lp(s,.04+.35*bright);e=np.exp(-np.arange(n)/(.09*SR));e[:60]*=np.linspace(0,1,60);return s*e*.5
# --- 1) intro arp: 16ths at 150 bpm (10/s), G#m: G#3 D#4 G#4 B4 E4 ...
pat=[56,63,68,71,56,63,68,64,56,63,68,71,56,62,68,67]
step=.1;t=0;k=0
while t<1.62-.02:
    p=t/1.62;at(t,pluck(pat[k%16]+(12 if p>.75 and k%2 else 0),.16,p),.25+.75*p**1.5);t+=step;k+=1
# low pulse under arp (8ths) G#1
def bassnote(m,d,g=1):n=int(d*SR);tt=np.arange(n)/SR;f=hz(m);s=np.tanh(2.2*np.sin(2*np.pi*f*tt))+.4*np.sin(2*np.pi*2*f*tt);e=np.minimum(1,tt/.005)*np.exp(-tt/.12);return s*e*.45*g
for i,tb in enumerate(np.arange(0.1,1.6,.2)):at(tb,bassnote(32,.18),.4+.6*tb/1.6)
# reverse swell into the hit
n=int(.5*SR);sw=np.random.randn(n);sw=lp(sw,.08)*np.linspace(0,1,n)**3;at(1.62-.5,sw,.9)
# --- 2) massive sub hit at title
def subhit(d=1.6):
    n=int(d*SR);tt=np.arange(n)/SR;f=38+70*np.exp(-tt*14);ph=2*np.pi*np.cumsum(f)/SR
    s=np.tanh(3*np.sin(ph))*np.exp(-tt/.55);cl=np.random.randn(n)*np.exp(-tt/.012)*.6;return (s+cl)*.95
at(1.62,subhit(),1.0)
# --- 3) dark beat from vote card (2.4) to first scene + under end card
def kick():n=int(.35*SR);tt=np.arange(n)/SR;f=45+110*np.exp(-tt*30);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/.12)
def hat(o=False):n=int((.18 if o else .05)*SR);s=np.random.randn(n);s=s-lp(s,.5);return s*np.exp(-np.arange(n)/((.06 if o else .012)*SR))*.35
def beat(t0,t1,g=1,dense=True):
    b=.4  # 150 bpm 8ths=.2
    for j,tb in enumerate(np.arange(t0,t1,.2)):
        if j%4==0:at(tb,kick(),.9*g)
        if j%4==2 and dense:at(tb,kick(),.5*g)
        at(tb+.1,hat(j%4==3),.5*g)
        at(tb,bassnote([32,32,32,35,32,32,31,31][j%8],.19),.55*g)
beat(2.4,T['SC'][1]+IN,1)
# --- 4) quiet tension bed under the story (pad G#m + slow pulse), voice-dominant; sidechain later
def pad(d,notes,g=.12):
    n=int(d*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*hz(m)*tt+np.sin(tt*.3+m))+.3*np.sin(2*np.pi*hz(m)*1.003*tt) for m in notes)
    e=np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0);return s*e*g
s0=IN+T['SC'][1];at(s0,pad(C0+IN-s0,[44,51,56]),.5)
for tb in np.arange(s0,C0+IN-.4,.8):at(tb,bassnote(32,.3),.18)
# --- 5) end card: arp + beat return (choice tension)
t=C0+IN;k=0
while t<D-.3:at(t,pluck(pat[k%16],.16,.6),.45);t+=step;k+=1
at(C0+IN,subhit(1.2),.7);beat(C0+IN,D-.3,.8,dense=False)
fade=int(.4*SR);out[-fade:]*=np.linspace(1,0,fade)
out=out[:int(D*SR)];out=out/np.max(np.abs(out))*.85
w=wave.open('music.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('ok',len(out)/SR)

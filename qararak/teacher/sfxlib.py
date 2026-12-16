import numpy as np,wave,json
SR=44100;T=json.load(open('tl.json'));D=T['END'];ws=T['ws'];I=T['I'];SC=[s[0] for s in T['SC']];C0=T['CARD0']
N=int((D+.5)*SR);mus=np.zeros(N);sfx=np.zeros(N);rng=np.random.default_rng(3)
def at(buf,t,s,g=1):
    i=int(t*SR)
    if i>=N or i<0:return
    s=s[:N-i];buf[i:i+len(s)]+=s*g
def lp(x,a):
    y=np.empty_like(x);p=0.
    for i in range(len(x)):p+=a*(x[i]-p);y[i]=p
    return y
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def saw(f,n):t=np.arange(n)/SR;return 2*((f*t)%1)-1
def pluck(m,d,b):n=int(d*SR);f=hz(m);s=saw(f,n)+.5*saw(f*1.005,n);s=lp(s,.05+.3*b);e=np.exp(-np.arange(n)/(.09*SR));e[:60]*=np.linspace(0,1,60);return s*e*.5
def bassn(m,d):t=tt(d);return np.tanh(2.2*np.sin(2*np.pi*hz(m)*t))*np.minimum(1,t/.005)*np.exp(-t/.12)*.45
def subhit(d=1.4):t=tt(d);f=38+70*np.exp(-t*14);return (np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t/.5)+rng.standard_normal(len(t))*np.exp(-t/.012)*.6)*.95
def kick():t=tt(.35);f=45+110*np.exp(-t*30);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.12)
def hat(o=False):n=int((.18 if o else .05)*SR);s=rng.standard_normal(n);s=s-lp(s,.5);return s*np.exp(-np.arange(n)/((.06 if o else .012)*SR))*.35
def pad(d,notes,g=.1):t=tt(d);s=sum(np.sin(2*np.pi*hz(m)*t+np.sin(t*.3+m)) for m in notes);return s*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6)*g
def vib(d=1.2):t=tt(d);return np.sin(2*np.pi*150*t)*(np.sin(2*np.pi*18*t)>0)*(np.sin(2*np.pi*1.6*t)>-.3)*.35
def ring(d=1.6):t=tt(d);return (np.sin(2*np.pi*1400*t)+np.sin(2*np.pi*1750*t))*(np.sin(2*np.pi*20*t)>0)*.18*((t%0.8)<0.45)
def siren(d=2.5):t=tt(d);f=650+250*np.sin(2*np.pi*.9*t);return lp(np.sin(2*np.pi*np.cumsum(f)/SR),.2)*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.6)*.3
def stampS():t=tt(.3);return rng.standard_normal(len(t))*np.exp(-t/.02)*.7+np.sin(2*np.pi*70*t)*np.exp(-t/.08)
def scratch(d=.5):n=int(d*SR);s=rng.standard_normal(n);s=s-lp(s,.3);return s*np.sin(np.linspace(0,np.pi,n))*.25
def door(d=1.0):t=tt(d);return np.sin(2*np.pi*np.cumsum(260+140*np.sin(t*7))/SR)*rng.random(len(t))*np.sin(np.pi*t/d)*.4
def slam():t=tt(.6);return (rng.standard_normal(len(t))*np.exp(-t/.03)+np.sin(2*np.pi*55*t)*np.exp(-t/.15))*.9
def whisper(d=.8):n=int(d*SR);s=rng.standard_normal(n);s=s-lp(s,.4);return s*np.sin(np.linspace(0,np.pi,n))**2*.18
def whoosh(d=.3):n=int(d*SR);s=rng.standard_normal(n);s=lp(s,.15);return s*np.sin(np.linspace(0,np.pi,n))**2*.6
def riser(d=1):n=int(d*SR);s=rng.standard_normal(n);s=lp(s,.08)*np.linspace(0,1,n)**2;return s*.7
def ding():t=tt(.8);return (np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t/.25)*.4
def heart():t=tt(.4);s=np.sin(2*np.pi*50*t)*np.exp(-t/.06);s2=np.zeros_like(t);i=int(.16*SR);s2[i:]=s[:len(t)-i]*.7;return (s+s2)*.9
def tick(f=1200):t=tt(.05);return np.sin(2*np.pi*f*t)*np.exp(-t/.01)*.5
def walkstep():t=tt(.12);return lp(rng.standard_normal(len(t)),.1)*np.exp(-t/.03)*.8
def footsteps(t0,t1,step=.31):
    for tb in np.arange(t0,t1,step):at(sfx,tb,walkstep(),.6)
pat=[57,64,69,72,57,64,69,65]

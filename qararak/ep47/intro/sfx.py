import numpy as np,wave,sys
SR=44100
def env(n,a,d):e=np.ones(n);ai=int(a*SR);e[:ai]=np.linspace(0,1,ai) if ai else 1;e*=np.exp(-np.arange(n)/(d*SR));return e
def boom(d=1.2,f=48):n=int(d*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(f+30*np.exp(-t*8))*t)*env(n,.005,.35)
def knock():n=int(.25*SR);t=np.arange(n)/SR;s=np.sin(2*np.pi*95*t)*env(n,.001,.05)+.5*np.random.randn(n)*env(n,.0005,.012);return s*1.2
def whoosh(d=.35,rev=False):n=int(d*SR);w=np.random.randn(n);w=np.convolve(w,np.ones(30)/30,'same');e=np.sin(np.linspace(0,np.pi,n))**2;s=w*e*1.6;return s[::-1] if rev else s
def tick(f=1800):n=int(.06*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*f*t)*env(n,.001,.015)*.5
def ding():n=int(.8*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*880*t)+.5*np.sin(2*np.pi*1320*t))*env(n,.002,.25)*.35
def riser(d=.8):n=int(d*SR);t=np.arange(n)/SR;f=200+1200*(t/d)**2;return (np.sin(2*np.pi*np.cumsum(f)/SR)*.25+np.random.randn(n)*.15)*(t/d)**2
def heart():n=int(.5*SR);t=np.arange(n)/SR;b=lambda o:np.roll(np.sin(2*np.pi*55*t)*env(n,.005,.06),int(o*SR));return b(0)+.7*b(.18)
def drone(d):n=int(d*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82.4*t+np.sin(t*.7)))*.08
V=sys.argv[1];D=float(sys.argv[2]);out=np.zeros(int(D*SR)+SR)
def at(t,s,g=1):i=int(t*SR);out[i:i+len(s)]+=s[:len(out)-i]*g
at(0,drone(D),1)
if V=='A':
  at(0,heart(),.9);at(.45,heart(),.9);at(.6,riser(.3),.8);at(.9,boom(),1);at(1.55,whoosh(.25),.7);at(1.8,boom(.6,70),.6);at(1.8,whoosh(.3,True),.5)
  for i,tt in enumerate([1.9,2.2,2.5,2.8]):at(tt,tick(1400+i*150),.8)
  at(2.15,ding(),1);at(3.3,riser(.2),.7)
  for i in range(7):at(3.5+i*.26,whoosh(.18,True),.6);at(3.5+i*.26,tick(900),.9)
  at(5.32,boom(1.0,40),1.1);at(5.37,knock(),1.2);at(5.87,knock(),1.3)
else:
  for i in range(6):at(i*.26,whoosh(.18,True),.6);at(i*.26,tick(900),.9)
  at(0,boom(.8,60),.7);at(1.62,boom(),1);at(2.3,whoosh(.25),.7);at(2.4,boom(.6,70),.6)
  for i,tt in enumerate([2.5,2.8,3.1,3.4]):at(tt,tick(1400+i*150),.8)
  at(2.75,ding(),1);at(3.9,boom(1.0,40),1.1);at(3.95,knock(),1.2);at(4.45,knock(),1.3)
out=out[:int(D*SR)];out=out/np.max(np.abs(out))*.9
w=wave.open(f'sfx{V}.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()

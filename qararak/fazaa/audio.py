exec(open('sfxlib.py').read())
w=T['we'];S=dict((n,t) for t,n in T['SC'])
def app(d=2.5):
    n=int(d*SR);out=np.zeros(n)
    for _ in range(int(d*60)):
        i=rng.integers(0,n-2000);c=rng.standard_normal(1200);c=c-lp(c,.6);out[i:i+1200]+=c*np.exp(-np.arange(1200)/150)*rng.uniform(.2,.6)
    return out*np.minimum(1,np.arange(n)/(.3*SR))*np.minimum(1,(n-np.arange(n))/(.8*SR))
def beep(f=1900,d=.09):t=tt(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)/.01)*.35
def hum(d):t=tt(d);return (np.sin(2*np.pi*60*t)+.4*np.sin(2*np.pi*120*t))*.08*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.3)
def cash():t=tt(.6);return (np.sin(2*np.pi*2400*t)+np.sin(2*np.pi*3200*t))*np.exp(-t/.18)*.3
def wa():t=tt(.35);s=np.sin(2*np.pi*880*t)*(t<.12)+np.sin(2*np.pi*1320*t)*(t>=.12);return s*np.exp(-t/.2)*.4
def fb(d=1.2):t=tt(d);return np.sin(2*np.pi*2900*t)*np.minimum(1,t/d)**2*np.minimum(1,(d-t)/.05)*.07
# music
t=0;k=0
while t<S['car']:at(mus,t,pluck(pat[k%8],.15,.5),.18);t+=.15;k+=1
at(mus,0,subhit(),.9)
at(mus,S['car'],pad(S['jail']-S['car'],[45,52,57]),.42)
for tb in np.arange(S['call'],S['hit']-.3,.6):at(mus,tb,bassn(33,.3),.22)
for s in [S['jail'],S['hit']]:at(mus,s,subhit(1.0),.7)
at(mus,S['girl'],pad(C0-S['girl'],[48,55,60,64]),.32)
for hb in np.arange(S['truth']+.2,C0,.62):at(sfx,hb,heart(),.55)
t=C0;k=0
while t<D-.3:at(mus,t,pluck(pat[k%8],.15,.7),.4);t+=.15;k+=1
at(mus,C0,subhit(1.2),.8)
for j,tb in enumerate(np.arange(C0,D-.3,.2)):
    if j%4==0:at(mus,tb,kick(),.8)
    at(mus,tb+.1,hat(j%4==3),.5);at(mus,tb,bassn([33,33,36,31][(j//2)%4],.19),.5)
# sfx
at(sfx,ws[I['kadhab']]-.05,slam(),.8)
at(sfx,S['money']+.02,cash(),1)
for i in range(12):at(sfx,S['money']+.1+i*.075,tick(1400+i*50),.35)
at(sfx,ws[I['ankar']]-.05,stampS(),1)
at(sfx,S['father'],whisper(1.2),.6)
at(sfx,S['car'],door(.8),.35)
at(sfx,S['call']+.05,vib(1.6),.6);at(sfx,S['call']+.1,ring(2.2),.45)
at(sfx,S['wife'],whisper(.9),.5)
at(sfx,S['jail']+.05,slam(),1);at(sfx,S['jail']+.3,stampS(),.7)
at(sfx,S['hit']+.02,stampS(),1);at(sfx,S['hit'],slam(),.7)
at(sfx,S['truth'],scratch(.5),.6)
for s0 in SC[1:]:at(sfx,s0-.18,whoosh(.22),.4)
at(sfx,C0-.8,riser(.8),.5)
def nrm(b,p):b=b[:int(D*SR)];return b/np.max(np.abs(b))*p
for nm,b,p in [('music.wav',mus,.85),('sfx.wav',sfx,.8)]:
    o=nrm(b,p);fd=int(.4*SR);o[-fd:]*=np.linspace(1,0,fd)
    ww=wave.open(nm,'w');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes((o*32767).astype(np.int16).tobytes());ww.close()
print('ok',D)

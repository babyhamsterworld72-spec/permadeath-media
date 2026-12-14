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
while t<SC[1]:at(mus,t,pluck(pat[k%8],.15,.5),.2);t+=.15;k+=1
at(mus,0,subhit(),.9)
at(mus,SC[1],pad(S['mic']-SC[1],[45,52,57]),.42)
for tb in np.arange(SC[1],S['mic']-.3,.6):at(mus,tb,bassn(33,.3),.2)
for s in [S['watch'],S['money']]:at(mus,s,subhit(1.0),.6)
at(mus,S['mic'],pad(C0-S['mic'],[40,47]),.25)
for hb in np.arange(S['mic']+.4,C0,.62):at(sfx,hb,heart(),.55)
t=C0;k=0
while t<D-.3:at(mus,t,pluck(pat[k%8],.15,.7),.4);t+=.15;k+=1
at(mus,C0,subhit(1.2),.8)
for j,tb in enumerate(np.arange(C0,D-.3,.2)):
    if j%4==0:at(mus,tb,kick(),.8)
    at(mus,tb+.1,hat(j%4==3),.5);at(mus,tb,bassn([33,33,36,31][(j//2)%4],.19),.5)
# sfx
at(sfx,.05,beep(),1);at(sfx,.25,beep(),1)
at(sfx,S['stage'],app(3.2),.55);at(sfx,ws[I['jaiza']]-.05,ding(),.5)
at(sfx,S['elev2'],ding(),.6);at(sfx,S['elev2'],hum(S['watch']-S['elev2']),1);at(sfx,ws[I['miskin']]-.1,whisper(1.0),.7)
for i in range(3):at(sfx,S['watch']+.1+i*.35,beep(2100,.08),1)
at(sfx,S['call']+.05,vib(1.4),.6);at(sfx,S['call']+.1,ring(1.2),.4)
at(sfx,S['money']+.02,cash(),1);
for i in range(14):at(sfx,S['money']+.1+i*.075,tick(1400+i*50),.35)
at(sfx,ws[I['ummak']]-.1,wa(),1)
at(sfx,S['mic'],fb(1.4),1)
for s0 in SC[1:]:at(sfx,s0-.18,whoosh(.22),.4)
at(sfx,C0-.8,riser(.8),.5)
def nrm(b,p):b=b[:int(D*SR)];return b/np.max(np.abs(b))*p
for nm,b,p in [('music.wav',mus,.85),('sfx.wav',sfx,.8)]:
    o=nrm(b,p);fd=int(.4*SR);o[-fd:]*=np.linspace(1,0,fd)
    ww=wave.open(nm,'w');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes((o*32767).astype(np.int16).tobytes());ww.close()
print('ok',D)

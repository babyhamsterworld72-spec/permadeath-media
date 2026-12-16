exec(open('sfxlib.py').read())
S=dict((n,t) for t,n in T['SC'])
def cash():t=tt(.6);return (np.sin(2*np.pi*2400*t)+np.sin(2*np.pi*3200*t))*np.exp(-t/.18)*.3
def laugh(d=1.6):
    n=int(d*SR);o=np.zeros(n)
    for k in range(6):
        f0=rng.uniform(180,320);st=rng.uniform(0,.5)
        for j in range(5):
            t0=st+j*.17
            if t0>d-.2:break
            tb=tt(.12);s=np.sin(2*np.pi*np.cumsum(f0*(1+.2*np.sin(tb*40)))/SR)*rng.standard_normal(len(tb))*.5+np.sin(2*np.pi*f0*tb)*.4
            i=int(t0*SR);o[i:i+len(tb)]+=s*np.sin(np.pi*tb/.12)*.25
    return lp(o,.35)
def bell():t=tt(1.2);return (np.sin(2*np.pi*880*t)+.6*np.sin(2*np.pi*1320*t)+.3*np.sin(2*np.pi*2210*t))*np.exp(-t/.35)*.35
# music
t=0;k=0
while t<S['today']:at(mus,t,pluck(pat[k%8],.15,.5),.16);t+=.15;k+=1
at(mus,0,subhit(),.9)
at(mus,S['today'],pad(S['beg']-S['today'],[45,52,57]),.42)
for tb in np.arange(S['today'],S['beg']-.3,.6):at(mus,tb,bassn(33,.3),.22)
at(mus,S['boss'],subhit(1.0),.8)
at(mus,S['beg'],pad(S['memory']-S['beg'],[48,55,60,64]),.34)
for hb in np.arange(S['memory']+.2,C0,.62):at(sfx,hb,heart(),.55)
t=C0;k=0
while t<D-.3:at(mus,t,pluck(pat[k%8],.15,.7),.4);t+=.15;k+=1
at(mus,C0,subhit(1.2),.8)
for j,tb in enumerate(np.arange(C0,D-.3,.2)):
    if j%4==0:at(mus,tb,kick(),.8)
    at(mus,tb+.1,hat(j%4==3),.5);at(mus,tb,bassn([33,33,36,31][(j//2)%4],.19),.5)
# sfx
at(sfx,0.02,bell(),.5)
at(sfx,ws[I['shi']]-.05,slam(),.8)
at(sfx,ws[I['shi']]+.1,laugh(1.8),.9)
at(sfx,S['today']+.02,cash(),1)
for i in range(12):at(sfx,S['today']+.1+i*.075,tick(1400+i*50),.35)
at(sfx,S['boss']+.02,stampS(),1);at(sfx,S['boss'],slam(),.6)
at(sfx,S['beg'],whisper(1.2),.5)
at(sfx,S['memory'],scratch(.5),.6);at(sfx,ws[I['dahka']]-.1,laugh(1.6),1.0)
for s0 in SC[1:]:at(sfx,s0-.18,whoosh(.22),.4)
at(sfx,C0-.8,riser(.8),.5)
def nrm(b,p):b=b[:int(D*SR)];return b/np.max(np.abs(b))*p
for nm,b,p in [('music.wav',mus,.85),('sfx.wav',sfx,.8)]:
    o=nrm(b,p);fd=int(.4*SR);o[-fd:]*=np.linspace(1,0,fd)
    ww=wave.open(nm,'w');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes((o*32767).astype(np.int16).tobytes());ww.close()
print('ok',D)

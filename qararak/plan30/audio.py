# music bed + SFX from the page's cue list (same sound palette as the wallet episode)
from audio_lib import *
CH=[[[40,43,47],[38,41,45],[41,44,48],[36,40,43]],[[38,41,45],[34,38,41],[36,40,43],[33,36,40]],[[45,48,52],[41,45,48],[43,47,50],[40,43,47]],[[36,39,43],[41,44,48],[34,38,41],[43,46,50]]]
def bed(M,out):
    D=M['dur'];n=int(D*SR);B=np.zeros(n);b=M['b'];v=b[-1];ch=CH[M['mood']%4];e=int(v*SR)
    r=S.bp(rng.standard_normal(e),400,2500)*.2 if M['amb']=='room' else S.lp(rng.standard_normal(e),180)*.25
    put(B,r*env(e,.05,.6),0,.07);fx(B,'boom',.02,1.);fx(B,'whoosh_down',0,.35)
    for k in range(len(b)-1):
        a,z=b[k],b[k+1];pad(B,ch[k%4],a,z-a+.2,.05,800)
        t=a
        while t<z-.25:put(B,tone(nf(ch[k%4][0]-12),.35,'pluck'),t,.16);t+=.5
    pad(B,[50,57,62],v,D-v,.045)
    t=v
    while t<D-.6:tick(B,t,.16);t+=.5
    for c,t,g in M['cues']:
        if t<0 or t>D-.1:continue
        if c=='heart':heart(B,t,g)
        elif c=='notif':notif(B,t,g)
        elif c=='knock':knock(B,t,g)
        elif c=='glitch':glitch(B,t,.3,g)
        elif c=='rewind':rewind(B,t,.9,g)
        elif c=='crowd':crowd(B,t,1.8,g)
        elif c=='step':step(B,t,g)
        elif c=='tick':tick(B,t,g)
        else:fx(B,c,t,g)
    master(B,out)

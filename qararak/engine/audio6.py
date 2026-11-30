# generic bed builder for ep12+ : std_bed(N, outro_line, hits=[(line,word,fx,gain[,offset])], amb='room'|'rain'|'night', chords=None, extra=fn(B,Ls,Le,wd))
import sys,json;sys.path.insert(0,'/home/user/permadeath-media/qararak/engine')
from audio_lib import *
def std_bed(N,outro,hits=(),amb='room',chords=None,extra=None,iA=None,iB=None,iC=None,reveal=None):
    TM=json.load(open(f'../ep{N}/timing.json'));Lz=TM['lines'];DUR=TM['duration'];n=int(DUR*SR)
    Ls=lambda i:Lz[i]['start'];Le=lambda i:Lz[i]['end'];wd=lambda i,k:Lz[i]['words'][min(k,len(Lz[i]['words'])-1)]['s']
    b=[0]+[Ls(i)-.05 for i in range(1,outro+1)]+[DUR]
    B=np.zeros(n);end=int(b[outro]*SR)
    if amb=='room':r=S.bp(rng.standard_normal(end),400,2500)*.2
    elif amb=='rain':r=S.bp(rng.standard_normal(end),3000,8000)*.18+S.lp(rng.standard_normal(end),300)*.05
    else:r=S.lp(rng.standard_normal(end),180)*.25
    r*=env(end,.05,.6);put(B,r,0,.07)
    ch=chords or [[40,43,47],[38,41,45],[41,44,48],[36,40,43]]
    fx(B,'boom',0.02,1.0);fx(B,'whoosh_down',0.0,.35);pad(B,[38,45,50],0,b[1],.05,700)
    for k in range(1,outro):fx(B,'whoosh',b[k],.35);pad(B,ch[k%len(ch)],b[k],b[k+1]-b[k],.045,800)
    for h in hits:
        l,w,f,g=h[:4];off=h[4] if len(h)>4 else 0;fx(B,f,wd(l,w)+off,g)
    o=b[outro];iA=iA or outro+1;iB=iB or outro+2;iC=iC or outro+3
    fx(B,'whoosh',o,.5);fx(B,'pop',o+.4,.55);fx(B,'pop',o+.75,.55);pad(B,[50,57,62],o,DUR-o,.045)
    fx(B,'ding',Ls(iA),.3);fx(B,'ding',Ls(iB),.3)
    if reveal is not None:fx(B,'riser',Ls(reveal)-.5,.25);fx(B,'boom',Ls(reveal),.5)
    if iC<len(Lz):fx(B,'riser',Ls(iC)-.4,.25);fx(B,'stamp',wd(iC,1)+.2,.4)
    if extra:extra(B,Ls,Le,wd,b)
    # pre-duck: -9 dB under speech so hits never mask words
    import subprocess,os
    if not os.path.exists(f'../ep{N}/voice_take1.mp3'):
        master(B,f'bed{N}.wav');print('bed ok (no voice)',N,DUR);return b
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'../ep{N}/voice_take1.mp3','-af',f'atempo={TM.get("speed",1.05)},adelay=100','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,dtype=np.int16)/32768
    hop=SR//100;e=np.array([np.sqrt(np.mean(v[i:i+hop]**2)) for i in range(0,len(v),hop)]);act=(e>0.02).astype(float)
    k=np.ones(25)/25;act=np.clip(np.convolve(act,k,'same')*3,0,1);g=1-act*(1-10**(-9/20))
    g=np.interp(np.arange(len(B)),np.arange(len(g))*hop,g);B*=g
    master(B,f'bed{N}.wav');print('bed ok',N,DUR,[round(v,2) for v in b])
    return b

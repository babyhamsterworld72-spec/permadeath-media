import sys,json;sys.path.insert(0,'/home/user/permadeath-media/qararak/engine')
from audio_lib import *
TM=json.load(open('../ep11/timing.json'));Lz=TM['lines'];DUR=TM['duration'];N=int(DUR*SR)
Ls=lambda i:Lz[i]['start'];Le=lambda i:Lz[i]['end'];wd=lambda i,k:Lz[i]['words'][min(k,len(Lz[i]['words'])-1)]['s']
b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,DUR]
B=np.zeros(N)
# quiet office room tone (texture only)
n=int(b[6]*SR);r=S.bp(rng.standard_normal(n),400,2500)*.2;r*=env(n,.05,.6);put(B,r,0,.07)
tense=[[40,43,47],[38,41,45],[41,44,48],[36,40,43]]
# hook: bass hit + notification ding at frame 0
fx(B,'boom',0.02,1.0);fx(B,'ding',0.05,.5);fx(B,'whoosh_down',0.0,.35);fx(B,'pop',wd(0,5),.4)
pad(B,[38,45,50],0,b[1],.06,700)
# flashback
fx(B,'whoosh',b[1],.4);fx(B,'boom',wd(1,4),.8);fx(B,'stamp',wd(1,4),.8);fx(B,'pop',wd(1,5),.4);pad(B,tense[1],b[1],b[2]-b[1],.05)
# messages
fx(B,'whoosh',b[2],.35);fx(B,'ding',wd(2,2),.45);fx(B,'boom',wd(2,5),.5);fx(B,'ding',wd(2,5),.4);fx(B,'ding',wd(2,7),.4);fx(B,'ding',wd(2,7)+.45,.35)
pad(B,tense[0],b[2],b[3]-b[2],.05)
# thief vs fired
fx(B,'whoosh',b[3],.35);fx(B,'stamp',wd(3,2),.8);fx(B,'stamp',wd(3,6),.7);pad(B,tense[2],b[3],b[4]-b[3],.05)
# keep reading: heartbeat + ticks
fx(B,'whoosh',b[4],.3);t=b[4]+.2
while t<b[5]-.2:heart(B,t,.3);t+=.8
pad(B,tense[3],b[4],b[5]-b[4],.035,800)
# twist: ding, riser, silence gap, then hit on "وأنا فهد"
fx(B,'ding',wd(5,0),.45);fx(B,'riser',wd(5,4)-.6,.15);tm=wd(5,8)
fx(B,'stamp',tm,.3);fx(B,'boom',Le(5)+.02,.7);pad(B,[36,43,48],b[5],tm-b[5]-.3,.03,800);pad(B,[35,42,47],tm,b[6]-tm,.035,600)
# outro
fx(B,'whoosh',b[6],.5);fx(B,'pop',b[6]+.4,.55);fx(B,'pop',b[6]+.75,.55);pad(B,[50,57,62],b[6],DUR-b[6],.05)
fx(B,'ding',Ls(7),.3);fx(B,'ding',Ls(8),.3);fx(B,'riser',Ls(9)-.4,.3);fx(B,'stamp',wd(9,2)+.2,.5)
master(B,'bed11.wav');print('ok',DUR,[round(v,2) for v in b])

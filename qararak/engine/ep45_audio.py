import sys,json;sys.path.insert(0,'.')
from audio_lib import *
TM=json.load(open('../ep45/timing.json'));Lz=TM['lines'];DUR=TM['duration'];N=int(DUR*SR)
Ls=lambda i:Lz[i]['start'];Le=lambda i:Lz[i]['end'];wd=lambda i,k:Lz[i]['words'][min(k,len(Lz[i]['words'])-1)]['s']
b=[0]+[Ls(i)-.05 for i in range(1,9)]+[DUR];B=np.zeros(N)
# hook: phone ringing pattern at 0.0 + low boom
fx(B,'boom',0.02,.9)
t=0.0
while t<b[1]-.2:
    for k in range(6):put(B,tone(nf(88),.05,'sine',.002,.02),t+k*.06,.18)
    t+=1.1
pad(B,[38,45,50],0,b[1],.05,700)
fx(B,'whoosh',b[1],.4);rewind(B,b[1],.6,.3);fx(B,'stamp',wd(1,2),.8);fx(B,'cash',wd(1,5)+.1,.6);fx(B,'riser',wd(1,5)-.4,.2);pad(B,[40,43,47],b[1],b[2]-b[1],.05)
fx(B,'pop',b[2]+.05,.5);fx(B,'ding',b[2]+.4,.35);fx(B,'boom',wd(2,4),.8);fx(B,'stamp',wd(2,4),.7);pad(B,[36,40,43],b[2],b[3]-b[2],.05)
fx(B,'whoosh',b[3],.35);notif(B,wd(3,4),.5);fx(B,'boom',wd(3,4)+.05,.6);pad(B,[38,41,45],b[3],b[4]-b[3],.05)
fx(B,'whoosh_down',b[4],.35);fx(B,'drone',b[4],.25);pad(B,[35,42,47],b[4],b[5]-b[4],.04,700)
notif(B,b[5]+.15,.45);heart(B,b[5]+.6,.3);heart(B,b[5]+1.5,.3);heart(B,b[5]+2.4,.3);pad(B,[41,44,48],b[5],b[6]-b[5],.05)
notif(B,b[6]+.1,.4);fx(B,'riser',wd(6,5)-.5,.2);fx(B,'boom',wd(6,5),.8);fx(B,'stamp',wd(6,5),.5);pad(B,[36,43,48],b[6],b[7]-b[6],.05)
notif(B,b[7]+.1,.4);t=wd(7,3)
while t<b[8]-.1:tick(B,t,.35);t+=.5
fx(B,'boom',wd(7,3),.7);pad(B,[35,38,42],b[7],b[8]-b[7],.05,600)
fx(B,'whoosh',b[8],.5);fx(B,'pop',b[8]+.4,.55);fx(B,'pop',b[8]+.75,.55);pad(B,[50,57,62],b[8],DUR-b[8],.05)
fx(B,'ding',Ls(9),.3);fx(B,'ding',Ls(10),.3);fx(B,'riser',Ls(11)-.4,.3)
master(B,'bed45.wav');print('ok',DUR)

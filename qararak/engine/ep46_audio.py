import sys,json;sys.path.insert(0,'.')
from audio_lib import *
TM=json.load(open('../ep46/timing.json'));Lz=TM['lines'];DUR=TM['duration'];N=int(DUR*SR)
Ls=lambda i:Lz[i]['start'];Le=lambda i:Lz[i]['end'];wd=lambda i,k:Lz[i]['words'][min(k,len(Lz[i]['words'])-1)]['s']
b=[0]+[Ls(i)-.05 for i in range(1,9)]+[DUR];B=np.zeros(N)
fx(B,'boom',0.02,1.0);fx(B,'stamp',0.05,.5);fx(B,'drone',0,.3);pad(B,[36,39,43],0,b[1],.05,600)
# fluorescent buzz in corridor
n=int((b[2]-b[1])*SR);r=S.bp(rng.standard_normal(n),110,130)*.5;put(B,r*env(n,.1,.3),b[1],.08)
fx(B,'whoosh',b[1],.35);step(B,b[1]+.6);step(B,b[1]+1.1);pad(B,[38,41,45],b[1],b[2]-b[1],.045)
fx(B,'whoosh_down',b[2],.3);knock(B,wd(2,6),.9,3);fx(B,'boom',wd(2,6),.5);pad(B,[35,38,42],b[2],b[3]-b[2],.05,600)
glitch(B,b[3],.25,.3);t=b[3]+.3
while t<b[4]:heart(B,t,.28);t+=.85
pad(B,[40,43,47],b[3],b[4]-b[3],.04)
rewind(B,b[4],.5,.25);pad(B,[52,56,59],b[4],b[5]-b[4],.05,1800)
glitch(B,b[5],.2,.3);knock(B,b[5]+.1,.8,2);fx(B,'riser',wd(5,2)-.4,.15);pad(B,[38,41,45],b[5],b[6]-b[5],.05)
notif(B,b[6]+.1,.4);notif(B,wd(6,5),.5);fx(B,'boom',wd(6,5),.9);fx(B,'stamp',wd(6,5)+.3,.6);pad(B,[36,40,43],b[6],b[7]-b[6],.05,600)
t=b[7];k=0
while t<b[8]-.1:knock(B,t,.7+.03*k,2);t+=max(.28,.7-.08*k);k+=1
fx(B,'riser',b[8]-.9,.35);pad(B,[35,38,41],b[7],b[8]-b[7],.06,500)
fx(B,'boom',b[8],.8);fx(B,'whoosh',b[8],.5);fx(B,'pop',b[8]+.4,.55);fx(B,'pop',b[8]+.75,.55);pad(B,[50,53,57],b[8],DUR-b[8],.05)
fx(B,'ding',Ls(9),.3);fx(B,'ding',Ls(10),.3);fx(B,'riser',Ls(11)-.4,.3)
master(B,'bed46.wav');print('ok',DUR)

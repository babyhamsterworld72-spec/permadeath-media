import sys,json;sys.path.insert(0,'/home/user/permadeath-media/qararak/engine')
from audio_lib import *
TM=json.load(open('../ep10/timing.json'));Lz=TM['lines'];DUR=TM['duration'];N=int(DUR*SR)
Ls=lambda i:Lz[i]['start'];Le=lambda i:Lz[i]['end'];wd=lambda i,k:Lz[i]['words'][min(k,len(Lz[i]['words'])-1)]['s']
b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,DUR]
B=np.zeros(N)
# rain + rushing water bed until outro
n=int(b[6]*SR);r=S.bp(rng.standard_normal(n),3000,9000)*.25+S.lp(rng.standard_normal(n),200)*.15
r*=env(n,.05,.6);put(B,r,0,.07)
sad=[[45,48,52],[41,45,48],[43,47,50],[40,43,47]]
# hook
fx(B,'boom',0.02,1.0);fx(B,'whoosh_down',0.0,.4);fx(B,'boom',.45,.6);fx(B,'stamp',wd(0,7),.7);fx(B,'boom',wd(0,7),.6)
pad(B,[38,45,50],0,b[1],.06,700)
# father
fx(B,'whoosh',b[1],.4);fx(B,'stamp',wd(1,3),.8);pad(B,[45,48,52],b[1],b[2]-b[1],.05)
# son
fx(B,'whoosh',b[2],.35);fx(B,'pop',wd(2,3),.5);pad(B,[41,45,48],b[2],b[3]-b[2],.05)
# timer
fx(B,'whoosh',b[3],.35);fx(B,'boom',wd(3,4),.8);x=wd(3,4)
while x<b[4]-.1:tick(B,x,.45);x+=.5
pad(B,[40,43,47],b[3],b[4]-b[3],.06,700)
# father's words
fx(B,'riser',b[4]-.4,.3);heart(B,b[4]+.3,.5);heart(B,b[4]+1.3,.55);fx(B,'boom',wd(4,4),.8);fx(B,'stamp',wd(4,4),.5)
t=b[4];k=0
while t<b[5]:pad(B,sad[k%4],t,min(2.2,b[5]-t),.06,900);t+=2;k+=1
# son screams
fx(B,'whoosh',b[5],.35);fx(B,'boom',wd(5,3),.9);fx(B,'stamp',wd(5,3),.6);pad(B,sad[1],b[5],b[6]-b[5],.06,800)
# outro
fx(B,'whoosh',b[6],.5);fx(B,'pop',b[6]+.4,.55);fx(B,'pop',b[6]+.75,.55);pad(B,[50,57,62],b[6],DUR-b[6],.05)
fx(B,'ding',Ls(7),.3);fx(B,'ding',Ls(8),.3);fx(B,'riser',Ls(9)-.4,.3);fx(B,'stamp',wd(9,2)+.2,.5)
master(B,'bed10.wav');print('ok',DUR,[round(v,2) for v in b])

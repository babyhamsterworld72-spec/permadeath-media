from audio6 import *
def extra(B,Ls,Le,wd,b):
    # numbers: cash/ding hits
    for l,w in [(0,1),(6,3),(7,2),(8,1),(8,4),(9,1),(10,5)]:fx(B,'ding',wd(l,w),.3)
    fx(B,'boom',wd(4,4),.45)            # froze
    fx(B,'riser',Ls(11)-.3,.25);fx(B,'boom',Le(11),.35)   # open loop 1
    for k in range(4):heart(B,Ls(13)+k*.8,.5)              # black car
    fx(B,'boom',wd(17,0),.5)            # tracker
    for k in range(8):tick(B,wd(16,5)+k*.25,.25)
    notif(B,wd(18,3),.45);fx(B,'riser',Ls(19)-.6,.25)
    fx(B,'stamp',wd(19,10),.45)         # 13 min
    for k in range(int((Ls(22)+9-wd(19,10))/1.0)):tick(B,wd(19,10)+.5+k*1.0,.2)  # clock ticks
    fx(B,'boom',wd(20,2),.45);fx(B,'boom',wd(21,3),.5)
std_bed(41,22,hits=[],amb='wind',chords=[[38,41,45],[34,38,41],[36,40,43],[33,36,40]],extra=extra,iA=23,iB=24,iC=25)

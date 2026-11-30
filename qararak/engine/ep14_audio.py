from audio6 import *
def ex(B,Ls,Le,wd,b):
    t=wd(0,5)-.2
    for i in range(8):fx(B,'pop',t+i*.07,.25)
std_bed(14,6,hits=[(0,5,'boom',.8),(1,1,'stamp',.5),(2,3,'stamp',.7),(2,6,'pop',.4),(3,5,'pop',.4),(4,2,'ding',.5),(4,2,'ding',.4,.5),(5,1,'ding',.4),(5,9,'boom',.7),(5,9,'stamp',.4)],amb='room',extra=ex)

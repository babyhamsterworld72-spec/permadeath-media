from audio6 import *
def ex(B,Ls,Le,wd,b):
    for k in range(0,8):tick(B,b[3]+.2+k*.4,.2)
std_bed(39,5,hits=[(0,2,'boom',.4),(1,3,'stamp',.4),(3,0,'pop',.3),(4,5,'boom',.45),(4,9,'ding',.3)],amb='room',extra=ex,iA=6,iB=7,iC=11,reveal=8)

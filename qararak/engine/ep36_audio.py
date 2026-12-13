from audio6 import *
def ex(B,Ls,Le,wd,b):
    for k in range(0,6):tick(B,b[0]+.3+k*.5,.25)
std_bed(36,6,hits=[(1,2,'boom',.4),(2,4,'ding',.3),(4,0,'boom',.5),(5,2,'boom',.45)],amb='night',extra=ex,chords=[[38,41,45],[37,40,44],[38,41,45],[34,38,41]])

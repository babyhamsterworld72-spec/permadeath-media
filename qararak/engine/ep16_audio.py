from audio6 import *
def ex(B,Ls,Le,wd,b):
    t=wd(2,2)
    while t<b[3]-.1:tick(B,t,.35);t+=.5
std_bed(16,6,hits=[(0,6,'boom',.5),(1,4,'stamp',.6),(1,6,'boom',.45),(2,2,'boom',.5),(3,4,'ding',.4),(5,0,'boom',.4),(5,4,'whoosh',.3)],amb='rain',extra=ex,chords=[[40,43,47],[38,41,45],[36,40,43],[41,44,48]])

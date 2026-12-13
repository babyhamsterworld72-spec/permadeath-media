import json,subprocess
style=open('../plan_cover_style.txt').read().strip()
def P(N,title,idea,A,B,frame0,law,yt_title,yt_desc,ig,pin,tt,when,scene,aT,bT,RA,RB,RE,rtitle=None):
    json.dump(dict(title=title,idea=idea,A=A,B=B,frame0=frame0,law=law,yt_title=yt_title,yt_desc=yt_desc,ig=ig,pin=pin,tt=tt,when=when,cover=style+' '+scene),open(f'../ep{N}/pkg.json','w'),ensure_ascii=False,indent=1)
    assert len(RA)==40 and len(RB)==40 and len(RE)==20 and len(set(RA+RB+RE))==100,(N,len(RA),len(RB),len(RE),len(set(RA+RB+RE)))
    json.dump(dict(title=rtitle or title,aT=aT,bT=bT,A=RA,B=RB,E=RE),open(f'../ep{N}/replies.json','w'),ensure_ascii=False)
    print(subprocess.run(['python3','mk_replies_gen.py',str(N)],capture_output=True,text=True).stdout.strip())

# builds the two pages: python3 mk.py  -> out/pub/index.html (videos + packages), out/voice/index.html (voice scripts)
import json,re,sys,os,subprocess
R=os.path.dirname(os.path.abspath(__file__));os.chdir(R)
sys.argv=['x','none'];src=open('../build.py').read().split('\ndef html(n)')[0]
g={'__file__':os.path.join(R,'../build.py')};exec(src,g);os.chdir(R);timing=g['timing']
L=json.load(open('lines.json'))
def parse(f):
    o={}
    for b in re.split(r'^#(?=\d)',open(f).read(),flags=re.M)[1:]:
        h,r=b.split('\n',1);n,e=h.split('|');d={'e':e.strip()}
        r=re.sub(r'\nE\n?.*$','',r,flags=re.S) if re.search(r'\nE(\n|$)',r) else r
        r,v=r.split('\nV: ');d['V']=[x.split('|') for x in v.strip().split('\n')]
        for ln in r.split('\n'):
            m=re.match(r'([A-Z]+): (.*)',ln)
            if m:d[m[1]]=m[2].strip()
        o[int(n)]=d
    return o
P={}
for f in('p1.txt','p2.txt','p3.txt'):P.update(parse(f))
assert sorted(P)==list(range(1,31))
pools=json.load(open('pools.json'))
STY=(' Vertical 9:16 (1080x1920) Shorts/Reels cover. Flat hand-drawn stick-man cartoon with thick black ink outlines, big round expressive heads, thin black limbs and mitten hands, modern Saudi setting. Dark dramatic night background with strong rim light and vivid contrast, one clear focal point, subject large in the lower two thirds, top third left empty for a big Arabic headline added later. ')
NEG='photorealistic, 3D render, historical clothing, extra limbs, logos, brand names, watermark, any text or letters inside the image, broken Arabic, blurry, low contrast, cluttered background, gore'
# day of week (0=Sunday) -> KSA times
TM={'fb':['14:00']*5+['15:00','14:00'],'ig':['16:00']*7,'tt':['20:00','20:00','19:00','19:00','21:00','21:00','20:00'],'yt':['21:00']*7}
out=[]
def esc(s):return s
for n in range(1,31):
    p=P[n];l=[re.sub(r'\*','',x) for x in L[str(n)]['lines']];a=l[-3][3:].strip(' .');b=l[-2][3:].strip(' .')
    ab=f'🅰️ {a}\n🅱️ {b}'
    rep=lambda k,own:own
    A=p['RA'].split(';');B=p['RB'].split(';');assert len(A)==8 and len(B)==8,(n,len(A),len(B))
    def pick(pool,k,off):
        m=len(pool);assert k<=m;return [pool[(off+i)%m] for i in range(k)]
    s=pools['side'];half=len(s)//2;o=(n*7)%len(s)
    ga=[x.replace('@','A') for x in pick(s,32,o)];gb=[x.replace('@','B') for x in pick(s,32,o+32)]
    neu=pick(pools['neutral'],20,n*11)
    allr=A+ga+B+gb+neu;assert len(allr)==100 and len(set(allr))==100,(n,len(allr),len(set(allr)))
    tags=p['G'];W=[w.strip() for w in p['W'].split('،')]
    # search terms picked from vidIQ keyword research (Dec 27, SA volumes); fictional stories, so no «قصص واقعية/حقيقية»
    base=['قرارك','قصص','قصة','قصص وعبر','قصص عربية','حكايات','قصص انيميشن','قصص سعودية','ستيك مان','shorts']
    kw=', '.join(dict.fromkeys(W+base));assert len(kw)<500
    assert len(p['T'])<=100,n
    out.append(dict(n=n,e=p['e'],name=L[str(n)]['title'],file=f"{n:02d}",
      yt=dict(t=p['T'],d=f"{p['S']}\n\n{ab}\n\nاكتب حرفك في التعليقات 👇\n🔁 منشن واحد بيختار عكسك\n\nقصص عربية قصيرة، كل قصة وعبرة وقرار صعب.\n\n#قرارك #قصص #shorts",k=kw),
      ig=dict(c=f"{p['I']}\n\n{p['S']}\n\n{ab}\n\nاكتب حرفك 👇 وأرسلها لواحد بيختار عكسك 🔁\n\n#قرارك #قصص {tags} #السعودية",k='، '.join(W[:5]+['قصص وعبر','قصص عربية']),p=f"فريق A لايك هنا ❤️ وفريق B ردّوا تحت 👇"),
      tt=dict(c=f"{p['K']}\nA: {a}\nB: {b}\nاكتب حرفك 👇\n#قرارك #قصص {tags} #ستيكمان",k='، '.join(W[:5]+['قصص وعبر','قصص عربية'])),
      fb=dict(t=re.sub(r'\s*[^\w\s؟!.…«»،:]+$','',p['K']).strip(),d=f"{p['S']}\n\n{ab}\n\n{p['F']}\n\n#قرارك #قصص {tags.split()[0]}",k=', '.join(W[:4]+['قصص وعبر','قصص عربية'])),
      cp=p['C'][0].upper()+p['C'][1:]+'.'+STY.rstrip(),r=[[f'لفريق A: {a}',A+ga],[f'لفريق B: {b}',B+gb],['للمترددين والتعليقات العاطفية',neu]]))
V=[]
tot=0
for n in range(1,31):
    p=P[n];raw=L[str(n)]['lines'];tm=timing(n)['lines'];v=list(p['V'])
    assert len(v)==len(raw)-4
    v+=[['curious','علامة سؤال وشاشة التصويت','اسأل المشاهد مباشرة، سريع وواضح، وبعدها وقفة قصيرة'],['softly','يطلع خيار A باللون البرتقالي','هادي ومحايد، لا تميل له'],['dramatically','يطلع خيار B باللون الأزرق','نفس وزن A بس أثقل شوي، لا تميل له'],['warmly','اكتب حرفك','ودّي وسريع، ابتسامة خفيفة']]
    rows=[];full=[]
    for i,(ln,(tg,sc,how),t) in enumerate(zip(raw,v,tm)):
        cl=ln.replace('*','');tags=' '.join(f'[{x.strip()}]' for x in tg.split('/'))
        end=tm[i+1]['start'] if i+1<len(tm) else t['end']+.4
        rows.append(dict(x=ln,g=tags,s=sc,h=how,t=round(max(.8,t['end']-t['start']),1),w=round(end-t['end'],1)))
        full.append(f'{tags} {cl}')
    txt='\n'.join(full);tot+=len(txt)
    V.append(dict(n=n,e=p['e'],name=L[str(n)]['title'],full=txt,rows=rows,ch=len(txt),dur=round(tm[-1]['end']),pl='\n'.join(x.replace('*','') for x in raw)))
print('voice chars with tags',tot,'max',max(v['ch'] for v in V))
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
os.makedirs('out/pub',exist_ok=True);os.makedirs('out/voice',exist_ok=True)
css=open('style.css').read()
t=open('pub.html').read().replace('__CSS__',css).replace('__TM__',J(TM)).replace('__NEG__',J(NEG));open('out/pub/index.html','w').write(t)
open('out/pub/data.json','w').write(json.dumps(out,ensure_ascii=False,separators=(',',':')))
open('out/voice/index.html','w').write(open('voice.html').read().replace('__CSS__',css).replace('__DATA__',J(V)).replace('__TOT__',f'{tot:,}'))

# ready pages: only voiced episodes (files m/NN.mp4 + m/NN_ig.mp4), each set as its own page: out/<dir>
def ready(dir,key,ns,title,meta,head,score):
    q=open('pub.html').read().replace('__CSS__',css).replace('__TM__',J(TM)).replace('__NEG__',J(NEG))
    def sub(a,b):
        nonlocal q
        assert q.count(a)>=1,a
        q=q.replace(a,b)
    sub('<title>قرارك: 30 فيديو مع تغليف النشر',f'<title>{title}')
    sub('ثلاثون فيديو قصير لقناة قرارك مع',f'{meta} لقناة قرارك مع')
    sub('30 فيديو مع التغليف الكامل للنشر',head)
    sub(NOTE,'لو تأخر النشر غيّر تاريخ أول فيديو في الخطة، وكل المواعيد تتحرك معه.')
    sub('من 30`',"من ${D.length}`");sub('done/30*100','done/D.length*100')
    sub("'p30ep',1)",f"'p30ep',{ns[0]})");sub(')ep=1;',f')ep={ns[0]};')
    sub('p30',key)
    sub('src="m/v${x.file}.mp4"','src="m/${x.file}.mp4"')
    sub('<button class="btn pri" data-dl="m/v${x.file}.mp4" data-fn="qararak_${x.file}.mp4">تحميل الفيديو</button>','<button class="btn pri" data-dl="m/${x.file}.mp4" data-fn="qararak_${x.file}.mp4">فيديو يوتيوب وتيك توك وفيسبوك</button><button class="btn pri" data-dl="m/${x.file}_ig.mp4" data-fn="qararak_${x.file}_instagram.mp4">فيديو إنستا</button>')
    sub('لو ما اشتغل التحميل على جوالك، نفس الفيديو بأعلى جودة مرسل ملف في المحادثة.','نسخة إنستا يبدأ أول جزء من الثانية فيها بالغلاف، عشان يطلع هو الغلاف. لو ما اشتغل التحميل على جوالك، نفس الملفات مرسلة في المحادثة.')
    i=q.index('<li>الكلمات المفتاحية العامة');q=q[:i]+'<li>الكلمات المفتاحية العامة من بحث vidIQ يوم 27 ديسمبر. العناوين والوصف كتبها Claude، '+score+q[q.index('</li>',i):]
    os.makedirs(f'out/{dir}',exist_ok=True);open(f'out/{dir}/index.html','w').write(q)
    open(f'out/{dir}/data.json','w').write(json.dumps([x for x in out if x['n'] in ns],ensure_ascii=False,separators=(',',':')))
NOTE=re.search(r'<p class="note">(الفيديوهات .*?)</p>',open('pub.html').read())[1]
ready('ready','r3',[1,2,3],'قرارك: أول 3 فيديوهات جاهزة للنشر','أول ثلاثة فيديوهات بالصوت','أول 3 فيديوهات بالصوت، جاهزة للنشر','وقيّمنا عنوان الأول في vidIQ: 78 من 100. عنوان الثاني والثالث ما تقيّموا.')
ready('ready2','r15',list(range(4,16)),'قرارك: الفيديوهات 4 إلى 15 جاهزة للنشر','الفيديوهات من 4 إلى 15 بالصوت','الفيديوهات 4 إلى 15 بالصوت، جاهزة للنشر','والعناوين ما تقيّمت في vidIQ.')

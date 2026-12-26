# python3 build.py shots NN t1,t2.. | sheet NN | render NN [NN..]   (dummy timing until voice exists: vo/NN.json)
import sys,json,re,subprocess,os,glob
R=os.path.dirname(os.path.abspath(__file__));os.chdir(R);OUT='/tmp/p30';os.makedirs(OUT,exist_ok=True)
EPS=json.loads(subprocess.run(['node','-e',"const f=require('fs');global.window={};global.C={};let o=[];for(const p of f.readdirSync('eps').sort()){const s=f.readFileSync('eps/'+p,'utf8');const re=/EPS\\[(\\d+)\\]=\\{[\\s\\S]*?lines:(\\[[\\s\\S]*?\\n ?\\])/g;let m;while(m=re.exec(s))o.push([+m[1],p,eval(m[2])])}console.log(JSON.stringify(o))"],capture_output=True,text=True,check=True).stdout)
EP={n:(f,l) for n,f,l in EPS}
def timing(n):
    vo=f'vo/{n:02d}.json'
    lines=[re.sub(r'\*','',l) for l in EP[n][1]];key=[w[1:] for l in EP[n][1] for w in l.split() if w.startswith('*')]+['A:','B:']
    if os.path.exists(vo):T=json.load(open(vo));T['key']=key;return T
    t=.12;out=[]
    for k,l in enumerate(lines):
        ws=[]
        for w in l.split():
            c=len(re.sub(r'[^\w]','',w));d=.055*c+.09
            if w in('A:','B:'):d=.4
            ws.append(dict(w=w,s=round(t,3),e=round(t+d,3)));t+=d+.02
            if re.search(r'[…:،؟]$',w):t+=.16
        out.append(dict(id=f'L{k}',text=l,start=ws[0]['s'],end=ws[-1]['e'],words=ws));t+=.34
    q=len(out)-4
    if t-out[q]['start']<6.4:t=out[q]['start']+6.4
    return dict(lines=out,duration=round(t+.6,2),dummy=True,key=key)
def html(n):
    T=timing(n);p=f'_p{n:02d}.html';open(p,'w').write('<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="fonts/local.css"><style>html,body{margin:0;background:#000}canvas{display:block}</style><script>var TIMING='+json.dumps(T,ensure_ascii=False)+f';var EPS={{}}</script><script src="engine.js"></script></head><body><canvas id="c" width="1080" height="1920"></canvas><script src="eps/{EP[n][0]}"></script><script>window.EP=EPS[{n}]</script><script src="W.js"></script></body></html>');return p,T
if __name__=='__main__':
    cmd=sys.argv[1]
    if cmd=='sheet':
        for n in map(int,sys.argv[2:]):
            p,T=html(n);subprocess.run(['node','r.js',p,'sheet',f'{OUT}/s{n:02d}.jpg'])
    elif cmd=='shots':p,T=html(int(sys.argv[2]));subprocess.run(['node','r.js',p,'shots',f'{OUT}/x',sys.argv[3]])
    elif cmd=='render':
        import audio
        for n in map(int,sys.argv[2:]):
            p,T=html(n);d=f'{OUT}/{n:02d}';os.makedirs(d,exist_ok=True)
            subprocess.run(['node','r.js',p,'video',f'{d}/v.mp4'],check=True);audio.bed(json.load(open(f'{d}/v.mp4.meta.json')),f'{d}/bed.wav')
            subprocess.run(['ffmpeg','-v','error','-y','-i',f'{d}/v.mp4','-i',f'{d}/bed.wav','-af','loudnorm=I=-16:TP=-1.5','-c:v','copy','-c:a','aac','-b:a','160k','-ar','48000','-shortest','-movflags','+faststart',f'{d}/novoice.mp4'],check=True);print('BUILT',n,T['duration'],flush=True)

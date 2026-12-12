import json,subprocess,sys
T=json.load(open('tl.json'));SC=T['SC']+[[T['END'],'x']];D=T['END']
C='/tmp/s2/clips/'
src={'m1':('m1',0),'m2':('m2',0),'flash':('m2',3.0),'m3':('m3',0),'m4':('m4',0),'m5':('m5',0),'m6':('m6',0)}
ins=[];fc=[];k=0
for i in range(len(SC)-1):
    t0,n=SC[i];t1=SC[i+1][0];d=t1-t0
    if n=='end':
        fc.append(f"color=c=black:s=1080x1920:r=30:d={d:.3f},format=yuv420p,setsar=1[v{k}]")
    else:
        cl,st=src[n];avail=6.0-st;sp=max(1.0,d/avail)
        ins+=['-i',C+cl+'.mp4'];j=len(ins)//2-1
        g=",hue=s=0.25,eq=brightness=-0.06:contrast=1.1" if n=='flash' else ""
        fc.append(f"[{j}:v]trim=start={st}:duration={min(avail,d/sp):.3f},setpts=(PTS-STARTPTS)*{sp:.4f},fps=30,scale=1080:1920,setsar=1{g},format=yuv420p,trim=duration={d:.3f}[v{k}]")
    k+=1
fc.append(''.join(f'[v{i}]' for i in range(k))+f'concat=n={k}:v=1:a=0[o]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[o]','-t',f'{D:.3f}','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','base.mp4'],check=True)
print('base ok',D)

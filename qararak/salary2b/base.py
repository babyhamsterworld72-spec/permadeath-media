import json,subprocess
T=json.load(open('tl.json'));SC=T['SC']+[[T['END'],'x']];D=T['END']
C='/tmp/s3/clips/'
src={'call':('call',0),'phone':('call',2.46),'smile':('smile',0),'door':('door',0),'whisper':('whisper',0),'angry':('angry',0)}
ins=[];fc=[];k=0
for i in range(len(SC)-1):
    t0,n=SC[i];t1=SC[i+1][0];d=t1-t0
    if n not in src:
        fc.append(f"color=c=black:s=1080x1920:r=30:d={d:.3f},format=yuv420p,setsar=1[v{k}]")
    else:
        cl,st=src[n];avail=5.0-st;sp=max(1.0,d/avail)
        ins+=['-i',C+cl+'.mp4'];j=len(ins)//2-1
        fc.append(f"[{j}:v]trim=start={st}:duration={min(avail,d/sp):.3f},setpts=(PTS-STARTPTS)*{sp:.4f},fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,format=yuv420p,trim=duration={d:.3f}[v{k}]")
    k+=1
fc.append(''.join(f'[v{i}]' for i in range(k))+f'concat=n={k}:v=1:a=0[o]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[o]','-t',f'{D:.3f}','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','base.mp4'],check=True)
print('base ok',D)

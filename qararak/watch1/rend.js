const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');const fs=require('fs');
(async()=>{const mode=process.argv[2];const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
const q=mode==='cover'?'?cover=1':'';await p.goto('file://'+path.resolve('w1.html')+q);await p.evaluate(()=>window.__ready);
const T=await p.evaluate(()=>({DUR:window.DUR,...window.TL}));fs.writeFileSync('tl.json',JSON.stringify(T));
const grab=async(t)=>{await p.evaluate(t=>window.seek(t),t);return Buffer.from((await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.92))).split(',')[1],'base64')};
if(mode==='cover'){await p.evaluate(()=>window.seek(0));fs.writeFileSync('cover.png',Buffer.from((await p.evaluate(()=>document.getElementById('c').toDataURL('image/png'))).split(',')[1],'base64'))}
else if(mode==='shots'){console.log(T.DUR,JSON.stringify(T.SC));fs.mkdirSync('/tmp/w1',{recursive:true});for(const t of process.argv[3].split(','))fs.writeFileSync(`/tmp/w1/s_${t}.jpg`,await grab(+t))}
else{const fps=30,n=Math.ceil(T.DUR*fps);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+fps,'-vcodec','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','vid.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<n;i++){const buf=await grab(i/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('frames',n)}
await b.close()})();

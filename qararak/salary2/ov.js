const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const [out,dur]=process.argv.slice(2);const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.goto('file://'+path.resolve('s2.html'));await pg.evaluate(()=>window.__ready);await pg.evaluate(()=>document.fonts.load('900 60px Cairo'));
const fps=30,n=Math.round(+dur*fps);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+fps,'-vcodec','png','-i','-','-c:v','qtrle','-pix_fmt','argb',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<n;i++){await pg.evaluate(t=>window.seek(t),i/fps);const buf=await pg.screenshot({type:'png',omitBackground:true});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('ov',n)})();

const {chromium}=require('playwright');const path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
const q=process.argv[3]?'?cover=1':'';await p.goto('file://'+path.resolve('s3.html')+q);await p.evaluate(()=>window.__ready);
const r=await p.evaluate(()=>({DUR:window.DUR,...window.TL}));require('fs').writeFileSync('tl.json',JSON.stringify(r));console.log(r.DUR,r.CARD0,JSON.stringify(r.SC));
const ts=(process.argv[2]||'').split(',').filter(Boolean);require('fs').mkdirSync('/tmp/s3',{recursive:true});for(const t of ts){await p.evaluate(t=>window.seek(+t),t);await p.screenshot({path:`/tmp/s3/shot_${t}.png`,omitBackground:false})}
await b.close()})();

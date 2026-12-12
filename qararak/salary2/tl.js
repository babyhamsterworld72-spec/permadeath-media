const {chromium}=require('playwright');const path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.goto('file://'+path.resolve('s2.html'));await p.evaluate(()=>window.__ready);await p.evaluate(()=>document.fonts.load('900 60px Cairo'));
const r=await p.evaluate(()=>({DUR:window.DUR,...window.TL}));require('fs').writeFileSync('tl.json',JSON.stringify(r));console.log(r.DUR,r.CARD0,JSON.stringify(r.SC));
const ts=(process.argv[2]||'').split(',').filter(Boolean);for(const t of ts){await p.evaluate(t=>window.seek(+t),t);await p.screenshot({path:`/tmp/s2/shot_${t}.png`,omitBackground:true})}
await b.close()})();

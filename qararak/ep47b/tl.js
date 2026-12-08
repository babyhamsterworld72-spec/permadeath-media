const {chromium}=require('playwright');const path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve('ep48.html'));await p.evaluate(()=>window.__ready);
const r=await p.evaluate(()=>({DUR:window.DUR,KN:window.KNOCKS,SC:SC.map(s=>s[0]),CARD0,END,ws:Wd.map(w=>w[1])}));require('fs').writeFileSync('tl.json',JSON.stringify(r));console.log(r.DUR,r.CARD0,r.SC.map(x=>x.toFixed(2)).join(' '));await b.close()})();

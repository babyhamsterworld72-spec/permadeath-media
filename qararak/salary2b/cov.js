const {chromium}=require('playwright');const path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve('s3.html')+'?cover=1');await p.evaluate(()=>window.__ready);await p.evaluate(()=>window.seek(0));await p.screenshot({path:'cover.png'});await b.close()})();

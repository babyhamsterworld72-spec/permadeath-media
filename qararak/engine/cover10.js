window.__ready=window.__ready.then(()=>{const x=document.getElementById('c').getContext('2d');x.setTransform(1,0,0,1,0,0);const t=0.3;
 storm(x,t,[]);rain(x,t,.4,110);
 const g=x.createRadialGradient(540,1150,40,540,1150,800);g.addColorStop(0,'rgba(255,197,61,.22)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.strokeStyle='#eaf3ff';x.lineWidth=8;x.shadowColor='#bcd7ff';x.shadowBlur=30;x.beginPath();x.moveTo(900,0);x.lineTo(840,120);x.lineTo(900,180);x.lineTo(820,330);x.stroke();x.restore();
 car(x,540,1230,1.05,-.12,0);water(x,1260,t);
 // A / B tags on dad & kid windows
 const tag=(cx,cy,l,col,txt,tx,ty)=>{x.save();x.strokeStyle=col;x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(tx,ty);x.lineTo(cx,cy);x.stroke();pill(x,tx,ty,330,120,30,col);rich(x,[[l+'  '+txt,C.ink]],tx,ty+6,58,{});x.restore()};
 tag(715,930,'A',C.a,'أبوي',780,780);tag(410,1005,'B',C.b,'ولدي',290,800);
 x.save();x.translate(540,330);x.rotate(-.04);pill(x,0,0,960,230,34,C.gold);rich(x,[['أبوي ولا ولدي؟ 😰',C.ink]],0,10,98,{maxW:920});x.restore();
 x.save();x.translate(540,560);x.rotate(.03);pill(x,0,0,720,120,30,C.red);rich(x,[['تنقذ واحد بس ☝️',C.paper]],0,6,64,{});x.restore();
 x.save();x.translate(540,1560);pill(x,0,0,700,120,30,'rgba(0,0,0,.85)',C.paper,5);rich(x,[['🌊 باقي دقيقة',C.paper]],0,6,62,{});x.restore();
 vignette(x,.55);grain(x,0,.05);return 1});

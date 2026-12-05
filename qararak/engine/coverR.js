// series cover template (relaunch): series name + part pill + big face + red clock + hook line
(function(){const cv=document.getElementById('c'),x=cv.getContext('2d');const O=window.COVER;
 window.__ready=document.fonts.load('900 80px Cairo').then(()=>document.fonts.load('800 80px Cairo')).then(()=>{
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070c');g.addColorStop(1,'#141a28');x.fillStyle=g;x.fillRect(0,0,W,H);
 O.bg&&O.bg(x);faceGlow(x,540,1150,760,.5);O.hero(x);vignette(x,.75);
 // red clock
 pill(x,540,250,640,190,36,'rgba(0,0,0,.85)',C.red,8);ltr(x,O.clock,540,262,140,C.red);
 // series name
 x.save();x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=30;rich(x,[[O.series,C.paper]],540,560,150,{stroke:22,maxW:980});x.restore();
 pill(x,540,700,300,92,46,C.red);rich(x,[[O.part,C.paper]],540,704,54,{weight:900});
 // hook line
 x.save();pill(x,540,1640,980,190,30,'rgba(0,0,0,.82)',C.gold,5);rich(x,[[O.hook,C.paper]],540,1610,62,{weight:900,maxW:920});rich(x,[[O.sub,C.gold]],540,1690,46,{weight:800,maxW:920});x.restore();
 logo(x,500,1830,50);rich(x,[['قرارك',C.paper]],600,1832,42,{weight:800});return 1})})();

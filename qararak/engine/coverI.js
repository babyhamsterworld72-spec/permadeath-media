// image-based series cover: AI art full-bleed + red clock + series title + part pill + hook banner (window.COVER.img)
(function(){const cv=document.getElementById('c'),x=cv.getContext('2d');const O=window.COVER;const im=new Image();
 const ld=new Promise(r=>{im.onload=r;im.onerror=r});im.src=O.img;
 window.__ready=Promise.all([ld,document.fonts.load('900 80px Cairo'),document.fonts.load('800 80px Cairo')]).then(()=>{
 const s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(O.zoom||1),w=im.naturalWidth*s,h=im.naturalHeight*s;
 x.drawImage(im,(W-w)/2+(O.dx||0),(H-h)/2+(O.dy||0),w,h);
 let g=x.createLinearGradient(0,0,0,820);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,820);
 g=x.createLinearGradient(0,1380,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.95)');x.fillStyle=g;x.fillRect(0,1380,W,H-1380);
 if(O.red){x.save();const r=x.createRadialGradient(540,1050,200,540,1050,900);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(150,0,0,.35)');x.fillStyle=r;x.fillRect(0,0,W,H);x.restore()}
 pill(x,540,170,560,160,32,'rgba(0,0,0,.85)',C.red,7);ltr(x,O.clock,540,180,118,C.red);
 x.save();x.shadowColor='rgba(0,0,0,.95)';x.shadowBlur=36;rich(x,[[O.series,C.paper]],540,420,O.size||170,{stroke:24,maxW:1000});x.restore();
 pill(x,540,575,300,92,46,C.red);rich(x,[[O.part,C.paper]],540,579,54,{weight:900});
 pill(x,540,1640,990,200,30,'rgba(0,0,0,.85)',C.gold,6);rich(x,[[O.hook,C.paper]],540,1605,66,{weight:900,maxW:930});rich(x,[[O.sub,C.gold]],540,1692,48,{weight:800,maxW:930});
 logo(x,500,1840,46);rich(x,[['قرارك',C.paper]],598,1842,40,{weight:800});return 1})})();

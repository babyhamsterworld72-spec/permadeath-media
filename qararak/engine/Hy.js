// Hybrid: drop Moda stills into an existing code-engine episode at chosen time windows (load after EN.js). Set window.HY=[{src,t0,t1,z0,z1,dx,dy,fx,fy,shake,ov}] before.
(function(){const P=[];const ims=HY.map(h=>{const im=new Image();P.push(new Promise(r=>{im.onload=r;im.onerror=r}));im.src=h.src;return im});
 function drawH(x,h,im,lt){const d=h.t1-h.t0,k=easeIO(clamp(lt/Math.max(d,.1))),z=lerp(h.z0??1.05,h.z1??1.18,k);
  const s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*z,w=im.naturalWidth*s,hh=im.naturalHeight*s;
  const fx=h.fx??.5,fy=h.fy??.5;const[sx,sy]=h.shake&&lt<h.shake?shake(lt,h.shake,.4,22):[0,0];
  const ox=W/2-w*fx+lerp(0,h.dx||0,k)+sx,oy=H/2-hh*fy+lerp(0,h.dy||0,k)+sy;
  x.drawImage(im,Math.min(0,Math.max(W-w,ox)),Math.min(0,Math.max(H-hh,oy)),w,hh);
  if(h.tint){x.fillStyle=h.tint;x.fillRect(0,0,W,H)}
  const g=x.createLinearGradient(0,1350,0,1920);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=g;x.fillRect(0,1350,W,570);
  vignette(x,.5);if(h.ov)h.ov(x,lt)}
 S.forEach(sc=>{const od=sc.draw.bind(sc);sc.draw=function(x,lt){const t=sc.t0+lt;const i=HY.findIndex(h=>t>=h.t0&&t<h.t1);
  if(i<0||!ims[i].naturalWidth)return od(x,lt);drawH(x,HY[i],ims[i],t-HY[i].t0)}});
 window.__ready=Promise.all([window.__ready,...P]).then(()=>{window.seek(0);return 1});
})();

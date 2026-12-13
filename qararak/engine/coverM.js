// cover for Moda episodes: window.COVER={img,t1,t2,a,b}
window.__ready=window.__ready.then(()=>{const c=window.COVER;const x=document.getElementById('c').getContext('2d');x.setTransform(1,0,0,1,0,0);
 still(x,c.img||10,0,1,{z0:1.06,z1:1.06});vignette(x,.6);
 x.save();x.translate(540,250);x.rotate(-.03);x.font='900 76px Cairo';let w=Math.min(1000,x.measureText(c.t1).width+90);pill(x,0,0,w,190,34,C.gold);rich(x,[[c.t1,C.ink]],0,10,76,{maxW:w-50});x.restore();
 x.save();x.translate(540,440);x.rotate(.03);x.font='900 60px Cairo';w=Math.min(980,x.measureText(c.t2).width+90);pill(x,0,0,w,120,30,C.red);rich(x,[[c.t2,C.paper]],0,6,60,{maxW:w-50});x.restore();
 const tg=(cx,l,col,txt)=>{pill(x,cx,1740,420,120,30,col);rich(x,[[l+'  '+txt,C.ink]],cx,1746,50,{maxW:380})};tg(270,'A',C.a,c.a);tg(810,'B',C.b,c.b);grain(x,0,.05);return 1});

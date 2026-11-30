// generic cover: window.COVER={t, a, b}; hook frame without captions + A/B tags
window.__ready=window.__ready.then(()=>{const c=window.COVER;captions=function(){};hud=function(){};window.seek(c.t);const x=document.getElementById('c').getContext('2d');x.setTransform(1,0,0,1,0,0);
 const tg=(cx,l,col,txt)=>{pill(x,cx,1740,420,120,30,col);rich(x,[[l+'  '+txt,C.ink]],cx,1746,50,{maxW:380})};tg(270,'A',C.a,c.a);tg(810,'B',C.b,c.b);return 1});

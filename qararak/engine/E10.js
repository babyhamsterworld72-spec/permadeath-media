// ===== Qararak ep10: «قارب النجاة» standalone =====
const END=TIMING.duration;
const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const rel=(i,k)=>Ls(i)-b[k];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['واحد','بس.','عالقة','يسبح.','دقيقة','الولد…','عمري.','جدّي!','A:','B:'];
const DAD={ghutra:'#ECE8E0',col:'#d8d2c6',glasses:true};
function storm(x,t,flashAt=[]){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#131a24');x.fillStyle=g;x.fillRect(-600,-600,W+1200,H+1200);
 x.fillStyle='rgba(40,48,62,.8)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(i*190-60,140+Math.sin(i*2)*40+Math.sin(t*.4+i)*8,200,90,0,0,7);x.fill()}
 flashAt.forEach(f=>{const d=t-f;if(d>=0&&d<.35){x.save();x.globalAlpha=(1-d/.35)*.55;x.fillStyle='#cfe3ff';x.fillRect(-600,-600,W+1200,H+1200);x.restore();
  x.save();x.globalAlpha=1-d/.35;x.strokeStyle='#eaf3ff';x.lineWidth=7;x.beginPath();let px=760,py=0;x.moveTo(px,py);const r=rnd(Math.floor(f*10));for(let k=0;k<7;k++){px+=(r()-.5)*140;py+=90;x.lineTo(px,py)}x.stroke();x.restore()}})}
function water(x,lvl,t,al=.92,col='#5a4128'){x.save();x.globalAlpha=al;const g=x.createLinearGradient(0,lvl,0,H);g.addColorStop(0,col);g.addColorStop(1,'#20160c');x.fillStyle=g;x.beginPath();x.moveTo(-200,H+300);x.lineTo(-200,lvl);
 for(let px=-200;px<=W+200;px+=20)x.lineTo(px,lvl+Math.sin(px*.012+t*4)*16+Math.sin(px*.031-t*6)*8);x.lineTo(W+200,H+300);x.closePath();x.fill();
 x.strokeStyle='rgba(230,210,170,.55)';x.lineWidth=6;x.beginPath();for(let px=-200;px<=W+200;px+=20){const y=lvl+Math.sin(px*.012+t*4)*16+Math.sin(px*.031-t*6)*8;px==-200?x.moveTo(px,y):x.lineTo(px,y)}x.stroke();
 x.fillStyle='rgba(240,225,190,.35)';const r=rnd(3);for(let i=0;i<26;i++){const fx=((r()*W*1.4+t*(120+r()*160))%(W+200))-100;x.beginPath();x.ellipse(fx,lvl+20+r()*80,18+r()*30,5,0,0,7);x.fill()}x.restore()}
function car(x,cx,cy,s,rot,t,heads=true){x.save();x.translate(cx,cy+Math.sin(t*2.2)*8);x.rotate(rot+Math.sin(t*1.7)*.02);x.scale(s,s);
 x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;x.fillStyle='#b9312b';x.beginPath();x.roundRect(-430,-120,860,200,50);x.fill();x.shadowBlur=0;
 x.fillStyle='#a32822';x.beginPath();x.moveTo(-260,-120);x.lineTo(-170,-290);x.lineTo(210,-290);x.lineTo(320,-120);x.closePath();x.fill();
 x.fillStyle='#22303d';x.beginPath();x.moveTo(-225,-130);x.lineTo(-155,-265);x.lineTo(20,-265);x.lineTo(20,-130);x.closePath();x.fill();x.beginPath();x.moveTo(45,-130);x.lineTo(45,-265);x.lineTo(195,-265);x.lineTo(285,-130);x.closePath();x.fill();
 if(heads){const hd=(hx,hy,r,gh,face)=>{x.fillStyle=C.paper;x.beginPath();x.arc(hx,hy,r,0,7);x.fill();if(gh){x.fillStyle=gh;x.beginPath();x.arc(hx,hy-r*.2,r*1.08,Math.PI,0);x.fill()}x.fillStyle=C.ink;x.beginPath();x.arc(hx-r*.3,hy,r*.12,0,7);x.arc(hx+r*.3,hy,r*.12,0,7);x.fill();x.lineWidth=r*.1;x.strokeStyle=C.ink;x.beginPath();x.ellipse(hx,hy+r*.45,r*.15,r*.2,0,0,7);x.stroke()};
  hd(170,-195,46,'#ECE8E0');hd(-90,-180,32,null)}
 x.fillStyle='#0c0d10';[[-270,80],[270,80]].forEach(([wx,wy])=>{x.beginPath();x.arc(wx,wy,78,0,7);x.fill()});x.fillStyle='#ffd27a';x.beginPath();x.ellipse(415,-40,22,30,0,0,7);x.fill();x.restore()}
function cabin(x,t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e141c');g.addColorStop(1,'#1a1410');x.fillStyle=g;x.fillRect(-600,-600,W+1200,H+1200);
 x.fillStyle='#253545';x.beginPath();x.roundRect(80,260,920,560,40);x.fill();rain(x,t,.4,60);x.fillStyle='rgba(90,65,40,.5)';x.fillRect(80,600,920,220);
 x.strokeStyle='#0a0c10';x.lineWidth=40;x.strokeRect(80,260,920,560)}
function seat(x,hx,hy,sc){x.save();x.fillStyle='#3b302a';x.strokeStyle='#241c18';x.lineWidth=6;x.beginPath();x.roundRect(hx+10*sc,hy-280*sc,110*sc,330*sc,30*sc);x.fill();x.stroke();x.beginPath();x.roundRect(hx-150*sc,hy+8*sc,280*sc,70*sc,24*sc);x.fill();x.stroke();x.restore()}
function clock(x,cx,cy,sec,k){x.save();x.translate(cx,cy);const s=lerp(1.5,1,back(k));x.scale(s,s);x.globalAlpha=clamp(k*2);pill(x,0,0,520,200,40,'rgba(0,0,0,.85)',C.red,8);
 const v=Math.max(0,Math.ceil(sec));rich(x,[[`00:${String(v).padStart(2,'0')}`,C.red]],0,8,130,{});x.restore()}
const S=[
// 0 HOOK
{t0:b[0],t1:b[1],draw(x,lt){storm(x,lt,[.45,wd(0,7)-b[0]]);rain(x,lt,.45,110);
 const lvl=lerp(1350,1180,ease(prog(lt,0,b[1])));const[sx,sy]=shake(lt,0,.5,24);
 car(x,540+sx,1180+sy,.95,-.12,lt);water(x,lvl,lt);
 x.save();x.translate(540,300);x.rotate(-.04);const k=prog(lt,0,.12);x.scale(lerp(1.4,1,ease(k)),lerp(1.4,1,ease(k)));pill(x,0,0,900,190,30,C.gold);rich(x,[['أبوي ولا ولدي؟ 😰',C.ink]],0,8,82,{maxW:860});x.restore();
 popIn(x,lt,wd(0,7)-b[0],null,()=>{pill(x,540,500,700,110,30,C.red);rich(x,[['أطلّع واحد بس ☝️',C.paper]],540,504,58,{weight:900})},{cy:500});
 vignette(x,.6)}},
// 1 FATHER STUCK
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1];x.save();cam(x,{z:lerp(1.05,1.15,lt/d),x:540,y:1100});cabin(x,lt);
 seat(x,560,1180,1.15);const p=drawStick(x,{...BASE,...DAD,...P.sit,aL1:-120,aL2:-170,aR1:110,aR2:160,head:-6,lL1:-90,lL2:-5,lR1:-80,lR2:0,x:560,y:1180,ground:null,s:1.15,face:'worried',look:-1,sweat:true},lt);
 x.fillStyle='#1c1f26';x.beginPath();x.roundRect(40,1250,420,240,30);x.fill();x.fillStyle='#2c313b';x.fillRect(40,1250,420,30);
 x.restore();water(x,lerp(1650,1560,lt/d),lt,.85);
 popIn(x,lt,.05,null,()=>{pill(x,540,280,820,130,30,'rgba(0,0,0,.85)',C.a,5);rich(x,[['أبوي: رجله عالقة ⛓️',C.paper]],540,284,60,{weight:900})},{cy:280});
 const tx=wd(1,3)-b[1];if(lt>tx){const[sx,sy]=shake(lt,tx,.3,14);stamp(x,270+sx,1380+sy,prog(lt,tx,.16),'عالقة',C.red,-.1,380)}
 vignette(x,.75)}},
// 2 SON
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2];x.save();cam(x,{z:lerp(1.1,1.2,lt/d),x:540,y:1100});cabin(x,lt);
 seat(x,540,1250,.85);const k=drawStick(x,{...BASE,...KID,...P.sit,...P.handsUp,x:540,y:1250,ground:null,s:.85,face:'sad',look:0},lt);
 tear(x,k.head[0]-18,k.head[1]+5,lt,1.3);tear(x,k.head[0]+18,k.head[1]+5,lt+.4,1.3);x.restore();water(x,lerp(1560,1480,lt/d),lt,.85);
 popIn(x,lt,.05,null,()=>{pill(x,540,280,880,130,30,'rgba(0,0,0,.85)',C.b,5);rich(x,[['ولدي: 5 سنين… ما يسبح 😢',C.paper]],540,284,58,{weight:900})},{cy:280});
 const tx=wd(2,3)-b[2];popIn(x,lt,tx,null,()=>{pill(x,820,560,240,240,120,C.b);rich(x,[['5',C.ink]],820,570,150,{})},{cy:560,cx:820});
 vignette(x,.75)}},
// 3 TIMER
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3];storm(x,lt,[.1]);rain(x,lt,.45,110);
 const lvl=lerp(1150,960,ease(lt/d));car(x,540,1200,.95,-.18,lt);water(x,lvl,lt);
 popIn(x,lt,.05,null,()=>{pill(x,540,280,880,130,30,'rgba(0,0,0,.85)',C.b,5);rich(x,[['الموية وصلت الشباك 🌊',C.paper]],540,284,60,{weight:900})},{cy:280});
 const tc=wd(3,4)-b[3];if(lt>tc){const sec=60-(lt-tc)*6;const[sx,sy]=shake(lt,tc,.3,16);clock(x,540+sx,560+sy,sec,prog(lt,tc,.25))}
 if(lt>tc&&(lt*2)%1<.5){x.fillStyle='rgba(255,59,48,.08)';x.fillRect(0,0,W,H)}
 vignette(x,.7)}},
// 4 FATHER: take the boy
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4],tq=wd(4,4)-b[4];x.save();cam(x,{z:lerp(1.05,1.18,ease(lt/d)),x:540,y:1150});cabin(x,lt);
 const fl=.85+.15*Math.sin(lt*7);const g=x.createRadialGradient(540,1100,60,540,1100,800);g.addColorStop(0,`rgba(255,190,90,${.25*fl})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 seat(x,720,1200,1.1);const f=drawStick(x,{...BASE,...DAD,...P.sit,aL1:-70,aL2:-80,x:720,y:1200,ground:null,s:1.1,face:'sad',look:-1},lt);
 const m=drawStick(x,{...BASE,...ME,...P.stand,aR1:70,aR2:80,x:280,y:1260,ground:1440,s:1.1,face:'shock',look:1,sweat:true},lt);
 holdHand(x,m.hR,f.hL);tear(x,f.head[0]-15,f.head[1]+8,lt,1.2);x.restore();water(x,lerp(1540,1460,lt/d),lt,.85);
 popIn(x,lt,.05,null,()=>{pill(x,540,260,700,110,50,'rgba(0,0,0,.85)');rich(x,[['أبوي مسك يدي… 🤝',C.paper]],540,264,54,{weight:900})},{cy:260});
 if(lt>tq){const[sx,sy]=shake(lt,tq,.3,14);x.save();x.translate(540+sx,470+sy);x.rotate(-.03);const k=prog(lt,tq,.2);x.scale(lerp(1.5,1,ease(k)),lerp(1.5,1,ease(k)));pill(x,0,0,940,170,30,C.gold);rich(x,[['«خذ الولد… أنا عشت عمري»',C.ink]],0,6,60,{maxW:900});x.restore()}
 vignette(x,.8)}},
// 5 SON SCREAMS
{t0:b[5],t1:b[6],draw(x,lt){const d=b[6]-b[5],ts=wd(5,3)-b[5];x.save();const[sx,sy]=lt>ts?shake(lt,ts,.5,20):[0,0];cam(x,{z:lerp(1.15,1.3,lt/d),x:540+sx,y:1100+sy});cabin(x,lt);
 seat(x,540,1230,.95);const kk=drawStick(x,{...BASE,...KID,...P.sit,aL1:-110,aL2:-120,aR1:20,aR2:10,x:540,y:1230,ground:null,s:.95,face:'shock',look:-1},lt);tear(x,kk.head[0]-18,kk.head[1]+5,lt,1.4);tear(x,kk.head[0]+18,kk.head[1]+5,lt+.5,1.4);x.restore();
 water(x,lerp(1460,1380,lt/d),lt,.85);
 popIn(x,lt,.05,null,()=>{pill(x,540,260,640,110,50,'rgba(0,0,0,.85)');rich(x,[['بس ولدي يصيح… 😭',C.paper]],540,264,54,{weight:900})},{cy:260});
 if(lt>ts){x.save();x.translate(540,470);x.rotate(.03);const k=prog(lt,ts,.2);x.scale(lerp(1.6,1,ease(k)),lerp(1.6,1,ease(k)));pill(x,0,0,900,170,30,C.a);rich(x,[['«بابا… لا تخلّي جدّي!»',C.ink]],0,6,66,{maxW:860});x.restore();
  if(lt-ts<.3){x.fillStyle=`rgba(255,59,48,${.3*(1-(lt-ts)/.3)})`;x.fillRect(0,0,W,H)}}
 vignette(x,.75)}},
// 6 OUTRO VOTE
{t0:b[6],t1:b[7],draw(x,lt){const zz=1+.02*Math.sin(lt*1.3);x.save();x.translate(540,960);x.scale(zz,zz);x.translate(-540,-960);
 outroSplit(x,lt,'وش بتسوي؟','تطلّع أبوك','تطلّع ولدك',
 (x,t,y0,h)=>{const gy=y0+h-70;water(x,gy+20,t,.9);const m=drawStick(x,{...BASE,...ME,...P.stand,aR1:70,aR2:80,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);const f=drawStick(x,{...BASE,...DAD,...P.stand,aL1:-70,aL2:-80,x:470,y:gy-200,ground:gy,s:.72,face:'sad',look:-1},t);holdHand(x,m.hR,f.hL);drawStick(x,{...BASE,...KID,...P.handsUp,x:800,y:gy-20,ground:null,s:.4,face:'sad',look:-1},t+.3);rich(x,[['😢',C.paper]],800,gy-170,50,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;water(x,gy+20,t,.9);const m=drawStick(x,{...BASE,...ME,...P.stand,aR1:70,aR2:80,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);const k=drawStick(x,{...BASE,...KID,...P.stand,aL1:-90,aL2:-100,x:430,y:gy-120,ground:gy,s:.45,face:'sad',look:-1},t);holdHand(x,m.hR,k.hL);drawStick(x,{...BASE,...DAD,...P.sad,x:800,y:gy-10,ground:null,s:.5,face:'closed',look:-1},t);rich(x,[['🤲',C.paper]],800,gy-200,50,{})});
 x.restore();
 const aS=Ls(7)-b[6],aE=Le(7)-b[6],bS=Ls(8)-b[6],bE=Le(8)-b[6];
 const hl=(y0,col,s0,e0)=>{if(lt<s0||lt>e0+.2)return;const k=ease(prog(lt,s0,.25))*(1-prog(lt,e0,.2));const oth=y0===420?1020:420;
  x.save();x.globalAlpha=.55*k;x.fillStyle='#000';x.beginPath();x.roundRect(50,oth,980,560,40);x.fill();x.restore();
  x.save();x.globalAlpha=k*(.7+.3*Math.sin(lt*10));x.shadowColor=col;x.shadowBlur=50;x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.roundRect(46,y0-4,988,568,44);x.stroke();x.restore();
  if(lt-s0<.3){const q=1-(lt-s0)/.3;x.save();x.globalAlpha=.35*q;x.fillStyle=col;x.fillRect(0,0,W,H);x.restore()}};
 hl(420,C.a,aS,aE);hl(1020,C.b,bS,bE);
 const fk=rel(9,6);if(lt>fk)popIn(x,lt,fk,null,()=>{pill(x,540,1850,920,84,42,C.gold);rich(x,[['اكتب حرفك… وأرسلها لأحد يحب أبوه 🔁',C.ink]],540,1854,40,{weight:900})},{cy:1850})}}
];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'whipL'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.4,type:'flash'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

// ===== Qararak ep11: «جوال اللي فصلني» standalone =====
const END=TIMING.duration;
const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const rel=(i,k)=>Ls(i)-b[k];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['فصلني','مفتوح','برّا…','أمثالك.','مليونين','الحرامي…','الغلطان.','فهد','فهد.','A:','B:'];
// ---- big phone with cracked corner; fn draws screen in local coords (600x1140, origin centre)
function bigPhone(x,cx,cy,sc,rot,fn,glow=1){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(sc,sc);
 x.shadowColor=`rgba(120,200,255,${.55*glow})`;x.shadowBlur=90;x.fillStyle='#0b0d12';x.beginPath();x.roundRect(-330,-600,660,1200,84);x.fill();x.shadowBlur=0;
 x.strokeStyle='#454c59';x.lineWidth=10;x.stroke();
 x.save();x.beginPath();x.roundRect(-300,-570,600,1140,62);x.clip();const g=x.createLinearGradient(0,-570,0,570);g.addColorStop(0,'#172a44');g.addColorStop(1,'#0a111d');x.fillStyle=g;x.fillRect(-300,-570,600,1140);
 fn(x);
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=3;const r=rnd(11);for(let i=0;i<8;i++){x.beginPath();let px=300,py=-570;x.moveTo(px,py);for(let k=0;k<5;k++){px-=18+r()*70;py+=14+r()*60*(i/3+.4);x.lineTo(px,py)}x.stroke()}
 x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(-300,-570);x.lineTo(60,-570);x.lineTo(-300,200);x.fill();
 x.restore();x.fillStyle='#000';x.beginPath();x.roundRect(-70,-555,140,32,16);x.fill();x.restore()}
function statusBar(x){rich(x,[['11:47',C.paper]],-200,-505,32,{weight:700});rich(x,[['▮▮▮ 🔋',C.paper]],190,-505,26,{weight:700})}
// chat bubble inside phone; side 1 = incoming (right), -1 = outgoing
function cMsg(x,y,txt,k,opt={}){if(k<=0)return;const w=opt.w||500,h=opt.h||110,side=opt.side||1,cx=side*(300-w/2-24);x.save();x.globalAlpha=clamp(k*3);const s=lerp(.6,1,back(clamp(k)));x.translate(cx,y);x.scale(s,s);
 pill(x,0,0,w,h,30,opt.fill||'#22313f',opt.stroke||null,opt.lw||5);rich(x,[[txt,opt.col||C.paper]],0,4,opt.fs||38,{weight:800,maxW:w-40});x.restore()}
function chatHead(x,name,col){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-300,-470,600,110);x.fillStyle=col;x.beginPath();x.arc(220,-415,34,0,7);x.fill();rich(x,[[name,C.paper]],40,-412,38,{weight:800})}
function staff(x,t,gy,s,face){[120,260,860,990].forEach((px,i)=>drawStick(x,{...BASE,...COW(i),x:px,y:gy-200*s,ground:gy,s,face,look:i<2?1:-1,shadow:false},t+i*.3))}
const S=[
// 0 HOOK — phone in hand, notification 2,000,000, boss wallpaper
{t0:b[0],t1:b[1],draw(x,lt){bgOffice(x,lt,'#10131a');
 const g=x.createRadialGradient(470,900,80,470,900,900);g.addColorStop(0,'rgba(80,160,255,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const me=drawStick(x,{...BASE,...ME,...P.shock,aL1:-30,aL2:-20,head:-4,x:840,y:1830,s:2.4,face:'shock',look:-1,sweat:true},lt);
 const k0=ease(prog(lt,0,.3)),zz=lerp(1.25,1,k0)+.015*Math.sin(lt*3);const[sx,sy]=shake(lt,wd(0,6),.3,10);
 bigPhone(x,450+sx,900+sy,.74*zz,-.07,(x)=>{statusBar(x);
  // wallpaper: the boss
  x.save();x.globalAlpha=.55;drawStick(x,{...BASE,...BOSS,...P.armsCross,x:0,y:330,ground:520,s:1.25,face:'sly',look:0,shadow:false},lt);x.restore();
  rich(x,[['11:47',C.paper]],0,-370,120,{weight:300});
  const pk=prog(lt,0,.2);x.save();x.translate(0,-150);const ps=lerp(1.15,1,back(pk));x.scale(ps,ps);pill(x,0,0,540,250,40,'rgba(20,24,32,.92)',C.gold,5);
  rich(x,[['🏦 تحويل صادر · الآن','#c9d3e0']],0,-72,32,{weight:700});rich(x,[['2,000,000',C.gold]],0,10,96,{});rich(x,[['من: حساب الشركة','#ff8a80']],0,86,34,{weight:800});x.restore();
  cMsg(x,140,'المدير: امسح الرسائل 🤫',prog(lt,wd(0,5),.2),{w:520,fs:34,fill:'rgba(255,255,255,.12)'})},1+.3*Math.sin(lt*6));
 x.save();x.translate(540,215);x.rotate(-.03);const k=prog(lt,0,.14);const hs=lerp(1.12,1,ease(k));x.scale(hs,hs);pill(x,0,0,940,170,30,C.gold);rich(x,[['جوال اللي فصلني… بيدي 📱',C.ink]],0,8,70,{maxW:900});x.restore();
 vignette(x,.6)}},
// 1 FLASHBACK — fired in front of everyone (B&W)
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],tb=wd(1,4)-b[1],tm=wd(1,5)-b[1];x.save();x.filter='grayscale(1) contrast(1.25)';
 const[sx,sy]=lt>tb?shake(lt,tb,.4,20):[0,0];cam(x,{z:lerp(1.02,1.12,lt/d),x:540+sx,y:1150+sy});bgOffice(x,lt,'#1a1712');staff(x,lt,1440,.75,'shock');
 drawStick(x,{...BASE,...ME,...P.sad,x:330,y:1240,ground:1440,s:1.05,face:'sad',look:1},lt);box(x,330,1335,1);
 drawStick(x,{...BASE,...BOSS,...(lt>tb?P.pointL:P.armsCross),x:730,y:1220,ground:1440,s:1.2,face:'angry',look:-1},lt);
 x.restore();x.restore();
 x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<H;i+=6)x.fillRect(0,i,W,2);vhs(x,lt,'◀◀ قبل أسبوع');
 popIn(x,lt,.05,null,()=>{pill(x,540,420,760,110,50,'rgba(0,0,0,.85)');rich(x,[['طردني قدام الكل 😤',C.paper]],540,424,54,{weight:900})},{cy:420});
 if(lt>tb){stamp(x,560,700,prog(lt,tb,.16),'برّا!',C.red,-.12,420);if(lt-tb<.25){x.fillStyle=`rgba(255,255,255,${.5*(1-(lt-tb)/.25)})`;x.fillRect(0,0,W,H)}}
 if(lt>tm)popIn(x,lt,tm,null,()=>{pill(x,540,900,820,120,30,C.gold);rich(x,[['«ما نبي أمثالك»',C.ink]],540,906,62,{})},{cy:900});
 vignette(x,.8)}},
// 2 MESSAGES — transfer of 2 million
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2];x.fillStyle='#07090d';x.fillRect(0,0,W,H);
 const tr=wd(2,2)-b[2],tm=wd(2,5)-b[2],ta=wd(2,7)-b[2];
 x.save();cam(x,{z:lerp(.96,1.06,ease(lt/d))+(lt>tm?.04*(1-prog(lt,tm,.3)):0),x:540,y:lerp(960,1010,lt/d)});
 bigPhone(x,540,960,1.05,0,(x)=>{statusBar(x);chatHead(x,'🏦 إشعارات البنك','#2b6');
  cMsg(x,-260,'عملية تحويل صادرة 💸',prog(lt,tr,.2),{w:520});
  const k=prog(lt,tm,.22);if(k>0){x.save();x.translate(0,-50);const s=lerp(1.6,1,back(k));x.scale(s,s);x.globalAlpha=clamp(k*3);pill(x,0,0,540,200,36,'#1b1608',C.gold,6);rich(x,[['2,000,000 ريال',C.gold]],0,6,76,{});x.restore();burst(x,0,-50,lt,tm,18,C.gold,4,700,10)}
  cMsg(x,150,'من: حساب الشركة 🏢',prog(lt,ta,.2),{w:520,stroke:C.red,col:'#ffb4ab'});
  cMsg(x,300,'المستفيد: المدير 😏',prog(lt,ta+.45,.2),{w:520,fill:'#3a1414',col:C.paper})});
 x.restore();
 popIn(x,lt,.05,null,()=>{pill(x,540,290,700,110,50,'rgba(0,0,0,.85)',C.b,5);rich(x,[['فتحت الجوال… 👀',C.paper]],540,294,54,{weight:900})},{cy:290});
 vignette(x,.7)}},
// 3 THIEF vs ME
{t0:b[3],t1:b[4],draw(x,lt){const th=wd(3,2)-b[3],tg=wd(3,6)-b[3];x.fillStyle=C.ink;x.fillRect(0,0,W,H);
 const half=(y0,h,fn)=>{x.save();x.beginPath();x.rect(0,y0,W,h);x.clip();fn();x.restore()};
 half(0,960,()=>{x.save();x.translate(0,-380);bgOffice(x,lt,'#1d1a12');const j=drawStick(x,{...BASE,...BOSS,...P.sly,aR1:70,aR2:120,x:540,y:1180,ground:1380,s:1.05,face:'sly',look:0},lt);cash(x,j.hR[0],j.hR[1]-10,1.3,-.2,'2M');moneyRain(x,lt,0,26,5,3);x.restore();
  if(lt>th){const[sx,sy]=shake(lt,th,.3,14);stamp(x,540+sx,820+sy,prog(lt,th,.16),'الحرامي',C.red,-.1,460)}});
 half(960,960,()=>{x.save();x.translate(0,380);bgOffice(x,lt,'#12151c');drawStick(x,{...BASE,...ME,...P.sad,x:540,y:1180,ground:1380,s:1.05,face:'sad',look:0},lt);box(x,540,1270,1.1);rain(x,lt,.25,40);x.restore();
  if(lt>tg){const[sx,sy]=shake(lt,tg,.3,14);stamp(x,540+sx,1240+sy,prog(lt,tg,.16),'المفصول',C.b,.08,460)}});
 x.fillStyle=C.gold;x.fillRect(0,952,W,16);pill(x,540,960,150,150,75,C.ink,C.gold,8);rich(x,[['VS',C.gold]],540,966,60,{});
 vignette(x,.6)}},
// 4 KEEP READING — scroll chat with the brother, typing
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.fillStyle='#07090d';x.fillRect(0,0,W,H);const sc=easeIO(prog(lt,.2,d-.4));
 x.save();cam(x,{z:lerp(1.0,1.14,ease(lt/d)),x:540,y:lerp(1000,1080,lt/d)});
 bigPhone(x,540,960,1.05,0,(x)=>{x.save();x.translate(0,-sc*260);
  cMsg(x,-200,'خلّصت التحويل؟',1,{side:-1,w:400,fill:'#2a3442'});cMsg(x,-60,'تم ✅ محد بيدري',1,{w:420,fill:'#1d5b45'});
  cMsg(x,80,'والتدقيق الأسبوع الجاي؟',1,{side:-1,w:500,fill:'#2a3442'});cMsg(x,220,'لا تخاف… عندي خطة 😏',1,{w:500,fill:'#1d5b45'});
  x.save();x.translate(0,0);pill(x,170,370,180,90,45,'#1d5b45');for(let k=0;k<3;k++){x.fillStyle='#9fe3c6';x.beginPath();x.arc(130+k*40,370-12*Math.max(0,Math.sin(lt*9-k*.9)),11,0,7);x.fill()}x.restore();x.restore();
  x.fillStyle='#0f1620';x.fillRect(-300,-570,600,220);statusBar(x);chatHead(x,'سلطان 🔒','#a68')});
 x.restore();
 popIn(x,lt,.05,null,()=>{pill(x,540,290,720,110,50,'rgba(0,0,0,.85)',C.a,5);rich(x,[['آخر رسالة منه… 👇',C.paper]],540,294,54,{weight:900})},{cy:290});
 const hb=Math.max(0,Math.sin(lt*7));x.fillStyle=`rgba(255,59,48,${.06*hb})`;x.fillRect(0,0,W,H);vignette(x,.8)}},
// 5 TWIST — "I'll say Fahd stole" … and I am Fahd
{t0:b[5],t1:b[6],draw(x,lt){const d=b[6]-b[5],t0=wd(5,0)-b[5],tf=wd(5,4)-b[5],tme=wd(5,8)-b[5];
 if(lt<tme-.1){x.fillStyle='#07090d';x.fillRect(0,0,W,H);x.save();cam(x,{z:lerp(1.02,1.18,ease(lt/(tme))),x:540,y:1040});
  bigPhone(x,540,960,1.05,0,(x)=>{statusBar(x);chatHead(x,'سلطان 🔒','#a68');
   cMsg(x,-250,'لا تخاف… عندي خطة 😏',1,{w:500,fill:'#1d5b45'});
   const k=prog(lt,t0,.25);if(k>0){x.save();x.translate(0,0);const s=lerp(1.4,1,back(k));x.scale(s,s);x.globalAlpha=clamp(k*3);pill(x,0,0,560,300,36,'#3a0d0d',C.red,7);
    rich(x,[['لو انكشفت…',C.paper]],0,-80,46,{});rich(x,[['بقول إن ',C.paper],['فهد',lt>tf?C.gold:C.paper]],0,0,56,{});rich(x,[['هو اللي سرق 🤐',C.paper]],0,80,46,{});x.restore();
    if(lt>tf){x.save();x.globalAlpha=.5+.5*Math.sin(lt*14);x.shadowColor=C.gold;x.shadowBlur=40;x.strokeStyle=C.gold;x.lineWidth=6;x.beginPath();x.ellipse(-20,0,110,54,0,0,7);x.stroke();x.restore()}}});
  x.restore();const[sx,sy]=lt>t0?shake(lt,t0,.4,12):[0,0];x.translate(sx,sy);
  popIn(x,lt,.05,null,()=>{pill(x,540,290,600,110,50,'rgba(0,0,0,.85)',C.red,5);rich(x,[['آخر رسالة… 😳',C.paper]],540,294,54,{weight:900})},{cy:290});
  vignette(x,.8)}
 else{const q=lt-tme;const[sx,sy]=shake(lt,tme,.6,26);x.fillStyle='#1a0505';x.fillRect(0,0,W,H);speedLines(x,540,900,lt,.35,'#ff6b5e');
  x.save();cam(x,{z:lerp(1.3,1.12,ease(prog(q,0,.5))),x:540+sx,y:1000+sy});drawStick(x,{...BASE,...ME,...P.shock,x:540,y:1700,ground:null,s:2.1,face:'shock',look:0,sweat:true},lt);x.restore();
  stamp(x,540,560,prog(q,0,.18),'أنا فهد!',C.red,-.1,560);
  if(q<.3){x.fillStyle=`rgba(255,59,48,${.5*(1-q/.3)})`;x.fillRect(0,0,W,H)}
  popIn(x,lt,tme+.35,null,()=>{pill(x,540,300,860,110,50,C.gold);rich(x,[['بيلبّسني السرقة 😨',C.ink]],540,304,56,{})},{cy:300});vignette(x,.7)}}},
// 6 OUTRO VOTE
{t0:b[6],t1:b[7],draw(x,lt){const zz=1+.02*Math.sin(lt*1.3);x.save();x.translate(540,960);x.scale(zz,zz);x.translate(-540,-960);
 outroSplit(x,lt,'وش بتسوي؟','ترجّعه وتسكت','تصوّر وترسل للمالك',
 (x,t,y0,h)=>{const gy=y0+h-70;x.fillStyle='#2c2016';x.fillRect(560,gy-150,380,30);x.fillRect(580,gy-120,30,120);x.fillRect(890,gy-120,30,120);phoneProp(x,760,gy-170,2.2,.5,1.57);
  drawStick(x,{...BASE,...ME,...P.facepalm,x:330,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);rich(x,[['🤐',C.paper]],330,gy-380,60,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:280,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);phoneProp(x,m.hR[0],m.hR[1]-10,2,1);
  const ax=lerp(380,680,(t*.8)%1);x.save();x.strokeStyle=C.b;x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(380,gy-280);x.lineTo(ax,gy-280);x.lineTo(ax-30,gy-305);x.moveTo(ax,gy-280);x.lineTo(ax-30,gy-255);x.stroke();x.restore();
  drawStick(x,{...BASE,...OWN,...P.stand,x:800,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t);rich(x,[['📸',C.paper]],280,gy-400,56,{})});
 x.restore();
 const aS=Ls(7)-b[6],aE=Le(7)-b[6],bS=Ls(8)-b[6],bE=Le(8)-b[6];
 const hl=(y0,col,s0,e0)=>{if(lt<s0||lt>e0+.2)return;const k=ease(prog(lt,s0,.25))*(1-prog(lt,e0,.2));const oth=y0===420?1020:420;
  x.save();x.globalAlpha=.55*k;x.fillStyle='#000';x.beginPath();x.roundRect(50,oth,980,560,40);x.fill();x.restore();
  x.save();x.globalAlpha=k*(.7+.3*Math.sin(lt*10));x.shadowColor=col;x.shadowBlur=50;x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.roundRect(46,y0-4,988,568,44);x.stroke();x.restore();
  if(lt-s0<.3){const q=1-(lt-s0)/.3;x.save();x.globalAlpha=.35*q;x.fillStyle=col;x.fillRect(0,0,W,H);x.restore()}};
 hl(420,C.a,aS,aE);hl(1020,C.b,bS,bE);
 const fk=rel(9,6);if(lt>fk)popIn(x,lt,fk,null,()=>{pill(x,540,1850,960,84,42,C.gold);rich(x,[['اكتب حرفك… وأرسلها لأحد عنده مدير مثله 🔁',C.ink]],540,1854,36,{weight:900,maxW:920})},{cy:1850})}}
];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

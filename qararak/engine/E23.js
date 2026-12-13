// ===== Qararak ep23: «وش تسوي لو صاحبك تركك بالبر» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['تركني','مقلب…','ثلاثة','خلص…','وحدة.','تنزل…','أنوار.','تتحرك','محرك.','A:','B:'];
function desert(x,t){darkBg(x,'#03040a','#0c0f1a');x.fillStyle='#fff';const r=rnd(7);for(let i=0;i<80;i++){x.globalAlpha=.3+.6*Math.abs(Math.sin(t+i));x.fillRect(r()*W,r()*1000,3,3)}x.globalAlpha=1;
 x.fillStyle='#2a2116';x.beginPath();x.moveTo(-100,1250);x.quadraticCurveTo(300,1170,600,1240);x.quadraticCurveTo(900,1310,1200,1220);x.lineTo(1200,2000);x.lineTo(-100,2000);x.fill()}
function batt(x,cx,cy,s,p){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=C.paper;x.lineWidth=10;x.strokeRect(-110,-50,220,100);x.fillStyle=C.paper;x.fillRect(110,-20,20,40);x.fillStyle=C.red;x.fillRect(-100,-40,200*p,80);x.restore()}
function lights(x,t,k){for(let i=0;i<3;i++){const px=lerp(860,640,k)+i*40*(1+k),py=lerp(1180,1150,k);const g=x.createRadialGradient(px,py,2,px,py,40+60*k);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,40+60*k,0,7);x.fill()}}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){desert(x,lt);const t3=wd(0,5)-b[0];x.fillStyle='#8a2a24';x.beginPath();x.roundRect(560,1100,420,170,40);x.fill();x.fillStyle='#111';x.beginPath();x.arc(640,1280,44,0,7);x.arc(900,1280,44,0,7);x.fill();
 bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0,sweat:true},320,1000,2.1);if(lt>t3){batt(x,780,640,1.1,.03+.02*Math.sin(lt*8));ltr(x,'3%',780,760,80,C.red)}
 slam(x,lt,0,'صاحبي مشى… مقلب 😤',230,'rgba(0,0,0,.9)',C.paper,60);slam(x,lt,t3,'الجوال 3% 🪫',420,C.red,C.paper,62,.03);vignette(x,.7)}},
{t0:b[1],t1:b[2],draw(x,lt){wheelDash(x,lt);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(60,260,960,520);x.save();x.translate(540,900);x.fillStyle='#222';x.beginPath();x.arc(0,0,150,Math.PI,0);x.fill();x.strokeStyle=C.red;x.lineWidth=12;x.beginPath();x.moveTo(0,0);x.lineTo(-130,-30);x.stroke();rich(x,[['⛽ E',C.red]],0,-60,50,{});x.restore();
 if(lt>wd(1,2)-b[1])popIn(x,lt,wd(1,2)-b[1],null,()=>{pill(x,540,560,420,120,40,'rgba(0,0,0,.85)',C.red,5);rich(x,[['📶 ▂ بس',C.paper]],540,566,54,{})},{cy:560});topLbl(x,lt,'البنزين خلص ⛽',C.red);vignette(x,.7)}},
{t0:b[2],t1:b[3],draw(x,lt){desert(x,lt);drawStick(x,{...BASE,...ME,...P.sad,aL1:-40,aR1:40,x:540,y:1200,ground:1400,s:1.1,face:'worried',look:0},lt);
 for(let i=0;i<6;i++){const k=(lt*.6+i/6)%1;x.save();x.globalAlpha=.5*(1-k);rich(x,[['❄️',C.paper]],200+i*140,400+k*800,50,{});x.restore()}popIn(x,lt,.1,null,()=>{pill(x,540,560,360,140,40,'rgba(0,0,0,.85)',C.b,5);ltr(x,'6°C',540,566,90,C.b)},{cy:560});vignette(x,.85)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3];x.save();cam(x,{z:lerp(1,1.3,ease(lt/d)),x:760,y:1170});desert(x,lt);lights(x,lt,0);x.restore();drawStick(x,{...BASE,...ME,...P.point,x:260,y:1250,ground:1450,s:1,face:'happy',look:1},lt);topLbl(x,lt,'بعيد… أنوار 💡',C.gold);vignette(x,.8)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];desert(x,lt);lights(x,lt,ease(lt/d));drawStick(x,{...BASE,...ME,...P.shock,x:240,y:1250,ground:1450,s:1,face:'shock',look:1,sweat:true},lt);slam(x,lt,.1,'الأنوار تتحرك ناحيتي 😳',330,C.gold,C.ink,56);vignette(x,.85)}},
{t0:b[5],t1:b[6],draw(x,lt){desert(x,lt);lights(x,lt,1);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,W,H);rich(x,[['🔇',C.paper]],540,800,200,{});slam(x,lt,.1,'بدون صوت محرك 😨',1300,C.red,C.paper,62);hitFlash(x,lt,.1,'255,255,255',.25,.35);vignette(x,.9)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تمشي للأنوار','تبقى وترسل موقعك',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...walkPose(t*6,1),x:lerp(240,420,(t*.3)%1),y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);const g=x.createRadialGradient(860,gy-120,2,860,gy-120,70);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.beginPath();x.arc(860,gy-120,70,0,7);x.fill()},
 (x,t,y0,h)=>{const gy=y0+h-70;x.fillStyle='#8a2a24';x.beginPath();x.roundRect(520,gy-140,380,130,30);x.fill();drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);rich(x,[['📍',C.paper]],700,gy-220,70,{})},
 7,8,9,'اكتب حرفك… وأرسلها لصاحبك المقلبجي 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'whipL'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.07)});

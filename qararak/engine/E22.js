// ===== Qararak ep22: «طفل بالكشتة» (horror) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ثنتين','طفل','لأهلي.','خيام…','نور.','أقدام.','باسمي.','اسمي.','A:','B:'];
function desert(x,t){darkBg(x,'#03040a','#0c0f1a');x.fillStyle='rgba(255,255,255,.7)';const r=rnd(5);for(let i=0;i<70;i++){x.globalAlpha=.3+.7*Math.abs(Math.sin(t+i));x.fillRect(r()*W,r()*900,3,3)}x.globalAlpha=1;
 x.fillStyle='#2a2116';x.beginPath();x.moveTo(-100,1250);x.quadraticCurveTo(300,1150,600,1240);x.quadraticCurveTo(900,1320,1200,1220);x.lineTo(1200,2000);x.lineTo(-100,2000);x.fill();x.fillStyle='#e9e4c8';x.beginPath();x.arc(860,300,60,0,7);x.fill()}
function kidW(x,lt,cx,gy,s,face='sad'){drawStick(x,{...BASE,...KID,...P.stand,aR1:150,x:cx,y:gy-200*s,ground:gy,s,face,look:0},lt);x.save();x.globalAlpha=.25;x.fillStyle='#bcd';x.beginPath();x.arc(cx,gy-200*s*.9,120*s,0,7);x.fill();x.restore()}
function carWin(x,lt,fn){x.fillStyle='#111';x.fillRect(0,0,W,H);x.save();x.beginPath();x.roundRect(80,420,920,900,60);x.clip();fn(x);x.fillStyle='rgba(150,190,255,.08)';x.fillRect(0,0,W,H);x.restore();x.strokeStyle='#2a2f38';x.lineWidth=40;x.beginPath();x.roundRect(80,420,920,900,60);x.stroke()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){const tk=wd(0,5)-b[0];const[sx,sy]=lt>tk&&lt-tk<.4?shake(lt,tk,.4,18):[0,0];x.save();x.translate(sx,sy);
 carWin(x,lt,(x)=>{desert(x,lt);const j=drawStick(x,{...BASE,...KID,...P.stand,aR1:150,x:540,y:1000,ground:null,s:1.5,face:'sad',look:0},lt);x.fillStyle='rgba(255,255,255,.9)';if(lt>tk){x.beginPath();x.arc(610,700,22,0,7);x.fill()}});x.restore();
 popIn(x,lt,.05,null,()=>{pill(x,540,420,420,150,40,'rgba(0,0,0,.9)',C.red,8);ltr(x,'02:00',540,428,96,C.red)},{cy:420});
 slam(x,lt,0,'بالبر… طفل لحاله 🏜️',230,'rgba(0,0,0,.9)',C.paper,60);vignette(x,.85)}},
{t0:b[1],t1:b[2],draw(x,lt){carWin(x,lt,(x)=>{desert(x,lt);bigFace(x,lt,{...KID,...P.sad,face:'sad',look:0},540,760,2.6)});bubble(x,'ودّني لأهلي…','them',1380,prog(lt,.2,.3),{fs:60});vignette(x,.85)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2];x.save();cam(x,{z:lerp(1.2,1,ease(lt/d)),x:540,y:1100});desert(x,lt);kidW(x,lt,540,1260,.8);x.restore();
 ['⛺ ✖','🚙 ✖','💡 ✖'].forEach((s,i)=>{const t0=wd(2,[0,2,4][i])-b[2];if(lt>t0)popIn(x,lt,t0,null,()=>{pill(x,220+i*320,560,260,110,40,'rgba(0,0,0,.85)',C.red,5);rich(x,[[s,C.paper]],220+i*320,566,54,{})},{cy:560,cx:220+i*320})});topLbl(x,lt,'ولا أحد… 😶');vignette(x,.85)}},
{t0:b[3],t1:b[4],draw(x,lt){const tf=wd(3,4)-b[3];desert(x,lt);x.fillStyle='#3a2f20';x.fillRect(-100,1100,1300,900);drawStick(x,{...BASE,...ME,...P.crouch,x:300,y:1250,ground:1450,s:1,face:'shock',look:1},lt);kidW(x,lt,760,1450,.9);
 for(let i=0;i<7;i++){x.fillStyle='#2a2116';x.beginPath();x.ellipse(250-i*0+i*20,1500+i*50,24,12,0,0,7);x.fill()}
 if(lt>tf){pill(x,760,1380,380,100,40,'rgba(0,0,0,.85)',C.red,5);rich(x,[['ولا أثر 👣✖',C.paper]],760,1384,46,{})}topLbl(x,lt,'نزلت أشوف الرمل…',C.gold);vignette(x,.85)}},
{t0:b[4],t1:b[5],draw(x,lt){desert(x,lt);const d=b[5]-b[4];x.save();cam(x,{z:lerp(1,1.5,ease(lt/d)),x:540,y:900});bigFace(x,lt,{...KID,...P.stand,face:'closed',look:0},540,760,2.4);x.restore();
 const tn=wd(4,3)-b[4];if(lt>tn)slam(x,lt,tn,'«…يا فهد» 😨',1400,C.red,C.paper,66);hitFlash(x,lt,tn,'255,0,0',.3,.4);vignette(x,.9)}},
{t0:b[5],t1:b[6],draw(x,lt){darkBg(x,'#0a0202','#030000');const j=bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0,sweat:true},540,850,2.6);slam(x,lt,.05,'وأنا ما قلت له اسمي 😱',380,C.paper,C.ink,58);
 if((lt*4)%1<.15){x.fillStyle='rgba(255,0,0,.12)';x.fillRect(0,0,W,H)}vignette(x,.9)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تاخذه بالسيارة','تقفل وتتصل',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);drawStick(x,{...BASE,...KID,...P.stand,x:620,y:gy-130,ground:gy,s:.45,face:'sad',look:-1},t);x.fillStyle='#7a6a55';x.fillRect(780,gy-110,220,90)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:330,y:gy-200,ground:gy,s:.72,face:'shock',look:1},t);rich(x,[['🔒📞 999',C.paper]],720,gy-200,56,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يحب الكشتات 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whip'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.09)});

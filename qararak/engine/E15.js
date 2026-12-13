// ===== Qararak ep15: «الساعة 3 الفجر» (horror) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ثلاث…','أمي.','متوفية','أقوى…','بردانة.','فاضي.','ينوّر…','تفتح…','أنا.','A:','B:'];
const MOM={col:'#e6dcef'};
function hall(x,t,fl=1){darkBg(x,'#030406','#0b0d12');x.fillStyle='#0f1218';x.beginPath();x.moveTo(-100,0);x.lineTo(380,700);x.lineTo(380,1300);x.lineTo(-100,2000);x.fill();x.beginPath();x.moveTo(1180,0);x.lineTo(700,700);x.lineTo(700,1300);x.lineTo(1180,2000);x.fill();
 x.fillStyle='#08090c';x.fillRect(380,700,320,600);const f=fl*(Math.sin(t*37)>.6?.25:1);x.fillStyle=`rgba(255,240,200,${.5*f})`;x.beginPath();x.ellipse(540,720,60,14,0,0,7);x.fill();
 const g=x.createRadialGradient(540,1000,20,540,1000,400);g.addColorStop(0,`rgba(255,230,180,${.18*f})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,500,W,1000)}
function bigClock(x,cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);pill(x,0,0,460,200,40,'rgba(0,0,0,.9)',C.red,8);ltr(x,(t*2)%1<.5?'03:00':'03 00',0,8,130,C.red);x.restore()}
function knock(x,lt,ts){ts.forEach(t0=>{const d=lt-t0;if(d>0&&d<.35){x.save();x.globalAlpha=1-d/.35;rich(x,[['دق!',C.paper]],540+(t0*97%300-150),900-d*200,90,{stroke:12});x.restore()}})}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){const tm=wd(0,7)-b[0],kn=[wd(0,4)-b[0],wd(0,5)-b[0],wd(0,6)-b[0]];const k0=kn.find(t=>lt>t&&lt-t<.3);const[sx,sy]=k0!=null?shake(lt,k0,.3,22):[0,0];
 x.save();x.translate(sx,sy);hall(x,lt);door(x,540,1500,0,lt);x.restore();bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0,sweat:true},540,1250,2.6);
 bigClock(x,540,560,1,lt);knock(x,lt,kn);slam(x,lt,tm,'…بصوت أمي 😨',380,C.red,C.paper,62,.03);vignette(x,.85)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1];x.save();cam(x,{z:lerp(1,1.12,lt/d),x:540,y:1000});x.filter='grayscale(1) contrast(1.2)';darkBg(x,'#222','#111');
 x.fillStyle='#ddd';x.fillRect(290,560,500,640);x.fillStyle='#9aa';x.fillRect(320,590,440,580);const j=drawStick(x,{...BASE,...MOM,...P.stand,x:540,y:820,ground:null,s:1,face:'happy',look:0,shadow:false},lt);hijab(x,j,1,'#555');
 x.fillStyle='#111';x.beginPath();x.moveTo(640,560);x.lineTo(790,560);x.lineTo(790,710);x.fill();x.restore();
 const fl=.8+.2*Math.sin(lt*20);x.fillStyle='#eee';x.fillRect(840,1300,60,180);x.fillStyle=`rgba(255,190,90,${fl})`;x.beginPath();x.ellipse(870,1275,18,32,0,0,7);x.fill();
 slam(x,lt,wd(1,1)-b[1],'متوفية من سنة 🖤',1380,'rgba(0,0,0,.9)',C.paper,62);flashFx(x,lt,'◀◀ قبل سنة');vignette(x,.85)}},
{t0:b[2],t1:b[3],draw(x,lt){const tv=wd(2,4)-b[2],kn=[0,.25,.5,.8,1.1,1.4].map(t=>t+.1);const k0=kn.find(t=>lt>t&&lt-t<.25);const[sx,sy]=k0!=null?shake(lt,k0,.25,34):[0,0];
 x.save();x.translate(sx,sy);hall(x,lt,.6);door(x,540,1500,0,lt);x.fillStyle='rgba(255,230,200,.5)';x.fillRect(330,1490,420,12);x.restore();knock(x,lt,kn);
 drawStick(x,{...BASE,...ME,...P.crouch,x:220,y:1300,ground:1500,s:.9,face:'shock',look:1,sweat:true},lt);
 topLbl(x,lt,'الدقة صارت أقوى 🚪',C.red);if(lt>tv)bubble(x,'يمّه افتح… بردانة 🥶','them',560,prog(lt,tv,.3),{fs:56});vignette(x,.85)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3];hall(x,lt,1);x.fillStyle='rgba(255,230,180,.08)';x.fillRect(0,0,W,H);x.save();x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(540,1000,200,540,1000,520);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
 x.save();x.globalCompositeOperation='destination-over';x.fillStyle='#000';x.fillRect(0,0,W,H);x.restore();x.strokeStyle='#222';x.lineWidth=40;x.beginPath();x.arc(540,1000,520,0,7);x.stroke();
 topLbl(x,lt,'العين السحرية 👁️');if(lt>wd(3,2)-b[3])slam(x,lt,wd(3,2)-b[3],'الممر… فاضي 😶',1420,'rgba(0,0,0,.9)',C.paper,62);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const tn=wd(4,1)-b[4];darkBg(x,'#020305','#07090d');const k=prog(lt,tn,.2);x.save();x.globalAlpha=.1+.9*k;
 bigPhone(x,540,980,1,lt>tn?Math.sin(lt*30)*.02:0,(x)=>{statusBar(x,'03:00');if(lt>tn){rich(x,[['🔔 رسالة جديدة',C.paper]],0,-300,48,{});x.fillStyle='#2a3a52';x.beginPath();x.arc(0,-80,110,0,7);x.fill();rich(x,[['🤍',C.paper]],0,-70,100,{});rich(x,[['أمي',C.paper]],0,110,80,{});rich(x,[['(رقمها القديم)',C.red]],0,210,40,{weight:700})}},-1);x.restore();
 topLbl(x,lt,'وفجأة جوالي ينوّر 📱',C.b);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const t2=wd(5,2)-b[5];darkBg(x,'#0a0202','#030000');const gl=lt>t2&&lt-t2<.5;const[sx,sy]=lt>t2?shake(lt,t2,.4,20):[0,0];x.save();x.translate(sx,sy);
 bigPhone(x,540,980,1,0,(x)=>{statusBar(x,'03:00');chatHead(x,'أمي 🤍','#556');cMsg(x,-180,'لا تفتح… ⛔',prog(lt,.05,.2),{w:460,side:-1,fs:50,h:130});cMsg(x,20,'هذا مو أنا.',prog(lt,t2,.15),{w:460,side:-1,stroke:C.red,fs:56,h:140,col:C.red})},-1);x.restore();
 if(gl){x.save();x.globalAlpha=.4;x.fillStyle=C.red;for(let i=0;i<8;i++)x.fillRect(0,(lt*3000+i*240)%H,W,20);x.restore()}hitFlash(x,lt,t2,'255,0,0',.3,.5);vignette(x,.9)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تفتح الباب','ما تفتح',
 (x,t,y0,h)=>{const gy=y0+h-40;x.save();x.translate(560,gy);x.scale(.62,.62);door(x,0,0,.25+.1*Math.sin(t),t);x.restore();drawStick(x,{...BASE,...ME,...P.holdOut,x:290,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.sit,x:380,y:gy-170,ground:null,s:.72,face:'closed',look:1},t);rich(x,[['📖🤲',C.paper]],720,gy-200,80,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد ينام بروحه 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.09)});

// ===== ep43 «أخوك يتهمك» (boat part 2, idea 2) =====
KEY=['الكبير','يغرق!','الولد،','عمري.','ولدك…','بالعناية…','شي.','يهمس','مليونين','باسمه','كاميرا','كلمة','ينفضح.','وداعه','A:','B:'];
function ecg(x,t,cx,cy,w,col=C.green){x.save();pill(x,cx,cy,w+40,200,20,'#06110b',col,4);x.strokeStyle=col;x.lineWidth=6;x.shadowColor=col;x.shadowBlur=20;x.beginPath();
 for(let i=0;i<=w;i+=6){const ph=((i/w)*3+t*1.2)%1;let y=0;if(ph>.45&&ph<.5)y=-70;else if(ph>.5&&ph<.55)y=50;else if(ph>.4&&ph<.45)y=12;const px=cx-w/2+i;i?x.lineTo(px,cy+y):x.moveTo(px,cy+y)}x.stroke();x.restore()}
function bed(x,t,cx,gy,s,face='closed'){x.save();x.fillStyle='#cfd8e2';x.beginPath();x.roundRect(cx-300*s,gy-170*s,600*s,60*s,14*s);x.fill();x.fillStyle='#8c99a6';x.fillRect(cx-280*s,gy-110*s,18*s,110*s);x.fillRect(cx+262*s,gy-110*s,18*s,110*s);x.fillRect(cx+250*s,gy-330*s,30*s,220*s);x.restore();
 drawStick(x,{...BASE,...DAD,...P.sit,rot:-55,head:20,aL1:-20,aL2:-10,aR1:20,aR2:10,x:cx+60*s,y:gy-190*s,ground:null,s:s*.8,face,shadow:false},t);
 x.save();x.fillStyle='#9fc3e0';x.beginPath();x.roundRect(cx-120*s,gy-215*s,400*s,70*s,30*s);x.fill();x.restore()}
function dashcam(x,lt,cx,cy,w,h){x.save();pill(x,cx,cy,w+40,h+120,30,'#0b0c10','#3a3f4a',6);miniFlood(x,lt,cx,cy-30,w,h);
 const on=Math.sin(lt*6)>0;x.fillStyle=on?C.red:'#5a1a16';x.beginPath();x.arc(cx-w/2+40,cy-h/2+10,14,0,7);x.fill();ltr(x,'REC',cx-w/2+100,cy-h/2+12,34,'#fff');ltr(x,'19:42:07',cx+w/2-90,cy-h/2+12,30,'#ddd',700);
 x.strokeStyle=C.gold;x.lineWidth=8;x.lineCap='round';for(let i=0;i<24;i++){const a=Math.abs(Math.sin(lt*9+i*.7))*40+6;const px=cx-w/2+30+i*(w-60)/23;x.beginPath();x.moveTo(px,cy+h/2+20-a/2);x.lineTo(px,cy+h/2+20+a/2);x.stroke()}x.restore()}
const S=[
// 0 HOOK: brother accuses you in front of the family (Moda 1)
SM(1,0,L(1),{z0:1.3,z1:1.05,shake:.02},(x,lt)=>{redPulse(x,lt*.5);slam(x,lt,.05,'«هذا اللي ترك أبوه يغرق!» 😡',330,C.red,C.paper,54);hitFlash(x,lt,.02,'255,255,255',.3,.6)}),
// 1 flashback: dad said take the boy
{t0:L(1),t1:L(2),draw(x,lt){storm(x,lt,[.2]);rain(x,lt,.45,110);car(x,540,1180,.95,-.14,lt);water(x,lerp(1250,1120,lt/(L(2)-L(1))),lt);
 x.save();x.globalCompositeOperation='color';x.fillStyle='#b08a5a';x.globalAlpha=.4;x.fillRect(0,0,W,H);x.restore();
 topLbl(x,lt,'يوم السيل ⏪',C.b);const tq=wd(1,5)-L(1);slam(x,lt,tq,'«خذ الولد… أنا عشت عمري»',560,C.gold,C.ink,58);vignette(x,.65)}},
// 2 saved the boy, civil defence got dad
{t0:L(2),t1:L(3),draw(x,lt){const d=L(3)-L(2);storm(x,lt);rain(x,lt,.35,80);water(x,1420,lt);
 const mx=lerp(360,480,lt/d);const m=drawStick(x,{...BASE,...ME,...P.stand,aR1:70,aR2:80,x:mx,y:1250,ground:1420,s:1.2,face:'worried',look:1},lt);
 const kd=drawStick(x,{...BASE,...KID,...P.stand,aL1:-90,aL2:-100,x:mx+230,y:1330,ground:1420,s:.7,face:'sad',look:-1},lt);holdHand(x,m.hR,kd.hL);tear(x,kd.head[0]+14,kd.head[1]+5,lt,1);
 const tc=wd(2,2)-L(2);if(lt>tc){const fl=Math.sin(lt*10)>0;x.fillStyle=fl?'rgba(255,40,40,.14)':'rgba(40,120,255,.14)';x.fillRect(0,0,W,H);stamp(x,540,620,prog(lt,tc,.16),'أبوك نجا 🚑',C.green,-.1,520)}
 topLbl(x,lt,'طلّعت ولدك 🧒',C.a);vignette(x,.65)}},
// 3 ICU, remembers nothing
{t0:L(3),t1:L(4),draw(x,lt){const d=L(4)-L(3);darkBg(x,'#0b1418','#121a22');x.save();cam(x,{z:lerp(1.0,1.12,lt/d),x:540,y:1150});bed(x,lt,540,1500,1.3);x.restore();
 ecg(x,lt,540,700,700);topLbl(x,lt,'العناية المركزة 🏥',C.green);const tm=wd(3,4)-L(3);slam(x,lt,tm,'ما يتذكر شي ❓',980,C.paper,C.ink,60);vignette(x,.7)}},
// 4 brother whispers every day
{t0:L(4),t1:L(5),draw(x,lt){const d=L(5)-L(4);darkBg(x,'#0b1418','#121a22');x.save();cam(x,{z:lerp(1.1,1.25,lt/d),x:600,y:1200});bed(x,lt,540,1500,1.3,'worried');
 drawStick(x,{...BASE,...BRO,...P.sly,rot:-28,head:-20,x:300,y:1250,ground:1500,s:1.2,face:'sly',look:1},lt);x.restore();
 popIn(x,lt,.3,null,()=>{pill(x,420,820,300,150,60,C.paper);rich(x,[['🤫 …',C.ink]],420,826,64,{})},{cx:420,cy:820});
 topLbl(x,lt,'كل يوم… 🤫',C.red);vignette(x,.75)}},
// 5 the deed: 2,000,000 house in his name (Moda 2)
SM(2,L(5),L(6),{z0:1.02,z1:1.22,dx:-40},(x,lt)=>{topLbl(x,lt,'اليوم جاب ورقة 📄',C.gold);const tn=wd(5,3)-L(5);
 if(lt>tn){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,W,H);counter(x,lt,tn,.9,0,2000000,720,C.gold,160,'ريال… البيت 🏠')}
 const tb=wd(5,8)-L(5);if(lt>tb)stamp(x,540,1150,prog(lt,tb,.16),'باسمه هو 😤',C.red,-.12,560)}),
// 6 the dashcam recorded every word
{t0:L(6),t1:L(7),draw(x,lt){darkBg(x,'#07090d','#141a24');const[sx,sy]=shake(lt,.05,.3,16);dashcam(x,lt,540+sx,900+sy,860,520);
 topLbl(x,lt,'📹 كاميرا السيارة',C.red);const tw=wd(6,3)-L(6);slam(x,lt,tw,'«خذ الولد… أنا عشت عمري»',1380,C.gold,C.ink,56);hitFlash(x,lt,tw,'255,197,61',.3,.3);vignette(x,.6)}},
// 7 the cost of playing it (Moda 3)
SM(3,L(7),L(8),{z0:1.0,z1:1.16},(x,lt)=>{const t1=wd(7,2)-L(7),t2=wd(7,4)-L(7);slam(x,lt,t1,'أخوك ينفضح ✅',380,C.green,C.ink,56);
 if(lt>t2)slam(x,lt,t2,'بس أبوك يسمع وداعه 💔',1180,C.red,C.paper,56)}),
];
runB2(S,8,'تشغّل التسجيل','تسكت… عشان أبوك',
 (x,t,y0,h)=>{const gy=y0+h-60;phoneProp(x,260,y0+260,3,1,-.2);drawStick(x,{...BASE,...ME,...P.point,x:420,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);drawStick(x,{...BASE,...BRO,...P.shock,x:680,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t);drawStick(x,{...BASE,...COW(1),...P.shock,x:880,y:gy-160,ground:gy,s:.55,face:'shock',look:-1},t+.4)},
 (x,t,y0,h)=>{const gy=y0+h-60;bed(x,t,700,gy,.75,'happy');drawStick(x,{...BASE,...ME,...P.facepalm,x:300,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);rich(x,[['🤐',C.paper]],300,y0+150,70,{})},
 'اكتب حرفك… وأرسلها لأحد عنده أخو مثله 👀');

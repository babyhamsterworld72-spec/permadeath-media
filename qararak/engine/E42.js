// ===== ep42 «صوّرك وأنت تغرق» (boat part 2, idea 1) =====
KEY=['ملايين','تغرق.','ولدك','حي.','الجسر','وصوّرك','حبل.','يغرق.','عليك…','الرجل.','بخمسين','ألف.','لايف…','أقساطها.','A:','B:'];
const S=[
// 0 HOOK: viral phone + views counter racing to 3,000,000
{t0:0,t1:L(1),draw(x,lt){darkBg(x,'#0a0d16','#1a1016');speedLines(x,540,1000,lt,lt<.6?.25:0);
 const[sx,sy]=shake(lt,0,.45,22);x.save();x.translate(sx,sy);
 viralPhone(x,lt,{cy:1080,sc:.95,rot:-.03,v0:318000,v1:3000000,vt:0,vd:1.8});x.restore();
 counter(x,lt,0,1.8,318000,3000000,330,C.gold,150,'مشاهدة 👀');
 if(lt>1.85&&lt<2.2){x.fillStyle=`rgba(255,59,48,${.35*(1-prog(lt,1.85,.35))})`;x.fillRect(0,0,W,H)}
 vignette(x,.6)}},
// 1 flood rescue (Moda 1)
SM(1,L(1),L(2),{z0:1.18,z1:1.02,shake:.05},(x,lt)=>{topLbl(x,lt,'يوم السيل 🌊',C.b)}),
// 2 dad rescued alive
{t0:L(2),t1:L(3),draw(x,lt){const d=L(3)-L(2);x.save();cam(x,{z:lerp(1.05,1.15,lt/d),x:540,y:1100});storm(x,lt);rain(x,lt,.35,70);
 x.fillStyle='#14161d';x.fillRect(-600,1500,W+1200,900);
 const fl=Math.sin(lt*10)>0;x.fillStyle=fl?'rgba(255,40,40,.18)':'rgba(40,120,255,.18)';x.fillRect(-600,-600,W+1200,H+1200);
 stretcher(x,lt,540,1500,1.3);
 drawStick(x,{...BASE,...P.stand,col:'#f0a64a',x:200,y:1300,ground:1500,s:1.05,face:'neutral',look:1,cap:'#e07b1f'},lt);
 drawStick(x,{...BASE,...P.stand,col:'#f0a64a',x:880,y:1300,ground:1500,s:1.05,face:'neutral',look:-1,cap:'#e07b1f'},lt+.5);x.restore();
 topLbl(x,lt,'بعد 3 ساعات… ⏳',C.a);
 const ta=wd(2,8)-L(2);if(lt>ta){const[sx,sy]=shake(lt,ta,.35,20);stamp(x,540+sx,700+sy,prog(lt,ta,.16),'حي ✅',C.green,-.12,420);hitFlash(x,lt,ta,'61,220,132',.3,.35)}
 vignette(x,.7)}},
// 3 man on the bridge filming (Moda 2)
SM(2,L(3),L(4),{z0:1.02,z1:1.2,dy:60},(x,lt)=>{topLbl(x,lt,'فوق الجسر… 📱',C.red);
 const ts=wd(3,7)-L(3);slam(x,lt,ts,'صوّرك… بدل ما يساعدك 😡',1200,C.red,C.paper,56);hitFlash(x,lt,ts,'255,60,60',.25,.35)}),
// 4 posted: title + hate comments
{t0:L(4),t1:L(5),draw(x,lt){darkBg(x,'#140a0c','#0a0d16');const d=L(5)-L(4);
 viralPhone(x,lt,{cy:1010,sc:.98,rot:.02,v0:900000,v1:3000000,vt:0,vd:d,comments:[['عديم الرحمة 💔',.5],['ترك أبوه؟! الله لا يوفقه',.9],['عاق… والله عاق 😡',1.3]]});
 const tt=wd(4,2)-L(4);slam(x,lt,tt,'«ترك أبوه يغرق» 😡',300,C.gold,C.ink,66);
 vignette(x,.6)}},
// 5 office + mosque: people pointing
{t0:L(5),t1:L(6),draw(x,lt){const d=L(6)-L(5),mid=wd(5,3)-L(5);x.save();cam(x,{z:lerp(1.0,1.12,lt/d),x:540,y:1150});
 if(lt<mid){bgOffice(x,lt);staff(x,lt,1500,1.0,'angry',[130,300,800,960])}else{majlisBg(x,lt);[150,330,750,930].forEach((px,i)=>drawStick(x,{...BASE,...COW(i),...P.armsCross,rot:0,x:px,y:1300,ground:1500,s:1.0,face:'angry',look:px<540?-1:1,head:px<540?-20:20},lt))}
 drawStick(x,{...BASE,...ME,...P.sad,x:540,y:1300,ground:1500,s:1.15,face:'sad',look:0,sweat:true},lt);x.restore();
 if(lt<mid){[130,300,800,960].forEach((px,i)=>{const k=prog(lt,.2+i*.12,.2);if(k>0){x.save();x.globalAlpha=k;rich(x,[['👉',C.paper]],px+(px<540?60:-60),1060,70,{});x.restore()}})}
 topLbl(x,lt,lt<mid?'بالدوام 👀':'وبالمسجد… 🕌',C.red);
 vignette(x,.7)}},
// 6 TWIST: same man at your door with a 50,000 check (Moda 3)
SM(3,L(6),L(7),{z0:1.0,z1:1.18},(x,lt)=>{topLbl(x,lt,'أمس… 🚪',C.gold);const tm=wd(6,3)-L(6);
 if(lt>tm&&lt<tm+.35){x.fillStyle=`rgba(255,255,255,${.5*(1-prog(lt,tm,.35))})`;x.fillRect(0,0,W,H)}
 if(lt>tm)slam(x,lt,tm,'نفس الرجل 😳',1180,C.red,C.paper,62);
 const tc=wd(6,7)-L(6);if(lt>tc){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);counter(x,lt,tc,.9,0,50000,760,C.gold,190,'ريال… شيك 💸')}}),
// 7 go LIVE with me
{t0:L(7),t1:L(8),draw(x,lt){const d=L(8)-L(7);x.save();cam(x,{z:lerp(1.05,1.15,lt/d),x:540,y:1100});bgRoom(x,lt);
 const en=drawStick(x,{...BASE,...ENEMY,...P.point,x:380,y:1300,ground:1500,s:1.15,face:'talk',look:1},lt);
 x.save();x.strokeStyle='#888';x.lineWidth=10;x.beginPath();x.moveTo(en.hR[0],en.hR[1]);x.lineTo(en.hR[0]+150,en.hR[1]-260);x.stroke();x.restore();phoneProp(x,en.hR[0]+160,en.hR[1]-290,2.4,1,-.2);
 drawStick(x,{...BASE,...ME,...P.armsCross,x:820,y:1300,ground:1500,s:1.15,face:'angry',look:-1},lt);x.restore();
 liveBadge(x,540,420,lt);slam(x,lt,.15,'«اطلع معي لايف… وقول القصة»',620,C.paper,C.ink,52);
 vignette(x,.7)}},
// 8 the car is gone and the installments stay
{t0:L(8),t1:L(9),draw(x,lt){const d=L(9)-L(8);darkBg(x,'#0e1118','#14161d');
 x.save();x.translate(540,1450);x.scale(.55,.55);x.translate(-540,-1300);car(x,540,1250,1,-.2,lt,false);water(x,1180,lt);x.restore();
 rows(x,lt,[['قسط السيارة','1,850',.1],['الأشهر الباقية','38',.45],['المتبقّي عليك','70,300',.8]],420);
 const tg=wd(8,3)-L(8);if(lt>tg){const[sx,sy]=shake(lt,tg,.3,14);stamp(x,540+sx,1360+sy,prog(lt,tg,.16),'غرقت 🌊',C.red,.1,420)}
 vignette(x,.6)}},
];
runB2(S,9,'تاخذ الـ50 ألف وتطلع','قضية تشهير',
 (x,t,y0,h)=>{const gy=y0+h-60;liveBadge(x,240,y0+200,t);drawStick(x,{...BASE,...ME,...P.stand,aR1:70,aR2:80,x:420,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);drawStick(x,{...BASE,...ENEMY,...P.point,x:640,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);cash(x,780,gy-170,1.3,-.2,'50,000')},
 (x,t,y0,h)=>{const gy=y0+h-60;gavel(x,800,y0+240,1.1,Math.sin(t*4)*.4);drawStick(x,{...BASE,...ME,...P.point,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);drawStick(x,{...BASE,...ENEMY,...P.shock,x:560,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t)},
 'اكتب حرفك… وأرسلها لأحد يصوّر كل شي 📱');

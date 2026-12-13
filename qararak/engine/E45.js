// ===== ep45 «المحفظة: الموسم ٢» الجزء ١ — أبو فهد طلع =====
KEY=['أبو','فهد.','خمسين','ألف.','المحكمة.','وانسجن.','بيتك.','مطفي.','مريض…','ثمانين','دقايق…','أطلع','لك.','A:','B:'];
const HUD45={label:'الليلة ١ · المحفظة م٢',clock:[[0,180],[L(3),182],[L(4),183],[L(5),185],[L(7),187]],
 counter:t=>t<L(7)?(t<wd(2,4)?{label:'أبو فهد',value:'مسجون',col:'#8fa3b8',size:58}:{label:'أبو فهد',value:'طليق',col:C.red,size:62,flash:t<L(3)?wd(2,4):wd(3,0)}):
  {label:'باقي',value:mmss(600-Math.floor(Math.max(0,t-wd(7,3))*9)),col:C.red,size:72,ltr:true,flash:wd(7,3)}};
const S=[
// 0 HOOK: 3 AM, phone ringing «أبو فهد» on the bed, shaking
{t0:0,t1:L(1),draw(x,lt){plate(x,1,lt,L(1),{z0:1.0,z1:1.08,dark:.35},()=>nightRoom(x,lt));const[sx,sy]=[Math.sin(lt*70)*6,Math.cos(lt*63)*4];faceGlow(x,540,1050,700,.35);
 x.save();x.translate(sx,sy);bigPhone(x,540,1060,.92,-.04+Math.sin(lt*40)*.01,(x)=>callScreen(x,lt,'أبو فهد'),1.2);x.restore();
 if(lt<.35){x.fillStyle=`rgba(255,255,255,${.4*(1-lt/.35)})`;x.fillRect(0,0,W,H)}vignette(x,.7)}},
// 1 FLASHBACK: fired in front of everyone -> wallet 50,000
{t0:L(1),t1:L(2),draw(x,lt){const sp=wd(1,5)-L(1);if(lt<sp){plate(x,2,lt,sp,{z0:1.02,z1:1.1,dark:.2},()=>bgOffice(x,lt,'#120f0b'));crowd(x,lt,1500,1.0,'sly',[110,250,830,970]);
  drawStick(x,{...BASE,...AF,...P.point,x:380,y:1300,ground:1500,s:1.15,face:'angry',look:1},lt);drawStick(x,{...BASE,...HERO,...P.sad,x:720,y:1300,ground:1500,s:1.15,face:'sad',look:-1},lt);
  const ts=wd(1,2)-L(1);if(lt>ts)stamp(x,540,700,prog(lt,ts,.16),'مفصول',C.red,-.12,460)}
 else{plate(x,2,lt,4,{z0:1.15,z1:1.2,dark:.65},()=>{darkBg(x,'#0a0c12','#151a24');lamp(x,860,1500,lt,.8)});wallet(x,540,1150,2.4,clamp((lt-sp)*2),-.08);counter(x,lt,sp+.1,1.0,0,50000,640,C.gold,170,'ريال… في محفظته')}
 flashFx(x,lt,'قبل شهر');vignette(x,.6)}},
// 2 RECAP of the hit: «أغلبكم قال: المحكمة» + real top comment -> bars «انسجن»
{t0:L(2),t1:L(3),draw(x,lt){plate(x,7,lt,L(3)-L(2),{z0:1.0,z1:1.08,dark:.55},()=>darkBg(x,'#07090f','#121829'));recapCard(x,lt,.02,'المحكمة',71,'A في كاميرا فوقه 😂','2.5K','الجزء ١',520);
 const tj=wd(2,4)-L(2);if(lt>tj){bars(x,540,1330,700,520,ease(prog(lt,tj,.3)));drawStick(x,{...BASE,...AF,...P.sad,tie:null,x:540,y:1350,ground:1560,s:.9,face:'angry',look:0},lt);}
 if(lt>tj)hitFlash(x,lt,tj,'255,255,255',.2,.4);vignette(x,.6)}},
// 3 WhatsApp: «أنا تحت بيتك.»
{t0:L(3),t1:L(4),draw(x,lt){plate(x,4,lt,L(4)-L(3),{z0:1.0,z1:1.1},()=>nightRoom(x,lt));x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);const tm=wd(3,4)-L(3);
 bigPhone(x,540,1020,.95,.02,(x)=>waScreen(x,lt,'أبو فهد','متصل الآن',[['أنا تحت بيتك.',tm,-1,{stroke:C.red}]],{statusCol:'#3ddc84',typing:[.1,tm]}),1);
 topLbl(x,lt,'طلع الليلة 🔓',C.red,.05,330);if(lt>tm)hitFlash(x,lt,tm,'255,59,48',.3,.35);vignette(x,.65)}},
// 4 window POV: his car parked, lights off
{t0:L(4),t1:L(5),draw(x,lt){const d=L(5)-L(4);if(ok(3))still(x,3,lt,d,{z0:1.0,z1:1.35,dx:120,dy:-120});else{x.save();cam(x,{z:lerp(1.0,1.22,lt/d),x:640,y:1300});windowPOV(x,lt,0);x.restore()}
 const ti=wd(4,4)-L(4);if(lt>ti)slam(x,lt,ti,'والنور مطفي…',420,'rgba(0,0,0,.85)',C.paper,52);vignette(x,.75)}},
// 5 second message: «ولدي مريض… وأنت الوحيد»
{t0:L(5),t1:L(6),draw(x,lt){plate(x,5,lt,L(6)-L(5),{z0:1.0,z1:1.1,dark:.45},()=>darkBg(x,'#06080d','#101522'));const tm=.15;
 bigPhone(x,540,1000,.95,-.02,(x)=>waScreen(x,lt,'أبو فهد','متصل الآن',[['أنا تحت بيتك.',-1,-1],['ولدي مريض… 💔',tm,-1,{stroke:C.gold}],['وأنت الوحيد اللي تقدر تساعده',wd(5,4)-L(5),-1,{w:540,fs:32}]],{statusCol:'#3ddc84'}),1);
 const tw=wd(5,4)-L(5);if(lt>tw)hitFlash(x,lt,tw,'255,197,61',.3,.3);vignette(x,.6)}},
// 6 photo: son in hospital + bill 80,000
{t0:L(6),t1:L(7),draw(x,lt){plate(x,6,lt,L(7)-L(6),{z0:1.0,z1:1.1,dark:.4},()=>darkBg(x,'#06080d','#0f1626'));const tp=.1,tb=wd(6,5)-L(6);
 popIn(x,lt,tp,null,()=>hospitalPhoto(x,lt,540,820,1.6),{cy:820});
 if(lt>tb){counter(x,lt,tb,.9,0,80000,1350,C.red,170,'ريال… الفاتورة 🧾');hitFlash(x,lt,tb,'255,59,48',.25,.3)}vignette(x,.6)}},
// 7 «عندك عشر دقايق» countdown + worried face in phone glow
{t0:L(7),t1:L(8),draw(x,lt){plate(x,8,lt,L(8)-L(7),{z0:1.0,z1:1.08,dark:.55},()=>darkBg(x,'#04060a','#0b0f19'));faceGlow(x,540,1150,620,.55);
 bigFace(x,lt,{...HERO,face:'worried',sweat:true,look:0,head:0},540,1050,2.3);phoneProp(x,540,1520,4.2,1.2,0);
 const tc=wd(7,3)-L(7);if(lt>tc){const s=600-Math.floor((lt-tc)*9);popIn(x,lt,tc,null,()=>{pill(x,540,540,620,220,40,'rgba(0,0,0,.85)',C.red,8);ltr(x,mmss(s),540,548,150,C.red)},{cy:540});hitFlash(x,lt,tc,'255,59,48',.25,.3)}
 topLbl(x,lt,'آخر رسالة…',C.red,.05,330);vignette(x,.7)}},
];
runR(S,8,HUD45,'أنزل له','أتصل بالشرطة',
 (x,t,y0,h)=>{const gy=y0+h-50;x.save();x.translate(700,gy-80);x.scale(.5,.5);x.translate(-540,-1250);car(x,540,1250,1,0,t,false);x.restore();
  drawStick(x,{...BASE,...HERO,...walkPose(t*6),x:330,y:gy-200,ground:gy,s:.7,face:'worried',look:1},t);drawStick(x,{...BASE,...AF,...P.sad,x:560,y:gy-200,ground:gy,s:.7,face:'sad',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-50;const on=Math.sin(t*10)>0;x.fillStyle=on?'rgba(255,40,40,.25)':'rgba(40,120,255,.25)';x.fillRect(50,y0,980,h);
  drawStick(x,{...BASE,...HERO,...P.phone,x:380,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);ltr(x,'999',740,y0+h/2+20,130,C.paper)},
 'علّق بكلمة: أنزل… ولا شرطة؟');

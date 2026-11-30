// ===== Qararak ep17: «راتب سنة بالغلط» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ست','وثمانين','بالغلط.','أستلف…','متأخر.','تسعين','كامل؟','يبكي:','ريال','مديونة','A:','B:'];
const ACC={col:'#e4ddd0',glasses:true,tie:'#556'};
function bankApp(x,amt,k,lt){statusBar(x,'09:12');x.fillStyle='#0d3b2a';x.fillRect(-300,-470,600,120);rich(x,[['🏦 إشعار حوالة',C.paper]],0,-410,42,{});
 x.save();x.globalAlpha=clamp(k*3);pill(x,0,-150,520,260,30,'rgba(255,197,61,.12)',C.gold,5);rich(x,[['إيداع وارد',C.paper]],0,-230,40,{weight:700});ltr(x,amt,0,-140,96,C.gold);rich(x,[['من: الشركة',C.paper]],0,-60,38,{weight:700});x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');const t1=wd(0,8)-b[0],tg=wd(0,9)-b[0];
 bigPhone(x,330,1050,.62,-.08,(x)=>bankApp(x,'+180,000',prog(lt,t1,.3),lt),-1);
 bigFace(x,lt,{...ME,...P.shock,face:lt>t1?'money':'worried',look:-1,sweat:true},800,1150,2.3);
 slam(x,lt,0,'أخّروا راتبي 6 شهور…',230,'rgba(0,0,0,.88)',C.paper,58);slam(x,lt,t1,'+180,000 بالغلط 💸',420,C.gold,C.ink,70,.03);hitFlash(x,lt,t1,'255,197,61',.3,.35);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],tr=wd(1,4)-b[1];x.save();x.filter='grayscale(1) contrast(1.15)';darkBg(x,'#262626','#141414');
 for(let i=0;i<6;i++){const cx=230+(i%3)*310,cy=620+Math.floor(i/3)*300,t0=i*d/9;pill(x,cx,cy,260,240,24,'#ddd');rich(x,[[['يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][i],C.ink]],cx,cy-60,40,{});if(lt>t0){x.strokeStyle=C.red;x.lineWidth=16;x.globalAlpha=clamp((lt-t0)*5);x.beginPath();x.moveTo(cx-70,cy-20);x.lineTo(cx+70,cy+90);x.moveTo(cx+70,cy-20);x.lineTo(cx-70,cy+90);x.stroke();x.globalAlpha=1}}
 x.restore();rich(x,[['بدون راتب ❌',C.red]],540,400,64,{stroke:12});if(lt>tr)stamp(x,540,1330,prog(lt,tr,.16),'الإيجار متأخر',C.red,-.12,560);flashFx(x,lt,'◀◀ آخر 6 شهور');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const t9=wd(2,3)-b[2];darkBg(x,'#0e1218','#1a1f28');drawStick(x,{...BASE,...ME,...P.think,x:200,y:1300,ground:1500,s:.95,face:'sly',look:1},lt);
 const row=(y,txt,col,t0)=>{if(lt<t0)return;const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;ltr(x,txt,700,y,84,col);x.restore()};
 row(620,'180,000',C.paper,.1);row(760,'− 90,000',C.red,t9-.3);x.fillStyle=C.paper;if(lt>t9){x.fillRect(480,840,440,8);row(940,'= 90,000',C.gold,t9+.2)}
 if(lt>t9+.4)slam(x,lt,t9+.4,'حقي بالضبط 🧮',1200,C.gold,C.ink,60,.02);topLbl(x,lt,'لي عندهم 6 رواتب',C.gold);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3],t2=wd(3,3)-b[3];darkBg(x,'#0e1218','#1a1f28');drawStick(x,{...BASE,...ME,...P.shrug,head:Math.sin(lt*4)*14,x:540,y:1250,ground:1450,s:1.05,face:'worried',look:Math.sin(lt*3)},lt);
 const on=Math.floor(lt*2.5)%2;checkBox(x,300,620,'أرجّع الكل',C.a,lt<t2?true:on===0,1);checkBox(x,780,620,'آخذ حقي',C.b,lt<t2?false:on===1,clamp((lt-t2+.3)*4));topLbl(x,lt,'🤔 وش الصح؟');vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];darkBg(x);x.save();cam(x,{z:lerp(1,1.08,lt/d),x:540,y:1000});
 bigPhone(x,540,960,1,Math.sin(lt*30)*.03,(x)=>{statusBar(x,'09:20');x.fillStyle='#3a3a4a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[['🧾',C.paper]],0,-190,110,{});rich(x,[['المحاسب يتصل…',C.paper]],0,0,56,{});
  pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})},-1);x.restore();
 if(lt>wd(4,2)-b[4])slam(x,lt,wd(4,2)-b[4],'…يبكي 😢',300,C.b,C.ink,62);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const tp=wd(5,7)-b[5];darkBg(x,'#140c08','#0a0605');const j=bigFace(x,lt,{...ACC,...P.sad,face:'sad',look:0,sweat:true},540,760,2.5);tear(x,j.head[0]-40,j.head[1]+20,lt,2);tear(x,j.head[0]+40,j.head[1]+20,lt+.4,2);
 slam(x,lt,.05,'«لو نقص ريال بيفصلوني» 😢',360,C.paper,C.ink,52);if(lt>tp)popIn(x,lt,tp,null,()=>{pill(x,540,1450,960,170,36,'rgba(255,59,48,.18)',C.red,6);rich(x,[['وما أقدر أثبت إن الشركة مديونة لك ⚠️',C.paper]],540,1454,44,{maxW:900})},{cy:1450});vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','ترجّع الكل','تاخذ 90 بس',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:300,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);cash(x,m.hR[0]+60,m.hR[1],1,0,'180,000');drawStick(x,{...BASE,...ACC,...P.celebrate,x:760,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:300,y:gy-200,ground:gy,s:.72,face:'sly',look:1},t);cash(x,m.hR[0]+60,m.hR[1],1,0,'90,000');drawStick(x,{...BASE,...ACC,...P.shock,x:760,y:gy-200,ground:gy,s:.72,face:'worried',look:-1,sweat:true},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد راتبه متأخر 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

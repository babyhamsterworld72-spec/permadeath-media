// ===== Qararak ep34: «جاك الراتب… وفيصل نزّل ستوري» (🔬) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(8)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ألفينك','ساعة.','الراتب.','فيصل','ستوري','عندي.','بأربعة','ثنعش.','A:','B:'];
const FAI={col:'#d6cfc2',ghutra:'#e8e2d6',glasses:true};
function watch(x,cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#333';x.fillRect(-40,-140,80,280);x.shadowColor=C.gold;x.shadowBlur=30;x.fillStyle=C.gold;x.beginPath();x.arc(0,0,80,0,7);x.fill();x.shadowBlur=0;x.fillStyle='#111';x.beginPath();x.arc(0,0,64,0,7);x.fill();x.strokeStyle=C.gold;x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(0,-46);x.moveTo(0,0);x.lineTo(34,10);x.stroke();const sp=.5+.5*Math.sin(t*8);x.fillStyle=`rgba(255,255,255,${sp})`;x.beginPath();x.arc(40,-40,8,0,7);x.fill();x.restore()}
function story(x,lt){statusBar(x,'23:41');x.fillStyle='#333';x.fillRect(-300,-470,600,8);x.fillStyle='#fff';x.fillRect(-300,-470,600*clamp(lt/4),8);rich(x,[['فيصل ✨',C.paper]],120,-410,38,{});const g=x.createLinearGradient(0,-450,0,570);g.addColorStop(0,'#3a2a5a');g.addColorStop(1,'#1a1030');x.fillStyle=g;x.fillRect(-300,-450,600,1020);watch(x,0,-50,1.6,lt);rich(x,[['الجديدة 😎⌚',C.paper]],0,300,52,{})}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x);bigFace(x,lt,{...FAI,...P.celebrate,face:'happy',look:0},540,560,1.6);watch(x,800,560,.8,lt);
 popIn(x,lt,.05,null,()=>{pill(x,540,1100,640,120,40,'rgba(0,0,0,.88)',C.green,5);rich(x,[['🏦 تم إيداع الراتب',C.paper]],540,1104,48,{})},{cy:1100});popIn(x,lt,.4,null,()=>{pill(x,540,1290,560,150,40,C.gold);rich(x,[['يدينك ',C.ink]],660,1296,56,{});ltr(x,'2,000',440,1296,80,C.ink)},{cy:1290});vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'23:40');x.fillStyle='#0d3b2a';x.fillRect(-300,-470,600,120);rich(x,[['🏦 إشعار',C.paper]],0,-410,42,{});pill(x,0,-150,520,240,30,'rgba(52,199,89,.12)',C.green,5);rich(x,[['تم إيداع الراتب 💚',C.paper]],0,-200,44,{});rich(x,[['يوم 27',C.gold]],0,-110,56,{})},-1);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>story(x,lt),-1);topLbl(x,lt,'بنفس الدقيقة… 📸',C.a);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.15)';darkBg(x,'#262626','#141414');drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:1150,ground:1400,s:1,face:'neutral',look:1},lt);cash(x,520,980,1.2,0,'2,000');drawStick(x,{...BASE,...FAI,...P.shrug,x:760,y:1150,ground:1400,s:1,face:'sly',look:-1},lt);x.restore();
 bubble(x,'ما عندي 🤷','them',560,prog(lt,wd(3,4)-b[3],.3),{fs:56});flashFx(x,lt,'◀◀ قبل 6 شهور');vignette(x,.8)}},
{t0:b[4],t1:b[5],draw(x,lt){const tp=wd(4,2)-b[4],te=wd(4,7)-b[4];darkBg(x,'#0e1218','#1a1f28');bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'23:42');rich(x,[['🛒 السلة',C.paper]],0,-410,44,{});watch(x,0,-160,1.2,lt);if(lt>tp)ltr(x,'4,800 SAR',0,80,72,C.gold);pill(x,0,300,460,110,40,C.a);rich(x,[['اشتر الآن',C.paper]],0,306,48,{})},-1);
 if(lt>te)popIn(x,lt,te,null,()=>{pill(x,540,280,560,130,40,'rgba(0,0,0,.9)',C.red,6);ltr(x,'⏱ 00:18:00',540,286,72,C.red)},{cy:280});vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){voteOutro(x,lt,b[5],'وش بتسوي؟','تشتريها الحين','تنتظر أسبوع',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.celebrate,x:330,y:gy-200,ground:gy,s:.72,face:'happy',look:1},t);watch(x,700,gy-200,.5,t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.armsCross,x:330,y:gy-200,ground:gy,s:.72,face:'sly',look:1},t);rich(x,[['📅 7',C.paper]],720,gy-200,64,{})},
 6,7,null,'')}},
{t0:b[6],t1:b[7],draw(x,lt){revealScene(x,lt,b[6],8,9,10,11,'تكافئ نفسك… أو ترد على فيصل؟','تتحكم برغبتك… مو هي فيك','المتعة تجيك من فكرة الشراء… قبل ما تشتري (ستانفورد 2007)','أرسلها لصاحبك اللي راتبه يخلص بأول أسبوع 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'whipL'},{at:b[5],dur:.5,type:'circle',col:C.a},{at:b[6],dur:.4,type:'flash'}];
boot(S,T,(x,t)=>{if(t<b[5]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

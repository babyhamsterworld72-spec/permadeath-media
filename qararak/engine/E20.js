// ===== Qararak ep20: «يتصل بس إذا يبي شي» (🔬) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(8)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ماجد','فلوس.','بالمستشفى.','ثلاث','ريال.','الوحيد','آلاف','أقرب','A:','B:'];
const MAJ={col:'#d6cfc2',ghutra:'#e8e2d6'};
function callScr(x,name,emo,lt){statusBar(x,'23:58');x.fillStyle='#3a2e4a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[[emo,C.paper]],0,-190,110,{});rich(x,[[name,C.paper]],0,0,64,{});rich(x,[['يتصل…',C.paper]],0,80,44,{weight:700});
 pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x);const tf=wd(0,6)-b[0];bigPhone(x,330,1050,.62,Math.sin(lt*30)*.03,(x)=>callScr(x,'ماجد','😏',lt),-1);
 bigFace(x,lt,{...ME,...P.armsCross,face:'sly',look:-1},740,1150,2.2);slam(x,lt,0,'ماجد يتصل 📞',230,'rgba(0,0,0,.88)',C.paper,62);slam(x,lt,tf,'يعني… يبي فلوس 💸',420,C.gold,C.ink,64,.03);hitFlash(x,lt,tf,'255,197,61',.25,.3);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.15)';darkBg(x,'#2a2a2a','#151515');x.fillStyle='#ccc';x.fillRect(120,1200,840,90);x.fillStyle='#eee';x.fillRect(140,1150,220,70);
 drawStick(x,{...BASE,...ME,...P.sit,x:520,y:1000,ground:null,s:1,face:'sad',look:1},lt);x.fillStyle='#999';x.fillRect(860,700,16,500);x.fillStyle='#bde';x.fillRect(820,720,90,120);x.restore();
 bigPhone(x,800,560,.38,0,(x)=>{statusBar(x);chatHead(x,'ماجد','#666');rich(x,[['ولا رسالة 💬',C.paper]],0,0,56,{})},-1);
 slam(x,lt,wd(1,1)-b[1],'ولا سأل عنك 💔',1420,'rgba(0,0,0,.9)',C.paper,60);flashFx(x,lt,'◀◀ يوم كنت بالمستشفى');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const tz=wd(2,5)-b[2];darkBg(x,'#0e1218','#1a1f28');topLbl(x,lt,'استلف 3 مرات 🧾',C.red);
 for(let i=0;i<3;i++){const t0=.1+i*.4;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;pill(x,540,560+i*200,720,160,30,'rgba(255,59,48,.14)',C.red,5);ltr(x,'-1,000',700,566+i*200,80,C.red);rich(x,[[['المرة 1','المرة 2','المرة 3'][i],C.paper]],330,566+i*200,48,{});x.restore()}}
 if(lt>tz)popIn(x,lt,tz,null,()=>{pill(x,540,1230,700,170,40,C.gold);rich(x,[['رجّع: ',C.ink]],660,1236,64,{});ltr(x,'0',420,1236,96,C.red)},{cy:1230});vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){const t3=wd(3,7)-b[3];darkBg(x);bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'23:58');chatHead(x,'ماجد 😏','#556');cMsg(x,-180,'أنت الوحيد اللي أثق فيه 🥺',prog(lt,.1,.2),{w:540,side:-1,fs:40});cMsg(x,20,'أبي 3,000 بس 🙏',prog(lt,t3,.2),{w:440,side:-1,stroke:C.gold,fs:48,h:130})},-1);
 topLbl(x,lt,'🌙 والليلة…',C.b);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];darkBg(x,'#0e1218','#1a1f28');x.save();cam(x,{z:lerp(1,1.1,lt/d),x:540,y:900});
 x.save();x.translate(540,780);x.rotate(-.05);x.fillStyle='#fff';x.fillRect(-300,-260,600,520);x.fillStyle='#bcd6e8';x.fillRect(-270,-230,540,380);drawStick(x,{...BASE,...ME,...P.celebrate,x:-110,y:-20,ground:null,s:.7,face:'happy',look:1,shadow:false},lt);drawStick(x,{...BASE,...MAJ,...P.celebrate,x:110,y:-20,ground:null,s:.7,face:'happy',look:-1,shadow:false},lt);rich(x,[['أخوي 🤍',C.ink]],0,205,44,{});x.restore();x.restore();
 drawStick(x,{...BASE,...ME,...P.phone,x:540,y:1330,ground:1530,s:.8,face:'sad',look:0},lt);topLbl(x,lt,'للحين تحسه أقرب صاحب 💔',C.a);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){voteOutro(x,lt,b[5],'وش بتسوي؟','تحوّل له','ترفض',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);ltr(x,'→ 3,000',700,gy-200,60,C.gold)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.armsCross,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['✋ رجّع اللي قبل',C.paper]],720,gy-200,44,{})},
 6,7,null,'')}},
{t0:b[6],t1:b[7],draw(x,lt){revealScene(x,lt,b[6],8,9,10,11,'قلبك وفي… وتعطي فرص زيادة','تحب الناس… بس ما تنستغل','الاهتمام اللي يجي أحياناً يعلّقك أكثر… مثل مكينة القمار','أرسلها لماجد حقك 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'whip'},{at:b[5],dur:.5,type:'circle',col:C.a},{at:b[6],dur:.4,type:'flash'}];
boot(S,T,(x,t)=>{if(t<b[5]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

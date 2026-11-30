// ===== Qararak ep33: «كفالة أخوي 400 ألف» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['أكفله…','بأربعمية','ثالث','سدّدت.','يتحجز','أمي','تكلمني.','A:','B:'];
const BRO={col:'#d6cfc2',ghutra:'#e8e2d6'};const MOM={col:'#e6dcef'};
const S=[
{t0:b[0],t1:b[1],draw(x,lt){majlisBg(x,lt);const tn=wd(0,1)-b[0];paper(x,330,1050,.55,-.06,(x)=>{rich(x,[['عقد كفالة',C.ink]],0,-320,52,{});lines6(x,-200,5);x.strokeStyle='#1f4fb0';x.lineWidth=6;x.beginPath();x.moveTo(-160,280);x.quadraticCurveTo(-60,220,40,290);x.stroke()});pen(x,470,1180,.8,.5);
 bigFace(x,lt,{...BRO,...P.holdOut,face:'worried',look:-1},780,1100,2);popIn(x,lt,tn,null,()=>{pill(x,540,430,620,150,40,C.red);ltr(x,'400,000',540,436,96,C.paper)},{cy:430});slam(x,lt,0,'«اكفلني…» ✍️',230,'rgba(0,0,0,.88)',C.paper,62);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);[0,1,2].forEach(i=>{const t0=.05+i*.25;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;pill(x,540,560+i*230,720,180,30,i===2?'rgba(255,59,48,.2)':'rgba(255,255,255,.06)',i===2?C.red:'#555',5);rich(x,[[['المرة 1','المرة 2','المرة 3 ❗'][i],C.paper]],540,566+i*230,64,{});x.restore()}});topLbl(x,lt,'وهذي ثالث مرة',C.red);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.15)';darkBg(x,'#262626','#141414');drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:1150,ground:1400,s:1,face:'sad',look:1},lt);x.restore();
 ['-120,000','-85,000'].forEach((s,i)=>{const t0=.2+i*.4;if(lt>t0)popIn(x,lt,t0,null,()=>{pill(x,760,600+i*180,380,130,30,'rgba(255,59,48,.18)',C.red,5);ltr(x,s,760,606+i*180,64,C.red)},{cy:600+i*180,cx:760})});flashFx(x,lt,'◀◀ المرتين اللي قبل');topLbl(x,lt,'أنا اللي سدّدت 😮‍💨',C.gold,.05,430);vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#140808','#0a0505');paper(x,540,900,.9,.03,(x)=>{rich(x,[['كشف الراتب',C.ink]],0,-320,52,{});lines6(x,-200,5)});stamp(x,540,950,prog(lt,wd(3,3)-b[3],.16),'محجوز',C.red,-.15,460);topLbl(x,lt,'لو ما سدّد…',C.red);vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);x.save();cam(x,{z:1.04,x:540,y:1000});bigPhone(x,540,960,1,Math.sin(lt*30)*.03,(x)=>{statusBar(x,'21:30');x.fillStyle='#4a3a5a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[['🤍',C.paper]],0,-190,110,{});rich(x,[['أمي تتصل…',C.paper]],0,0,60,{});pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})},-1);x.restore();vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const tc=wd(5,5)-b[5];darkBg(x,'#14081a','#0a050d');const m=bigFace(x,lt,{...MOM,...P.point,face:'angry',look:0},540,800,2.2);hijab(x,m,2.2,'#4a3a78');
 slam(x,lt,.05,'«إذا ما كفلت أخوك…»',1280,C.paper,C.ink,52);if(lt>tc)slam(x,lt,tc,'لا تكلمني 💔',1440,C.red,C.paper,62,.03);hitFlash(x,lt,tc,'255,255,255',.25,.4);vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تكفله','ترفض',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);pen(x,520,gy-200,.35,.5);drawStick(x,{...BASE,...BRO,...P.celebrate,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.armsCross,x:330,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);const m=drawStick(x,{...BASE,...MOM,...P.sad,x:740,y:gy-200,ground:gy,s:.72,face:'sad',look:-1},t);hijab(x,m,.72,'#4a3a78')},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يكفل أخوانه 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'whipL'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

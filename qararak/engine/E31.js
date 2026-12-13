// ===== Qararak ep31: «صاحبي صدم وهرب» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['صدم','وهرب…','مسحوبة.','أسوق.','سجن','علي','سنتين…','شلت','A:','B:'];
const FR={col:'#d6cfc2',ghutra:'#e8e2d6'};
function licence(x,cx,cy,s,k){x.save();x.translate(cx,cy);x.scale(s,s);pill(x,0,0,420,260,20,'#e8eef5');x.fillStyle='#bcd';x.fillRect(-180,-90,120,150);rich(x,[['رخصة قيادة',C.ink]],70,-60,40,{});lines6(x,-10,3);x.restore();if(k>0)stamp(x,cx,cy,k,'مسحوبة',C.red,-.2,380)}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bgNight(x,lt);const ts=wd(0,3)-b[0];x.fillStyle='#3a5a8a';x.beginPath();x.roundRect(80,1150,380,150,30);x.fill();x.fillStyle='#8a2a24';x.beginPath();x.roundRect(560,1150,380,150,30);x.fill();rich(x,[['💥',C.paper]],510,1180,110,{});
 bigFace(x,lt,{...FR,...P.point,face:'worried',look:0,sweat:true},540,700,1.9);slam(x,lt,0,'«قل: أنا اللي كنت أسوق» 🚔',230,C.red,C.paper,52);if(lt>ts)popIn(x,lt,ts,null,()=>{pill(x,540,1440,420,110,40,'rgba(0,0,0,.88)',C.gold,5);rich(x,[['صدم وهرب 🚗💨',C.paper]],540,1444,50,{})},{cy:1440});vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);licence(x,540,900,1.6,prog(lt,.3,.16));drawStick(x,{...BASE,...FR,...P.facepalm,x:540,y:1350,ground:1550,s:.7,face:'worried',look:0},lt);topLbl(x,lt,'رخصته مسحوبة 🪪',C.red);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x);bars(x,540,960,700,900,clamp(lt*2));drawStick(x,{...BASE,...FR,...P.sad,x:540,y:1100,ground:1350,s:1,face:'sad',look:0},lt);topLbl(x,lt,'لو انمسك: سجن + غرامة ⛓️',C.red);vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x);bigFace(x,lt,{...ME,...P.think,face:'worried',look:0,sweat:true},540,800,2.2);slam(x,lt,wd(3,2)-b[3],'والمخالفة علي أنا 😰',1330,C.gold,C.ink,56);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);drawStick(x,{...BASE,...ME,...P.shrug,x:300,y:1150,ground:1350,s:1.05,face:'worried',look:1},lt);drawStick(x,{...BASE,...FR,...P.holdOut,x:760,y:1150,ground:1350,s:1.05,face:'sly',look:-1},lt);bubble(x,'قبل ترد…','them',540,prog(lt,.1,.3),{fs:56});vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){const tq=wd(5,2)-b[5];x.save();x.filter='grayscale(1) contrast(1.2)';courtBg(x,lt);drawStick(x,{...BASE,...FR,...P.stand,x:700,y:1150,ground:1400,s:1,face:'neutral',look:-1},lt);paper(x,330,950,.4,-.1,(x)=>{rich(x,[['قضية 📁',C.ink]],0,-300,60,{});lines6(x,-180,5)});x.restore();
 flashFx(x,lt,'◀◀ قبل سنتين');if(lt>tq)slam(x,lt,tq,'«أنا شلت عنك قضية ما تدري عنها» 😳',380,C.gold,C.ink,44);hitFlash(x,lt,tq,'255,255,255',.25,.4);vignette(x,.8)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تشيلها عنه','تقول الحقيقة',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);drawStick(x,{...BASE,...FR,...P.celebrate,x:720,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);rich(x,[['🪪',C.paper]],520,gy-260,50,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);drawStick(x,{...BASE,...FR,...P.shock,x:720,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t);rich(x,[['🚔',C.paper]],880,gy-260,50,{})},
 7,8,9,'اكتب حرفك… وأرسلها لصاحبك اللي شال عنك 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'zoom'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

// ===== Qararak ep18: «أنا صريح وما أجامل» (🔬) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(8)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['قرأ','عشرة.','صريح','أجامل.','لأبوك:','بيكفي.','بنزين…','وجهه!','يحترق.','A:','B:'];
const SUL={col:'#d8d2c6',ghutra:'#f0ece4',checker:null};
function crowd(x,lt,gy,s,face){seatedRow(x,lt,gy,s,face,0,[90,250,830,990])}
function laughs(x,lt,n=6){for(let i=0;i<n;i++){const k=(lt*.8+i*.17)%1;x.save();x.globalAlpha=1-k;rich(x,[['😂',C.paper]],100+(i*173)%900,1500-k*700,70,{});x.restore()}}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){majlisBg(x,lt);const t10=wd(0,5)-b[0];staff(x,lt,1500,.55,'happy',[90,230,850,990]);
 const m=drawStick(x,{...BASE,...SUL,...P.holdOut,x:760,y:1150,ground:1400,s:1,face:'sly',look:-1},lt);x.save();x.translate(m.hR[0],m.hR[1]-40);x.fillStyle='#0b0d12';x.beginPath();x.roundRect(-45,-80,90,160,14);x.fill();x.fillStyle='#4aa3ff';x.fillRect(-36,-68,72,130);x.restore();
 const j=bigFace(x,lt,{...ME,...P.shock,face:'worried',look:1,sweat:true},300,1050,2.1);x.save();x.globalAlpha=.25+.15*Math.sin(lt*6);x.fillStyle=C.red;x.beginPath();x.arc(j.head[0],j.head[1],90,0,7);x.fill();x.restore();
 slam(x,lt,0,'قرأ رسالتي قدام 10 😳',300,C.red,C.paper,62);if(lt>t10)rich(x,[['👀👀👀',C.paper]],540,560,80,{});vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){majlisBg(x,lt);bigFace(x,lt,{...SUL,...P.armsCross,face:'sly',look:0},540,820,2.4);topLbl(x,lt,'سلطان 😏',C.a);slam(x,lt,wd(1,3)-b[1],'«أنا صريح… وما أجامل»',1380,C.paper,C.ink,56);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){const tm=wd(2,4)-b[2];darkBg(x,'#0e1218','#1a1f28');bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'22:41');chatHead(x,'أبوي 🤍','#2b6');cMsg(x,-160,'يبه لا تشيل هم 🤍',prog(lt,tm,.2),{w:520});cMsg(x,0,'الراتب بيكفي 💪',prog(lt,tm+.6,.2),{w:520})},-1);
 popIn(x,lt,.05,null,()=>{pill(x,540,300,640,110,50,'rgba(0,0,0,.85)',C.red,5);rich(x,[['🔊 يقراها بصوت عالي',C.paper]],540,304,48,{})},{cy:300});vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){const tb=wd(3,4)-b[3],tf=wd(3,6)-b[3];majlisBg(x,lt);staff(x,lt,1500,.55,'happy',[90,230,850,990]);drawStick(x,{...BASE,...SUL,...P.point,x:620,y:1150,ground:1400,s:1.05,face:'happy',look:-1},lt);
 slam(x,lt,tb,'«ما يكفي بنزين» 😂',330,C.gold,C.ink,62);if(lt>tf)slam(x,lt,tf,'شوفوا وجهه!',520,C.paper,C.ink,56,.04);laughs(x,lt);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.save();cam(x,{z:lerp(1,1.2,ease(lt/d)),x:540,y:960});majlisBg(x,lt);const j=bigFace(x,lt,{...ME,...P.sad,face:'sad',look:0,sweat:true},540,820,2.6);
 x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(255,40,30,${.15+.25*ease(lt/d)})`;x.fillRect(0,0,W,H);x.restore();laughs(x,lt,8);topLbl(x,lt,'🔥 وجهك يحترق');vignette(x,.85)}},
{t0:b[5],t1:b[6],draw(x,lt){voteOutro(x,lt,b[5],'وش بتسوي؟','تسكت وتضحك','ترد عليه',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.shrug,x:300,y:gy-200,ground:gy,s:.72,face:'happy',look:1},t);rich(x,[['😅',C.paper]],300,gy-300,60,{});drawStick(x,{...BASE,...SUL,...P.celebrate,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);drawStick(x,{...BASE,...SUL,...P.shock,x:740,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t)},
 6,7,null,'')}},
{t0:b[6],t1:b[7],draw(x,lt){revealScene(x,lt,b[6],8,9,10,11,'تحمي الجلسة… قبل نفسك','ترسم حدودك… بسرعة','الإحراج قدام الناس يشغّل نفس منطقة الألم بالمخ','أرسلها لصاحبك اللي يقول: أنا صريح 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'zoom'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.5,type:'circle',col:C.a},{at:b[6],dur:.4,type:'flash'}];
boot(S,T,(x,t)=>{if(t<b[5]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

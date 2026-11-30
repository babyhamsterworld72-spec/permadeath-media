// ===== Qararak ep24: «مليون ريال… وتقطع صديقك» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['مليون','أقطع','للأبد…','ليش.','كل','ديون…','عرض:','صديقي…','خسرك.','A:','B:'];
const FR={col:'#d8d2c6',ghutra:'#efeae0'};const ABU={...DAD,col:'#d0c9bc'};
function briefcase(x,cx,cy,s,open){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3a2a1a';x.beginPath();x.roundRect(-200,-120,400,240,20);x.fill();if(open){x.fillStyle='#4f8f5a';for(let i=0;i<12;i++){x.fillRect(-180+(i%4)*92,-100+Math.floor(i/4)*70,84,56)}x.fillStyle='#2e6b37';x.font='900 22px Cairo';x.textAlign='center';for(let i=0;i<12;i++)x.fillText('500',-138+(i%4)*92,-64+Math.floor(i/4)*70)}x.fillStyle=C.gold;x.fillRect(-40,-140,80,24);x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){majlisBg(x,lt);const tc=wd(0,4)-b[0];briefcase(x,540,1300,1.3,1);bigFace(x,lt,{...ME,...P.shock,face:lt>tc?'shock':'money',look:0,sweat:lt>tc},540,820,2.2);
 popIn(x,lt,.05,null,()=>{pill(x,540,430,640,150,40,C.gold);ltr(x,'1,000,000',540,436,96,C.ink)},{cy:430});slam(x,lt,tc,'بشرط تقطع أعز صديق 🤝✂️',240,C.red,C.paper,54);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);drawStick(x,{...BASE,...ME,...P.sad,x:300,y:1150,ground:1350,s:1.05,face:'sad',look:1},lt);drawStick(x,{...BASE,...FR,...P.shrug,x:780,y:1150,ground:1350,s:1.05,face:'worried',look:-1},lt);
 x.strokeStyle=C.red;x.lineWidth=10;x.setLineDash([30,20]);x.beginPath();x.moveTo(540,500);x.lineTo(540,1500);x.stroke();x.setLineDash([]);rich(x,[['«ليش؟» ❓',C.paper]],780,640,60,{});topLbl(x,lt,'للأبد… وبدون سبب',C.red);vignette(x,.7)}},
{t0:b[2],t1:b[3],draw(x,lt){x.save();x.filter='sepia(.6) contrast(1.1)';streetBg(x,lt);const m=drawStick(x,{...BASE,...ME,...P.celebrate,x:380,y:1150,ground:1400,s:1,face:'happy',look:1},lt);drawStick(x,{...BASE,...FR,...P.celebrate,x:700,y:1150,ground:1400,s:1,face:'happy',look:-1},lt);x.restore();
 flashFx(x,lt,'◀◀ من 15 سنة');topLbl(x,lt,'صديقي اللي وقف معي 🤍',C.a,.05,430);vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#140c08','#0a0605');drawStick(x,{...BASE,...ME,...P.facepalm,x:540,y:1200,ground:1400,s:1.1,face:'sad',look:0},lt);
 ['قرض -180,000','بطاقة -35,000','إيجار -24,000'].forEach((s,i)=>{const t0=.1+i*.3;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;pill(x,540,520+i*120,620,96,30,'rgba(255,59,48,.18)',C.red,4);rich(x,[[s,C.paper]],540,524+i*120,44,{});x.restore()}});
 const tm=wd(3,3)-b[3];if(lt>tm)slam(x,lt,tm,'والمليون تحلها كلها 💸',1300,C.gold,C.ink,52);vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){majlisBg(x,lt);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);drawStick(x,{...BASE,...ABU,...P.stand,x:540,y:1100,ground:1350,s:1.2,face:'neutral',look:0},lt);x.fillStyle='rgba(0,0,0,.75)';x.beginPath();x.arc(540,720,110,0,7);x.fill();rich(x,[['❓',C.paper]],540,730,120,{});topLbl(x,lt,'مين اللي عرض؟ 👀',C.gold);vignette(x,.85)}},
{t0:b[5],t1:b[6],draw(x,lt){const tw=wd(5,3)-b[5];majlisBg(x,lt);bigFace(x,lt,{...ABU,...P.sad,face:'sad',look:0},540,780,2.3);topLbl(x,lt,'أبو صديقي 😳',C.red);hitFlash(x,lt,.05,'255,255,255',.3,.5);
 if(lt>tw)slam(x,lt,tw,'«ولدي ما بيترك الطريق الغلط…»',1220,C.paper,C.ink,46);if(lt>tw+1)slam(x,lt,tw+1,'إلا إذا خسرك 💔',1390,C.red,C.paper,52,.02);vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تاخذ المليون','ترفض',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:300,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);briefcase(x,m.hR[0]+90,m.hR[1]+10,.35,1);drawStick(x,{...BASE,...FR,...P.sad,x:840,y:gy-200,ground:gy,s:.6,face:'sad',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'happy',look:1},t);drawStick(x,{...BASE,...FR,...P.holdOut,aL1:-150,x:700,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);rich(x,[['🤝',C.paper]],515,gy-230,60,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأعز صديق عندك 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

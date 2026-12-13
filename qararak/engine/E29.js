// ===== Qararak ep29: «الراكب الأخير» (horror) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ثلاث','خمسة','كاش.','تسأل.','مهجور','وجهه','لحالها…','بيتي','A:','B:'];
const PAS={col:'#1a1a1a',ghutra:'#2a2a2a'};
function mapScr(x,lt,k,mine){statusBar(x,'03:00');x.fillStyle='#1d2633';x.fillRect(-300,-470,600,940);x.strokeStyle='#2f3d50';x.lineWidth=10;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-300,-400+i*160);x.lineTo(300,-300+i*140);x.stroke()}
 x.strokeStyle=C.b;x.lineWidth=14;x.beginPath();x.moveTo(-200,350);x.lineTo(-200+300*k,350-500*k);x.stroke();x.fillStyle=C.b;x.beginPath();x.arc(-200,350,20,0,7);x.fill();
 if(k>=1){x.fillStyle=C.red;x.beginPath();x.arc(100,-150,30,0,7);x.fill();pill(x,0,-280,440,100,30,'rgba(0,0,0,.85)',C.red,4);rich(x,[[mine?'🏠 بيتك':'🏚️ بيت مهجور',C.paper]],0,-276,44,{})}}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){carInterior(x,lt*.5);const tc=wd(0,4)-b[0];bigFace(x,lt,{...ME,...P.shock,face:lt>tc?'money':'worried',look:1},320,1050,2.1);
 x.save();x.translate(800,1000);x.rotate(-.1);cash(x,0,0,1.6,0,'5,000');x.restore();drawStick(x,{...BASE,...PAS,...P.sit,x:820,y:820,ground:null,s:.8,face:'zip',look:-1},lt);
 popIn(x,lt,.05,null,()=>{pill(x,540,420,360,130,40,'rgba(0,0,0,.9)',C.red,6);ltr(x,'03:00',540,426,86,C.red)},{cy:420});slam(x,lt,tc,'5,000 كاش لمشوار واحد 🚕',240,C.gold,C.ink,54);vignette(x,.8)}},
{t0:b[1],t1:b[2],draw(x,lt){carInterior(x,lt*.5);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);bigFace(x,lt,{...PAS,...P.stand,face:'zip',look:0},540,760,2.2);slam(x,lt,.05,'«بس وصلني… ولا تسأل» 🤫',1330,C.paper,C.ink,50);vignette(x,.9)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>mapScr(x,lt,clamp(lt/1.2),false),-1);vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3];carInterior(x,lt);x.fillStyle='#111';x.beginPath();x.roundRect(240,320,600,180,30);x.fill();x.fillStyle='#2a3340';x.beginPath();x.roundRect(260,340,560,140,20);x.fill();
 x.save();x.beginPath();x.roundRect(260,340,560,140,20);x.clip();drawStick(x,{...BASE,...ME,...P.stand,x:420,y:560,ground:null,s:.8,face:'worried',look:0,shadow:false},lt);x.fillStyle='#000';x.fillRect(560,340,240,140);x.restore();
 rich(x,[['❓',C.red]],680,410,80,{});drawStick(x,{...BASE,...ME,...P.sit,aR1:70,aR2:120,x:400,y:1150,ground:null,s:1.05,face:'shock',look:1,sweat:true},lt);topLbl(x,lt,'🪞 ما شفت وجهه',C.red,.05,620);vignette(x,.85)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>mapScr(x,lt,1,false),-1);slam(x,lt,.1,'الخريطة تتحرك لحالها 😨',300,C.gold,C.ink,54);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const th=wd(5,2)-b[5];darkBg(x,'#0a0202','#030000');const[sx,sy]=lt>th?shake(lt,th,.4,18):[0,0];x.save();x.translate(sx,sy);bigPhone(x,540,960,1,0,(x)=>mapScr(x,lt,1,lt>th),-1);x.restore();
 if(lt>th)slam(x,lt,th,'العنوان… بيتي أنا 😱',300,C.red,C.paper,58);hitFlash(x,lt,th,'255,0,0',.3,.5);vignette(x,.9)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','توصله','تنزّله',
 (x,t,y0,h)=>{const gy=y0+h-70;x.fillStyle='#d8b84a';x.beginPath();x.roundRect(300,gy-170,460,140,30);x.fill();x.fillStyle='#111';x.beginPath();x.arc(380,gy-20,36,0,7);x.arc(680,gy-20,36,0,7);x.fill();rich(x,[['🏠',C.paper]],900,gy-120,70,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);drawStick(x,{...BASE,...PAS,...P.stand,x:740,y:gy-200,ground:gy,s:.72,face:'zip',look:-1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يشتغل بالليل 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.09)});

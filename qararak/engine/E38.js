// ===== Qararak ep38: «100 ألف لك… ولا 500 للكل» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['مية','لحالي؟','خمسمية…','غشّني؟','غش','الأولى.','يعلن:','A…','شي.','يغمز','فيني.','A:','B:'];
const RIV={col:'#d6cfc2',ghutra:'#e8e2d6'};const HOST={col:'#e9e4da',tie:C.gold,glasses:true};
function stage(x,t){darkBg(x,'#0a0612','#1a0e2a');for(let i=0;i<6;i++){const a=t*.6+i;x.save();x.globalAlpha=.12;x.fillStyle=i%2?C.a:C.b;x.beginPath();x.moveTo(100+i*180,0);x.lineTo(100+i*180+Math.sin(a)*300-120,1500);x.lineTo(100+i*180+Math.sin(a)*300+120,1500);x.fill();x.restore()}x.fillStyle='#24173a';x.fillRect(-100,1400,1300,700)}
function podium(x,cx,gy,col){x.fillStyle=col;x.fillRect(cx-130,gy-220,260,220);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(cx-130,gy-220,260,30)}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){stage(x,lt);bigFace(x,lt,{...ME,...P.think,face:'worried',look:0,sweat:true},540,1050,2);
 popIn(x,lt,.05,null,()=>{pill(x,280,470,400,150,40,C.a);ltr(x,'100,000',280,476,72,C.paper)},{cy:470,cx:280});popIn(x,lt,.3,null,()=>{pill(x,800,470,400,150,40,C.b);ltr(x,'500,000',800,476,72,C.ink)},{cy:470,cx:800});
 rich(x,[['ولا',C.paper]],540,476,50,{});slam(x,lt,0,'السؤال الأخير 🏆',230,C.gold,C.ink,62);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){stage(x,lt);podium(x,300,1450,'#3a2a5a');podium(x,780,1450,'#3a2a5a');drawStick(x,{...BASE,...ME,...P.stand,x:300,y:1030,ground:1230,s:.9,face:'worried',look:1},lt);drawStick(x,{...BASE,...RIV,...P.sly,x:780,y:1030,ground:1230,s:.9,face:'sly',look:-1},lt);topLbl(x,lt,'أنا… واللي غشّني 😤',C.red);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.2)';stage(x,lt);podium(x,300,1450,'#444');podium(x,780,1450,'#444');drawStick(x,{...BASE,...ME,...P.think,x:300,y:1030,ground:1230,s:.9,face:'neutral',look:1},lt);drawStick(x,{...BASE,...RIV,...P.point,aR1:-40,x:780,y:1030,ground:1230,s:.9,face:'sly',look:-1},lt);x.restore();
 x.strokeStyle=C.red;x.lineWidth=8;x.setLineDash([20,14]);x.beginPath();x.moveTo(720,860);x.quadraticCurveTo(540,700,340,860);x.stroke();x.setLineDash([]);rich(x,[['👀 غش',C.red]],540,700,60,{});flashFx(x,lt,'◀◀ الجولة الأولى');vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){stage(x,lt);bigFace(x,lt,{...HOST,...P.point,face:'talk',look:0},540,780,2);rich(x,[['🎤',C.paper]],820,900,90,{});topLbl(x,lt,'📢 المذيع يعلن…',C.gold);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){stage(x,lt);popIn(x,lt,.05,null,()=>{pill(x,540,760,900,320,40,'rgba(0,0,0,.9)',C.red,8);rich(x,[['لو الاثنين اخترتوا A',C.paper]],540,690,54,{});rich(x,[['محد ياخذ شي ❌',C.red]],540,800,66,{})},{cy:760});
 checkBox(x,300,1200,'A',C.a,true,1);checkBox(x,780,1200,'A',C.a,true,1);ltr(x,'= 0',540,1400,90,C.red);vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){const tt=wd(5,4)-b[5];stage(x,lt);const j=bigFace(x,lt,{...RIV,...P.sly,face:(lt*1.5)%1<.3?'closed':'sly',look:0},540,780,2.1);slam(x,lt,tt-.2,'«ثق فيني» 😉',1380,C.gold,C.ink,62);vignette(x,.6)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تاخذ 100 لحالك','تقاسم 500 معه',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'sly',look:1},t);cash(x,m.hR[0]+60,m.hR[1],1,0,'100,000')},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);drawStick(x,{...BASE,...RIV,...P.holdOut,aL1:-150,x:700,y:gy-200,ground:gy,s:.72,face:'sly',look:-1},t);rich(x,[['🤝',C.paper]],515,gy-230,60,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد ما تثق فيه 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

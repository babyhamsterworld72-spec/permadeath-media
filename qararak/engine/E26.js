// ===== Qararak ep26: «صوّرت مشهور يهين عامل» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['مشهور','مليونين','يرمي','خمس','نشرت…','بليلة.','يفضحه.','بالمواقف…','تنشر…','ويسفّروني.','A:','B:'];
const CEL={col:'#e9e4da',ghutra:'#fff',glasses:true};const WRK={col:'#b9a98d'};
function recUI(x,lt){x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;[[60,200],[1020,200],[60,1500],[1020,1500]].forEach(([px,py],i)=>{x.beginPath();x.moveTo(px+(i%2?-60:60),py);x.lineTo(px,py);x.lineTo(px,py+(i<2?60:-60));x.stroke()});if((lt*2)%1<.6){x.fillStyle=C.red;x.beginPath();x.arc(110,260,18,0,7);x.fill()}rich(x,[['REC',C.paper]],190,262,36,{})}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){const tt=wd(0,5)-b[0];bgOffice(x,lt,'#2a1d12');x.fillStyle='#5a3a22';x.fillRect(150,1180,300,24);const c=drawStick(x,{...BASE,...CEL,...(lt>tt?P.point:P.stand),x:700,y:1150,ground:1400,s:1.05,face:'angry',look:-1},lt);drawStick(x,{...BASE,...WRK,...P.sad,x:330,y:1180,ground:1400,s:.95,face:'shock',look:1},lt);
 if(lt>tt){const k=prog(lt,tt,.4);x.fillStyle='#c98a3a';for(let i=0;i<8;i++){x.beginPath();x.arc(lerp(620,360,k)+i*14-50,lerp(950,880,k)+Math.sin(i)*30,10,0,7);x.fill()}}recUI(x,lt);
 popIn(x,lt,.05,null,()=>{pill(x,760,560,340,90,45,'rgba(0,0,0,.85)',C.b,4);ltr(x,'2M 👥',760,566,48,C.paper)},{cy:560,cx:760});slam(x,lt,tt,'يرمي الأكل بوجه عامل 😡',330,C.red,C.paper,56);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);bigFace(x,lt,{...CEL,...P.point,face:'angry',look:0},540,800,2.3);popIn(x,lt,wd(1,4)-b[1],null,()=>{pill(x,540,1330,520,150,40,'rgba(0,0,0,.88)',C.gold,6);ltr(x,'⏱ 5 min',540,1336,72,C.gold)},{cy:1330});topLbl(x,lt,'ليش؟ 🤨',C.gold);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'13:40');x.fillStyle='#222';x.fillRect(-280,-420,560,500);rich(x,[['▶️',C.paper]],0,-170,120,{});pill(x,0,250,420,110,55,C.red);rich(x,[['نشر 📤',C.paper]],0,256,54,{})},-1);
 const tf=wd(2,2)-b[2];if(lt>tf){ltr(x,'2,000,000 → 0',540,330,70,C.red)}topLbl(x,lt,'زر واحد… ويطيح',C.red,.05,1470);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');['#فضيحة_المشهور 🔥','وين الفيديو؟ 😡','أحد يفضحه!','نبي حقنا 👊'].forEach((s,i)=>{const t0=.05+i*.25;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;x.translate((1-k)*(i%2?300:-300),0);commentRow(x,560+i*190,s,(i+1)*1300,1,i===0);x.restore()}});topLbl(x,lt,'الناس تنتظر 👀',C.b);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.save();cam(x,{z:lerp(1,1.15,lt/d),x:540,y:1000});bgNight(x,lt,{gy:1450});drawStick(x,{...BASE,...ME,...P.phone,x:330,y:1250,ground:1450,s:1,face:'worried',look:1},lt);drawStick(x,{...BASE,...WRK,...walkPose(lt*8,-1),x:lerp(1000,700,ease(lt/d)),y:1250,ground:1450,s:1,face:'worried',look:-1},lt);x.restore();topLbl(x,lt,'🅿️ لحقني بالمواقف…',C.gold);vignette(x,.75)}},
{t0:b[5],t1:b[6],draw(x,lt){const ts=wd(5,8)-b[5];darkBg(x,'#140c08','#0a0605');const j=bigFace(x,lt,{...WRK,...P.sad,face:'sad',look:0},540,780,2.4);tear(x,j.head[0]-40,j.head[1]+20,lt,2);tear(x,j.head[0]+40,j.head[1]+20,lt+.4,2);
 slam(x,lt,.05,'«الله يخليك لا تنشر» 🙏',300,C.paper,C.ink,54);if(lt>ts)slam(x,lt,ts,'بيقولون أنا السبب… ويسفّروني ✈️',1330,C.red,C.paper,46,.02);vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تنشر الفيديو','تحذفه',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['📤🔥',C.paper]],720,gy-200,70,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);drawStick(x,{...BASE,...WRK,...P.celebrate,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);rich(x,[['🗑️',C.paper]],520,gy-260,50,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يتابع المشاهير 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

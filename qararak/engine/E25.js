// ===== Qararak ep25: «الواسطة أخذت وظيفتي» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['الأول','بواسطة.','تسجيل…','أخوي،','صديقي.','ست','فرحان:','قبلوني!','يدري','A:','B:'];
const FR={col:'#d8d2c6',ghutra:'#efeae0'};const UNC={...BOSS,col:'#d4cdc0',ghutra:'#e9e4da',tie:'#444'};
function wave(x,cx,cy,w,lt,col){x.strokeStyle=col;x.lineWidth=8;x.beginPath();for(let i=0;i<40;i++){const h=20+60*Math.abs(Math.sin(i*.7+lt*8));x.moveTo(cx-w/2+i*w/40,cy-h/2);x.lineTo(cx-w/2+i*w/40,cy+h/2)}x.stroke()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bgOffice(x,lt);const tw=wd(0,5)-b[0];paper(x,330,1000,.5,-.08,(x)=>{rich(x,[['نتيجة المقابلات',C.ink]],0,-320,48,{});rich(x,[['1. أنت ✅',C.ink]],0,-180,56,{});rich(x,[['2. صديقك',C.ink]],0,-60,50,{weight:700});lines6(x,40,4)});
 if(lt>tw)stamp(x,330,1000,prog(lt,tw,.16),'مرفوض',C.red,-.2,320);bigFace(x,lt,{...ME,...P.shock,face:lt>tw?'angry':'happy',look:-1},780,1100,2.1);
 slam(x,lt,0,'كنت الأول 🥇',230,C.gold,C.ink,64);slam(x,lt,tw,'والوظيفة راحت بواسطة 😤',420,C.red,C.paper,56,.03);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'14:02');rich(x,[['🎙️ تسجيل.m4a',C.paper]],0,-380,46,{});wave(x,0,-150,480,lt,C.red);rich(x,[['«الوظيفة لولد أخوي… خلاص»',C.paper]],0,80,40,{weight:800});x.fillStyle=C.red;x.beginPath();x.arc(0,320,70,0,7);x.fill()},-1);topLbl(x,lt,'عندي تسجيل 🎙️',C.red);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){bgOffice(x,lt);drawStick(x,{...BASE,...UNC,...P.holdOut,x:300,y:1100,ground:1400,s:1.05,face:'sly',look:1},lt);drawStick(x,{...BASE,...FR,...P.celebrate,x:760,y:1100,ground:1400,s:1.05,face:'happy',look:-1},lt);
 slam(x,lt,wd(2,1)-b[2],'ولد أخوه… صديقي 😳',360,C.b,C.ink,60);hitFlash(x,lt,wd(2,1)-b[2],'255,255,255',.25,.4);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#140c08','#0a0605');drawStick(x,{...BASE,...ME,...P.sad,x:540,y:1200,ground:1400,s:1.1,face:'sad',look:0},lt);
 for(let i=0;i<6;i++){const t0=.05+i*.18;if(lt>t0){const k=ease(prog(lt,t0,.2));x.save();x.globalAlpha=k;pill(x,190+(i%3)*350,520+Math.floor(i/3)*150,300,110,24,'rgba(255,59,48,.16)',C.red,4);rich(x,[['❌ مرفوض',C.paper]],190+(i%3)*350,526+Math.floor(i/3)*150,40,{});x.restore()}}
 topLbl(x,lt,'6 شهور أدوّر شغل',C.red);vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);x.save();cam(x,{z:1.04,x:540,y:1000});bigPhone(x,540,960,1,Math.sin(lt*30)*.03,(x)=>{statusBar(x,'20:15');x.fillStyle='#2a4a3a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[['😁',C.paper]],0,-190,110,{});rich(x,[['صديقي يتصل…',C.paper]],0,0,56,{});pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})},-1);x.restore();vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const tn=wd(5,6)-b[5];darkBg(x,'#0e1218','#1a1f28');const j=bigFace(x,lt,{...FR,...P.celebrate,face:'happy',look:0},540,780,2.3);slam(x,lt,.05,'«قبلوني! وأول راتب عزيمتك» 🎉',300,C.gold,C.ink,48);
 if(lt>tn)popIn(x,lt,tn,null,()=>{pill(x,540,1330,780,150,36,'rgba(0,0,0,.88)',C.red,6);rich(x,[['…وهو ما يدري عن الواسطة 😶',C.paper]],540,1334,46,{maxW:740})},{cy:1330});vignette(x,.6)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تبلّغ نزاهة','تسكت',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['⚖️ نزاهة',C.paper]],720,gy-200,52,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.sad,x:300,y:gy-200,ground:gy,s:.72,face:'zip',look:1},t);drawStick(x,{...BASE,...FR,...P.celebrate,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد راحت عليه وظيفة بواسطة 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'whipL'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

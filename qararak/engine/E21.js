// ===== Qararak ep21: «أنا الشاهد… والسايق أخوي» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['صدم','وهرب…','أنا.','كل','مكسورة.','الوحيد.','حامل','بروحها.','A:','B:'];
const BRO={...ME,checker:null,ghutra:'#f2efe8'};const COP={col:'#cfd8e6',ghutra:null,tie:'#1d3f7a'};
function scooter(x,cx,cy,s,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#e8b52a';x.beginPath();x.roundRect(-90,-120,140,110,14);x.fill();x.fillStyle='#333';x.beginPath();x.arc(-80,40,40,0,7);x.arc(80,40,40,0,7);x.fill();x.strokeStyle='#888';x.lineWidth=12;x.beginPath();x.moveTo(-80,40);x.lineTo(80,40);x.lineTo(100,-100);x.stroke();x.restore()}
function siren(x,lt){const p=(lt*3)%1<.5;x.fillStyle=p?'rgba(255,59,48,.16)':'rgba(34,130,255,.16)';x.fillRect(0,0,W,H)}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bgNight(x,lt);siren(x,lt);const th=wd(0,4)-b[0];scooter(x,250,1380,1.1,lt>.3?-1.2:0);
 bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0,sweat:true},640,1050,2.3);drawStick(x,{...BASE,...COP,...P.point,x:930,y:1250,ground:1450,s:.9,face:'angry',look:-1},lt);
 slam(x,lt,0,'أخوي صدم وهرب 🚗💨',230,C.red,C.paper,62);slam(x,lt,th,'الشاهد الوحيد… أنا 🚔',420,'rgba(0,0,0,.9)',C.paper,58,.03);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.2)';carInterior(x,lt*3);drawStick(x,{...BASE,...BRO,...P.sit,aR1:70,aR2:120,x:330,y:1150,ground:null,s:1.05,face:'sly',look:1},lt);drawStick(x,{...BASE,...ME,...P.sit,x:760,y:1150,ground:null,s:1.05,face:'shock',look:-1},lt);x.restore();
 hitFlash(x,lt,.4,'255,255,255',.3,.6);if(lt>.4)rich(x,[['💥',C.paper]],540,560,140,{});flashFx(x,lt,'◀◀ قبل ساعة');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x,'#e9eef3','#cfd8e0');x.fillStyle='#fff';x.fillRect(140,1100,800,120);x.fillStyle='#ddd';x.fillRect(160,1050,240,70);
 drawStick(x,{...BASE,col:'#c8b89a',...P.sit,aL1:-20,x:560,y:900,ground:null,s:1,face:'sad',look:0},lt);x.fillStyle='#fff';x.strokeStyle='#bbb';x.lineWidth=4;x.beginPath();x.roundRect(620,1000,260,80,30);x.fill();x.stroke();
 topLbl(x,lt,'🏥 العامل بالمستشفى',C.red);slam(x,lt,wd(2,2)-b[2],'رجله مكسورة 🦴',1420,'rgba(0,0,0,.88)',C.paper,58);vignette(x,.4)}},
{t0:b[3],t1:b[4],draw(x,lt){bgOffice(x,lt,'#141a24');deskFront(x,540,1500,760);drawStick(x,{...BASE,...COP,...P.point,x:760,y:1120,ground:null,s:1.1,face:'neutral',look:-1},lt);drawStick(x,{...BASE,...ME,...P.sit,x:300,y:1180,ground:null,s:1,face:'worried',look:1,sweat:true},lt);
 slam(x,lt,wd(3,3)-b[3],'«أنت الشاهد الوحيد» 👮',420,C.b,C.ink,58);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,Math.sin(lt*30)*.02,(x)=>{statusBar(x,'21:40');chatHead(x,'أخوي 🚗','#a33');x.fillStyle='rgba(255,255,255,.4)';rich(x,[['يكتب…',C.paper]],0,-100,48,{weight:700})},-1);topLbl(x,lt,'📩 أخوي يرسل…',C.a);vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){const t9=wd(5,6)-b[5];darkBg(x,'#140808','#0a0505');bigPhone(x,540,980,1,0,(x)=>{statusBar(x,'21:41');chatHead(x,'أخوي 🚗','#a33');cMsg(x,-180,'زوجتي حامل بالتاسع 🤰',prog(lt,.05,.2),{w:520,side:-1,fs:42});cMsg(x,20,'لو انسجنت بتولد بروحها 😢',prog(lt,t9,.2),{w:540,side:-1,stroke:C.red,fs:40,h:130})},-1);hitFlash(x,lt,t9,'255,255,255',.25,.4);vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تشهد بالحقيقة','ما شفت شي',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:300,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);drawStick(x,{...BASE,...COP,...P.stand,x:740,y:gy-200,ground:gy,s:.72,face:'neutral',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.shrug,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);drawStick(x,{...BASE,...BRO,...P.celebrate,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد عنده أخو متهوّر 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

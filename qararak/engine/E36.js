// ===== Qararak ep36: «جرس غرفة 13» (horror) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ثلاطعش','يرن.','مقفلة','توفى','الطبيب','زميلي','انترقّى','يرن.','A:','B:'];
const DOC={col:'#dfe8ef',ghutra:null,glasses:true};const ME2={...ME,col:'#cfe6e0'};
function corridor(x,t){darkBg(x,'#05080a','#0c1214');x.fillStyle='#0f1618';x.beginPath();x.moveTo(-100,0);x.lineTo(400,700);x.lineTo(400,1300);x.lineTo(-100,2000);x.fill();x.beginPath();x.moveTo(1180,0);x.lineTo(680,700);x.lineTo(680,1300);x.lineTo(1180,2000);x.fill();
 const f=Math.sin(t*41)>.5?.3:1;x.fillStyle=`rgba(180,255,230,${.5*f})`;x.fillRect(470,720,140,14);x.fillStyle='#0a0f10';x.fillRect(400,700,280,600)}
function panel(x,lt,k,on){pill(x,540,900,860,620,30,'#0a1a14','#2a5a4a',8);rich(x,[['🔔 نداء من غرفة',C.paper]],540,690,46,{});ltr(x,'13',540,820,150,on&&(lt*3)%1<.5?C.red:'#5a2a2a');
 if(k>0){x.save();x.globalAlpha=clamp(k*3);rich(x,[['المريض: ع. ف (متوفى)',C.paper]],540,980,40,{weight:800})}x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){corridor(x,lt);const r=(lt*4)%1<.5;x.save();x.translate(540,1000);pill(x,0,0,300,300,40,'#1a1010',r?C.red:'#552',10);ltr(x,'13',0,10,150,r?C.red:'#663');x.restore();
 bigFace(x,lt,{...ME2,...P.shock,face:'shock',look:0,sweat:true},540,1300,1.6);slam(x,lt,0,'غرفة 13 ترن… 🔔',230,C.red,C.paper,62);if(r){rich(x,[['ترررن',C.paper]],820,700,60,{stroke:10})}vignette(x,.85)}},
{t0:b[1],t1:b[2],draw(x,lt){corridor(x,lt);x.fillStyle='#2a2a2a';x.fillRect(380,700,320,600);x.strokeStyle='#8a7a4a';x.lineWidth=14;x.beginPath();x.moveTo(380,900);x.lineTo(700,1100);x.moveTo(700,900);x.lineTo(380,1100);x.stroke();
 x.fillStyle=C.gold;x.fillRect(500,980,80,90);popIn(x,lt,.1,null,()=>{pill(x,540,560,500,130,40,'rgba(0,0,0,.9)',C.red,6);rich(x,[['مقفلة من سنة 🔒',C.paper]],540,566,52,{})},{cy:560});vignette(x,.85)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x,'#030807','#081210');panel(x,lt,prog(lt,wd(2,4)-b[2],.3),true);topLbl(x,lt,'شاشة الجرس 🖥️',C.b);vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#030807','#081210');panel(x,lt,1,true);popIn(x,lt,.2,null,()=>{rich(x,[['الطبيب المسؤول:',C.gold]],540,1080,44,{});rich(x,[['▒▒▒▒▒',C.paper]],540,1150,44,{})},{cy:1100});vignette(x,.85)}},
{t0:b[4],t1:b[5],draw(x,lt){const tz=wd(4,0)-b[4];x.save();x.filter='grayscale(1) contrast(1.2)';bgOffice(x,lt,'#222');drawStick(x,{...BASE,...DOC,...P.celebrate,x:700,y:1100,ground:1400,s:1.05,face:'sly',look:-1},lt);drawStick(x,{...BASE,...ME2,...P.sad,x:330,y:1150,ground:1400,s:1,face:'sad',look:1},lt);x.restore();
 popIn(x,lt,.1,null,()=>{pill(x,700,640,360,110,40,C.gold);rich(x,[['🏅 ترقية',C.ink]],700,646,50,{})},{cy:640,cx:700});slam(x,lt,tz+.3,'زميلي اللي انترقّى مكاني 😳',1460,C.red,C.paper,52);flashFx(x,lt,'◀◀ قبل سنة');vignette(x,.8)}},
{t0:b[5],t1:b[6],draw(x,lt){corridor(x,lt);const r=(lt*5)%1<.5;const[sx,sy]=r?[Math.sin(lt*90)*6,0]:[0,0];x.save();x.translate(540+sx,1000);pill(x,0,0,300,300,40,'#1a1010',r?C.red:'#552',10);ltr(x,'13',0,10,150,r?C.red:'#663');x.restore();
 slam(x,lt,.05,'…والجرس للحين يرن 🔔',330,C.paper,C.ink,56);hitFlash(x,lt,.05,'255,0,0',.3,.3);vignette(x,.9)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تفتح الغرفة','تتجاهل وتكمل',
 (x,t,y0,h)=>{const gy=y0+h-40;x.save();x.translate(620,gy);x.scale(.62,.62);door(x,0,0,.2+.08*Math.sin(t),t);x.restore();ltr(x,'13',620,gy-380,50,C.red);drawStick(x,{...BASE,...ME2,...P.holdOut,x:290,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME2,...walkPose(t*6,-1),x:lerp(760,360,(t*.25)%1),y:gy-200,ground:gy,s:.72,face:'closed',look:-1},t);rich(x,[['🔕',C.paper]],880,gy-220,60,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يناوب بالليل 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.09)});

// ===== Qararak ep13: «رسّبني… والحين أنا الفاحص» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['بدرجة','وحدة…','الفاحص.','ونص…','تسعين.','قوانين.','الإشارة…','ناجح','وراسب.','الكلى…','توفت.','A:','B:'];
const sheet=(x,score,lt)=>{x.fillStyle='#1d4f3a';x.fillRect(-300,-400,600,110);rich(x,[['اختبار القيادة',C.paper]],0,-345,50,{});rich(x,[['المتقدم: أ. سالم',C.ink]],0,-230,40,{weight:800});lines6(x,-170,4);
 rich(x,[[score,C.red]],0,130,150,{});rich(x,[['/ 80 للنجاح',C.ink]],0,250,44,{weight:800})};
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bgOffice(x,lt,'#141820');const tf=wd(0,9)-b[0];
 const j=bigFace(x,lt,{...TEACH,...P.stand,face:'worried',look:-1,sweat:true},790,1010,2.6);
 const z=lerp(1.2,1,ease(prog(lt,0,.3)));paper(x,380,1100,.95*z,-.06,(x)=>sheet(x,'79',lt));pen(x,520,1180,1.2,.5+Math.sin(lt*3)*.05);
 slam(x,lt,0,'رسّبني بدرجة وحدة…',230,C.gold,C.ink,64);slam(x,lt,tf,'والحين أنا الفاحص 🚗',420,C.red,C.paper,62,.03);hitFlash(x,lt,tf);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],t9=wd(1,5)-b[1];x.save();x.filter='grayscale(1) contrast(1.2)';darkBg(x,'#2a2a2a','#151515');
 paper(x,330,1050,.75,-.08,(x)=>{rich(x,[['شهادة التخرج',C.ink]],0,-320,48,{});lines6(x,-230,3);rich(x,[['89.5',C.red]],0,120,170,{})});
 paper(x,760,1100,.7,.07,(x)=>{rich(x,[['خطاب البعثة',C.ink]],0,-320,48,{});lines6(x,-230,3);rich(x,[['مطلوب 90',C.ink]],0,120,110,{})});x.restore();
 if(lt>t9){const k=prog(lt,t9,.4);x.save();x.strokeStyle=C.red;x.lineWidth=14;x.beginPath();x.moveTo(560,820);x.lineTo(560+Math.sin(k*9)*30,820+k*560);x.stroke();x.restore();stamp(x,560,1500,prog(lt,t9,.16),'نصف درجة!',C.red,-.1,520)}
 flashFx(x,lt,'◀◀ قبل 10 سنين');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2],tq=wd(2,3)-b[2];x.save();x.filter='grayscale(1) contrast(1.2)';const[sx,sy]=lt>tq?shake(lt,tq,.3,12):[0,0];cam(x,{z:lerp(1.02,1.14,lt/d),x:540+sx,y:1150+sy});bgOffice(x,lt,'#222');
 drawStick(x,{...BASE,...ME,ghutra:null,...P.handsUp,aL1:-70,aL2:-110,aR1:70,aR2:110,x:330,y:1250,ground:1440,s:1,face:'sad',look:1},lt);drawStick(x,{...BASE,...TEACH,...(lt>tq?P.pointL:P.armsCross),x:740,y:1210,ground:1440,s:1.15,face:'angry',look:-1},lt);x.restore();x.restore();
 flashFx(x,lt,'◀◀ قبل 10 سنين');topLbl(x,lt,'ترجّيته درجة وحدة 🙏',null,.05,430);slam(x,lt,tq,'«القوانين قوانين»',640,C.gold,C.ink,64);vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){const tm=wd(3,2)-b[3];x.save();const[sx,sy]=lt>tm?shake(lt,tm,.3,10):[0,0];cam(x,{z:1.05,x:540+sx,y:1050+sy});wheelDash(x,lt);
 drawStick(x,{...BASE,...TEACH,...P.sit,aL1:-60,aL2:-100,aR1:60,aR2:100,x:560,y:1120,ground:null,s:1,face:lt>tm?'shock':'neutral',look:0,sweat:lt>tm},lt);x.restore();
 topLbl(x,lt,'نسى الإشارة 🚦',C.red);if(lt>tm){popIn(x,lt,tm,null,()=>{pill(x,820,560,260,200,40,C.red);ltr(x,'-1',820,570,130,C.paper)},{cy:560,cx:820});
  if((lt*4)%1<.5){x.fillStyle='rgba(255,59,48,.08)';x.fillRect(0,0,W,H)}}
 popIn(x,lt,wd(3,5)-b[3],null,()=>{pill(x,300,560,320,160,40,'rgba(0,0,0,.85)',C.gold,5);ltr(x,'79 / 80',300,566,70,C.gold)},{cy:560,cx:300});vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4],tn=wd(4,3)-b[4],tr=wd(4,4)-b[4];darkBg(x,'#10141c','#07090d');
 const sw=Math.sin(lt*2.4);checkBox(x,300,900,'ناجح',C.green,false,clamp(lt*3));checkBox(x,780,900,'راسب',C.red,false,clamp(lt*3));
 x.save();cam(x,{z:lerp(1,1.12,lt/d),x:540,y:1000});pen(x,540+sw*240,1060,1.4,.35*sw);x.restore();
 if(lt>tn&&lt<tn+.4){x.fillStyle='rgba(61,220,132,.15)';x.fillRect(0,0,540,H)}if(lt>tr&&lt<tr+.4){x.fillStyle='rgba(255,59,48,.15)';x.fillRect(540,0,540,H)}
 topLbl(x,lt,'والقلم بيدي… ✍️',C.gold);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const d=b[6]-b[5],tp=wd(5,1)-b[5],tk=wd(5,6)-b[5],tm=wd(5,10)-b[5];x.save();cam(x,{z:lerp(1.05,1.2,lt/d),x:540,y:1050});wheelDash(x,lt);
 const j=drawStick(x,{...BASE,...TEACH,...P.sit,aR1:70,aR2:120,x:700,y:1150,ground:null,s:1.1,face:'sad',look:-1},lt);tear(x,j.head[0]-15,j.head[1]+8,lt,1.2);x.restore();
 if(lt>tp){const k=ease(prog(lt,tp,.35));photo(x,lerp(800,360,k),lerp(1300,880,k),lerp(.4,1.05,k),-.08,lt)}
 slam(x,lt,tk,'«عشان أوديها لغسيل الكلى»',300,'rgba(0,0,0,.88)',C.paper,52);if(lt>tm){slam(x,lt,tm,'«أمها توفت…» 💔',470,C.b,C.ink,62,.03);hitFlash(x,lt,tm,'34,211,238',.3,.3)}vignette(x,.8)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تعطيه الدرجة','ترسّبه',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...TEACH,...P.celebrate,x:620,y:gy-200,ground:gy,s:.72,face:'happy',look:0},t);checkBox(x,300,gy-200,'ناجح',C.green,true,1)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...TEACH,...P.sad,x:620,y:gy-200,ground:gy,s:.72,face:'sad',look:0},t);checkBox(x,300,gy-200,'راسب',C.red,true,1)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد عنده أستاذ مثله 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'whipL'},{at:b[3],dur:.4,type:'flash'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

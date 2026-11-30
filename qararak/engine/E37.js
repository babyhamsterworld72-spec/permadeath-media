// ===== Qararak ep37: «وش تسوي لو سحبك التيار» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['التيار','للعمق…','مسخرني','الوحيد','الموج','أبعد','ينزل','يسبح','A:','B:'];
const RIV={col:'#d6cfc2',ghutra:null};const MEs={...ME,ghutra:null,checker:null};
function sea(x,t,lvl=900){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7cc6ee');g.addColorStop(1,'#cfe9f6');x.fillStyle=g;x.fillRect(-600,-600,W+1200,H+1200);x.fillStyle='#f1d9a0';x.fillRect(-100,lvl-140,1300,140);water(x,lvl,t,.95,'#1a6fa0')}
function swimmer(x,lt,cx,cy,s,face,p){x.save();x.beginPath();x.rect(0,0,W,cy+10*s);x.clip();drawStick(x,{...BASE,...p,...P.handsUp,aR1:150+Math.sin(lt*8)*30,aL1:-150-Math.sin(lt*8)*30,x:cx,y:cy-40*s,ground:null,s,face,look:0},lt);x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){const d=b[1]-b[0];sea(x,lt,700);swimmer(x,lt,540,1100+Math.sin(lt*3)*30,1.6,'shock',MEs);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=12;for(let i=0;i<4;i++){const k=(lt*.8+i/4)%1;x.globalAlpha=1-k;x.beginPath();x.moveTo(200+i*200,1500+k*300);x.lineTo(240+i*200,1700+k*300);x.stroke()}x.globalAlpha=1;
 drawStick(x,{...BASE,...RIV,...P.celebrate,x:880,y:420,ground:560,s:.5,face:'happy',look:-1},lt);slam(x,lt,0,'التيار يسحبني 🌊',230,C.b,C.ink,62);vignette(x,.5)}},
{t0:b[1],t1:b[2],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.15)';sea(x,lt,1300);staff(x,lt,1150,.55,'happy',[120,260,820,960]);drawStick(x,{...BASE,...RIV,...P.point,x:620,y:950,ground:1150,s:.9,face:'happy',look:-1},lt);drawStick(x,{...BASE,...MEs,...P.sad,x:400,y:950,ground:1150,s:.9,face:'sad',look:1},lt);x.restore();
 rich(x,[['«ما تعرف تسبح؟ 😂»',C.paper]],540,560,60,{stroke:10});flashFx(x,lt,'◀◀ قبل ساعة');vignette(x,.75)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2];x.save();x.translate(0,Math.sin(lt*3)*80);sea(x,lt,700+Math.sin(lt*3)*120);swimmer(x,lt,540,1050,1.3,'shock',MEs);x.restore();topLbl(x,lt,'الموج يرفعني ويطيحني 🌊',C.b);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[4]-b[3];sea(x,lt,lerp(800,650,lt/d));swimmer(x,lt,540,lerp(1000,1150,lt/d),lerp(1.2,.9,lt/d),'worried',MEs);x.strokeStyle=C.red;x.lineWidth=14;x.beginPath();x.moveTo(540,900);x.lineTo(540,1450);x.lineTo(500,1400);x.moveTo(540,1450);x.lineTo(580,1400);x.stroke();topLbl(x,lt,'كل ما سبحت… أبعد',C.red);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];sea(x,lt,700);swimmer(x,lt,700,1150,.9,'shock',MEs);drawStick(x,{...BASE,...RIV,...walkPose(lt*8,1),x:lerp(200,420,lt/d),y:lerp(500,760,lt/d),ground:null,s:.6,face:'worried',look:1},lt);slam(x,lt,.2,'ينزل الموية… بدون ما أطلب 😳',1460,C.gold,C.ink,48);vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){sea(x,lt,600);bigFace(x,lt,{...RIV,...P.handsUp,face:'shock',look:0,sweat:true},540,700,1.8);water(x,1000,lt,.9,'#1a6fa0');slam(x,lt,.1,'وهو ما يعرف يسبح زين 😨',1400,C.red,C.paper,52);hitFlash(x,lt,.1,'255,255,255',.25,.4);vignette(x,.6)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تخليه يساعدك','تقول له ارجع',
 (x,t,y0,h)=>{const gy=y0+h-70;water(x,gy-60,t,.85,'#1a6fa0');drawStick(x,{...BASE,...MEs,...P.handsUp,x:360,y:gy-200,ground:null,s:.6,face:'worried',look:1},t);drawStick(x,{...BASE,...RIV,...P.holdOut,x:640,y:gy-200,ground:null,s:.6,face:'worried',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;water(x,gy-60,t,.85,'#1a6fa0');drawStick(x,{...BASE,...MEs,...P.point,x:360,y:gy-200,ground:null,s:.6,face:'angry',look:1},t);rich(x,[['✋ ارجع!',C.paper]],720,gy-220,50,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يحب البحر 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'whip'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.05)});

// ===== Qararak ep12: «اللي ضربني خطب أختي» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['يضربني','خطب','أختي.','يضحك.','فيه؟','وحدة','بكل','وبكى.','تخرّبها','A:','B:'];
const S=[
{t0:b[0],t1:b[1],draw(x,lt){majlisBg(x,lt);const g=x.createRadialGradient(540,1000,60,540,1000,800);g.addColorStop(0,'rgba(255,197,61,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const kid=lt<wd(0,6)-.15;const z=lerp(1.15,1,ease(prog(lt,0,.4)));x.save();cam(x,{z,x:540,y:1000});
 const j=bigFace(x,lt,{...(kid?KID:BULLY),...P.sly,aR1:70,aR2:150,face:kid?'sly':'happy',look:0},560,900,kid?2.4:3.3);scar(x,j,kid?2.4:3.3);
 if(!kid)ring(x,j.hR[0]-30,j.hR[1]-150,1,lt);x.restore();
 hitFlash(x,lt,wd(0,6)-.15,'255,255,255',.2,.7);
 slam(x,lt,0,'اللي ضربني 6 سنين…',230,C.gold,C.ink,66);slam(x,lt,wd(0,6),'خطب أختي 💍',420,C.red,C.paper,70,.03);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],tb=wd(1,3)-b[1];x.save();x.filter='grayscale(1) contrast(1.25)';const[sx,sy]=lt>tb?shake(lt,tb,.3,14):[0,0];cam(x,{z:lerp(1.02,1.12,lt/d),x:540+sx,y:1150+sy});
 darkBg(x,'#2a2a2a','#1a1a1a');x.fillStyle='#3a3a3a';x.fillRect(-600,1440,W+1200,800);staff(x,lt,1440,.6,'happy',[100,220,870,990]);
 drawStick(x,{...BASE,...KID,...P.crouch,x:420,y:1290,ground:1440,s:.9,face:'sad',look:1},lt);const bj=drawStick(x,{...BASE,...KID,...P.point,x:720,y:1230,ground:1440,s:1,face:'sly',look:-1},lt);
 const k=prog(lt,tb-.3,.5);backpack(x,lerp(700,380,k),lerp(1150,1400,k*k)-Math.sin(k*3)*120,.8,k*4);x.restore();x.restore();
 flashFx(x,lt,'◀◀ المدرسة');topLbl(x,lt,'6 سنين… كل يوم 😔',null,.05,430);if(lt>tb+.2)rich(x,[['😂😂😂',C.paper]],540,700,80,{});vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2],tq=wd(2,6)-b[2];x.save();cam(x,{z:lerp(1.0,1.25,ease(lt/d)),x:540,y:lerp(1150,1000,ease(lt/d))});majlisBg(x,lt);
 drawStick(x,{...BASE,...DAD,...P.sit,x:200,y:1230,ground:null,s:.95,face:'neutral',look:1},lt);drawStick(x,{...BASE,...COW(1),ghutra:'#eee',...P.sit,x:880,y:1230,ground:null,s:.95,face:'happy',look:-1},lt);
 const g=drawStick(x,{...BASE,...BULLY,...P.sit,x:700,y:1250,ground:null,s:.85,face:'happy',look:-1},lt);scar(x,g,.85);dallah(x,420,1380,.8);
 drawStick(x,{...BASE,...ME,...P.stand,x:540,y:1180,ground:1400,s:1.1,face:lt>tq?'shock':'worried',look:0,sweat:lt>tq},lt);x.restore();
 topLbl(x,lt,'أبوي قدام أبوه… 👀');slam(x,lt,tq,'«وش رايك فيه؟»',470,C.gold,C.ink,64);vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){const tc=wd(3,3)-b[3];darkBg(x,'#14100a','#0b0906');const[sx,sy]=lt>tc?shake(lt,tc,.4,18):[0,0];
 ring(x,540+sx,900+sy,lerp(1.6,1.9,lt/2),lt,lt>tc?clamp((lt-tc)*4):0);slam(x,lt,.05,'كلمة وحدة مني…',300,'rgba(0,0,0,.85)',C.paper,60);
 if(lt>tc){stamp(x,540,1320,prog(lt,tc,.16),'ينتهي الزواج',C.red,-.08,640);hitFlash(x,lt,tc,'255,59,48',.3,.4)}vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.save();cam(x,{z:lerp(1.05,1.2,lt/d),x:540,y:1100});bedroomNight(x,lt);
 const s=drawStick(x,{...BASE,...SIS,...P.sad,x:650,y:1250,ground:1450,s:1.1,face:'sad',look:-1},lt);hijab(x,s,1.1);
 drawStick(x,{...BASE,...ME,...P.sit,x:330,y:1300,ground:null,s:1,face:'worried',look:1},lt);x.restore();
 topLbl(x,lt,'بالليل… أختي تهمس 🤫',C.b);vignette(x,.85)}},
{t0:b[5],t1:b[6],draw(x,lt){const t1=wd(5,3)-b[5],t2=wd(5,6)-b[5];bedroomNight(x,lt);x.save();cam(x,{z:lerp(1.3,1.45,lt/3),x:560,y:1000});
 const s=drawStick(x,{...BASE,...SIS,...P.sad,head:10,x:560,y:1250,ground:null,s:1.4,face:'sad',look:0},lt);hijab(x,s,1.4);tear(x,s.head[0]-18,s.head[1]+8,lt,1.4);tear(x,s.head[0]+20,s.head[1]+8,lt+.4,1.4);x.restore();
 slam(x,lt,.05,'«أدري بكل شي…»',300,'rgba(0,0,0,.85)',C.paper,58);slam(x,lt,t1,'«اعتذر لي وبكى 😢»',480,C.b,C.ink,58,.02);
 if(lt>t2){slam(x,lt,t2,'«لا تخرّبها علي»',1260,C.red,C.paper,70,-.04);hitFlash(x,lt,t2,'255,59,48',.3,.4)}vignette(x,.8)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تقول لأبوك كل شي','تعطيه فرصة',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);drawStick(x,{...BASE,...DAD,...P.stand,x:700,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t);rich(x,[['🗣️',C.paper]],520,gy-380,56,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);const g=drawStick(x,{...BASE,...BULLY,...P.holdOut,aR1:-75,aR2:-88,x:640,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);scar(x,g,.72);holdHand(x,m.hR,g.hR);rich(x,[['🤝',C.paper]],490,gy-380,56,{})},
 7,8,9,'اكتب حرفك… ومنشن أخوك وشوف وش بيختار 👀')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.4,type:'whipL'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

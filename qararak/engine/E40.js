// ===== Qararak ep40: «المحفظة… عند اللي فصلته» (ختام الشهر) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['محفظتي…','خمسين','فصلته','كاملة…','بشرط','لوظيفتي.','ورقة…','ظلم.','أطيح.','A:','B:'];
const EMP={col:'#cfc6b6',ghutra:'#e8e2d6'};
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x);bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0},540,560,1.6);
 popIn(x,lt,.05,null,()=>{wallet(x,540,1060,2.2,1,-.08)},{cy:1060});
 popIn(x,lt,.15,null,()=>{pill(x,540,1300,560,150,40,C.gold);ltr(x,'50,000',540,1306,92,C.ink)},{cy:1300});
 slam(x,lt,.1,'ضاعت المحفظة 😱',1450,C.red,C.paper,56);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const tf=wd(1,3)-b[1];if(lt<tf){darkBg(x);bigFace(x,lt,{...EMP,...P.holdOut,face:'neutral',look:0},540,700,1.6);wallet(x,760,1080,1.4,0,.1);topLbl(x,lt,'اللي لقاها… 👀',C.b)}
 else{x.save();x.filter='grayscale(1) contrast(1.15)';bgOffice(x,lt,'#222');staff(x,lt,1400,.8,'shock');drawStick(x,{...BASE,...ME,...P.point,x:380,y:1150,ground:1400,s:1,face:'angry',look:1},lt);drawStick(x,{...BASE,...EMP,...P.sad,x:720,y:1150,ground:1400,s:1,face:'sad',look:-1},lt);x.restore();
  stamp(x,720,880,prog(lt,tf+.2,.16),'مفصول',C.red,-.15,380);flashFx(x,lt,'◀◀ قبل شهر');}vignette(x,.7)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');bigPhone(x,540,920,1,Math.sin(lt*30)*.02*(lt<.6),(x)=>{statusBar(x,'21:14');x.fillStyle='#3a2a2a';x.beginPath();x.arc(0,-260,110,0,7);x.fill();rich(x,[['😐',C.paper]],0,-250,100,{});rich(x,[['سعد (الموظف السابق)',C.paper]],0,-100,40,{});
  cMsg(x,120,'«برجّعها كاملة…»',prog(lt,wd(2,1)-b[2],.25),{w:480,fs:44,fill:'#22313f'})},-1);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x);bigFace(x,lt,{...EMP,...P.holdOut,face:'sly',look:0},540,620,1.8);wallet(x,820,1000,1.2,0,.1);
 slam(x,lt,.05,'«بشرط…»',1180,C.paper,C.ink,64);slam(x,lt,wd(3,1)-b[3],'ترجّعني لوظيفتي 💼',1340,C.gold,C.ink,60,.02);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const tz=wd(4,4)-b[4];darkBg(x,'#14161c','#1e2230');wallet(x,300,1250,1.3,1,-.2);
 paper(x,580,860,.9,.05,(x)=>{rich(x,[['📄 محضر فصل',C.ink]],0,-320,46,{});lines6(x,-220,6);rich(x,[['السبب: بدون سبب',C.red]],0,180,40,{})});
 if(lt>tz)stamp(x,580,860,prog(lt,tz,.16),'ظلم',C.red,-.18,360);topLbl(x,lt,'وبالمحفظة ورقة 📄',C.gold);vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');['مدير يفصل موظف ظلم 😡','#فضيحة_الشركة 🔥','وين حقوق الموظف؟','لازم يتحاسب'].forEach((s,i)=>{const t0=.05+i*.2;commentRow(x,520+i*170,s,(i+3)*3700,ease(prog(lt,t0,.25)),i===1)});
 slam(x,lt,wd(5,2)-b[5],'أنا اللي أطيح 😰',1430,C.red,C.paper,58);topLbl(x,lt,'لو انتشرت… 📤',C.red);vignette(x,.6)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','ترجّعه لوظيفته','تبلّغ الشرطة',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);drawStick(x,{...BASE,...EMP,...P.celebrate,x:760,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['🚓 911',C.paper]],720,gy-200,64,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يتذكر قصة المحفظة 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'whipL'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

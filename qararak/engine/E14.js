// ===== Qararak ep14: «الصراف طلّع 20,000» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ألفين','عشرين','مطفية.','رفض','ضحك','رسوم','يتصل:','بينخصم','راتب','نفس','A:','B:'];
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');const t20=wd(0,5)-b[0];
 const v=lt<t20-.2?'2,000':String(Math.round(lerp(2000,20000,clamp((lt-t20+.2)/.5)))).replace(/\B(?=(\d{3})+(?!\d))/g,',');
 atm(x,400,880,.95,lt,v,lt>t20-.2?1:0);
 bigFace(x,lt,{...ME,...P.shock,face:lt>t20?'money':'shock',look:-1,sweat:lt>t20},830,1150,2.4);
 slam(x,lt,0,'طلبت 2,000…',230,'rgba(0,0,0,.88)',C.paper,64);slam(x,lt,t20,'طلع 20,000 💸',420,C.gold,C.ink,72,.03);hitFlash(x,lt,t20,'255,197,61',.3,.35);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],tc=wd(1,1)-b[1];x.save();cam(x,{z:lerp(1.05,1.15,lt/d),x:540,y:1050});darkBg(x,'#0e1218','#1a1f28');atm(x,540,1050,.7,lt,'20,000',0);
 drawStick(x,{...BASE,...ME,...P.stand,head:Math.sin(lt*5)*18,x:540,y:1300,ground:1500,s:1.1,face:'worried',look:Math.sin(lt*5),sweat:true},lt);x.restore();
 if(lt>tc){const k=ease(prog(lt,tc,.3));x.save();x.translate(0,(1-k)*-300);cctvCam(x,800,520,1.2,lt,0);x.restore();popIn(x,lt,tc+.2,null,()=>{pill(x,800,720,330,90,45,'rgba(0,0,0,.85)',C.red,5);rich(x,[['مطفية ⛔',C.paper]],800,724,46,{})},{cy:720,cx:800})}
 topLbl(x,lt,'محد شافني؟ 👀');vignette(x,.75)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2],tr=wd(2,3)-b[2],tl=wd(2,6)-b[2];x.save();x.filter='grayscale(1) contrast(1.2)';const[sx,sy]=lt>tl?shake(lt,tl,.3,12):[0,0];cam(x,{z:lerp(1.02,1.14,lt/d),x:540+sx,y:1150+sy});bgOffice(x,lt,'#222');staff(x,lt,1440,.6,'happy',[100,980]);
 deskFront(x,700,1440,520);drawStick(x,{...BASE,...BANKER,...(lt>tl?P.celebrate:P.point),x:720,y:1100,ground:null,s:1.1,face:lt>tl?'happy':'sly',look:-1},lt);drawStick(x,{...BASE,...ME,...P.sad,x:300,y:1240,ground:1440,s:1,face:'sad',look:1},lt);
 if(lt>tr){paper(x,460,800,.45,-.2,(x)=>{rich(x,[['طلب قرض',C.ink]],0,-320,50,{});lines6(x,-200,5)});stamp(x,460,820,prog(lt,tr,.16),'مرفوض',C.red,-.2,300)}x.restore();x.restore();
 flashFx(x,lt,'◀◀ قبل شهر');if(lt>tl)rich(x,[['😂😂',C.paper]],780,520,80,{});vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){const d=b[3+1]-b[3],tf=wd(3,5)-b[3];x.save();cam(x,{z:lerp(1.05,1.15,lt/d),x:540,y:1100});carInterior(x,lt);
 drawStick(x,{...BASE,...ME,...P.sit,x:330,y:1150,ground:null,s:1.05,face:'worried',look:1},lt);drawStick(x,{...BASE,...COW(2),ghutra:'#eee',...P.sit,aR1:60,aR2:150,x:760,y:1150,ground:null,s:1.05,face:'sly',look:-1},lt);x.restore();
 topLbl(x,lt,'صاحبي 😏',C.a);slam(x,lt,tf,'«البنوك أخذت منك أكثر!»',470,C.gold,C.ink,56);
 ['رسوم تحويل -15','رسوم بطاقة -100','رسوم سحب -5'].forEach((s,i)=>{const t0=tf+.3+i*.35;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;pill(x,540,700+i*100,520,80,30,'rgba(255,59,48,.2)',C.red,4);rich(x,[[s,C.paper]],540,704+i*100,40,{});x.restore()}});vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];darkBg(x);const ring_=Math.sin(lt*30)*.03;x.save();cam(x,{z:lerp(1,1.08,lt/d),x:540,y:1000});
 bigPhone(x,540,960,1,ring_,(x)=>{statusBar(x,'21:14');x.fillStyle='#0d3b2a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[['🏦',C.paper]],0,-190,120,{});rich(x,[['البنك يتصل…',C.paper]],0,0,60,{});
  pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})},-1);x.restore();
 topLbl(x,lt,'📞 وبعدين…',C.green);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const tk=wd(5,1)-b[5],tsame=wd(5,9)-b[5];darkBg(x,'#140808','#0a0505');
 if(lt<tsame-.05){bigPhone(x,540,980,1,0,(x)=>{statusBar(x,'21:14');chatHead(x,'🏦 البنك','#2b6');cMsg(x,-220,'الناقص بينخصم',prog(lt,tk,.2),{w:520});cMsg(x,-80,'من راتب الموظف 💸',prog(lt,tk+.8,.2),{w:520,stroke:C.red});
  if(lt>wd(5,4)-b[5]){ltr(x,'-18,000',0,140,110,C.red)}},-1)}
 else{const q=lt-tsame;const[sx,sy]=shake(lt,tsame,.4,18);x.save();x.translate(sx,sy);
  x.save();x.beginPath();x.rect(0,0,540,H);x.clip();bigFace(x,lt,{...BANKER,...P.celebrate,face:'happy',look:0},300,900,2.2);x.restore();
  x.save();x.beginPath();x.rect(540,0,540,H);x.clip();x.fillStyle='rgba(255,59,48,.12)';x.fillRect(540,0,540,H);bigFace(x,lt,{...BANKER,...P.shock,face:'shock',look:0,sweat:true},780,900,2.2);x.restore();
  x.fillStyle=C.gold;x.fillRect(532,0,16,H);x.restore();hitFlash(x,lt,tsame,'255,255,255',.25,.5);slam(x,lt,tsame+.05,'نفس الموظف اللي ضحك علي 😳',380,C.gold,C.ink,52)}
 vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','ترجّع الفلوس','تسكت',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:300,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);cash(x,m.hR[0]+40,m.hR[1],1,0,'20,000');drawStick(x,{...BASE,...BANKER,...P.shock,x:740,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...walkPose(t*8,1),x:lerp(260,560,(t*.3)%1),y:gy-200,ground:gy,s:.72,face:'sly',look:1},t);cash(x,m.hR[0],m.hR[1],1,0,'20,000');rich(x,[['🤫',C.paper]],820,gy-300,70,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد يكره رسوم البنوك 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

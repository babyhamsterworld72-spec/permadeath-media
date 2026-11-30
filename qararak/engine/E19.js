// ===== Qararak ep19: «مديري القديم جاني مقابلة» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['ثمان','فصلني','الكل…','صندوق','ثلاث','سنة.','المدير…','بيدي.','غلطة','ظلم…','أعتذر','A:','B:'];
const OLD={...BOSS,col:'#cfc8bb',tie:'#666'};const ME2={...ME,tie:C.a};
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bgOffice(x,lt);const t2=wd(0,3)-b[0];deskFront(x,540,1500,760);
 const j=bigFace(x,lt,{...ME2,...P.armsCross,face:lt>t2?'shock':'sly',look:1},300,1000,2.1);drawStick(x,{...BASE,...OLD,...P.sit,x:820,y:1180,ground:null,s:1.05,face:'worried',look:-1,sweat:true},lt);
 popIn(x,lt,.05,null,()=>{pill(x,820,860,300,90,45,'rgba(0,0,0,.85)',C.red,5);rich(x,[['متقدّم 📄',C.paper]],820,864,40,{})},{cy:860,cx:820});
 slam(x,lt,0,'بعد 8 سنين…',230,'rgba(0,0,0,.88)',C.paper,62);slam(x,lt,t2,'اللي فصلني قدامي 😳',420,C.red,C.paper,62,.03);hitFlash(x,lt,t2,'255,255,255',.25,.4);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const d=b[2]-b[1],tb=wd(1,3)-b[1];x.save();x.filter='grayscale(1) contrast(1.2)';bgOffice(x,lt,'#222');staff(x,lt,1440,.6,'shock',[100,240,860,990]);
 drawStick(x,{...BASE,...OLD,...P.point,x:760,y:1100,ground:1440,s:1.05,face:'angry',look:-1},lt);const m=drawStick(x,{...BASE,...ME,...P.carry,x:lerp(400,250,lt/d),y:1160,ground:1440,s:1,face:'sad',look:-1},lt);box(x,(m.hL[0]+m.hR[0])/2,m.hR[1]+20,1.4);x.restore();
 stamp(x,540,600,prog(lt,.2,.16),'مفصول',C.red,-.15,420);flashFx(x,lt,'◀◀ قبل 8 سنين');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const t3=wd(2,3)-b[2],ty=wd(2,6)-b[2];darkBg(x,'#14110d','#0b0907');bigFace(x,lt,{...OLD,...P.sad,face:'sad',look:0,sweat:true},540,780,2.4);
 slam(x,lt,t3-.2,'«عندي 3 عيال…»',1350,C.paper,C.ink,58);if(lt>ty)popIn(x,lt,ty,null,()=>{pill(x,540,300,640,110,50,'rgba(0,0,0,.85)',C.red,5);rich(x,[['بدون راتب من سنة 😔',C.paper]],540,304,50,{})},{cy:300});vignette(x,.75)}},
{t0:b[3],t1:b[4],draw(x,lt){const tb=wd(3,3)-b[3];bgOffice(x,lt);drawStick(x,{...BASE,...ME2,...P.armsCross,x:540,y:1100,ground:1400,s:1.15,face:'sly',look:0},lt);
 popIn(x,lt,.05,null,()=>{pill(x,540,560,420,120,30,C.gold);rich(x,[['👔 المدير',C.ink]],540,566,60,{})},{cy:560});
 if(lt>tb){checkBox(x,300,1380,'مقبول',C.a,false,clamp((lt-tb)*4));checkBox(x,780,1380,'مرفوض',C.b,false,clamp((lt-tb-.2)*4))}topLbl(x,lt,'القرار بيدي ⚖️',C.gold);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){bgOffice(x,lt);deskFront(x,540,1500,760);drawStick(x,{...BASE,...ME2,...P.point,x:300,y:1150,ground:null,s:1.05,face:'neutral',look:1},lt);drawStick(x,{...BASE,...OLD,...P.sit,x:800,y:1180,ground:null,s:1.05,face:'worried',look:-1},lt);
 bubble(x,'وش أكبر غلطة سويتها؟','me',520,prog(lt,.1,.3),{fs:56});vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){const tz=wd(5,2)-b[5],ta=wd(5,5)-b[5];darkBg(x,'#14110d','#0b0907');const j=bigFace(x,lt,{...OLD,...P.sad,face:'sad',look:0},540,800,2.4);tear(x,j.head[0]-40,j.head[1]+20,lt,2);tear(x,j.head[0]+40,j.head[1]+20,lt+.5,2);
 slam(x,lt,tz-.3,'«فصلت موظف ظلم» 😔',330,C.gold,C.ink,58);if(lt>ta)slam(x,lt,ta,'وللحين أدوّره أعتذر له',1360,C.paper,C.ink,50,.02);hitFlash(x,lt,tz,'255,255,255',.25,.4);vignette(x,.75)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','توظفه','ترفضه',
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME2,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'happy',look:1},t);drawStick(x,{...BASE,...OLD,...P.holdOut,aL1:-150,x:700,y:gy-200,ground:gy,s:.72,face:'happy',look:-1},t);rich(x,[['🤝',C.paper]],515,gy-230,60,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME2,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);const m=drawStick(x,{...BASE,...OLD,...P.carry,x:lerp(720,860,(t*.3)%1),y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);box(x,(m.hL[0]+m.hR[0])/2,m.hR[1]+14,.9)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد انظلم بشغله 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whip'},{at:b[4],dur:.3,type:'whipL'},{at:b[5],dur:.3,type:'zoom'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

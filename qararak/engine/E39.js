// ===== Qararak ep39: «بكرة أبدأ… والمدير فضحك بالقروب» (🔬) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(8)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['فضحك','خمسطعش','الأحد.','بكرة','الملف…','الجوال.','خالد','شي؟','A:','B:'];
const KHA={col:'#d9d2c4',ghutra:'#fff',glasses:true};
function laptop(x,cx,cy,s,open,lt){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#2a2f3a';x.fillRect(-220,0,440,26);
 const h=lerp(20,300,open);x.fillStyle='#1b1f27';x.fillRect(-200,-h,400,h);x.fillStyle=open>.5?'#e9eef5':'#0b0d12';x.fillRect(-184,-h+16,368,h-30);
 if(open>.8){rich(x,[['📄 التقرير.docx',C.ink]],0,-h+70,30,{});x.fillStyle='#c9cfd8';for(let i=0;i<3;i++)x.fillRect(-150,-h+120+i*40,300-(i%2)*90,12);}x.restore()}
function groupChat(x,lt,tK,tSeen,tN){statusBar(x,'23:58');chatHead(x,'👥 قروب الإدارة (16)',C.gold);
 cMsg(x,-280,'خالد: تذكير، التقرير يوم الأحد 📌',1,{w:540,fs:32,fill:'rgba(255,255,255,.08)',side:1});
 cMsg(x,-80,'فهد، وش سوّيت هالأسبوع؟ ولا شي؟',prog(lt,tK,.25),{w:560,h:150,fs:38,fill:'#3a1414',stroke:C.red,side:1});
 if(lt>tSeen)rich(x,[['👁 شافها 15',C.gold]],0,40,34,{});
 if(lt>tN)cMsg(x,180,'نواف: 😂😂',prog(lt,tN,.2),{w:300,fs:38,side:-1});}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');bigPhone(x,540,900,.95,0,(x)=>groupChat(x,lt,.05,.6,1.1),-1);
 slam(x,lt,wd(0,2)-b[0],'فضحك قدام 15 موظف 😳',1440,C.red,C.paper,56);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x);paper(x,540,820,.95,-.04,(x)=>{rich(x,[['📊 التقرير الشهري',C.ink]],0,-320,48,{});lines6(x,-220,8)});
 popIn(x,lt,wd(1,3)-b[1],null,()=>{pill(x,540,1330,520,140,40,C.gold);rich(x,[['📅 آخر موعد: الأحد',C.ink]],540,1336,50,{})},{cy:1330});
 if(lt>wd(1,3)-b[1]+.2)stamp(x,540,820,prog(lt,wd(1,3)-b[1]+.2,.16),'لازم',C.red,-.15,380);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){bedroomNight(x,lt);drawStick(x,{...BASE,...ME,...P.sit,x:540,y:1080,ground:1300,s:1.05,face:'happy',look:0},lt);
 const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];days.forEach((d,i)=>{const t0=.2+i*.32;if(lt>t0){const k=ease(prog(lt,t0,.2));x.save();x.globalAlpha=k;pill(x,900-i*190,290,170,90,30,'rgba(0,0,0,.8)',C.b,4);rich(x,[[d,C.paper]],900-i*190,294,32,{});if(lt>t0+.25){x.strokeStyle=C.red;x.lineWidth=8;x.beginPath();x.moveTo(900-i*190-70,270);x.lineTo(900-i*190+70,315);x.stroke()}x.restore()}});
 bubble(x,'بكرة أبدأ 😌','me',720,prog(lt,wd(2,4)-b[2],.3),{fs:60});vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#14161c','#1e2230');const cyc=(lt%1.2)/1.2;const open=cyc<.45?ease(clamp(cyc/.15)):1-ease(clamp((cyc-.45)/.15));
 laptop(x,700,1100,1.2,open,lt);drawStick(x,{...BASE,...ME,...(open<.3?P.phone:P.think),x:300,y:1050,ground:1300,s:1,face:open<.3?'happy':'worried',look:1},lt);
 if(open<.3)popIn(x,lt,0,null,()=>{pill(x,330,760,260,90,30,'rgba(0,0,0,.85)',C.b,4);rich(x,[['📱 دقيقة بس',C.paper]],330,764,34,{})},{cy:760});
 popIn(x,lt,.05,null,()=>{pill(x,540,430,560,100,40,'rgba(0,0,0,.85)',C.a,5);rich(x,[['🔁 كل يوم نفس الشي',C.paper]],540,434,44,{})},{cy:430});vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){const tK=wd(4,5)-b[4];darkBg(x,'#0e1218','#1a1f28');x.save();const [sx,sy]=shake(lt,tK,.4,16);x.translate(sx,sy);bigPhone(x,540,900,.95,0,(x)=>groupChat(x,lt,tK,tK+1.3,tK+2.2),-1);x.restore();
 popIn(x,lt,.05,null,()=>{pill(x,540,230,480,100,40,'rgba(0,0,0,.85)',C.gold,5);rich(x,[['🌙 الخميس، 11:58 بالليل',C.paper]],540,234,40,{})},{cy:230});vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){voteOutro(x,lt,b[5],'وش بتسوي؟','ترد وتبرّر','تسكت وتسلّمه',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['💬✍️',C.paper]],720,gy-200,70,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.sit,x:330,y:gy-150,ground:gy,s:.72,face:'zip',look:1},t);laptop(x,700,gy-40,.5,1,t)},
 6,7,null,'')}},
{t0:b[6],t1:b[7],draw(x,lt){revealScene(x,lt,b[6],8,9,10,11,'ما تقبل أحد يرسم صورتك قدام الناس','ترد بالشغل… مو بالكلام','التأجيل مو كسل… هو هروب من شعور مزعج (Pychyl وSirois 2013)','أرسلها لزميلك اللي يقول: بكرة أبدأ 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.5,type:'circle',col:C.a},{at:b[6],dur:.4,type:'flash'}];
boot(S,T,(x,t)=>{if(t<b[5]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

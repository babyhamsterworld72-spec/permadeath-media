// ===== Qararak ep32: «الأستاذ سرّب الأسئلة» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['يكرهني…','النهائي','بالغلط.','رسّبني','بكرة.','مية','يطيح.','ينعاد','أنا.','A:','B:'];
function pdfMsg(x,k){if(k<=0)return;x.save();x.globalAlpha=clamp(k*3);pill(x,40,-40,460,240,24,'#22313f');x.fillStyle='#e74c3c';x.fillRect(-160,-120,100,130);rich(x,[['PDF',C.paper]],-110,-56,34,{});rich(x,[['أسئلة_النهائي.pdf',C.paper]],100,-80,32,{weight:800});rich(x,[['الأستاذ 👨‍🏫',C.gold]],100,-20,30,{weight:700});x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x);const tf=wd(0,4)-b[0];bigPhone(x,330,1050,.62,-.06,(x)=>{statusBar(x,'23:12');chatHead(x,'قروب الشعبة 📚','#2b6');pdfMsg(x,prog(lt,tf,.25))},-1);
 bigFace(x,lt,{...ME,...P.shock,face:lt>tf?'shock':'neutral',look:-1},790,1150,2.1);slam(x,lt,0,'الأستاذ اللي يكرهني…',230,'rgba(0,0,0,.88)',C.paper,58);slam(x,lt,tf,'أرسل أسئلة النهائي بالقروب 📲',420,C.gold,C.ink,50,.03);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.2)';darkBg(x,'#262626','#141414');paper(x,540,960,1,-.04,(x)=>{rich(x,[['النتيجة',C.ink]],0,-320,52,{});lines6(x,-200,4);ltr(x,'49 / 100',0,150,110,'#333')});x.restore();stamp(x,540,1100,prog(lt,.3,.16),'راسب',C.red,-.15,420);flashFx(x,lt,'◀◀ الترم اللي فات');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){bedroomNight(x,lt);drawStick(x,{...BASE,...ME,...P.phone,x:540,y:1200,ground:1450,s:1.05,face:'worried',look:0},lt);popIn(x,lt,.1,null,()=>{pill(x,540,560,520,140,40,'rgba(0,0,0,.88)',C.red,5);rich(x,[['الاختبار بكرة ⏰',C.paper]],540,566,56,{})},{cy:560});vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');paper(x,540,900,.9,.03,(x)=>{rich(x,[['الاختبار النهائي',C.ink]],0,-320,48,{});lines6(x,-220,5)});popIn(x,lt,wd(3,2)-b[3],null,()=>{pill(x,540,1400,520,170,40,C.green);ltr(x,'100 / 100',540,1406,96,C.paper)},{cy:1400});vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const tf=wd(4,3)-b[4];bgOffice(x,lt);drawStick(x,{...BASE,...TEACH,...(lt>tf?P.facepalm:P.stand),x:540,y:1100,ground:1400,s:1.1,face:lt>tf?'shock':'neutral',look:0},lt);if(lt>tf)stamp(x,540,640,prog(lt,tf,.16),'تحقيق',C.red,-.15,380);topLbl(x,lt,'ولو بلّغت…',C.b);vignette(x,.6)}},
{t0:b[5],t1:b[6],draw(x,lt){const tk=wd(5,6)-b[5];darkBg(x,'#140c08','#0a0605');staff(x,lt,1450,.7,'angry',[100,260,820,980]);drawStick(x,{...BASE,...ME,...P.sad,x:540,y:1180,ground:1450,s:.95,face:'worried',look:0,sweat:true},lt);
 slam(x,lt,.05,'الاختبار ينعاد للكل 📝',330,C.red,C.paper,58);if(lt>tk){slam(x,lt,tk,'والكل بيعرف إنه أنت 👀',520,C.paper,C.ink,52,.03);rich(x,[['😡😡😡',C.paper]],540,760,70,{})}vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تذاكر منها','تبلّغ المدير',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:330,y:gy-200,ground:gy,s:.72,face:'sly',look:1},t);ltr(x,'100/100',720,gy-200,56,C.green)},
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);drawStick(x,{...BASE,...TEACH,...P.shock,x:740,y:gy-200,ground:gy,s:.72,face:'shock',look:-1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد معك بالشعبة 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'whip'},{at:b[5],dur:.3,type:'whipL'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

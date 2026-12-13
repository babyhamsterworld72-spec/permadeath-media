// ===== Qararak ep35: «صديقي صار غني وأنكر ديني» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['خمسين','وحلف','مليون','تسجيل','برجّعها.','ينفضح','يتصل:','ميتين','أضعاف','A:','B:'];
const FR={col:'#e9e4da',ghutra:'#fff',glasses:true};
function wave(x,cx,cy,w,lt,col){x.strokeStyle=col;x.lineWidth=8;x.beginPath();for(let i=0;i<40;i++){const h=20+60*Math.abs(Math.sin(i*.7+lt*8));x.moveTo(cx-w/2+i*w/40,cy-h/2);x.lineTo(cx-w/2+i*w/40,cy+h/2)}x.stroke()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){darkBg(x);const th=wd(0,3)-b[0];bigFace(x,lt,{...FR,...(lt>th?P.handsUp:P.holdOut),face:lt>th?'sly':'happy',look:0},540,720,2);
 popIn(x,lt,.05,null,()=>{pill(x,540,1180,540,150,40,C.gold);ltr(x,'50,000',540,1186,92,C.ink)},{cy:1180});if(lt>th){stamp(x,540,1180,prog(lt,th,.16),'أنكر',C.red,-.15,420)}
 popIn(x,lt,.2,null,()=>{pill(x,540,1390,420,110,40,'rgba(0,0,0,.88)',C.red,5);rich(x,[['🎙️ وعندي صوته',C.paper]],540,1394,46,{})},{cy:1390});slam(x,lt,0,'«والله ما أخذت شي» 🤞',230,C.red,C.paper,54);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x,'#1a1030','#0e0a1a');bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'20:00');x.fillStyle='#3a2a5a';x.beginPath();x.arc(0,-250,110,0,7);x.fill();drawStick(x,{...BASE,...FR,...P.celebrate,x:0,y:-170,ground:null,s:.4,face:'happy',look:0,shadow:false},lt);ltr(x,'1M',0,-40,110,C.paper);rich(x,[['متابع ✨',C.paper]],0,60,48,{})},-1);topLbl(x,lt,'صار مشهور 🤩',C.b);vignette(x,.6)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x);bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'20:01');rich(x,[['🎙️ تسجيل_قديم.m4a',C.paper]],0,-380,44,{});wave(x,0,-150,480,lt,C.gold);rich(x,[['«أبشر… برجّعها»',C.paper]],0,80,52,{});x.fillStyle=C.gold;x.beginPath();x.arc(0,320,70,0,7);x.fill();rich(x,[['▶',C.ink]],6,324,60,{})},-1);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');['كذّاب 😡','أنكر دين صاحبه؟!','#فضيحة 🔥','بلوك 🚫'].forEach((s,i)=>{const t0=.05+i*.22;if(lt>t0){const k=ease(prog(lt,t0,.25));x.save();x.globalAlpha=k;x.translate((1-k)*(i%2?300:-300),0);commentRow(x,560+i*190,s,(i+2)*4100,1,i===2);x.restore()}});topLbl(x,lt,'لو نشرته… 📤',C.red);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){darkBg(x);x.save();cam(x,{z:1.04,x:540,y:1000});bigPhone(x,540,960,1,Math.sin(lt*30)*.03,(x)=>{statusBar(x,'20:05');x.fillStyle='#3a2a5a';x.beginPath();x.arc(0,-200,120,0,7);x.fill();rich(x,[['😎',C.paper]],0,-190,110,{});rich(x,[['هو اللي يتصل…',C.paper]],0,0,56,{});pill(x,-150,330,180,180,90,C.red);pill(x,150,330,180,180,90,C.green);rich(x,[['📞',C.paper]],150,336,80,{});rich(x,[['✖',C.paper]],-150,336,70,{})},-1);x.restore();vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const t4=wd(5,4)-b[5];darkBg(x,'#0e1218','#1a1f28');bigFace(x,lt,{...FR,...P.holdOut,face:'sly',look:0},540,640,1.8);
 popIn(x,lt,.05,null,()=>{pill(x,540,1120,620,160,40,C.gold);ltr(x,'200,000',540,1126,100,C.ink)},{cy:1120});slam(x,lt,.3,'«وتمسح التسجيل» 🗑️',1320,C.paper,C.ink,52);if(lt>t4)slam(x,lt,t4,'4× حقك 😳',1470,C.red,C.paper,58,.02);vignette(x,.6)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تنشر التسجيل','تاخذ 200 ألف',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);rich(x,[['📤🔥',C.paper]],720,gy-200,70,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'money',look:1},t);cash(x,m.hR[0]+60,m.hR[1],1,0,'200,000');drawStick(x,{...BASE,...FR,...P.celebrate,x:780,y:gy-200,ground:gy,s:.72,face:'sly',look:-1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد سلّف وما رجع له 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

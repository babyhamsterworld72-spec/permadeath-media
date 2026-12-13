// ===== Qararak ep28: «اعتذار بعد 12 سنة» (🔬) =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(8)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['طيّحك','ثلاث','اثنعش','وطحت','طيحة…','تركي…','أعتذر.','A:','B:'];
const TUR={col:'#d6cfc2',ghutra:'#e8e2d6'};
function classRoom(x,t){darkBg(x,'#2a2a2a','#151515');x.fillStyle='#1f3a2a';x.fillRect(140,320,800,380);x.strokeStyle='#8a6a3a';x.lineWidth=14;x.strokeRect(140,320,800,380);x.fillStyle='#3a2f22';x.fillRect(-100,1400,1300,700)}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){bedroomNight(x,lt);const tn=wd(0,1)-b[0];bigFace(x,lt,{...TUR,...P.sly,face:'sly',look:0},540,470,1.5);
 bigPhone(x,540,1300,.5,0,(x)=>{statusBar(x,'03:07');pill(x,0,-100,520,200,30,'rgba(255,255,255,.1)');rich(x,[['🔔 تركي',C.paper]],0,-150,44,{});rich(x,[['تذكرني؟ 👀',C.paper]],0,-70,56,{})},-1);
 popIn(x,lt,.05,null,()=>{pill(x,540,250,360,120,40,'rgba(0,0,0,.9)',C.red,6);ltr(x,'03:07',540,256,80,C.red)},{cy:250});vignette(x,.85)}},
{t0:b[1],t1:b[2],draw(x,lt){bedroomNight(x,lt);drawStick(x,{...BASE,...ME,...P.sit,x:540,y:1150,ground:null,s:1.05,face:'worried',look:0},lt);x.fillStyle='#2a3a5a';x.fillRect(250,1300,580,80);
 popIn(x,lt,.05,null,()=>{pill(x,540,560,480,170,40,'rgba(0,0,0,.9)',C.red,6);ltr(x,'03:07 AM',540,566,96,C.red)},{cy:560});vignette(x,.85)}},
{t0:b[2],t1:b[3],draw(x,lt){const tf=wd(2,4)-b[2];x.save();x.filter='grayscale(1) contrast(1.2)';classRoom(x,lt);staff(x,lt,1440,.55,lt>tf?'happy':'neutral',[90,230,860,990]);drawStick(x,{...BASE,...TUR,...(lt>tf?P.celebrate:P.holdOut),x:640,y:1150,ground:1400,s:.9,face:'sly',look:-1},lt);
 const k=clamp((lt-tf)*3);drawStick(x,{...BASE,...ME,...(lt>tf?P.shock:P.sit),rot:lt>tf?-1.2*k:0,x:400,y:lerp(1150,1300,k),ground:null,s:.9,face:lt>tf?'shock':'neutral',look:1},lt);x.restore();
 flashFx(x,lt,'◀◀ قبل 12 سنة');if(lt>tf)rich(x,[['😂😂😂',C.paper]],540,600,80,{});vignette(x,.8)}},
{t0:b[3],t1:b[4],draw(x,lt){x.save();x.filter='grayscale(1) contrast(1.2)';classRoom(x,lt);x.restore();rich(x,[['«أبو طيحة» 😂',C.paper]],540,510,88,{});drawStick(x,{...BASE,...ME,...P.sad,x:540,y:1150,ground:1400,s:1,face:'sad',look:0},lt);
 for(let i=0;i<5;i++){const k=(lt*.7+i/5)%1;x.save();x.globalAlpha=1-k;rich(x,[['😂',C.paper]],140+i*200,1300-k*500,60,{});x.restore()}flashFx(x,lt,'◀◀ لين تخرجت');vignette(x,.8)}},
{t0:b[4],t1:b[5],draw(x,lt){const ta=wd(4,6)-b[4];darkBg(x,'#05070c','#0e1320');bigPhone(x,540,960,1,0,(x)=>{statusBar(x,'03:08');chatHead(x,'تركي','#556');cMsg(x,-200,'أنا تركي… 👋',prog(lt,.05,.2),{w:420,side:-1});cMsg(x,-50,'أدري إني تأخرت…',prog(lt,ta-.6,.2),{w:500,side:-1});cMsg(x,100,'بس أبي أعتذر 🙏',prog(lt,ta,.2),{w:500,side:-1,stroke:C.gold})},-1);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){voteOutro(x,lt,b[5],'وش بتسوي؟','ترد وتسمع','تحظره وتنام',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'neutral',look:1},t);rich(x,[['💬',C.paper]],720,gy-220,80,{})},
 (x,t,y0,h)=>{const gy=y0+h-70;x.fillStyle='#2a3a5a';x.fillRect(200,gy-80,500,60);drawStick(x,{...BASE,...ME,...P.sit,x:400,y:gy-170,ground:null,s:.62,face:'closed',look:1},t);rich(x,[['🚫 حظر',C.red]],820,gy-200,48,{})},
 6,7,null,'')}},
{t0:b[6],t1:b[7],draw(x,lt){revealScene(x,lt,b[6],8,9,10,11,'قوي كفاية تسمع اللي جرحك','قفلت الباب… وهذا حقك','الذكريات المحرجة تكبر بالليل… لأن الجزء المنطقي بالمخ يهدأ','أرسلها لواحد كان معك بالفصل 🔁')}}];
const T=[{at:b[1],dur:.3,type:'zoom'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whip'},{at:b[4],dur:.3,type:'flash'},{at:b[5],dur:.5,type:'circle',col:C.a},{at:b[6],dur:.4,type:'flash'}];
boot(S,T,(x,t)=>{if(t<b[5]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.07)});

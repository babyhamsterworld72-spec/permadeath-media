// ===== Qararak ep16: «وش تسوي لو السيل حبس جارك» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['السيل','علق','اشتكى','خمسين','ستين','حبل','أبداً.','الصغير','ويبكي.','A:','B:'];
const NB={col:'#ddd6c8',ghutra:'#efeae0',glasses:true};
function timer(x,cx,cy,sec,k,sc=1){x.save();x.translate(cx,cy);x.scale(sc,sc);x.globalAlpha=clamp(k*3);pill(x,0,0,300,150,30,'rgba(0,0,0,.85)',C.red,7);ltr(x,'⏱ '+Math.max(0,Math.ceil(sec)),0,6,86,C.red);x.restore()}
function winFace(x,lt,cx,cy,s,p,lvl){x.save();x.fillStyle='#22303d';x.beginPath();x.roundRect(cx-260*s,cy-200*s,520*s,400*s,40*s);x.fill();x.beginPath();x.roundRect(cx-260*s,cy-200*s,520*s,400*s,40*s);x.clip();
 drawStick(x,{...BASE,...p,x:cx,y:cy+260*s,ground:null,s:s*1.5},lt);water(x,lvl,lt,.85);x.fillStyle='rgba(180,220,255,.12)';x.fillRect(cx-260*s,cy-200*s,520*s,400*s);rain(x,lt,.25,30);x.restore();
 x.strokeStyle='#8a1f1a';x.lineWidth=24*s;x.beginPath();x.roundRect(cx-260*s,cy-200*s,520*s,400*s,40*s);x.stroke()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){storm(x,lt,[.3]);rain(x,lt,.3,80);x.fillStyle='#b9312b';x.fillRect(-100,700,1280,900);
 winFace(x,lt,540,1000,1.5,{...NB,...P.handsUp,face:'shock',look:0,sweat:true},lerp(1250,1120,lt/3));timer(x,830,620,60,1,1);
 slam(x,lt,0,'السيل جاي… 🌊',230,C.b,C.ink,66);slam(x,lt,wd(0,6)-b[0],'وجاري عالق ورايي 😳',420,C.red,C.paper,58,.03);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){const tc=wd(1,4)-b[1],tm=wd(1,6)-b[1];x.save();x.filter='grayscale(1) contrast(1.2)';darkBg(x,'#2a2a2a','#151515');
 paper(x,540,1000,1,-.05,(x)=>{x.fillStyle='#1d4f3a';x.fillRect(-300,-400,600,110);rich(x,[['صك حكم',C.paper]],0,-345,56,{});rich(x,[['المدّعي: جارك',C.ink]],0,-220,44,{weight:800});rich(x,[['المدّعى عليه: أنت',C.ink]],0,-150,44,{weight:800});lines6(x,-80,4)});
 x.restore();if(lt>tc)stamp(x,540,1150,prog(lt,tc,.16),'محكوم عليك',C.red,-.15,520);if(lt>tm)popIn(x,lt,tm,null,()=>{pill(x,540,1450,520,160,40,C.red);ltr(x,'-50,000',540,1456,96,C.paper)},{cy:1450});
 flashFx(x,lt,'◀◀ قبل سنة');vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const d=b[3]-b[2],t60=wd(2,2)-b[2];storm(x,lt,[]);rain(x,lt,.3,80);const lvl=lerp(1250,1000,ease(lt/d));car(x,540,1180,.95,-.1,lt);water(x,lvl,lt);
 timer(x,540,560,60-Math.max(0,lt-t60)*5,prog(lt,t60,.2),1.4);if(lt>t60&&(lt*2)%1<.5){x.fillStyle='rgba(255,59,48,.08)';x.fillRect(0,0,W,H)}topLbl(x,lt,'الموية ترتفع 🌊',C.b);vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){const tq=wd(3,4)-b[3];darkBg(x,'#0b1018','#141b26');rain(x,lt,.2,40);
 x.save();x.beginPath();x.rect(0,0,540,H);x.clip();const m=drawStick(x,{...BASE,...ME,...P.holdOut,x:300,y:1150,ground:1350,s:1.2,face:'worried',look:1},lt);x.strokeStyle='#e7c06a';x.lineWidth=16;x.beginPath();x.moveTo(m.hR[0],m.hR[1]);x.bezierCurveTo(500,1200,420,1500,560,1600);x.stroke();rich(x,[['🪢 حبل',C.paper]],270,650,56,{});x.restore();
 x.save();x.beginPath();x.rect(540,0,540,H);x.clip();bigPhone(x,810,1000,.7,0,(x)=>{statusBar(x);chatHead(x,'🚒 الدفاع المدني','#c33');cMsg(x,-150,'وين موقعك؟',1,{w:400,side:-1});cMsg(x,60,'لا ترجع أبداً ⛔',prog(lt,tq,.2),{w:500,stroke:C.red,fs:46,h:140})},-1);x.restore();
 x.fillStyle=C.gold;x.fillRect(532,0,16,H);topLbl(x,lt,'الحبل… ولا الأوامر؟',C.gold);vignette(x,.6)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.save();cam(x,{z:lerp(1,1.35,ease(lt/d)),x:540,y:1000});storm(x,lt,[]);rain(x,lt,.25,60);x.fillStyle='#b9312b';x.fillRect(-100,700,1280,900);
 x.fillStyle='#22303d';x.beginPath();x.roundRect(280,800,520,400,40);x.fill();water(x,lerp(1150,1100,lt/d),lt,.85);x.restore();topLbl(x,lt,'وفجأة… بالشباك 👀');vignette(x,.85)}},
{t0:b[5],t1:b[6],draw(x,lt){const tk=wd(5,4)-b[5];storm(x,lt,[tk+.05]);x.fillStyle='#b9312b';x.fillRect(-100,700,1280,900);
 winFace(x,lt,540,1000,1.5,{...KID,...P.handsUp,aR1:150+Math.sin(lt*10)*20,face:'sad',look:0},1180);const kj={head:[540,1000+260*1.5-196*1.5*1.5]};
 tear(x,520,820,lt,1.6);tear(x,580,820,lt+.4,1.6);slam(x,lt,.05,'ولده الصغير… 👋😢',300,C.b,C.ink,60);hitFlash(x,lt,tk,'200,220,255',.3,.4);vignette(x,.7)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','ترجع تسحبه','تبلّغ وتبقى',
 (x,t,y0,h)=>{const gy=y0+h-70;water(x,gy-20,t,.8);const m=drawStick(x,{...BASE,...ME,...P.carry,x:280,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t);x.strokeStyle='#e7c06a';x.lineWidth=10;x.beginPath();x.moveTo(m.hR[0],m.hR[1]);x.lineTo(760,gy-120);x.stroke();x.fillStyle='#b9312b';x.fillRect(700,gy-170,240,110)},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...ME,...P.phone,x:300,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);rich(x,[['🚒📞',C.paper]],700,gy-220,80,{})},
 7,8,9,'اكتب حرفك… وأرسلها لأحد عنده جار مثله 🔁')}}];
const T=[{at:b[1],dur:.3,type:'whip'},{at:b[2],dur:.3,type:'flash'},{at:b[3],dur:.3,type:'whipL'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

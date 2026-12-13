// ===== Qararak ep27: «الحارس وعلبة الحليب» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['عشر','حليب','الحارس…','بالكاميرا.','اثنعش','امسكه…','المفصول.','وعرفته.','زميلي…','ظلم','A:','B:'];
const MGR={...BOSS,col:'#e4ddd0'};const GRD={...ME,col:'#9fb3c8',checker:null,ghutra:null,tie:'#1d3f7a'};
function shelves(x,t){darkBg(x,'#e8ecef','#cfd6dc');for(let r=0;r<4;r++){x.fillStyle='#b8c0c8';x.fillRect(0,420+r*260,W,16);for(let i=0;i<9;i++){x.fillStyle=['#e7553b','#3ba7e7','#f0c33b','#59c26a'][(i+r)%4];x.fillRect(30+i*118,330+r*260,90,90)}}x.fillStyle='#9aa4ae';x.fillRect(0,1450,W,600)}
function milk(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#fff';x.fillRect(-40,-60,80,120);x.fillStyle='#3b7be7';x.fillRect(-40,-10,80,40);x.beginPath();x.moveTo(-40,-60);x.lineTo(0,-90);x.lineTo(40,-60);x.fill();x.restore()}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){shelves(x,lt);const th=wd(0,4)-b[0];const k=drawStick(x,{...BASE,...KID,...P.sad,x:640,y:1250,ground:1450,s:.75,face:'worried',look:-1,sweat:true},lt);if(lt<th+.3)milk(x,k.hR[0],k.hR[1]-lerp(0,-60,clamp((lt-th)*3)),1);
 cctvCam(x,900,300,1.1,lt,1);bigFace(x,lt,{...GRD,...P.shock,face:'shock',look:1},260,1050,2);
 slam(x,lt,0,'ولد عمره 10 سنين…',230,'rgba(0,0,0,.88)',C.paper,58);slam(x,lt,th,'خبّى حليب بثوبه 🥛',420,C.b,C.ink,62,.03);vignette(x,.5)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x,'#0b1a10','#06100a');monitorFx(x,lt);x.save();x.globalAlpha=.85;shelves(x,lt);x.restore();drawStick(x,{...BASE,...GRD,...P.stand,x:400,y:1150,ground:1400,s:.9,face:'worried',look:1},lt);drawStick(x,{...BASE,...KID,...P.sad,x:640,y:1250,ground:1400,s:.6,face:'worried',look:-1},lt);
 x.fillStyle='rgba(60,255,120,.12)';x.fillRect(0,0,W,H);rich(x,[['● CAM 03',C.red]],200,300,40,{});topLbl(x,lt,'👁️ المدير يراقب',C.red,.05,430);vignette(x,.7)}},
{t0:b[2],t1:b[3],draw(x,lt){darkBg(x,'#0e1218','#1a1f28');milk(x,540,860,3.2);popIn(x,lt,.1,null,()=>{pill(x,540,1330,420,150,40,C.gold);ltr(x,'12 SAR',540,1336,84,C.ink)},{cy:1330});topLbl(x,lt,'سعرها 🏷️',C.gold);vignette(x,.6)}},
{t0:b[3],t1:b[4],draw(x,lt){const tf=wd(3,4)-b[3];darkBg(x,'#140808','#0a0505');bigPhone(x,540,960,1,Math.sin(lt*30)*.015,(x)=>{statusBar(x,'17:05');chatHead(x,'المدير 👔','#a33');cMsg(x,-180,'امسكه… 👮',prog(lt,.05,.2),{w:420,side:-1,fs:48,h:130});cMsg(x,20,'ولا أنت المفصول ⛔',prog(lt,tf,.2),{w:520,side:-1,stroke:C.red,fs:44,h:130})},-1);vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){const d=b[5]-b[4];x.save();cam(x,{z:lerp(1,1.4,ease(lt/d)),x:620,y:900});shelves(x,lt);drawStick(x,{...BASE,...KID,...P.sad,x:640,y:1250,ground:1450,s:.9,face:'sad',look:-1},lt);drawStick(x,{...BASE,...GRD,...P.crouch,x:400,y:1250,ground:1450,s:1,face:'shock',look:1},lt);x.restore();topLbl(x,lt,'…وعرفته 😳',C.gold);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){const tz=wd(5,5)-b[5];x.save();x.filter='grayscale(1) contrast(1.2)';bgOffice(x,lt,'#222');drawStick(x,{...BASE,...MGR,...P.point,x:760,y:1100,ground:1440,s:1.05,face:'angry',look:-1},lt);const m=drawStick(x,{...BASE,...GRD,...P.carry,x:330,y:1160,ground:1440,s:1,face:'sad',look:-1},lt);box(x,(m.hL[0]+m.hR[0])/2,m.hR[1]+20,1.3);x.restore();
 slam(x,lt,.05,'ولد زميلي 💔',560,C.b,C.ink,60);if(lt>tz)stamp(x,540,820,prog(lt,tz,.16),'فصله ظلم',C.red,-.15,420);flashFx(x,lt,'◀◀ قبل شهر');vignette(x,.8)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تمسكه وتبلّغ','تدفع من جيبك',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...GRD,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);drawStick(x,{...BASE,...KID,...P.sad,x:700,y:gy-140,ground:gy,s:.5,face:'sad',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;const m=drawStick(x,{...BASE,...GRD,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'happy',look:1},t);ltr(x,'12 ريال',600,gy-230,40,C.gold);drawStick(x,{...BASE,...KID,...P.celebrate,x:780,y:gy-140,ground:gy,s:.5,face:'happy',look:-1},t);milk(x,830,gy-180,.4)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد قلبه طيب 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'zoom'},{at:b[3],dur:.3,type:'whip'},{at:b[4],dur:.3,type:'zoom'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

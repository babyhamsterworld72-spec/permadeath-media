// ===== Qararak ep30: «وش تسوي لو العمارة تحترق» =====
const END=TIMING.duration;const b=[0,Ls(1)-.05,Ls(2)-.05,Ls(3)-.05,Ls(4)-.05,Ls(5)-.05,Ls(6)-.05,END+0.01];
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['حريق','التاسع.','الدخان','مشاكل','يدق','عجوز…','بالسماعات:','الخامس…','بشقته.','A:','B:'];
const NB={col:'#d8d0c2',ghutra:'#ece6da'};const OLDW={col:'#e6dcef'};
function smoke(x,t,al=.6){for(let i=0;i<14;i++){const k=(t*.15+i/14)%1;x.save();x.globalAlpha=al*(1-k);x.fillStyle='#555';x.beginPath();x.arc(100+(i*137)%900,1800-k*1800,140+k*160,0,7);x.fill();x.restore()}}
function fire(x,cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);for(let i=0;i<5;i++){const h=120+40*Math.sin(t*9+i);x.fillStyle=['#ff3b30','#ff7a1f','#ffc53d','#ff5a1f','#ff3b30'][i];x.beginPath();x.moveTo(-100+i*45,0);x.quadraticCurveTo(-80+i*45,-h,-60+i*45+20,0);x.fill()}x.restore()}
function tower(x,t){darkBg(x,'#140a06','#2a1206');x.fillStyle='#1d1a18';x.fillRect(300,200,480,1500);for(let f=0;f<12;f++)for(let w=0;w<3;w++){x.fillStyle=f===3&&w===1?'#ff7a1f':'rgba(255,200,120,.25)';x.fillRect(340+w*150,260+f*120,100,70)}fire(x,540,620,1,t)}
const S=[
{t0:b[0],t1:b[1],draw(x,lt){tower(x,lt);smoke(x,lt,.5);bigFace(x,lt,{...ME,...P.shock,face:'shock',look:0,sweat:true},540,1150,2.1);popIn(x,lt,.05,null,()=>{pill(x,840,500,260,120,30,'rgba(0,0,0,.9)',C.red,6);ltr(x,'9F',840,506,80,C.red)},{cy:500,cx:840});
 slam(x,lt,0,'حريق بالعمارة 🔥',230,C.red,C.paper,62);vignette(x,.6)}},
{t0:b[1],t1:b[2],draw(x,lt){darkBg(x,'#2a2a2a','#111');x.strokeStyle='#666';x.lineWidth=16;for(let i=0;i<8;i++){x.beginPath();x.moveTo(100+i*110,1500-i*120);x.lineTo(210+i*110,1500-i*120);x.lineTo(210+i*110,1380-i*120);x.stroke()}smoke(x,lt,.85);topLbl(x,lt,'الدرج كله دخان 🌫️',C.red);vignette(x,.8)}},
{t0:b[2],t1:b[3],draw(x,lt){const tk=wd(2,6)-b[2];darkBg(x,'#1a1410','#0e0b08');const kn=[tk,tk+.3,tk+.6];const k0=kn.find(t=>lt>t&&lt-t<.25);const[sx,sy]=k0!=null?shake(lt,k0,.25,26):[0,0];x.save();x.translate(sx,sy);door(x,540,1500,0,lt);x.restore();smoke(x,lt,.3);
 drawStick(x,{...BASE,...ME,...P.armsCross,x:200,y:1300,ground:1500,s:.9,face:'angry',look:1},lt);topLbl(x,lt,'الجار اللي يسوي مشاكل 😤',C.a);kn.forEach(t0=>{const d=lt-t0;if(d>0&&d<.35){x.save();x.globalAlpha=1-d/.35;rich(x,[['دق!',C.paper]],540,900-d*200,90,{stroke:12});x.restore()}});vignette(x,.7)}},
{t0:b[3],t1:b[4],draw(x,lt){darkBg(x,'#1a1410','#0e0b08');smoke(x,lt,.35);const j=bigFace(x,lt,{...NB,...P.sad,face:'worried',look:0,sweat:true},380,800,1.9);const o=drawStick(x,{...BASE,...OLDW,...P.sad,x:800,y:1150,ground:1400,s:.9,face:'sad',look:-1},lt);hijab(x,o,.9,'#555');
 slam(x,lt,.1,'«أمي عجوز… ما تقدر تنزل» 🥺',1300,C.paper,C.ink,48);vignette(x,.7)}},
{t0:b[4],t1:b[5],draw(x,lt){tower(x,lt);smoke(x,lt,.4);x.save();x.translate(800,1200);x.fillStyle='#c33';x.fillRect(-160,-60,320,120);x.restore();rich(x,[['🚒📢',C.paper]],800,1050,90,{});topLbl(x,lt,'الدفاع المدني بالسماعات',C.red);vignette(x,.7)}},
{t0:b[5],t1:b[6],draw(x,lt){darkBg(x,'#140808','#0a0505');smoke(x,lt,.3);popIn(x,lt,.05,null,()=>{pill(x,540,760,920,300,40,'rgba(0,0,0,.9)',C.red,8);rich(x,[['📢 اللي فوق الدور الخامس',C.paper]],540,700,52,{});rich(x,[['يبقى بشقته ⛔',C.red]],540,800,64,{})},{cy:760});
 drawStick(x,{...BASE,...ME,...P.shock,x:540,y:1250,ground:1450,s:1,face:'shock',look:0,sweat:true},lt);hitFlash(x,lt,.05,'255,255,255',.25,.4);vignette(x,.8)}},
{t0:b[6],t1:b[7],draw(x,lt){voteOutro(x,lt,b[6],'وش بتسوي؟','تساعده ينزّلها','تبقى وتسد الباب',
 (x,t,y0,h)=>{const gy=y0+h-70;drawStick(x,{...BASE,...ME,...P.carry,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t);const o=drawStick(x,{...BASE,...OLDW,...P.sad,x:520,y:gy-170,ground:gy,s:.6,face:'sad',look:-1},t);hijab(x,o,.6,'#555');drawStick(x,{...BASE,...NB,...P.carry,x:720,y:gy-200,ground:gy,s:.72,face:'worried',look:-1},t)},
 (x,t,y0,h)=>{const gy=y0+h-70;x.save();x.translate(640,gy);x.scale(.5,.5);door(x,0,0,0,t);x.restore();x.fillStyle='#8fc6e8';x.fillRect(520,gy-30,240,30);drawStick(x,{...BASE,...ME,...P.crouch,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t)},
 7,8,9,'اكتب حرفك… وأرسلها لأحد ساكن بعمارة 🔁')}}];
const T=[{at:b[1],dur:.3,type:'flash'},{at:b[2],dur:.3,type:'whip'},{at:b[3],dur:.3,type:'zoom'},{at:b[4],dur:.3,type:'whipL'},{at:b[5],dur:.3,type:'flash'},{at:b[6],dur:.5,type:'circle',col:C.a}];
boot(S,T,(x,t)=>{if(t<b[6]){if(t>b[1])hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});

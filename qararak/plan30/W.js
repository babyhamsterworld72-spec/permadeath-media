// ===== «أسلوب المحفظة» scene library: data-driven scenes on top of engine.js =====
const GY=1500;
// ---------- cast ----------
const WHO={
 me:{ghutra:'#F7F4EE',checker:'#d23b3b'},
 boss:{tie:C.red,glasses:true,col:'#ECE6DC'},
 dad:{ghutra:'#FFFFFF',beard:'#c9c9c9',col:'#EFE6D2'},
 mom:{abaya:'#4a3a78',hj:'#5d4a94',col:'#F4E9DC'},
 wife:{abaya:'#7a3350',hj:'#96426a',col:'#F4E9DC'},
 bride:{abaya:'#e9e4f0',hj:'#ffffff',col:'#F4E9DC'},
 bro:{hair:'#3a2618',top:'#2f6fb3',col:'#F1EADF'},
 friend:{hair:'#1d1d22',top:'#e0912b',col:'#F1EADF'},
 cousin:{cap:'#2b6b4a',top:'#2b6b4a',col:'#F1EADF'},
 lawyer:{tie:C.b,glasses:true,hair:'#444',col:'#E6EAEE'},
 teacher:{glasses:true,beard:'#5a4030',hair:'#5a4030',top:'#6b7a3a',col:'#EFE6D8'},
 kid:{top:'#e0c02b',hair:'#2a1c14',col:'#F6EEE2'},
 worker:{cap:'#d08a2b',top:'#d08a2b',col:'#D9C3A5'},
 maid:{abaya:'#2f6b6b',hj:'#d8d2c6',col:'#D9C3A5'},
 rich:{ghutra:'#FFFFFF',bisht:true,glasses:true,col:'#EFE6D2'},
 old:{ghutra:'#e9e4da',beard:'#f1f1f1',col:'#E8DCC6',bend:8},
 guy:{ghutra:'#e8e2d6',col:'#cfc9bf'},
 guy2:{hair:'#222',top:'#555d6b',col:'#d8d2c8'},
 man:{hair:'#5b3a22',top:'#8a3b3b',col:'#EADFD0'}
};
function dress(p){const o={...p};const under=(x,j,q,t)=>{const s=q.s;
  if(q.abaya){x.save();x.shadowBlur=0;x.fillStyle=q.abaya;x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=4*s;const fy=Math.max(j.fL[1],j.fR[1]);x.beginPath();x.moveTo(j.sh[0]-26*s,j.sh[1]-4*s);x.lineTo(j.sh[0]+26*s,j.sh[1]-4*s);x.quadraticCurveTo(j.hip[0]+58*s,j.hip[1],j.hip[0]+78*s,fy-8*s);x.quadraticCurveTo(j.hip[0],fy+8*s,j.hip[0]-78*s,fy-8*s);x.quadraticCurveTo(j.hip[0]-58*s,j.hip[1],j.sh[0]-26*s,j.sh[1]-4*s);x.fill();x.stroke();x.restore()}
  if(q.top){x.save();x.shadowBlur=0;x.strokeStyle=q.top;x.lineCap='round';x.lineWidth=38*s;const a=.16,b=.9;line(x,[[lerp(j.neck[0],j.hip[0],a),lerp(j.neck[1],j.hip[1],a)],[lerp(j.neck[0],j.hip[0],b),lerp(j.neck[1],j.hip[1],b)]]);x.restore()}
  if(q.bisht){x.save();x.shadowBlur=0;x.fillStyle='#2b1d12';x.strokeStyle=C.gold;x.lineWidth=6*s;x.beginPath();x.moveTo(j.sh[0]-34*s,j.sh[1]);x.lineTo(j.sh[0]+34*s,j.sh[1]);x.lineTo(j.hip[0]+70*s,j.hip[1]+90*s);x.lineTo(j.hip[0]-70*s,j.hip[1]+90*s);x.closePath();x.fill();x.beginPath();x.moveTo(j.sh[0]-30*s,j.sh[1]);x.lineTo(j.hip[0]-62*s,j.hip[1]+86*s);x.moveTo(j.sh[0]+30*s,j.sh[1]);x.lineTo(j.hip[0]+62*s,j.hip[1]+86*s);x.stroke();x.restore()}};
 o.prop=under;o.propBack=true;return o}
function headExtras(x,j,p){const s=p.s,R=j.R,[hx,hy]=j.head;x.save();x.translate(hx,hy);x.rotate(j.ha*D2R*.5);
 if(p.hair){x.fillStyle=p.hair;x.beginPath();x.moveTo(-R*1.04,-R*.02);x.bezierCurveTo(-R*1.25,-R*1.5,R*1.25,-R*1.5,R*1.04,-R*.02);x.quadraticCurveTo(R*.8,-R*.62,R*.1,-R*.5);x.quadraticCurveTo(-R*.7,-R*.4,-R*1.04,-R*.02);x.fill()}
 if(p.beard){x.fillStyle=p.beard;x.beginPath();x.moveTo(-R*.98,R*.12);x.quadraticCurveTo(-R*.95,R*1.45,0,R*1.42);x.quadraticCurveTo(R*.95,R*1.45,R*.98,R*.12);x.quadraticCurveTo(R*.75,R*.78,R*.3,R*.74);x.quadraticCurveTo(0,R*.9,-R*.3,R*.74);x.quadraticCurveTo(-R*.75,R*.78,-R*.98,R*.12);x.fill()}
 if(p.hj){x.fillStyle=p.hj;x.strokeStyle='rgba(20,20,26,.4)';x.lineWidth=R*.07;x.beginPath();x.ellipse(0,R*.12,R*1.32,R*1.42,0,0,Math.PI*2);x.closePath();x.moveTo(R*.82,R*.08);x.ellipse(0,R*.08,R*.82,R*.84,0,0,Math.PI*2);x.closePath();x.fill('evenodd');x.beginPath();x.ellipse(0,R*.12,R*1.32,R*1.42,0,0,7);x.stroke()}
 x.restore()}
// ---------- hand props ----------
const HOLD={
 phone:(x,a)=>phoneProp(x,a[0]+30,a[1]-8,1.25),
 wallet:(x,a)=>wallet(x,a[0],a[1]-8,.45),
 cash:(x,a)=>{for(let i=0;i<3;i++)bill(x,a[0]+i*6,a[1]-20-i*7,.85,-.15+i*.15)},
 paper:(x,a)=>{x.save();x.translate(a[0],a[1]-30);x.rotate(.08);x.fillStyle=C.paper;x.fillRect(-34,-46,68,92);x.fillStyle='#b9b2a5';for(let i=0;i<5;i++)x.fillRect(-24,-32+i*15,48-(i%2)*12,5);x.restore()},
 bag:(x,a)=>bag(x,a[0],a[1]+46,.42),
 key:(x,a)=>key(x,a[0]+10,a[1]-20,.5,-.5),
 ring:(x,a)=>goldRing(x,a[0],a[1]-30,.3),
 box:(x,a)=>box(x,a[0],a[1]-10,.75),
 plate:(x,a)=>{x.fillStyle='#e8e2d6';x.beginPath();x.ellipse(a[0],a[1]-6,58,12,0,0,7);x.fill();x.fillStyle='#d9a441';x.beginPath();x.ellipse(a[0],a[1]-16,40,18,0,Math.PI,0);x.fill()},
 mic:(x,a)=>{x.fillStyle='#222';x.fillRect(a[0]-6,a[1]-40,12,44);x.fillStyle='#777';x.beginPath();x.arc(a[0],a[1]-48,14,0,7);x.fill()},
 stick:(x,a)=>{x.strokeStyle='#8a5a30';x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(a[0]+30,a[1]-150);x.stroke()},
 card:(x,a)=>{x.save();x.translate(a[0],a[1]-14);x.rotate(-.15);pill(x,0,0,84,54,8,'#2b62c9');x.fillStyle=C.gold;x.fillRect(-30,-12,18,14);x.restore()},
 cloth:(x,a)=>{x.fillStyle='#fff';x.fillRect(a[0]-40,a[1]-10,80,50);x.fillStyle='#d23b3b';for(let i=0;i<5;i++)for(let k=0;k<3;k++)if((i+k)%2)x.fillRect(a[0]-40+i*16,a[1]-10+k*16,16,16)},
 ticket:(x,a)=>ticket(x,a[0],a[1]-20,.28,-.1)
};
function bag(x,cx,cy,s,open=0){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle='#17181c';x.lineWidth=16;x.beginPath();x.arc(0,-110,60,Math.PI,0);x.stroke();if(open)for(let i=0;i<5;i++)bill(x,-90+i*45,-120-(i%2)*24,1.5,(i-2)*.2);x.fillStyle='#2c3038';x.strokeStyle='#4a505c';x.lineWidth=8;x.beginPath();x.roundRect(-190,-110,380,240,34);x.fill();x.stroke();x.fillStyle='#454b57';x.fillRect(-190,-20,380,16);x.fillStyle=C.gold;x.fillRect(-18,-30,36,36);x.restore()}
function key(x,cx,cy,s,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.strokeStyle=C.gold;x.fillStyle=C.gold;x.lineWidth=16;x.beginPath();x.arc(-60,0,34,0,7);x.stroke();x.fillRect(-26,-8,130,16);x.fillRect(70,0,14,34);x.fillRect(94,0,12,26);x.restore()}
function goldRing(x,cx,cy,s,t=0){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=C.gold;x.lineWidth=28;x.beginPath();x.ellipse(0,40,105,95,0,0,7);x.stroke();x.strokeStyle='#ffe6a3';x.lineWidth=8;x.beginPath();x.ellipse(-6,36,105,95,0,2.5,4);x.stroke();x.fillStyle='#8fe3ff';x.beginPath();x.moveTo(0,-130);x.lineTo(56,-80);x.lineTo(0,-28);x.lineTo(-56,-80);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke();x.restore()}
function ticket(x,cx,cy,s,rot,lines=['الافتتاح','🏆','5,000 ريال']){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;pill(x,0,0,820,360,34,'#1f7a4d');x.shadowBlur=0;x.setLineDash([16,14]);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=5;x.beginPath();x.moveTo(-220,-170);x.lineTo(-220,170);x.stroke();x.setLineDash([]);rich(x,[[lines[0],C.paper]],90,-70,82,{});x.fillStyle=C.gold;x.font='900 96px Cairo';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText(lines[2],90,60);star(x,-315,0,64,C.gold);x.restore()}
function star(x,cx,cy,r,col){x.save();x.translate(cx,cy);x.fillStyle=col;x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill();x.restore()}
// ---------- big props ----------
function tx(x,s,cx,cy,size,col,opt={}){x.save();x.font=`${opt.w||900} ${size}px Cairo`;x.textAlign=opt.al||'center';x.textBaseline='middle';x.direction=opt.dir||'rtl';if(opt.maxW){const m=x.measureText(s).width;if(m>opt.maxW)x.font=`${opt.w||900} ${size*opt.maxW/m}px Cairo`}if(opt.st){x.lineWidth=opt.st;x.strokeStyle=C.ink;x.lineJoin='round';x.strokeText(s,cx,cy)}x.fillStyle=col;x.fillText(s,cx,cy);x.restore()}
function phoneBig(x,lt,o){// o:{cy,s,head,col,msgs:[[t,txt,side(1 them,-1 me),fill]],body(x,lt)}
 const k=back(prog(lt,o.t||0,.4));x.save();x.translate(540,lerp(2300,o.cy||900,k));x.rotate((o.rot??-.03)+(o.buzz&&lt<o.buzz?Math.sin(lt*55)*.018:0));x.scale(o.s||1.05,o.s||1.05);
 x.shadowColor='rgba(120,200,255,.45)';x.shadowBlur=70;pill(x,0,0,660,1080,80,'#0b0d12');x.shadowBlur=0;pill(x,0,0,660,1080,80,null,'#4a5260',10);
 x.beginPath();x.roundRect(-302,-512,604,1024,60);x.clip();x.fillStyle=o.bg||'#101b26';x.fillRect(-302,-512,604,1024);
 if(o.head){x.fillStyle='#1c2b38';x.fillRect(-302,-512,604,150);x.fillStyle=o.col||C.a;x.beginPath();x.arc(228,-425,44,0,7);x.fill();tx(x,o.head.trim()[0],228,-422,46,C.ink);tx(x,o.head,160,-424,46,C.paper,{al:'right',w:800,maxW:420})}
 let y=-310;(o.msgs||[]).forEach(m=>{const [t0,txt,sd=1,fill,ink]=m;x.save();x.font='800 48px Cairo';x.direction='rtl';const L=wrapLines(x,txt,430),w=Math.max(...L.map(q=>x.measureText(q).width))+64,h=L.length*70+40;x.restore();if(lt>=t0){const q=back(prog(lt,t0,.28)),cx=sd>0?280-w/2:-280+w/2;x.save();x.translate(cx,y+h/2);x.scale(q,q);pill(x,0,0,w,h,30,fill||(sd>0?'#263a49':'#0f5c4c'));L.forEach((q2,i)=>tx(x,q2,0,-h/2+20+35+i*70,48,ink||C.paper,{w:800}));x.restore()}y+=h+26});
 if(o.body)o.body(x,lt);x.restore()}
function docBig(x,lt,o){// {t,cy,title,col,rows:[[txt,col,size]],w,h,rot}
 const k=back(prog(lt,o.t||0,.42)),w=o.w||780,h=o.h||900;x.save();x.translate(540,lerp(-900,o.cy||860,k));x.rotate(lerp(.4,o.rot??-.04,k));x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;pill(x,0,0,w,h,18,'#F4F1EC');x.shadowBlur=0;
 x.fillStyle=o.col||C.b;x.beginPath();x.roundRect(-w/2,-h/2,w,120,[18,18,0,0]);x.fill();tx(x,o.title,0,-h/2+64,60,o.tc||C.ink,{maxW:w-60});
 let y=-h/2+210;(o.rows||[]).forEach(r=>{if(r==='-'){x.fillStyle='#cfc8bb';x.fillRect(-w/2+60,y-8,w-120,14);y+=56;return}const [s,c=C.ink,z=52,t0=0]=r;if(lt>=t0){const q=ease(prog(lt,t0,.25));x.save();x.globalAlpha=q;tx(x,s,0,y,z,c,{w:800,maxW:w-80});x.restore()}y+=z*1.75});if(o.body)o.body(x,lt);x.restore()}
function idCard(x,lt,o){// {who,name,l1,l2,title,rv}
 const rv=o.rv,z=easeIO(prog(lt,rv,.4));x.save();x.translate(540,960);x.scale(lerp(1,1.12,z),lerp(1,1.12,z));const ci=back(prog(lt,.02,.45));x.translate(lerp(1000,0,ci),lerp(0,-40,z));x.rotate(lerp(.5,-.05,ci));
 pill(x,0,0,900,560,38,'#F4F1EC');x.fillStyle=o.col||C.b;x.beginPath();x.roundRect(-450,-280,900,104,[38,38,0,0]);x.fill();tx(x,o.title||'بطاقة هوية',0,-226,54,C.ink);
 x.save();x.beginPath();x.roundRect(-405,-140,330,370,22);x.fillStyle='#cfdbe6';x.fill();x.clip();act(x,[o.who,-240,[[0,'stand',{face:'neutral'}],[rv,'stand',{face:o.face||'angry'}]],{s:1.7,gy:640}],lt);x.restore();
 tx(x,lt>rv?o.name:'••••••',405,-70,76,C.ink,{al:'right',maxW:440});tx(x,o.l1||'',405,40,46,'#444',{al:'right',w:700,maxW:440});tx(x,o.l2||'',405,120,46,'#444',{al:'right',w:700,maxW:440});x.restore();
 if(lt>rv&&lt<rv+.3){x.fillStyle=`rgba(255,59,48,${.45*(1-prog(lt,rv,.3))})`;x.fillRect(0,0,W,H)}
 if(lt>rv)popIn(x,lt,rv,null,()=>tx(x,'!!',540,480,180,C.red,{st:20}),{cy:480,from:2})}
function car(x,cx,gy,s,col='#8f2f2f',o={}){x.save();x.translate(cx,gy);x.scale(s,s);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,4,330,22,0,0,7);x.fill();x.fillStyle=col;x.beginPath();x.moveTo(-310,-50);x.lineTo(-310,-120);x.quadraticCurveTo(-300,-150,-210,-155);x.lineTo(-130,-250);x.lineTo(110,-250);x.lineTo(200,-155);x.quadraticCurveTo(310,-150,315,-100);x.lineTo(315,-50);x.closePath();x.fill();
 x.fillStyle=o.win||'#a9cfe0';x.beginPath();x.moveTo(-190,-155);x.lineTo(-120,-232);x.lineTo(-10,-232);x.lineTo(-10,-155);x.fill();x.beginPath();x.moveTo(10,-155);x.lineTo(10,-232);x.lineTo(100,-232);x.lineTo(170,-155);x.fill();
 if(o.hood){x.strokeStyle=col;x.lineWidth=18;x.beginPath();x.moveTo(-205,-155);x.lineTo(-290,-270);x.stroke()}
 x.fillStyle=o.off?'#554':'#ffe9a8';x.fillRect(-312,-120,20,34);x.fillStyle=C.red;x.fillRect(298,-120,17,30);[-190,190].forEach(w=>{x.fillStyle='#101114';x.beginPath();x.arc(w,-42,50,0,7);x.fill();x.fillStyle='#8d939e';x.beginPath();x.arc(w,-42,22,0,7);x.fill()});if(o.taxi){pill(x,0,-268,120,40,10,C.gold);tx(x,'أجرة',0,-266,28,C.ink)}x.restore()}
function smoke(x,cx,cy,t,s=1){x.save();for(let i=0;i<7;i++){const k=(t*.5+i/7)%1;x.globalAlpha=.28*(1-k);x.fillStyle='#c9ced8';x.beginPath();x.arc(cx+Math.sin(i*2+t*2)*30*s,cy-k*320*s,(24+k*70)*s,0,7);x.fill()}x.restore()}
function sofa(x,cx,gy,w=560,col='#6b3a30'){x.fillStyle=col;x.beginPath();x.roundRect(cx-w/2,gy-250,w,200,30);x.fill();x.fillStyle='rgba(255,255,255,.09)';x.beginPath();x.roundRect(cx-w/2+40,gy-140,w-80,80,18);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(cx-w/2-30,gy-190,80,170,24);x.fill();x.beginPath();x.roundRect(cx+w/2-50,gy-190,80,170,24);x.fill()}
function table(x,cx,gy,w=520,h=190,col='#5a3a22'){x.fillStyle=col;x.beginPath();x.roundRect(cx-w/2,gy-h,w,30,8);x.fill();x.fillRect(cx-w/2+34,gy-h+30,22,h-30);x.fillRect(cx+w/2-56,gy-h+30,22,h-30)}
function food(x,cx,y){x.fillStyle='#e8e2d6';x.beginPath();x.ellipse(cx,y,130,20,0,0,7);x.fill();x.fillStyle='#d9a441';x.beginPath();x.ellipse(cx,y-10,104,46,0,Math.PI,0);x.fill();x.fillStyle='#8a4a22';x.beginPath();x.ellipse(cx-10,y-40,46,22,.2,0,7);x.fill()}
function door(x,cx,gy,o={}){const w=o.w||300,h=o.h||640;x.fillStyle='#1b120b';x.fillRect(cx-w/2-22,gy-h-22,w+44,h+22);if(o.open){x.fillStyle=o.in||'#ffdf9c';x.fillRect(cx-w/2,gy-h,w,h)}x.fillStyle=o.col||'#6b4326';const k=1-(o.open||0)*.75;x.fillRect(cx-w/2,gy-h,w*k,h);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=6;if(k>.5){x.strokeRect(cx-w/2+34,gy-h+44,w-68,220);x.strokeRect(cx-w/2+34,gy-h+310,w-68,270)}x.fillStyle=C.gold;x.beginPath();x.arc(cx-w/2+w*k-34,gy-h/2+20,13,0,7);x.fill();if(o.num&&!o.open)tx(x,o.num,cx,gy-h+90,64,C.gold)}
function bed(x,cx,gy,o={}){x.fillStyle='#8a94a3';x.fillRect(cx-290,gy-120,20,120);x.fillRect(cx+270,gy-120,20,120);x.fillRect(cx-300,gy-300,24,190);x.fillStyle='#dfe6ee';x.beginPath();x.roundRect(cx-280,gy-190,560,80,20);x.fill();x.fillStyle='#fff';x.beginPath();x.roundRect(cx-270,gy-240,130,60,20);x.fill()}
function lying(x,who,cx,gy,lt,face='closed'){const p=WHO[who];x.save();x.translate(cx-190,gy-262);const j={head:[0,0],R:48,ha:-20,neck:[40,0],hip:[200,0],sh:[40,0]};const pp={...BASE,...p,s:1,face,x:0};drawHead(x,j,pp,lt);headExtras(x,j,pp);x.restore();x.fillStyle='#6fa7b8';x.beginPath();x.moveTo(cx-140,gy-180);x.quadraticCurveTo(cx-60,gy-290,cx+60,gy-255);x.quadraticCurveTo(cx+200,gy-235,cx+280,gy-180);x.closePath();x.fill()}
function monitor(x,cx,cy,t,flat){pill(x,cx,cy,280,200,20,'#0b1512','#465',8);x.save();x.beginPath();x.rect(cx-126,cy-86,252,172);x.clip();x.strokeStyle=flat?C.red:C.green;x.lineWidth=7;x.beginPath();for(let i=0;i<=126;i++){const u=(i/126+t*.5)%1,q=(u*3)%1,v=flat?0:(q>.4&&q<.45?-60:q>=.45&&q<.5?46:0);x.lineTo(cx-126+i*2,cy+v)}x.stroke();x.restore()}
function redBtn(x,cx,cy,s,k){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3b404b';x.beginPath();x.roundRect(-230,40,460,170,34);x.fill();x.fillStyle='#8d1b14';x.beginPath();x.ellipse(0,40,170,60,0,0,7);x.fill();x.fillRect(-170,-30+k*50,340,70-k*50);x.fillStyle=C.red;x.shadowColor=C.red;x.shadowBlur=60;x.beginPath();x.ellipse(0,-30+k*50,170,60,0,0,7);x.fill();x.restore()}
function tag(x,j,s,txt,col,k=1){const [hx,hy]=j.head;x.save();x.translate(hx,hy-150*s);x.scale(back(clamp(k)),back(clamp(k)));x.font=`900 ${88*s}px Cairo`;const w=x.measureText(txt).width+60*s;pill(x,0,0,w,120*s,30*s,'rgba(10,12,18,.92)',col,7*s);tx(x,txt,0,6*s,88*s,col);x.restore()}
function safeBox(x,cx,cy,s,open){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#59616e';x.beginPath();x.roundRect(-250,-230,500,460,26);x.fill();x.fillStyle='#14161b';x.fillRect(-205,-185,410,370);if(open){for(let r=0;r<3;r++)for(let i=0;i<4;i++)bill(x,-140+i*94,140-r*62,.95,0);x.fillStyle='#7b8494';x.beginPath();x.moveTo(-205,-185);x.lineTo(-205-180*open,-240);x.lineTo(-205-180*open,240);x.lineTo(-205,185);x.fill()}else{x.fillStyle='#7b8494';x.fillRect(-205,-185,410,370);x.strokeStyle='#cfd6e2';x.lineWidth=16;x.beginPath();x.arc(0,0,80,0,7);x.stroke();for(let i=0;i<4;i++){x.save();x.rotate(i*Math.PI/2);x.beginPath();x.moveTo(0,-20);x.lineTo(0,-110);x.stroke();x.restore()}}x.restore()}
function goldBox(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#7a2f3a';x.beginPath();x.roundRect(-170,-20,340,150,16);x.fill();x.fillStyle='#5b2029';x.beginPath();x.roundRect(-170,-150,340,110,16);x.fill();x.strokeStyle=C.gold;x.lineWidth=16;for(let i=0;i<3;i++){x.beginPath();x.ellipse(-90+i*90,-14,46,28,0,Math.PI,0);x.stroke()}x.fillStyle=C.gold;x.fillRect(-16,40,32,34);x.restore()}
function clockBig(x,cx,cy,r,h,m){x.save();x.translate(cx,cy);x.fillStyle='#F4F1EC';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.strokeStyle=C.a;x.lineWidth=r*.1;x.stroke();x.strokeStyle=C.ink;x.lineCap='round';for(let i=0;i<12;i++){x.save();x.rotate(i*Math.PI/6);x.lineWidth=r*.04;x.beginPath();x.moveTo(0,-r*.82);x.lineTo(0,-r*.72);x.stroke();x.restore()}const hand=(a,l,w,c)=>{x.save();x.rotate(a);x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(0,0);x.lineTo(0,-l);x.stroke();x.restore()};hand((h%12+m/60)*Math.PI/6,r*.45,r*.09,C.ink);hand(m*Math.PI/30,r*.68,r*.06,C.a);x.restore()}
function bubbleSay(x,lt,o){const [t0,txt,cx,cy,tail=0,col=C.ink,fill=C.paper,t1=null]=o;popIn(x,lt,t0,t1,()=>{x.save();x.font='900 56px Cairo';x.direction='rtl';const L=wrapLines(x,txt,620),w=Math.max(...L.map(q=>x.measureText(q).width))+76,h=L.length*78+48;x.restore();const X=clamp(cx,w/2+36,1044-w/2);x.fillStyle=fill;pill(x,X,cy,w,h,40,fill);if(tail!==null){const bx=clamp(cx+tail*.4,X-w/2+60,X+w/2-60);x.beginPath();x.moveTo(bx-28,cy+h/2-6);x.lineTo(bx+tail*.5,cy+h/2+62);x.lineTo(bx+30,cy+h/2-6);x.fill()}L.forEach((q,i)=>tx(x,q,X,cy-h/2+24+42+i*78,56,col))},{cx,cy})}
function bigNum(x,lt,o){const {to,from=0,t=.2,y=560,lab,col=C.gold,d=1,size=220,pre=''}=o;const n=Math.round(lerp(from,to,easeIO(prog(lt,t+.05,d))));popIn(x,lt,t,o.t1??null,()=>{x.save();x.shadowColor=col;x.shadowBlur=40;tx(x,pre+n.toLocaleString('en-US'),540,y,size,col,{st:22,maxW:980,dir:'ltr'});x.restore();if(lab)tx(x,lab,540,y+size*.8,size*.4,C.paper,{st:14,maxW:960})},{cy:y})}
function stampFx(x,lt,o){const [t0,txt,col=C.red,y=600,rot=-.07,cx=540,sz=110]=o;if(lt<t0)return;const sp=prog(lt,t0,.16),[sx,sy]=shake(lt,t0+.12,.4,30);x.save();x.translate(cx+sx,y+sy);x.rotate(rot);const s=lerp(2.6,1,easeIn(sp));x.scale(s,s);x.globalAlpha=clamp(sp*3);x.font=`900 ${sz}px Cairo`;const w=Math.min(960,x.measureText(txt).width+110);pill(x,0,0,w,sz*1.5,24,'rgba(10,8,8,.55)',col,12);tx(x,txt,0,8,sz,col,{maxW:w-60});x.restore()}
function slamL(x,lt,o){const [t0,txt,y,fill=C.gold,ink=C.ink,size=66,rot=-.03]=o;if(lt<t0)return;const k=prog(lt,t0,.2),s=lerp(1.5,1,ease(k));x.save();x.translate(540,y);x.rotate(rot);x.scale(s,s);x.globalAlpha=clamp(k*4);x.font=`900 ${size}px Cairo`;const w=Math.min(1000,x.measureText(txt).width+90);pill(x,0,0,w,size*1.9,30,fill);tx(x,txt,0,size*.08,size,ink,{maxW:w-50});x.restore()}
function listFx(x,lt,o){// {t,items:[[name,val,col]],step,y,stamp:[t,txt,col]}
 const st=o.step||.28,y0=o.y||520,hh=o.h||150;o.items.forEach(([n,v,c=C.red,ic],i)=>popIn(x,lt,(o.t||.1)+i*st,null,()=>{const y=y0+i*(hh+22);x.save();x.translate(540,y);x.rotate(i%2?.018:-.018);pill(x,0,0,860,hh,24,'#F4F1EC');x.fillStyle=c;x.beginPath();x.roundRect(-430,-hh/2,20,hh,[24,0,0,24]);x.fill();tx(x,n,390,4,56,C.ink,{al:'right',w:800,maxW:v?480:740});if(v)tx(x,v,-380,4,60,c,{al:'left',dir:'ltr',maxW:330});x.restore()},{cy:y0+i*(hh+22)}));
 if(o.stamp)stampFx(x,lt,[o.stamp[0],o.stamp[1],o.stamp[2]||C.green,y0+(o.items.length-1)*(hh+22)/2,-.1])}
// ---------- sets ----------
const wall=(x,a,b,f)=>{const g=x.createLinearGradient(0,0,0,GY);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-700,-700,W+1400,GY+700);x.fillStyle=f;x.fillRect(-700,GY,W+1400,1400)};
const glow=(x,cx,cy,r,c)=>{const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)};
const winN=(x,cx,cy,w,h)=>{x.fillStyle='#0c1424';x.fillRect(cx-w/2,cy-h/2,w,h);const r=rnd(6);for(let i=0;i<16;i++){x.fillStyle=`rgba(255,200,110,${.3+.4*r()})`;x.fillRect(cx-w/2+10+r()*(w-30),cy+r()*(h/2-24),12,16)}x.fillStyle='#e9eefc';x.beginPath();x.arc(cx+w*.25,cy-h*.28,22,0,7);x.fill();x.strokeStyle='#4a3a28';x.lineWidth=14;x.strokeRect(cx-w/2,cy-h/2,w,h);x.beginPath();x.moveTo(cx,cy-h/2);x.lineTo(cx,cy+h/2);x.stroke()};
const SET={
 none(x){wall(x,'#15130f','#1b1712','#15120e');glow(x,540,980,900,'rgba(255,170,80,.28)')},
 dark(x){x.fillStyle='#14161d';x.fillRect(-700,-700,W+1400,H+1400);glow(x,540,900,900,'rgba(80,120,190,.20)')},
 red(x){x.fillStyle='#1a0d0d';x.fillRect(-700,-700,W+1400,H+1400);glow(x,540,900,950,'rgba(255,70,50,.30)')},
 night(x,t,o){bgNight(x,t,{gy:GY,...o});lamp(x,o.lx??300,GY,t)},
 road(x,t,o){bgNight(x,t,{gy:1400,...o});x.fillStyle='#1b1e27';x.fillRect(-700,1400,W+1400,900);x.fillStyle='#d9b24a';for(let i=0;i<10;i++)x.fillRect(-300+i*200,1560,110,12);lamp(x,o.lx??930,1410,t)},
 office(x,t,o){bgOffice(x,t,o.c)},
 meet(x,t){wall(x,'#1c2029','#232936','#14171e');pill(x,540,640,820,460,16,'#0e1420','#3a4356',10);x.fillStyle='#3a2a1c';x.fillRect(-100,1330,1280,40)},
 tower(x,t){wall(x,'#191a22','#22232e','#12131a');x.fillStyle='#0b1322';x.fillRect(80,380,920,760);const r=rnd(8);for(let i=0;i<9;i++){const h=160+r()*440;x.fillStyle='#141d31';x.fillRect(90+i*102,1140-h,88,h);for(let k=0;k<8;k++)if(r()<.6){x.fillStyle='rgba(255,196,110,.55)';x.fillRect(104+i*102+(k%3)*24,1160-h+Math.floor(k/3)*50,12,20)}}x.strokeStyle='#3a3d4c';x.lineWidth=14;x.strokeRect(80,380,920,760);[386,693].forEach(v=>{x.beginPath();x.moveTo(v,380);x.lineTo(v,1140);x.stroke()});x.fillStyle='#4a3020';x.fillRect(600,1240,420,40);x.fillRect(630,1280,30,220);x.fillRect(950,1280,30,220)},
 home(x,t,o){wall(x,'#2b2018','#3a2a1e','#1e150f');winN(x,250,720,280,360);x.fillStyle='#5a4028';x.fillRect(640,560,250,180);x.fillStyle='#d8b878';x.fillRect(660,580,210,140);x.fillStyle='#5a4028';x.beginPath();x.moveTo(690,700);x.lineTo(740,630);x.lineTo(790,690);x.lineTo(820,660);x.lineTo(850,700);x.fill();glow(x,900,980,560,'rgba(255,180,90,.28)');x.fillStyle='#7a5a36';x.fillRect(952,1060,12,440);x.fillStyle='#ffd58a';x.beginPath();x.moveTo(900,1070);x.lineTo(1016,1070);x.lineTo(990,960);x.lineTo(926,960);x.fill();if(!o.nosofa)sofa(x,540,GY,o.sw||620);x.fillStyle='#5b2c24';x.beginPath();x.ellipse(540,GY+60,520,50,0,0,7);x.fill()},
 majlis(x,t){wall(x,'#33231a','#43291d','#5a2a20');for(let i=0;i<5;i++){x.fillStyle='#2a1b13';x.beginPath();x.roundRect(20+i*215,430,170,420,[85,85,0,0]);x.fill();glow(x,105+i*215,640,180,'rgba(255,190,100,.16)')}x.fillStyle='#7a2f26';x.fillRect(-100,1210,1280,150);x.fillStyle='#93402f';x.fillRect(-100,1340,1280,110);x.fillStyle=C.gold;for(let i=0;i<14;i++){x.beginPath();x.moveTo(-60+i*90,1370);x.lineTo(-30+i*90,1395);x.lineTo(-60+i*90,1420);x.lineTo(-90+i*90,1395);x.fill()}},
 hosp(x,t,o){wall(x,'#12282d','#1b3a40','#0f2024');x.fillStyle='#234a50';x.fillRect(-100,1050,1280,18);pill(x,230,600,130,130,18,'#e9f3f3');x.fillStyle=C.red;x.fillRect(212,556,36,88);x.fillRect(186,582,88,36);if(!o.nobed){bed(x,o.bx??700,GY);monitor(x,(o.bx??700)+200,1000,t,o.flat)}},
 hall(x,t){wall(x,'#2a1626','#3d1f35','#22121d');x.strokeStyle='rgba(255,255,255,.15)';x.lineWidth=4;for(let r=0;r<3;r++){x.beginPath();for(let i=0;i<=20;i++){const px=-60+i*60,py=360+r*130+Math.sin(i/20*Math.PI*3+r)*50;x.lineTo(px,py)}x.stroke();for(let i=0;i<=20;i++){const px=-60+i*60,py=360+r*130+Math.sin(i/20*Math.PI*3+r)*50;x.fillStyle=`rgba(255,215,130,${.55+.45*Math.sin(t*5+i*1.7+r)})`;x.beginPath();x.arc(px,py+12,9,0,7);x.fill()}}x.fillStyle='#4a2540';x.beginPath();x.roundRect(250,860,580,640,[290,290,0,0]);x.fill();glow(x,540,1100,460,'rgba(255,200,140,.25)');for(let i=0;i<12;i++){const a=Math.PI+i*Math.PI/11;x.fillStyle=i%2?'#e58aa8':'#f4d9e2';x.beginPath();x.arc(540+Math.cos(a)*290,1150+Math.sin(a)*290,30,0,7);x.fill()}},
 corr(x,t,o){wall(x,'#20242e','#2a303d','#151821');door(x,200,GY,{num:'11',col:'#54402e'});door(x,o.dx??760,GY,{num:'12',open:o.open||0,w:320});if(o.light){glow(x,o.dx??760,GY,420,'rgba(255,215,130,.45)');x.fillStyle='rgba(255,220,140,.9)';x.fillRect((o.dx??760)-150,GY-10,300,12)}pill(x,500,560,220,20,10,'#fff6d8');glow(x,500,570,520,'rgba(255,240,200,.14)')},
 shop(x,t,o){wall(x,'#2a2415','#3a311c','#1c170d');for(let r=0;r<4;r++){x.fillStyle='#5a4426';x.fillRect(60,640+r*190,960,18);const q=rnd(20+r);for(let i=0;i<15;i++){if(o.empty&&q()<.75){continue}x.fillStyle=['#c94f3d','#3d8bc9','#e0b23a','#5aa05a','#d8d2c6','#a35ab0'][Math.floor(q()*6)];const h=70+q()*70;x.fillRect(80+i*62,640+r*190-h,46,h)}}const sy=o.hd?510:430;pill(x,540,sy,760,130,18,'#7a2f26',C.gold,6);tx(x,o.name||'بقالة أبو صالح',540,sy+6,70,C.paper);x.fillStyle='#6b4a28';x.fillRect(o.cx??560,1270,560,230);x.fillStyle='#8a6238';x.fillRect((o.cx??560)-20,1250,600,34)},
 school(x,t){wall(x,'#2a2f24','#39402f','#1d2018');x.fillStyle='#6b4a28';x.fillRect(110,440,860,500);x.fillStyle='#1f4a37';x.fillRect(130,460,820,460);tx(x,'٣ × ٧ = ؟',540,600,90,'rgba(255,255,255,.75)');x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(260,720+i*56);x.lineTo(820-i*90,720+i*56);x.stroke()}},
 stadium(x,t){wall(x,'#0c1b2a','#12304a','#1d6b3a');const r=rnd(12);for(let i=0;i<420;i++){x.fillStyle=['#f4f1ec','#3ddc84','#c94f3d','#ffc53d','#7a8699'][Math.floor(r()*5)];x.globalAlpha=.75;x.beginPath();x.arc(r()*1200-60,700+r()*520+Math.sin(t*6+i)*6,11,0,7);x.fill()}x.globalAlpha=1;[120,960].forEach(v=>{x.fillStyle='#394452';x.fillRect(v-8,420,16,800);pill(x,v,400,200,90,12,'#fff9e0');glow(x,v,400,420,'rgba(255,250,215,.4)')});x.fillStyle='#e9efe9';x.fillRect(-100,1260,1280,8);x.fillStyle='#1d6b3a';x.fillRect(-700,1268,W+1400,1000);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=8;x.beginPath();x.ellipse(540,1540,300,60,0,0,7);x.stroke()},
 bank(x,t){wall(x,'#1b232c','#26313c','#141a20');for(let r=0;r<4;r++)for(let i=0;i<6;i++){x.fillStyle='#3b4756';x.beginPath();x.roundRect(40+i*170,440+r*190,152,170,10);x.fill();x.strokeStyle='#566577';x.lineWidth=5;x.stroke();x.fillStyle=C.gold;x.beginPath();x.arc(116+i*170,540+r*190,9,0,7);x.fill()}},
 court(x,t){wall(x,'#1d1610','#2a1f15','#150f0a');for(let i=0;i<5;i++){x.fillStyle='#35281b';x.fillRect(20+i*230,300,90,1200)}x.fillStyle='#4a3320';x.fillRect(190,1140,700,360);x.fillStyle='#5f4329';x.fillRect(160,1110,760,44);x.strokeStyle=C.gold;x.lineWidth=12;x.beginPath();x.moveTo(540,560);x.lineTo(540,800);x.moveTo(400,600);x.lineTo(680,600);x.moveTo(470,800);x.lineTo(610,800);x.stroke();[400,680].forEach(v=>{x.beginPath();x.arc(v,690,56,0,Math.PI);x.closePath();x.stroke()})},
 car(x,t){x.fillStyle='#0c0f17';x.fillRect(-700,-700,W+1400,H+1400);const r=rnd(5);for(let i=0;i<16;i++){const px=((r()*1600-t*500*(0.4+r()))%1600+1600)%1600-260;x.fillStyle=`rgba(255,${160+r()*80|0},90,.5)`;x.beginPath();x.arc(px,560+r()*360,12+r()*26,0,7);x.fill()}x.fillStyle='#1b1e27';x.fillRect(-700,1080,W+1400,1300);x.lineWidth=40;x.strokeStyle='#262a35';x.beginPath();x.roundRect(40,430,1000,680,90);x.stroke();x.fillStyle='#2c313e';x.beginPath();x.roundRect(90,1080,400,560,60);x.fill();x.beginPath();x.roundRect(590,1080,400,560,60);x.fill()},
 yard(x,t){wall(x,'#1b1a2a','#2c2432','#1c1a18');x.fillStyle='#e9eefc';x.beginPath();x.arc(840,430,50,0,7);x.fill();glow(x,840,430,240,'rgba(230,235,255,.25)');x.fillStyle='#4a3a2a';x.fillRect(-100,900,1280,600);x.fillStyle='#5a4632';for(let r=0;r<6;r++)for(let i=0;i<8;i++)x.fillRect(-60+i*160+(r%2)*80,910+r*98,148,88)}
};
// ---------- actors ----------
function xAt(X,t){if(typeof X==='number')return[X,0];let i=0;while(i<X.length-1&&t>=X[i+1][0])i++;if(i>=X.length-1)return[X[i][1],0];const[a,xa]=X[i],[b,xb]=X[i+1];return[lerp(xa,xb,clamp((t-a)/(b-a))),Math.sign(xb-xa)]}
function act(x,A,lt){const [who,X,keys,o={}]=A;if(o.t!=null&&lt<o.t)return;if(o.t1!=null&&lt>o.t1)return;const base=dress({...WHO[who]}),s=(o.s||1.22),gy=o.gy??GY;const[cx,dir]=xAt(X,lt);
 const K=(keys||[[0,'stand']]).map(([t,p,e={},b=.22])=>[t,{...P.stand,emote:null,sweat:false,squint:false,look:0,face:'neutral',...(typeof p==='string'?P[p]:p),...e},t<=0?0:b]);
 let p=anim(lt,K,{x:cx,y:gy-200*s,ground:gy,s,...base});if(base.bend)p.rot+=base.bend*(o.flip?-1:1);
 if(dir){const w=walkPose(lt*(o.run?15:9),dir,o.run?1.25:1);const armed=o.hold||o.keepArms;p={...p,rot:w.rot*(o.run?2.2:1),lL1:w.lL1,lL2:w.lL2,lR1:w.lR1,lR2:w.lR2,look:p.look||dir*.8};if(!armed){p.aL1=w.aL1;p.aL2=w.aL2;p.aR1=w.aR1;p.aR2=w.aR2}}
 else p.rot+=Math.sin(lt*2.2+cx)*.7;
 if(o.sit){p={...p,lL1:-72,lL2:-4,lR1:-60,lR2:4};p.ground=null;p.y=gy-(o.sitH||185)*s;p.shadow=false}
 p.look=p.look||0;const j=drawStick(x,p,lt);headExtras(x,j,p);
 if(p.hold||o.hold){const h=p.hold||o.hold;if(h!=='none'){const m=h.split(':'),pt=m[1]==='L'?j.hL:m[1]==='2'?[(j.hL[0]+j.hR[0])/2,(j.hL[1]+j.hR[1])/2]:j.hR;HOLD[m[0]](x,pt,lt)}}
 if(p.tear){const k=(lt*.9)%1;x.save();x.fillStyle=C.b;x.globalAlpha=1-k*.5;[-1,1].forEach(d=>{x.beginPath();x.arc(j.head[0]+d*17*s,j.head[1]+(10+k*50)*s,6*s,0,7);x.fill()});x.restore()}
 if(o.tag&&lt>=(o.tagT||0))tag(x,j,s,o.tag,o.tagC||C.gold,prog(lt,o.tagT||0,.3));
 if(o.name){popIn(x,lt,o.nameT??.1,null,()=>{const y=j.head[1]-(o.nameDy||130)*s;x.font='900 46px Cairo';x.direction='rtl';const w=x.measureText(o.name).width+50;pill(x,cx,y,w,74,37,'rgba(10,12,18,.85)',o.nameC||null,4);tx(x,o.name,cx,y+3,46,C.paper)},{cx,cy:j.head[1]-130*s})}
 return j}
// ---------- scene builder ----------
const E=window.EP,LN=TIMING.lines;KEY=TIMING.key;
const T0=q=>q.v?LN[q.v].start-.05:(q.w?LN[q.l].words[Math.min(q.w,LN[q.l].words.length-1)].s-.06:LN[q.l].start-.06);
const CUES=[];const SC=[];const TR=[];
const nS=E.scenes.length,iQ=LN.length-(E.cta===false?3:4);
const starts=E.scenes.map((q,i)=>i===0?0:T0(q));const tVote=LN[iQ].start-.05;
E.scenes.forEach((q,i)=>{const t0=starts[i],t1=i<nS-1?starts[i+1]:tVote,d=t1-t0;
 const w=(k,l=q.l)=>LN[l].words[Math.min(k,LN[l].words.length-1)].s-t0;const s=q.s(w,d);
 const cu=(n,t,g)=>CUES.push([n,+(t0+t).toFixed(3),g]);
 if(i)cu('whoosh',0,.35);(s.st||[]).forEach(a=>cu('stamp',a[0]+.12,.75));(s.say||[]).forEach(a=>cu('pop',a[0],.4));(s.lbl||[]).forEach(a=>cu('pop',a[0],.45));
 if(s.num){const q=s.num,D=q.d??1,m=d-.45-D;q.t=q.t??.2;q.d=D;if(q.t>m){const o=q.t;q.t=Math.max(Math.min(.1,o),m);if(q.t+D>d-.3)q.d=Math.max(.3,d-.4-q.t);console.log('CLAMP',i,d.toFixed(2),o.toFixed(2),D,'->',q.t.toFixed(2),q.d.toFixed(2))}}
 if(s.num){cu('riser',(s.num.t??.2)-.1,.2);cu('ding',(s.num.t??.2)+(s.num.d??1),.5)}if(s.list){s.list.items.forEach((_,k)=>cu('pop',(s.list.t||.1)+k*(s.list.step||.28),.4));if(s.list.stamp)cu('stamp',s.list.stamp[0]+.12,.7)}
 if(s.id){cu('boom',s.id.rv,.8)}if(s.ph)(s.ph.msgs||[]).forEach(m=>cu('pop',m[0],.45));if(s.beat)for(let t=.2;t<d-.3;t+=.9)cu('heart',t,.55);(s.sfx||[]).forEach(a=>cu(a[0],a[1],a[2]??.6));if(s.boom!=null)cu('boom',s.boom,.8);if(s.tag)cu('ding',.05,.15);
 SC.push({t0,t1,draw(x,lt,t){x.save();if(s.cam){const[z0,x0,y0,z1=z0,x1=x0,y1=y0,ct=0,cd=d]=s.cam,k=easeIO(prog(lt,ct,cd));cam(x,{z:lerp(z0,z1,k),x:lerp(x0,x1,k),y:lerp(y0,y1,k)})}
  else{const z=1+.045*clamp(lt/d);cam(x,{z,x:540,y:1000})}
  if(s.shake!=null){const[a,b]=shake(lt,s.shake,.4,26);x.translate(a,b)}
  SET[s.set||'dark'](x,lt+i*3,{...s.so,hd:!!(s.prev||s.tag)});if(s.bg)s.bg(x,lt,t);(s.ac||[]).forEach(a=>act(x,a,lt));if(s.fg)s.fg(x,lt,t);
  if(s.fb){x.save();x.globalCompositeOperation='color';x.fillStyle='#b08a5a';x.globalAlpha=.55;x.fillRect(-300,-300,W+600,H+600);x.restore();x.fillStyle='rgba(0,0,0,.18)';for(let y=(lt*80)%8;y<H;y+=8)x.fillRect(0,y,W,3)}
  const tc=s.prev==='A'?C.a:s.prev==='B'?C.b:s.tint;if(tc){x.save();x.globalCompositeOperation='color';x.fillStyle=tc;x.globalAlpha=.24;x.fillRect(-300,-300,W+600,H+600);x.restore()}
  (s.say||[]).forEach(a=>bubbleSay(x,lt,a));x.restore();
  if(s.rain!=null)moneyRain(x,lt,s.rain,34,5+i,4);if(s.burst!=null)burst(x,540,900,lt,s.burst,40,s.bcol||C.gold,7,1100,10);
  if(s.ph)phoneBig(x,lt,s.ph);if(s.doc)docBig(x,lt,s.doc);if(s.id)idCard(x,lt,s.id);if(s.list)listFx(x,lt,s.list);
  if(s.ov)s.ov(x,lt,t);if(s.num&&!window.COV)bigNum(x,lt,s.num);
  if(s.prev)popIn(x,lt,.05,null,()=>{pill(x,540,330,240,110,30,tc);tx(x,s.prev,540,336,80,C.ink)},{cy:330});
  if(s.tag&&!window.COV)popIn(x,lt,.05,null,()=>{x.font='800 56px Cairo';pill(x,540,330,x.measureText(s.tag).width+110,104,52,'rgba(0,0,0,.72)',s.tagC||null,5);tx(x,s.tag,540,334,56,C.paper,{w:800})},{cy:330});
  if(!window.COV)(s.lbl||[]).forEach(a=>slamL(x,lt,a));if(!window.COV)(s.st||[]).forEach(a=>{stampFx(x,lt,a);if(lt>a[0]+.12&&lt<a[0]+.4){x.fillStyle=`rgba(255,255,255,${.5*(1-prog(lt,a[0]+.12,.28))})`;x.fillRect(0,0,W,H)}});
  if(s.beat){const hb=Math.max(0,Math.sin(lt*7))**8;x.fillStyle=`rgba(255,40,40,${.16*hb})`;x.fillRect(0,0,W,H)}
  vignette(x,i===0?.42:.6)}});
 if(i){const ty=q.tr||(s.fb?'glitch':E.scenes[i-1]&&SC[i-1].fb?'flash':['zoom','whip','slideUp','whipL'][i%4]);TR.push({at:t0,dur:Math.min(ty==='zoom'?.4:.34,d*.8),type:ty})}SC[i].fb=s.fb});
const V=E.vote;SC.push({t0:tVote,t1:TIMING.duration+.01,draw(x,lt){const mini=(L,f)=>(c,t,y0,h)=>{const gy=y0+h-46;if(f&&f.bg)f.bg(c,t,gy);L.forEach(([a,X,k,o={}])=>act(c,[a,X,k,{...o,s:(o.s||.8),gy}],t));if(f&&f.fg)f.fg(c,t,gy)};
 outroSplit(x,lt,V.q||'وش بتسوي؟',V.a,V.b,mini(V.A,V.fA),mini(V.B,V.fB));
 const hl=(y0,col,a0,e0)=>{if(lt<a0||lt>e0+.2)return;const k=ease(prog(lt,a0,.25))*(1-prog(lt,e0,.2)),oth=y0===420?1020:420;x.save();x.globalAlpha=.5*k;x.fillStyle='#000';x.beginPath();x.roundRect(50,oth,980,560,40);x.fill();x.restore();x.save();x.globalAlpha=k;x.shadowColor=col;x.shadowBlur=50;x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.roundRect(46,y0-4,988,568,44);x.stroke();x.restore()};
 const r=i=>[LN[i].start-tVote,LN[i].end-tVote];hl(420,C.a,...r(iQ+1));hl(1020,C.b,...r(iQ+2))}});
TR.push({at:tVote,dur:.5,type:'circle',col:C.a});
[['whoosh',0,.5],['pop',.4,.55],['pop',.75,.55],['ding',LN[iQ+1].start-tVote,.35],['ding',LN[iQ+2].start-tVote,.35]].forEach(c=>CUES.push([c[0],+(tVote+c[1]).toFixed(3),c[2]]));
window.META={cues:CUES,b:[...starts,tVote],dur:TIMING.duration,mood:E.mood||0,amb:E.amb||'room'};
boot(SC,TR,(x,t)=>{if(window.COV)return;if(t<tVote){hud(x,t,'قرارك');captions(x,t)}grain(x,t,.06)});
// cover: hook frame + title + A/B
window.cover=()=>{window.COV=1;const c=E.cover;const at=c.s!=null?starts[c.s]+c.t:c.t;window.seek(at);const x=document.getElementById('c').getContext('2d');x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,620);g.addColorStop(0,'rgba(8,9,12,.92)');g.addColorStop(1,'rgba(8,9,12,0)');if(c.shade!==false){x.fillStyle=g;x.fillRect(0,0,W,620)}
 c.title.forEach((s,i)=>tx(x,s,540,250+i*150,130,i===c.title.length-1?C.gold:C.paper,{st:26,maxW:960}));
 const tg=(cx,l,col,s)=>{pill(x,cx,1690,470,140,34,col);tx(x,l+'  '+s,cx,1696,58,C.ink,{maxW:420})};tg(285,'A',C.a,c.a||V.a);tg(795,'B',C.b,c.b||V.b);logo(x,480,1840,60);tx(x,'قرارك',590,1840,54,C.paper,{w:700});window.COV=0};

// ===== shared helpers for ep11+ (phone, chat, labels, flashback, vote outro) =====
function bigPhone(x,cx,cy,sc,rot,fn,glow=1){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(sc,sc);
 x.shadowColor=`rgba(120,200,255,${.55*glow})`;x.shadowBlur=90;x.fillStyle='#0b0d12';x.beginPath();x.roundRect(-330,-600,660,1200,84);x.fill();x.shadowBlur=0;
 x.strokeStyle='#454c59';x.lineWidth=10;x.stroke();
 x.save();x.beginPath();x.roundRect(-300,-570,600,1140,62);x.clip();const g=x.createLinearGradient(0,-570,0,570);g.addColorStop(0,'#172a44');g.addColorStop(1,'#0a111d');x.fillStyle=g;x.fillRect(-300,-570,600,1140);
 fn(x);
 if(glow!==-1&&!window.NOCRACK){x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=3;const r=rnd(11);for(let i=0;i<8;i++){x.beginPath();let px=300,py=-570;x.moveTo(px,py);for(let k=0;k<5;k++){px-=18+r()*70;py+=14+r()*60*(i/3+.4);x.lineTo(px,py)}x.stroke()}}
 x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(-300,-570);x.lineTo(60,-570);x.lineTo(-300,200);x.fill();
 x.restore();x.fillStyle='#000';x.beginPath();x.roundRect(-70,-555,140,32,16);x.fill();x.restore()}
function statusBar(x,tm='11:47'){rich(x,[[tm,C.paper]],-200,-505,32,{weight:700});rich(x,[['▮▮▮ 🔋',C.paper]],190,-505,26,{weight:700})}
function cMsg(x,y,txt,k,opt={}){if(k<=0)return;const w=opt.w||500,h=opt.h||110,side=opt.side||1,cx=side*(300-w/2-24);x.save();x.globalAlpha=clamp(k*3);const s=lerp(.6,1,back(clamp(k)));x.translate(cx,y);x.scale(s,s);
 pill(x,0,0,w,h,30,opt.fill||'#22313f',opt.stroke||null,opt.lw||5);rich(x,[[txt,opt.col||C.paper]],0,4,opt.fs||38,{weight:800,maxW:w-40});x.restore()}
function chatHead(x,name,col){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-300,-470,600,110);x.fillStyle=col;x.beginPath();x.arc(220,-415,34,0,7);x.fill();rich(x,[[name,C.paper]],40,-412,38,{weight:800})}
function staff(x,t,gy,s,face,xs=[120,260,860,990]){xs.forEach((px,i)=>drawStick(x,{...BASE,...COW(i),x:px,y:gy-200*s,ground:gy,s,face:typeof face==='function'?face(i):face,look:px<540?1:-1,shadow:false},t+i*.3))}
// top label pill (below HUD)
function topLbl(x,lt,txt,stroke,t0=.05,y=290){popIn(x,lt,t0,null,()=>{x.save();x.font='900 54px Cairo';const w=Math.min(980,x.measureText(txt).width+120);x.restore();pill(x,540,y,w,110,50,'rgba(0,0,0,.85)',stroke||null,5);rich(x,[[txt,C.paper]],540,y+4,54,{weight:900,maxW:940})},{cy:y})}
// big slammed quote/headline
function slam(x,lt,t0,txt,y,fill,ink,size=62,rot=-.03){if(lt<t0)return;const k=prog(lt,t0,.2);x.save();x.translate(540,y);x.rotate(rot);const s=lerp(1.5,1,ease(k));x.scale(s,s);x.globalAlpha=clamp(k*4);
 x.font=`900 ${size}px Cairo`;const w=Math.min(1000,x.measureText(txt).width+90);x.restore();x.save();x.translate(540,y);x.rotate(rot);x.scale(lerp(1.5,1,ease(k)),lerp(1.5,1,ease(k)));x.globalAlpha=clamp(k*4);pill(x,0,0,w,size*2.6,30,fill);rich(x,[[txt,ink]],0,size*.1,size,{maxW:w-50});x.restore()}
function hitFlash(x,lt,t0,col='255,255,255',dur=.25,al=.5){if(lt>t0&&lt-t0<dur){x.fillStyle=`rgba(${col},${al*(1-(lt-t0)/dur)})`;x.fillRect(0,0,W,H)}}
function flashFx(x,lt,label){x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<H;i+=6)x.fillRect(0,i,W,2);vhs(x,lt,label)}
function bigFace(x,lt,p,cx,headY,s){return drawStick(x,{...BASE,...p,x:cx,y:headY+196*s,ground:null,s},lt)}
function darkBg(x,c1='#07090d',c2='#121722'){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-600,-600,W+1200,H+1200)}
// vote outro with A/B highlight synced to lines iA,iB and CTA line iC; s0 = scene start
function voteOutro(x,lt,s0,q,aTxt,bTxt,drawA,drawB,iA,iB,iC,cta){const zz=1+.02*Math.sin(lt*1.3);x.save();x.translate(540,960);x.scale(zz,zz);x.translate(-540,-960);
 outroSplit(x,lt,q,aTxt,bTxt,drawA,drawB);x.restore();
 const aS=Ls(iA)-s0,aE=Le(iA)-s0,bS=Ls(iB)-s0,bE=Le(iB)-s0;
 const hl=(y0,col,a0,e0)=>{if(lt<a0||lt>e0+.2)return;const k=ease(prog(lt,a0,.25))*(1-prog(lt,e0,.2));const oth=y0===420?1020:420;
  x.save();x.globalAlpha=.55*k;x.fillStyle='#000';x.beginPath();x.roundRect(50,oth,980,560,40);x.fill();x.restore();
  x.save();x.globalAlpha=k*(.7+.3*Math.sin(lt*10));x.shadowColor=col;x.shadowBlur=50;x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.roundRect(46,y0-4,988,568,44);x.stroke();x.restore();
  if(lt-a0<.3){const q2=1-(lt-a0)/.3;x.save();x.globalAlpha=.35*q2;x.fillStyle=col;x.fillRect(0,0,W,H);x.restore()}};
 hl(420,C.a,aS,aE);hl(1020,C.b,bS,bE);
 if(iC!=null){const fk=Ls(iC)-s0;if(lt>fk)popIn(x,lt,fk,null,()=>{pill(x,540,1850,980,84,42,C.gold);rich(x,[[cta,C.ink]],540,1854,36,{weight:900,maxW:930})},{cy:1850})}}
// science reveal scene: two result cards + brain fact
function brain(x,cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#f29bb5';x.strokeStyle='#b85776';x.lineWidth=8;
 x.beginPath();x.ellipse(0,0,170,130,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(0,-125);x.lineTo(0,125);x.stroke();
 for(let i=0;i<5;i++){x.beginPath();x.arc(-90+i*45,-30+(i%2)*40,40,Math.PI*.2,Math.PI*1.1);x.stroke()}
 const p=.5+.5*Math.sin(t*6);x.globalAlpha=p;x.fillStyle=C.red;x.beginPath();x.arc(60,-20,40,0,7);x.fill();x.restore()}
function revealScene(x,lt,s0,iRA,iRB,iSci,iC,aRes,bRes,fact,cta){darkBg(x,'#0b0f18','#151b28');
 popIn(x,lt,.02,null,()=>{rich(x,[['وش يقول اختيارك عنك؟ 🔍',C.gold]],540,250,64,{stroke:12,maxW:960})},{cy:250});
 const card=(y,col,l,txt,t0)=>{if(lt<t0)return;const k=ease(prog(lt,t0,.3));x.save();x.translate((1-k)*(l==='A'?W:-W),0);pill(x,540,y,960,300,40,col+'22',col,8);pill(x,940,y-100,110,110,26,col);x.fillStyle=C.ink;x.font='900 76px Cairo';x.textAlign='center';x.textBaseline='middle';x.fillText(l,940,y-94);
  rich(x,[[txt,C.paper]],520,y+20,50,{weight:800,maxW:780});x.restore()};
 card(560,C.a,'A',aRes,Ls(iRA)-s0);card(920,C.b,'B',bRes,Ls(iRB)-s0);
 const ts=Ls(iSci)-s0;if(lt>ts){const k=ease(prog(lt,ts,.3));x.save();x.globalAlpha=k;brain(x,540,1270,lerp(.5,.75,k),lt);pill(x,540,1520,980,190,36,'rgba(255,197,61,.14)',C.gold,5);rich(x,[['🧠 ',C.paper],[fact,C.paper]],540,1524,44,{weight:800,maxW:920});x.restore()}
 if(iC!=null){const fk=Ls(iC)-s0;if(lt>fk)popIn(x,lt,fk,null,()=>{pill(x,540,1820,960,90,45,C.gold);rich(x,[[cta,C.ink]],540,1824,42,{weight:900,maxW:920})},{cy:1820})}
 vignette(x,.5)}
// characters & small props shared by ep12+
const DAD={ghutra:'#ECE8E0',col:'#d8d2c6',glasses:true};
const BULLY={col:'#d6cfc2',ghutra:'#e8e2d6'};
const SIS={col:'#e6dcef'};
function hijab(x,j,s,col='#4a3a78'){const R=46*s,[hx,hy]=j.head;x.save();x.fillStyle=col;x.strokeStyle='#8a78c0';x.lineWidth=4*s;x.beginPath();x.arc(hx,hy-R*.08,R*1.34,0,7);x.arc(hx,hy+R*.1,R*.9,0,7,true);x.fill('evenodd');x.beginPath();x.arc(hx,hy-R*.08,R*1.34,Math.PI*.15,Math.PI*.85,true);x.stroke();x.beginPath();x.moveTo(hx-R*1.25,hy+R*.4);x.quadraticCurveTo(hx,hy+R*1.9,hx+R*1.25,hy+R*.4);x.lineTo(hx+R*.85,hy+R*.6);x.quadraticCurveTo(hx,hy+R*1.25,hx-R*.85,hy+R*.6);x.closePath();x.fill();x.restore()}
function scar(x,j,s){const R=46*s,[hx,hy]=j.head;x.save();x.strokeStyle='#b5523e';x.lineWidth=5*s;x.lineCap='round';x.beginPath();x.moveTo(hx+R*.2,hy-R*.6);x.lineTo(hx+R*.55,hy-R*.05);x.stroke();for(let i=0;i<3;i++){const t=i/3+.15;x.beginPath();x.moveTo(hx+R*(.2+.35*t)-6*s,hy-R*(.6-.55*t)+3*s);x.lineTo(hx+R*(.2+.35*t)+6*s,hy-R*(.6-.55*t)-3*s);x.stroke()}x.restore()}
function ring(x,cx,cy,s,t,crack=0){x.save();x.translate(cx,cy);x.scale(s,s);x.shadowColor=C.gold;x.shadowBlur=40;x.strokeStyle=C.gold;x.lineWidth=26;x.beginPath();x.ellipse(0,40,110,90,0,0,7);x.stroke();x.shadowBlur=0;
 x.fillStyle='#bfefff';x.beginPath();x.moveTo(0,-110);x.lineTo(50,-60);x.lineTo(0,-20);x.lineTo(-50,-60);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=5;x.stroke();
 const sp=.5+.5*Math.sin(t*8);x.fillStyle=`rgba(255,255,255,${sp})`;x.beginPath();x.arc(30,-80,10,0,7);x.fill();
 if(crack>0){x.strokeStyle=C.red;x.lineWidth=8;x.beginPath();x.moveTo(-110,40);let px=-110;for(let i=0;i<6&&i<crack*6;i++){px+=37;x.lineTo(px,40+(i%2?-30:30))}x.stroke()}x.restore()}
function dallah(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=C.gold;x.beginPath();x.moveTo(-40,60);x.quadraticCurveTo(-60,-10,-20,-40);x.lineTo(20,-40);x.quadraticCurveTo(60,-10,40,60);x.closePath();x.fill();x.fillRect(-25,-70,50,30);x.beginPath();x.moveTo(-30,-30);x.quadraticCurveTo(-110,-60,-100,-110);x.lineTo(-90,-110);x.quadraticCurveTo(-90,-60,-30,-10);x.fill();x.restore()}
function majlisBg(x,t){darkBg(x,'#2a1d12','#140e09');x.fillStyle='#5a2a20';x.fillRect(-600,1380,W+1200,900);x.fillStyle='#7a3a2a';for(let i=0;i<8;i++)x.fillRect(-60+i*170,1380,120,24);
 x.fillStyle='#3a2a1a';x.fillRect(-600,1180,W+1200,200);x.fillStyle='rgba(255,197,61,.08)';x.beginPath();x.arc(540,500,700,0,7);x.fill()}
function bedroomNight(x,t){darkBg(x,'#05070c','#0e1320');x.fillStyle='#16223a';x.fillRect(700,300,300,420);x.strokeStyle='#22324e';x.lineWidth=14;x.strokeRect(700,300,300,420);x.beginPath();x.moveTo(850,300);x.lineTo(850,720);x.stroke();
 x.fillStyle='rgba(200,220,255,.9)';x.beginPath();x.arc(930,380,30,0,7);x.fill();x.fillStyle='#0b0f1a';x.fillRect(-600,1450,W+1200,800)}
function backpack(x,cx,cy,s,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#2f6fb3';x.beginPath();x.roundRect(-70,-90,140,180,30);x.fill();x.fillStyle='#24578d';x.beginPath();x.roundRect(-50,0,100,70,16);x.fill();x.strokeStyle='#1b3e66';x.lineWidth=10;x.beginPath();x.arc(0,-90,40,Math.PI,0);x.stroke();x.restore()}
const TEACH={col:'#e4ddd0',glasses:true,ghutra:'#f2efe8'};
function paper(x,cx,cy,s,rot,fn){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=40;x.fillStyle='#f3efe6';x.fillRect(-300,-400,600,800);x.shadowBlur=0;fn(x);x.restore()}
function lines6(x,y0,n=6){x.fillStyle='#c9c2b4';for(let i=0;i<n;i++)x.fillRect(-240,y0+i*50,480-(i%3)*70,14)}
function pen(x,cx,cy,s,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#1f4fb0';x.fillRect(-14,-220,28,200);x.fillStyle=C.gold;x.fillRect(-14,-230,28,20);x.fillStyle='#ddd';x.beginPath();x.moveTo(-14,-20);x.lineTo(14,-20);x.lineTo(0,20);x.closePath();x.fill();x.restore()}
function wheelDash(x,t){darkBg(x,'#1a2230','#0d1118');x.fillStyle='#8fb3d9';x.fillRect(60,260,960,520);x.fillStyle='#b9d3ec';x.fillRect(60,560,960,220);x.fillStyle='#55606e';x.fillRect(-100,600+Math.sin(t)*2,1280,30);
 x.fillStyle='#141a22';x.beginPath();x.moveTo(-100,780);x.lineTo(1180,780);x.lineTo(1180,2000);x.lineTo(-100,2000);x.fill();x.strokeStyle='#2a3240';x.lineWidth=36;x.beginPath();x.arc(560,1180,230,0,7);x.stroke();x.lineWidth=24;x.beginPath();x.moveTo(330,1180);x.lineTo(790,1180);x.moveTo(560,1180);x.lineTo(560,1410);x.stroke()}
function checkBox(x,cx,cy,txt,col,on,k){x.save();x.globalAlpha=k;pill(x,cx,cy,360,140,24,on?col+'33':'rgba(255,255,255,.06)',col,6);x.strokeStyle=col;x.lineWidth=8;x.strokeRect(cx+100,cy-35,70,70);if(on){x.beginPath();x.moveTo(cx+110,cy);x.lineTo(cx+130,cy+25);x.lineTo(cx+165,cy-30);x.stroke()}rich(x,[[txt,C.paper]],cx-40,cy+4,58,{});x.restore()}
function photo(x,cx,cy,s,rot,t){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#fff';x.fillRect(-170,-210,340,420);x.fillStyle='#bcd6e8';x.fillRect(-150,-190,300,300);const j=drawStick(x,{...BASE,...KID,...P.stand,x:0,y:40,ground:null,s:.75,face:'happy',look:0,shadow:false},t);hijab(x,j,.75,'#d77aa0');x.fillStyle='#333';x.font='700 30px Cairo';x.textAlign='center';x.fillText('بنتي ❤️',0,175);x.restore()}
function ltr(x,txt,cx,cy,size,col,w=900){x.save();x.direction='ltr';x.font=`${w} ${size}px Cairo`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(txt,cx,cy);x.restore()}
const BANKER={tie:'#1d6fd1',glasses:true,col:'#e9e4da'};
function atm(x,cx,cy,s,t,amount,flow=0){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#39414d';x.beginPath();x.roundRect(-300,-420,600,840,30);x.fill();x.fillStyle='#2a3039';x.fillRect(-260,-380,520,300);
 x.fillStyle='#0f2a1c';x.fillRect(-240,-360,480,260);ltr(x,amount,0,-230,96,C.gold);x.fillStyle='#555';for(let i=0;i<12;i++)x.fillRect(-200+(i%3)*90,-40+Math.floor(i/3)*60,70,44);
 x.fillStyle='#111';x.fillRect(-220,240,440,40);
 for(let i=0;i<Math.floor(flow*9);i++){const k=((t*1.6+i*.13)%1);x.save();x.translate(-100+(i%5)*50,260+k*300);x.rotate((i%3-1)*.4+k);x.fillStyle=i%2?'#5fae6a':'#6cbb76';x.fillRect(-60,-30,120,60);x.fillStyle='#2e6b37';x.font='900 22px Cairo';x.textAlign='center';x.fillText('500',0,8);x.restore()}
 x.restore()}
function carInterior(x,t){darkBg(x,'#1c2533','#0d1118');x.fillStyle='#2f4560';x.fillRect(60,300,960,520);x.fillStyle='#41617f';for(let i=0;i<5;i++)x.fillRect(((i*260-t*400)%1300)-100,560,120,60);x.fillStyle='#141a22';x.fillRect(-100,820,1280,1300)}

// flood helpers (from E10)
function storm(x,t,flashAt=[]){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#131a24');x.fillStyle=g;x.fillRect(-600,-600,W+1200,H+1200);
 x.fillStyle='rgba(40,48,62,.8)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(i*190-60,140+Math.sin(i*2)*40+Math.sin(t*.4+i)*8,200,90,0,0,7);x.fill()}
 flashAt.forEach(f=>{const d=t-f;if(d>=0&&d<.35){x.save();x.globalAlpha=(1-d/.35)*.55;x.fillStyle='#cfe3ff';x.fillRect(-600,-600,W+1200,H+1200);x.restore();
  x.save();x.globalAlpha=1-d/.35;x.strokeStyle='#eaf3ff';x.lineWidth=7;x.beginPath();let px=760,py=0;x.moveTo(px,py);const r=rnd(Math.floor(f*10));for(let k=0;k<7;k++){px+=(r()-.5)*140;py+=90;x.lineTo(px,py)}x.stroke();x.restore()}})}
function water(x,lvl,t,al=.92,col='#5a4128'){x.save();x.globalAlpha=al;const g=x.createLinearGradient(0,lvl,0,H);g.addColorStop(0,col);g.addColorStop(1,'#20160c');x.fillStyle=g;x.beginPath();x.moveTo(-200,H+300);x.lineTo(-200,lvl);
 for(let px=-200;px<=W+200;px+=20)x.lineTo(px,lvl+Math.sin(px*.012+t*4)*16+Math.sin(px*.031-t*6)*8);x.lineTo(W+200,H+300);x.closePath();x.fill();
 x.strokeStyle='rgba(230,210,170,.55)';x.lineWidth=6;x.beginPath();for(let px=-200;px<=W+200;px+=20){const y=lvl+Math.sin(px*.012+t*4)*16+Math.sin(px*.031-t*6)*8;px==-200?x.moveTo(px,y):x.lineTo(px,y)}x.stroke();
 x.fillStyle='rgba(240,225,190,.35)';const r=rnd(3);for(let i=0;i<26;i++){const fx=((r()*W*1.4+t*(120+r()*160))%(W+200))-100;x.beginPath();x.ellipse(fx,lvl+20+r()*80,18+r()*30,5,0,0,7);x.fill()}x.restore()}
function car(x,cx,cy,s,rot,t,heads=true){x.save();x.translate(cx,cy+Math.sin(t*2.2)*8);x.rotate(rot+Math.sin(t*1.7)*.02);x.scale(s,s);
 x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;x.fillStyle='#b9312b';x.beginPath();x.roundRect(-430,-120,860,200,50);x.fill();x.shadowBlur=0;
 x.fillStyle='#a32822';x.beginPath();x.moveTo(-260,-120);x.lineTo(-170,-290);x.lineTo(210,-290);x.lineTo(320,-120);x.closePath();x.fill();
 x.fillStyle='#22303d';x.beginPath();x.moveTo(-225,-130);x.lineTo(-155,-265);x.lineTo(20,-265);x.lineTo(20,-130);x.closePath();x.fill();x.beginPath();x.moveTo(45,-130);x.lineTo(45,-265);x.lineTo(195,-265);x.lineTo(285,-130);x.closePath();x.fill();
 if(heads){const hd=(hx,hy,r,gh,face)=>{x.fillStyle=C.paper;x.beginPath();x.arc(hx,hy,r,0,7);x.fill();if(gh){x.fillStyle=gh;x.beginPath();x.arc(hx,hy-r*.2,r*1.08,Math.PI,0);x.fill()}x.fillStyle=C.ink;x.beginPath();x.arc(hx-r*.3,hy,r*.12,0,7);x.arc(hx+r*.3,hy,r*.12,0,7);x.fill();x.lineWidth=r*.1;x.strokeStyle=C.ink;x.beginPath();x.ellipse(hx,hy+r*.45,r*.15,r*.2,0,0,7);x.stroke()};
  hd(170,-195,46,'#ECE8E0');hd(-90,-180,32,null)}
 x.fillStyle='#0c0d10';[[-270,80],[270,80]].forEach(([wx,wy])=>{x.beginPath();x.arc(wx,wy,78,0,7);x.fill()});x.fillStyle='#ffd27a';x.beginPath();x.ellipse(415,-40,22,30,0,0,7);x.fill();x.restore()}
function clock(x,cx,cy,sec,k){x.save();x.translate(cx,cy);const s=lerp(1.5,1,back(k));x.scale(s,s);x.globalAlpha=clamp(k*2);pill(x,0,0,520,200,40,'rgba(0,0,0,.85)',C.red,8);
 const v=Math.max(0,Math.ceil(sec));rich(x,[[`00:${String(v).padStart(2,'0')}`,C.red]],0,8,130,{});x.restore()}

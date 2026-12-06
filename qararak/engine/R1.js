// ===== Relaunch (Dec 2026) series helpers: night HUD, recap card, phone UIs, vote outro with one-word CTA =====
// characters: plain round heads only (no agal / no shemagh)
window.NOCRACK=1;
function crowd(x,t,gy,s,face,xs){const cols=['#e6dccb','#d9cfbe','#efe5d4','#ddd3c2'];xs.forEach((px,i)=>drawStick(x,{...BASE,...P.armsCross,col:cols[i%4],glasses:i%3===1,x:px,y:gy-200*s,ground:gy,s,face,look:px<540?1:-1,shadow:false},t+i*.3))}
const HERO={col:'#f3e8d6'};
const AF={col:'#ECE6DC',glasses:true,tie:C.red};          // أبو فهد
const GUARD={col:'#e6dccb',cap:'#2b3a55'};
const fmt2=n=>String(Math.floor(n)).padStart(2,'0');
// clock: list of [t, minutesSinceMidnight]; returns "h:mm"
function clockAt(t,keys){let m=keys[0][1];for(const [kt,km] of keys)if(t>=kt)m=km;const h=Math.floor(m/60)%12||12;return h+':'+fmt2(m%60)}
// NIGHT HUD (always on): top-right box (label + big clock), top-left counter
function nightHUD(x,t,o){const k=ease(prog(t,0,.3));x.save();x.globalAlpha=k;
 // box
 x.save();x.translate(1040,96);x.font='800 34px Cairo';const lw=Math.max(300,x.measureText(o.label).width+80);x.restore();
 const bx=1040-lw,by=96,bh=170;pill(x,bx+lw/2,by+bh/2,lw,bh,26,'rgba(5,7,12,.78)','rgba(255,255,255,.22)',3);
 const on=Math.sin(t*6)>-.2;x.fillStyle=on?'#ff3b30':'#6b1a16';x.beginPath();x.arc(1040-34,by+44,11,0,7);x.fill();
 x.save();x.direction='rtl';x.font='800 34px Cairo';x.fillStyle='#f2f2f2';x.textAlign='right';x.textBaseline='middle';x.fillText(o.label,1040-58,by+46);x.restore();
 x.save();x.direction='ltr';x.font='900 76px Cairo';x.fillStyle='#ffffff';x.textAlign='right';x.textBaseline='middle';x.shadowColor='rgba(255,255,255,.35)';x.shadowBlur=14;x.fillText(clockAt(t,o.clock)+' AM',1040-30,by+118);x.restore();
 // counter (top-left)
 const c=o.counter(t);if(c){x.save();x.textAlign='center';x.direction='rtl';x.font='800 34px Cairo';x.fillStyle='#d7d7d7';x.textBaseline='middle';x.fillText(c.label,170,by+40);
  const pulse=c.flash!=null&&t>=c.flash&&t-c.flash<.5?1+.35*(1-(t-c.flash)/.5):1;x.translate(170,by+112);x.scale(pulse,pulse);x.direction=c.ltr?'ltr':'rtl';x.font=`900 ${c.size||72}px Cairo`;x.fillStyle=c.col||C.gold;x.shadowColor=c.col||C.gold;x.shadowBlur=18;x.fillText(c.value,0,0);x.restore()}
 // brand mark
 x.save();x.globalAlpha*=.75;logo(x,540,130,46);x.restore();
 x.restore()}
// countdown value from seconds left
const mmss=s=>fmt2(Math.max(0,s)/60)+':'+fmt2(Math.max(0,s)%60);
// "أغلبكم قال" recap card + top comment card (first 2s of part 2+, or callback)
function recapCard(x,lt,t0,choice,pct,comment,likes,src,y=560){if(lt<t0)return;const k=back(prog(lt,t0,.35));x.save();x.globalAlpha=clamp((lt-t0)*4);
 x.translate(540,y);x.scale(lerp(.7,1,k),lerp(.7,1,k));pill(x,0,0,900,190,30,'#ffffff');
 rich(x,[['أغلبكم قال: ','#15161a'],[choice,'#d1281e']],0,-34,54,{weight:900,maxW:820});
 pill(x,0,46,800,30,15,'#e9e6e1');const f=easeIO(prog(lt,t0+.25,.8))*pct/100;x.save();x.beginPath();x.roundRect(400-800*f,31,800*f,30,15);x.fillStyle='#e5484d';x.fill();x.restore();
 x.save();x.direction='ltr';x.font='900 40px Cairo';x.fillStyle='#d1281e';x.textAlign='center';x.textBaseline='middle';if(window.SHOWPCT)x.fillText(Math.round(pct*easeIO(prog(lt,t0+.25,.8)))+'%',-400+60,-34);x.restore();x.restore();
 if(comment&&lt>t0+.6){const k2=back(prog(lt,t0+.6,.35));x.save();x.globalAlpha=clamp((lt-t0-.6)*4);x.translate(540,y+250);x.scale(lerp(.7,1,k2),lerp(.7,1,k2));
  pill(x,0,0,900,190,30,'rgba(24,30,48,.96)','rgba(255,197,61,.5)',3);
  rich(x,[['أعلى تعليق · '+src+' · ❤ '+likes,C.gold]],0,-44,34,{weight:800});rich(x,[[comment,'#f3f3f3']],0,26,48,{weight:800,maxW:830});x.restore()}}
// incoming call screen inside bigPhone
function callScreen(x,lt,name,sub='مكالمة واردة…'){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-300,-570,600,1140);statusBar(x,'');
 rich(x,[[sub,'#b9c3d3']],0,-330,40,{weight:700});rich(x,[[name,'#fff']],0,-250,84,{weight:900});
 const r=1+.12*Math.max(0,Math.sin(lt*9));x.save();x.translate(0,-30);x.scale(r,r);x.fillStyle='#2a3550';x.beginPath();x.arc(0,0,120,0,7);x.fill();x.restore();
 drawStick(x,{...BASE,...AF,x:0,y:110,ground:null,s:1.1,face:'angry',look:0,shadow:false},lt);
 for(let i=0;i<3;i++){const q=((lt*1.2+i/3)%1);x.save();x.globalAlpha=(1-q)*.5;x.strokeStyle='#7bd88f';x.lineWidth=6;x.beginPath();x.arc(0,-30,130+q*170,0,7);x.stroke();x.restore()}
 const bt=(cx,col,rot)=>{x.save();x.translate(cx,420);x.fillStyle=col;x.beginPath();x.arc(0,0,70,0,7);x.fill();x.rotate(rot);x.strokeStyle='#fff';x.lineWidth=16;x.lineCap='round';x.beginPath();x.arc(0,8,30,Math.PI*1.15,Math.PI*1.85);x.stroke();x.restore()};
 bt(-170,'#e5484d',Math.PI);bt(170,'#30c25a',0)}
// whatsapp style chat inside bigPhone. msgs=[[txt,t0,side(-1 them / 1 me), opt]]
function waScreen(x,lt,name,status,msgs,o={}){x.fillStyle='#0b141a';x.fillRect(-300,-570,600,1140);statusBar(x,'');
 x.fillStyle='#1f2c34';x.fillRect(-300,-470,600,120);x.fillStyle=o.avCol||'#cfc6b6';x.beginPath();x.arc(230,-410,38,0,7);x.fill();
 x.save();x.translate(230,-410);x.fillStyle='#15161a';x.beginPath();x.arc(-12,-4,5,0,7);x.arc(12,-4,5,0,7);x.fill();x.restore();
 rich(x,[[name,'#fff']],60,-428,40,{weight:900});rich(x,[[status,o.statusCol||'#8aa0ad']],60,-384,28,{weight:700});
 let y=-260;msgs.forEach(m=>{const k=prog(lt,m[1],.3);if(k<=0)return;const op=m[3]||{};cMsg(x,y,m[0],k,{w:op.w||520,h:op.h||110,fs:op.fs||36,fill:m[2]<0?'#1f2c34':'#005c4b',side:m[2]<0?1:-1,stroke:op.stroke,lw:3});y+=(op.h||110)+26});
 if(o.typing!=null&&lt>o.typing[0]&&lt<o.typing[1]){x.save();pill(x,180,y+20,150,74,37,'#1f2c34');for(let k=0;k<3;k++){x.fillStyle='#8aa0ad';x.beginPath();x.arc(150+k*30,y+20-10*Math.max(0,Math.sin(lt*9-k*.9)),9,0,7);x.fill()}x.restore()}}
// glow on the hero's face from a phone (night look)
function faceGlow(x,cx,cy,r=420,al=.45){const g=x.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,`rgba(255,190,110,${al})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function nightRoom(x,t){darkBg(x,'#04060b','#0d1220');x.fillStyle='#101828';x.fillRect(640,330,330,430);x.strokeStyle='#1b2740';x.lineWidth=16;x.strokeRect(640,330,330,430);x.beginPath();x.moveTo(805,330);x.lineTo(805,760);x.stroke();
 x.fillStyle='rgba(210,225,255,.85)';x.beginPath();x.arc(900,410,26,0,7);x.fill();x.fillStyle='#0a0e18';x.fillRect(-600,1480,W+1200,900);
 x.fillStyle='#1a2236';x.fillRect(90,1250,900,160);x.fillStyle='#232d46';x.fillRect(90,1210,900,60);x.fillStyle='#d8d3c8';x.beginPath();x.roundRect(120,1170,220,70,30);x.fill()}
// window POV: street below, parked car, lamp
function windowPOV(x,lt,carLights=0){bgNight(x,lt,{gy:1560,seed:7});lamp(x,300,1560,lt,.9);x.save();x.translate(640,1470);x.scale(.62,.62);x.translate(-540,-1250);car(x,540,1250,1,0,lt,carLights>0);x.restore();
 // window frame
 x.fillStyle='#05070b';x.fillRect(-600,-600,W+1200,300);x.fillRect(-600,1700,W+1200,600);x.fillRect(-600,-600,700,H+1200);x.fillRect(980,-600,700,H+1200);
 x.strokeStyle='#121826';x.lineWidth=30;x.strokeRect(100,-300,880,2000);x.beginPath();x.moveTo(540,-300);x.lineTo(540,1700);x.stroke();
 x.fillStyle='rgba(140,170,220,.05)';x.fillRect(100,-300,880,2000)}
// paper rule sign on a door
function ruleSign(x,cx,cy,s,lt,t0,lines){x.save();x.translate(cx,cy);x.rotate(-.02);x.scale(s,s);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=30;x.fillStyle='#efe7d2';x.fillRect(-330,-240,660,480);x.shadowBlur=0;
 x.fillStyle='#b32018';x.fillRect(-330,-240,660,90);rich(x,[['⚠️ تنبيه',C.paper]],0,-192,52,{weight:900});
 lines.forEach((l,i)=>{const k=prog(lt,t0+i*.45,.4);if(k<=0)return;x.save();x.globalAlpha=k;rich(x,[[l[0],l[1]||'#1a1a1a']],0,-80+i*92,l[2]||50,{weight:900,maxW:600});x.restore()});
 rich(x,[['— إدارة العمارة','#555']],120,200,30,{weight:700});x.fillStyle='#888';x.beginPath();x.arc(0,-226,10,0,7);x.fill();x.restore()}
// apartment door (front view) with number and peephole
function aptDoor(x,cx,gy,num,lt,shk=0){const[sx,sy]=shk?shake(lt,shk,.25,10):[0,0];x.save();x.translate(sx,sy);x.fillStyle='#0d0f15';x.fillRect(cx-330,gy-1000,660,1000);x.fillStyle='#3a2a1d';x.fillRect(cx-280,gy-960,560,960);
 x.strokeStyle='#2a1e14';x.lineWidth=10;x.strokeRect(cx-240,gy-900,480,380);x.strokeRect(cx-240,gy-470,480,420);
 x.fillStyle='#c9a86a';x.beginPath();x.arc(cx+200,gy-470,22,0,7);x.fill();x.fillRect(cx+170,gy-478,60,16);
 x.fillStyle='#111';x.beginPath();x.arc(cx,gy-760,18,0,7);x.fill();x.strokeStyle='#c9a86a';x.lineWidth=5;x.stroke();
 pill(x,cx,gy-860,150,70,10,'#c9a86a');ltr(x,num,cx,gy-856,44,'#2a1e14');x.restore()}
// corridor seen through a fisheye peephole; fn draws what's in the corridor
function peephole(x,lt,fn,bgi){x.fillStyle='#000';x.fillRect(0,0,W,H);x.save();x.beginPath();x.arc(540,900,470,0,7);x.clip();
 x.translate(540,900);x.scale(1.08+.02*Math.sin(lt*2),1.08);x.translate(-540,-900);
 const g=x.createLinearGradient(0,400,0,1400);g.addColorStop(0,'#2a2416');g.addColorStop(1,'#0c0b08');x.fillStyle=g;x.fillRect(0,0,W,H);if(bgi&&ok(bgi))still(x,bgi,lt,4,{z0:1.1,z1:1.16,dark:.2});
 const fl=.75+.25*(Math.sin(lt*23)>.85?0:1);x.fillStyle=`rgba(255,220,150,${.18*fl})`;x.beginPath();x.ellipse(540,480,260,60,0,0,7);x.fill();
 if(!(bgi&&ok(bgi))){x.fillStyle='#16130d';x.fillRect(0,1200,W,600)}fn(x,lt);
 const v=x.createRadialGradient(540,900,200,540,900,480);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.95)');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore();
 x.strokeStyle='#1a1a1a';x.lineWidth=30;x.beginPath();x.arc(540,900,480,0,7);x.stroke()}
// old neighbour lady (plain round head + dark headscarf, no face cover)
const OLDL={col:'#eadfcc'};
function oldLady(x,lt,cx,gy,s,face='sad',pose=P.stand){const p={...BASE,...OLDL,...pose,x:cx,y:gy-200*s,ground:gy,s,face,look:0,shadow:false};const j0=joints(p);
 const R=46*s,[hx,hy]=j0.head;x.save();x.fillStyle='#3a3344';x.strokeStyle='#5c5268';x.lineWidth=4*s;x.beginPath();x.moveTo(hx-R*1.2,hy+R*.2);x.lineTo(hx-R*1.9,gy-10*s);x.lineTo(hx+R*1.9,gy-10*s);x.lineTo(hx+R*1.2,hy+R*.2);x.closePath();x.fill();
 x.stroke();x.beginPath();x.arc(hx,hy,R*1.38,0,7);x.fill();x.stroke();x.restore();
 const j=drawStick(x,p,lt);if(face==='sad')tear(x,hx-R*.36,hy+R*.1,lt,s);return j}
// photo card (e.g. hospital) inside chat
function hospitalPhoto(x,lt,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);pill(x,0,0,480,360,18,'#cfe3ea');x.fillStyle='#e8f2f5';x.fillRect(-220,-160,440,320);
 x.fillStyle='#fff';x.fillRect(-190,30,380,70);x.fillStyle='#9cc3d4';x.fillRect(-190,60,380,40);
 drawStick(x,{...BASE,col:'#efe9dd',rot:-90,head:0,aL1:-10,aL2:-5,aR1:10,aR2:5,lL1:-4,lL2:-2,lR1:4,lR2:2,x:40,y:20,ground:null,s:.5,face:'closed',shadow:false},lt);
 x.strokeStyle='#7a8a95';x.lineWidth=5;x.beginPath();x.moveTo(160,-150);x.lineTo(160,40);x.stroke();x.fillStyle='#bfe0ff';x.fillRect(140,-150,40,60);
 const hb=(lt*1.3)%1;x.strokeStyle='#3ddc84';x.lineWidth=4;x.beginPath();x.moveTo(-200,-110);x.lineTo(-120,-110);x.lineTo(-100,-150+hb*10);x.lineTo(-80,-70);x.lineTo(-60,-110);x.lineTo(0,-110);x.stroke();x.restore()}
// vote outro with one-word comment CTA (report rule: «علّق بكلمة وحدة»)
function outroR(x,lt,q,aTxt,bTxt,drawA,drawB,cta){darkBg(x,'#05070c','#10141f');
 const pa=ease(prog(lt,.15,.45)),pb=ease(prog(lt,.4,.45));
 const panel=(y0,h,col,k,dir,txt,letter,fn)=>{x.save();x.translate(dir*(1-k)*W,0);x.beginPath();x.roundRect(50,y0,980,h,40);x.fillStyle=col+'22';x.fill();x.lineWidth=8;x.strokeStyle=col;x.stroke();x.clip();fn(x,lt,y0,h);x.restore();
  x.save();x.translate(dir*(1-k)*W,0);pill(x,945,y0+90,120,120,28,col);x.fillStyle=C.ink;x.font='900 86px Cairo';x.textAlign='center';x.textBaseline='middle';x.fillText(letter,945,y0+96);rich(x,[[txt,C.paper]],480,y0+92,66,{stroke:12,maxW:700});x.restore()};
 popIn(x,lt,0,null,()=>rich(x,[[q,C.paper]],540,330,84,{stroke:14,maxW:960}),{cy:330});
 panel(440,540,C.a,pa,1,aTxt,'A',drawA);panel(1020,540,C.b,pb,-1,bTxt,'B',drawB);
 popIn(x,lt,1.0,null,()=>{pill(x,540,1680,960,120,60,C.gold);rich(x,[[cta,C.ink]],540,1684,50,{weight:900,maxW:900});
  x.save();x.strokeStyle=C.gold;x.lineWidth=10;x.lineCap='round';const yy=1760+Math.sin(lt*8)*12;x.beginPath();x.moveTo(540,yy);x.lineTo(540,yy+56);x.moveTo(510,yy+28);x.lineTo(540,yy+58);x.lineTo(570,yy+28);x.stroke();x.restore()},{cy:1680})}
function voteR(x,lt,s0,q,aTxt,bTxt,drawA,drawB,iA,iB,cta){outroR(x,lt,q,aTxt,bTxt,drawA,drawB,cta);
 const hl=(y0,col,a0,e0)=>{if(lt<a0||lt>e0+.2)return;const k=ease(prog(lt,a0,.25))*(1-prog(lt,e0,.2));const oth=y0===440?1020:440;
  x.save();x.globalAlpha=.55*k;x.fillStyle='#000';x.beginPath();x.roundRect(50,oth,980,540,40);x.fill();x.restore();
  x.save();x.globalAlpha=k*(.7+.3*Math.sin(lt*10));x.shadowColor=col;x.shadowBlur=50;x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.roundRect(46,y0-4,988,548,44);x.stroke();x.restore()};
 hl(440,C.a,Ls(iA)-s0,Le(iA)-s0);hl(1020,C.b,Ls(iB)-s0,Le(iB)-s0)}
// runner: S scenes; HUD config; outro from line qi
function runR(S,qi,hudCfg,aTxt,bTxt,drawA,drawB,cta){const s0=L(qi);
 S.push({t0:s0,t1:END+.01,draw(x,lt){voteR(x,lt,s0,'وش بتسوي؟',aTxt,bTxt,drawA,drawB,qi+1,qi+2,cta)}});
 const T=S.slice(1,-1).map((s,k)=>({at:s.t0,dur:.22,type:['whip','zoom','whipL','flash'][k%4]}));T.push({at:s0,dur:.5,type:'circle',col:C.red});
 boot(S,T,(x,t)=>{if(t<s0){nightHUD(x,t,hudCfg);captions(x,t)}else nightHUD(x,t,{...hudCfg,counter:()=>null});grain(x,t,.05)})}

// image plate with fallback drawing when the shot isn't there yet
function plate(x,i,lt,d,o,fb){if(ok(i))still(x,i,lt,d,o||{});else if(fb)fb()}

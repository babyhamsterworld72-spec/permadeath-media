// ===== Qararak ep41: «لقيت 20 مليون ريال» (8 blocks, AI scene stills + motion overlays) =====
const END=TIMING.duration;
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
KEY=['عشرين','مليون','ريال…','رسالة','خمسين','ألف.','أربعمية','أربعين','كيلو.','وعشرين','سنة.','الثانية…','سودا','تتبّع.','ثلطعش','دقيقة.','سيارتي.','بيتنا.','إي…','بي…','عشرة','بالعشرين'];
// ---- scene stills ----
const IMG={};const NS=25;const imgP=[];
for(let i=1;i<=NS;i++){const n=String(i).padStart(2,'0');const im=new Image();imgP.push(new Promise(r=>{im.onload=r;im.onerror=r}));im.src=`../ep41/scenes/${n}.png`;IMG[i]=im}
const ok=i=>IMG[i]&&IMG[i].complete&&IMG[i].naturalWidth>0;
// cover-fit with Ken Burns (z0->z1, pan dx,dy in px over d seconds)
function still(x,i,lt,d,o={}){const z0=o.z0??1.04,z1=o.z1??1.14,k=easeIO(clamp(lt/Math.max(d,.1)));const z=lerp(z0,z1,k);
 if(!ok(i)){darkBg(x,'#2a1408','#0b0d12');rich(x,[[`مشهد ${i}`,'#555']],540,960,80,{});return}
 const im=IMG[i],s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*z,w=im.naturalWidth*s,h=im.naturalHeight*s;
 const dx=lerp(0,o.dx??0,k),dy=lerp(0,o.dy??0,k);const[sx,sy]=o.shake?shake(lt,o.shake,.4,22):[0,0];
 x.drawImage(im,(W-w)/2+dx+sx,(H-h)/2+dy+sy,w,h);if(o.dark){x.fillStyle=`rgba(0,0,0,${o.dark})`;x.fillRect(0,0,W,H)}
 if(o.tint){x.fillStyle=o.tint;x.fillRect(0,0,W,H)}}
// big number card
function bigNum(x,lt,t0,txt,y,col=C.gold,size=150,sub){popIn(x,lt,t0,null,()=>{x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=40;ltr(x,txt,540,y,size,'#0b0c10',900);x.restore();
 x.save();x.lineWidth=22;x.strokeStyle='#0b0c10';x.lineJoin='round';x.direction='ltr';x.font=`900 ${size}px Cairo`;x.textAlign='center';x.textBaseline='middle';x.strokeText(txt,540,y);x.fillStyle=col;x.fillText(txt,540,y);x.restore();
 if(sub)rich(x,[[sub,C.paper]],540,y+size*.72,56,{stroke:12,weight:900})},{cy:y,from:.3})}
function blockTag(x,lt,txt,col){popIn(x,lt,.02,null,()=>{pill(x,540,420,Math.min(900,txt.length*34+140),90,45,col);rich(x,[[txt,C.ink]],540,424,46,{weight:900})},{cy:420})}
// countdown 13:00 -> real seconds
let CD0=null;function countdown(x,t){if(CD0==null||t<CD0)return;const el=t-CD0,rem=13*60-el,m=Math.floor(rem/60),s=Math.floor(rem%60);const txt=`${m}:${String(s).padStart(2,'0')}`;
 const k=ease(prog(t,CD0,.3));const bl=.75+.25*Math.sin(t*9);x.save();x.globalAlpha=k;x.translate(880,170);const sc=lerp(1.8,1,back(prog(t,CD0,.35)));x.scale(sc,sc);
 pill(x,0,0,300,120,34,'rgba(20,0,0,.85)',C.red,6);x.globalAlpha=k*bl;ltr(x,'⏱ '+txt,0,6,64,C.red);x.restore()}
const L=i=>Ls(i)-.05;
// scene timeline [img, t0, opts, overlay(x,lt)]
const SC=[
 [1,0,{z0:1.12,z1:1.0},(x,lt)=>{bigNum(x,lt,.05,'20,000,000',215,C.gold,150,'ريال 💰');slam(x,lt,.2,'لقيتها على الطريق 😱',1230,C.red,C.paper,56)}],
 [2,L(1),{},(x,lt)=>{blockTag(x,lt,'بعد ساعة… 📩',C.b);}],
 [3,L(2),{dx:-60},(x,lt)=>{topLbl(x,lt,'🕌 الرياض ← المغرب',C.gold)}],
 [4,L(3),{z0:1.0,z1:1.0},(x,lt)=>{popIn(x,lt,wd(3,2)-L(3),null,()=>{rich(x,[['الدمام',C.paper]],485,445,92,{weight:900});ltr(x,'200 km',485,545,70,C.paper)},{cy:484,cx:485})}],
 [5,L(4),{dx:40},null],
 [6,wd(4,1)-.05,{z0:1.0,z1:1.25,shake:.05},(x,lt)=>{hitFlash(x,lt,.02,'255,197,61',.3,.5)}],
 [7,L(5),{z0:1.05,z1:1.2},(x,lt)=>{slam(x,lt,.1,'رزم 500 🏦',760,C.gold,C.ink,70)}],
 [8,L(6),{},(x,lt)=>{bigNum(x,lt,wd(6,3)-L(6),'50,000',780,C.gold,170,'= رزمة وحدة')}],
 [9,L(7),{z0:1.15,z1:1.0},(x,lt)=>{bigNum(x,lt,wd(7,2)-L(7),'× 400',780,C.paper,180,'رزمة')}],
 [10,L(8),{z0:1.0,z1:1.18},(x,lt)=>{bigNum(x,lt,wd(8,1)-L(8),'40,000',600,C.paper,150,'ورقة 💵');bigNum(x,lt,wd(8,4)-L(8),'20,000,000',1040,C.gold,140)}],
 [11,L(9),{shake:.3},(x,lt)=>{bigNum(x,lt,wd(9,1)-L(9),'≈ 40 KG',780,C.paper,170,'⚖️ وزنها')}],
 [12,L(10),{z0:1.0,z1:1.12,tint:'rgba(120,90,40,.18)'},(x,lt)=>{bigNum(x,lt,wd(10,5)-L(10),'120',760,C.red,220,'سنة من راتبك 👴')}],
 [13,L(11),{z0:1.0,z1:1.3,dark:.25},(x,lt)=>{blockTag(x,lt,'🔒 الشنطة الثانية…؟','#B28CFF')}],
 [14,L(12),{dx:-50},null],
 [15,wd(12,3)-.05,{z0:1.0,z1:1.1},(x,lt)=>{const items=[['🏠 بيت لأمي',4],['🚗 سيارة',6],['💳 أسدد ديوني',7]];
   items.forEach(([s,w],i)=>popIn(x,lt,wd(12,w)-wd(12,3)+.05,null,()=>{pill(x,540,560+i*150,560,120,60,'rgba(0,0,0,.75)',C.gold,5);rich(x,[[s,C.paper]],540,564+i*150,56,{weight:900})},{cy:560+i*150}))}],
 [16,L(13),{z0:1.0,z1:1.25,shake:wd(13,1)-L(13)},(x,lt)=>{x.save();x.globalAlpha=.6;const items=['🏠 بيت لأمي','🚗 سيارة','💳 أسدد ديوني'];items.forEach((s,i)=>{rich(x,[[s,'#888']],540,560+i*150,56,{weight:900});x.strokeStyle=C.red;x.lineWidth=10;x.beginPath();x.moveTo(300,560+i*150);x.lineTo(300+480*ease(prog(lt,.1+i*.08,.2)),560+i*150);x.stroke()});x.restore();
   slam(x,lt,wd(13,1)-L(13),'سيارة سودا وراي 🚙',1220,C.ink,C.paper,58)}],
 [17,L(14),{dx:50,shake:wd(14,2)-L(14)},(x,lt)=>{topLbl(x,lt,'هدّيت… هدّت 😰',C.red);popIn(x,lt,wd(14,2)-L(14),null,()=>{x.save();speedLines(x,540,960,lt,.35);x.restore()})}],
 [18,L(15),{},(x,lt)=>{topLbl(x,lt,'⛽ محطة بنزين',C.gold)}],
 [19,L(16),{z0:1.0,z1:1.15},null],
 [20,wd(16,5)-.05,{z0:1.1,z1:1.35},(x,lt)=>{const on=Math.sin(lt*12)>0;x.save();x.globalAlpha=on?.55:.1;const g=x.createRadialGradient(540,960,0,540,960,700);g.addColorStop(0,'rgba(255,40,40,.9)');g.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
   slam(x,lt,wd(17,0)-wd(16,5),'📍 جهاز تتبّع',1240,C.red,C.paper,72)}],
 [21,L(18),{shake:wd(18,3)-L(18)},(x,lt)=>{const v=lt>wd(18,3)-L(18);if(v){const r=Math.sin(lt*70)*8;x.save();x.translate(r,0);rich(x,[['📳',C.paper]],540,640,160,{});x.restore()}
   blockTag(x,lt,'⚠️ رقم ما أعرفه','#B28CFF')}],
 [22,L(19),{dark:.45},(x,lt)=>{bigPhone(x,540,980,1.05,0,(x)=>{statusBar(x,'19:42');chatHead(x,'رقم مجهول','#444');
   const m=[['الشنط حقتنا.',0],['رجّع وحدة عند نفس اللوحة…',2],['والثانية حلال عليك.',7],['معك 13 دقيقة ⏱',10]];
   m.forEach(([s,w],i)=>cMsg(x,-250+i*150,s,prog(lt,wd(19,w)-L(19),.25),{w:520,fs:40,fill:i===3?'#5a1010':'#22313f',stroke:i===3?C.red:null,side:-1}))})}],
 [23,L(20),{z0:1.0,z1:1.2},(x,lt)=>{topLbl(x,lt,'📷 لوحة سيارتي',C.red);hitFlash(x,lt,wd(20,2)-L(20),'255,255,255',.3,.6)}],
 [24,L(21),{z0:1.0,z1:1.2,dark:.1},(x,lt)=>{topLbl(x,lt,'📷 باب بيتنا',C.red);hitFlash(x,lt,wd(21,3)-L(21),'255,60,60',.35,.5)}],
];
const S=SC.map((s,k)=>{const t1=k<SC.length-1?SC[k+1][1]:L(22);return{t0:s[1],t1,draw(x,lt){still(x,s[0],lt,t1-s[1],s[2]);if(s[3])s[3](x,lt);vignette(x,.55)}}});
// outro (block 08 CTA): vote panels with stills
const panelImg=(i,dk=.15)=>(x,t,y0,h)=>{if(!ok(i))return;const im=IMG[i],s=Math.max(980/im.naturalWidth,h/im.naturalHeight)*1.05,w=im.naturalWidth*s,hh=im.naturalHeight*s;x.drawImage(im,540-w/2,y0+h/2-hh/2,w,hh);x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(0,y0,W,h)};
S.push({t0:L(22),t1:END+.01,draw(x,lt){voteOutro(x,lt,L(22),'وش بتسوي؟ ⏱','ترجّع وحدة… وتاخذ 10 مليون','تختفي بالـ 20 كلها',panelImg(9,.25),panelImg(17,.25),23,24,25,'اكتب حرفك… وأرسلها لأطمع واحد تعرفه 🔁')}});
const T=SC.slice(1).map((s,k)=>({at:s[1],dur:.22,type:[4,5,9,11,15,19].includes(k)?'flash':(k%3===0?'zoom':(k%3===1?'whip':'whipL'))}));
T.push({at:L(22),dur:.5,type:'circle',col:C.a});
CD0=wd(19,10);
boot(S,T,(x,t)=>{if(t<L(22)){if(t>3)hud(x,t,'قرارك');captions(x,t)}countdown(x,t);grain(x,t,.05)});
window.__ready=Promise.all([window.__ready,...imgP]).then(()=>{window.seek(0);return 1});

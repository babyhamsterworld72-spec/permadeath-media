// ===== boat part-2 shared helpers (ep42-44): first-video engine look + Moda stills =====
const ENEMY={col:'#e8dfcf',ghutra:'#c4362e',glasses:true};
const BRO={col:'#e2d8c6',ghutra:'#F2EFE8'};
const fmt=n=>Math.round(n).toLocaleString('en-US');
// big animated counter (LTR digits) with sub label
function counter(x,lt,t0,dur,from,to,y,col=C.gold,size=170,sub,subCol=C.paper){if(lt<t0)return;const k=easeIO(prog(lt,t0,dur));const v=lerp(from,to,k);
 popIn(x,lt,t0,null,()=>{x.save();x.font=`900 ${size}px Cairo`;x.textAlign='center';x.textBaseline='middle';x.direction='ltr';x.lineWidth=24;x.strokeStyle=C.ink;x.lineJoin='round';const tx=fmt(v);x.strokeText(tx,540,y);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=k<1?40:20;x.fillText(tx,540,y);x.restore();
  if(sub)rich(x,[[sub,subCol]],540,y+size*.75,62,{stroke:14})},{cy:y,from:.5})}
// mini flood clip (inside phone screen etc.)
function miniFlood(x,t,cx,cy,w,h){x.save();x.beginPath();x.rect(cx-w/2,cy-h/2,w,h);x.clip();x.translate(cx-w/2,cy-h/2);x.scale(w/W,h/H*1.0);
 storm(x,t,[.3]);rain(x,t,.5,80);car(x,560,1150,1.0,-.16,t);water(x,1150,t);
 drawStick(x,{...BASE,...ME,...P.carry,x:360,y:1180,ground:null,s:1.3,face:'shock',look:1},t);x.restore()}
// phone showing a viral post with title, views counter and comments
function viralPhone(x,lt,o){bigPhone(x,540,o.cy??1000,o.sc??1,o.rot??0,(x)=>{statusBar(x,'9:41');
 miniFlood(x,lt,0,-260,600,520);
 x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(0,-260,70,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-22,-300);x.lineTo(38,-260);x.lineTo(-22,-220);x.fill();
 pill(x,0,40,560,90,20,'rgba(255,255,255,.08)');rich(x,[[o.title||'ترك أبوه يغرق 😡',C.paper]],0,44,44,{weight:900,maxW:520});
 const v=lerp(o.v0??0,o.v1??3000000,easeIO(prog(lt,o.vt??0,o.vd??2)));x.save();x.direction='ltr';x.font='800 34px Cairo';x.fillStyle='#9fb0c2';x.textAlign='center';x.fillText('👁 '+fmt(v)+' views',0,120);x.restore();
 (o.comments||[]).forEach((c,i)=>cMsg(x,210+i*120,c[0],prog(lt,c[1],.25),{w:540,h:96,fs:34,fill:c[2]||'#2a1d22',stroke:C.red,lw:3,side:i%2?1:-1}));
},1)}
function liveBadge(x,cx,cy,t){const on=Math.sin(t*8)>0;pill(x,cx,cy,190,74,20,C.red);x.fillStyle=on?'#fff':'#ffb3ad';x.beginPath();x.arc(cx-55,cy,11,0,7);x.fill();ltr(x,'LIVE',cx+18,cy+2,40,'#fff')}
// debt / amount rows (ep01 style)
function rows(x,lt,list,y0=520){list.forEach((r,i)=>{const k=back(prog(lt,r[2],.35));if(prog(lt,r[2],.01)<=0)return;x.save();x.translate(lerp(900,0,clamp(k)),0);pill(x,540,y0+i*150,840,120,20,'#F4F1EC');x.fillStyle=r[3]||C.red;x.fillRect(120,y0+i*150-60,12,120);
 rich(x,[[r[0],C.ink]],720,y0+i*150+4,50,{weight:900});x.save();x.direction='ltr';x.font='900 54px Cairo';x.fillStyle=r[3]||C.red;x.textAlign='left';x.textBaseline='middle';x.fillText(r[1],160,y0+i*150+4);x.restore();x.restore()})}
function stretcher(x,t,cx,gy,s){x.save();x.fillStyle='#dfe7ee';x.fillRect(cx-260*s,gy-120*s,520*s,34*s);x.fillStyle='#8c99a6';x.fillRect(cx-230*s,gy-86*s,16*s,86*s);x.fillRect(cx+214*s,gy-86*s,16*s,86*s);x.restore();
 drawStick(x,{...BASE,...DAD,rot:-90,head:0,aL1:-10,aL2:-5,aR1:10,aR2:5,lL1:-4,lL2:-2,lR1:4,lR2:2,x:cx+40*s,y:gy-150*s,ground:null,s:s*.8,face:'closed',shadow:false},t)}
function gmc(x,cx,cy,s,t,lights=1){x.save();x.translate(cx,cy);x.scale(s,s);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;x.fillStyle='#111317';x.beginPath();x.roundRect(-470,-160,940,240,40);x.fill();x.shadowBlur=0;
 x.fillStyle='#0b0c0f';x.beginPath();x.moveTo(-380,-160);x.lineTo(-330,-340);x.lineTo(330,-340);x.lineTo(400,-160);x.closePath();x.fill();x.fillStyle='#2a3a4c';x.fillRect(-310,-320,280,150);x.fillRect(10,-320,290,150);
 x.fillStyle='#050506';[[-300,80],[300,80]].forEach(([wx,wy])=>{x.beginPath();x.arc(wx,wy,92,0,7);x.fill()});
 if(lights){x.fillStyle=`rgba(255,240,200,${lights})`;x.beginPath();x.ellipse(-450,-70,26,36,0,0,7);x.fill();const g=x.createRadialGradient(-470,-70,10,-700,-70,500);g.addColorStop(0,`rgba(255,240,200,${.5*lights})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-1200,-500,760,800)}
 x.fillStyle=C.red;x.fillRect(440,-120,22,60);x.restore()}
// standard boot: scenes S, vote outro from line qi with A/B lines and CTA
function runB2(S,qi,aTxt,bTxt,drawA,drawB,cta,trans){const s0=L(qi);
 S.push({t0:s0,t1:END+.01,draw(x,lt){voteOutro(x,lt,s0,'وش بتسوي؟ 🤔',aTxt,bTxt,drawA,drawB,qi+1,qi+2,qi+3,cta)}});
 const T=trans||S.slice(1,-1).map((s,k)=>({at:s.t0,dur:.24,type:['whip','zoom','whipL','flash'][k%4]}));T.push({at:s0,dur:.5,type:'circle',col:C.a});
 boot(S,T,(x,t)=>{if(t<s0){if(t>2.2)hud(x,t,'قرارك');captions(x,t)}grain(x,t,.05)});
 window.__ready=Promise.all([window.__ready,...imgP]).then(()=>{window.seek(0);return 1})}
// scene from a Moda still with overlay
const SM=(i,t0,t1,o,ov)=>({t0,t1,draw(x,lt){still(x,i,lt,t1-t0,o||{});if(ov)ov(x,lt);vignette(x,.55)}});

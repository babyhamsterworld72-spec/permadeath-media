// ===== Moda-still episodes (20M style) shared helpers: set window.EPN before loading =====
const END=TIMING.duration;
const wd=(i,k)=>TIMING.lines[i].words[Math.min(k,TIMING.lines[i].words.length-1)].s;
const L=i=>Ls(i)-.05;
const IMG={};const imgP=[];
for(let i=1;i<=10;i++){const n=String(i).padStart(2,'0');const im=new Image();imgP.push(new Promise(r=>{im.onload=r;im.onerror=r}));im.src=`../ep${EPN}/scenes_m/${n}.png`;IMG[i]=im}
const ok=i=>IMG[i]&&IMG[i].complete&&IMG[i].naturalWidth>0;
function still(x,i,lt,d,o={}){const z0=o.z0??1.04,z1=o.z1??1.14,k=easeIO(clamp(lt/Math.max(d,.1)));const z=lerp(z0,z1,k);
 if(!ok(i)){darkBg(x,'#2a1408','#0b0d12');rich(x,[[`مشهد ${i}`,'#555']],540,960,80,{});return}
 const im=IMG[i],s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*z,w=im.naturalWidth*s,h=im.naturalHeight*s;
 const dx=lerp(0,o.dx??0,k),dy=lerp(0,o.dy??0,k);const[sx,sy]=o.shake?shake(lt,o.shake,.4,22):[0,0];
 x.drawImage(im,(W-w)/2+dx+sx,(H-h)/2+dy+sy,w,h);if(o.dark){x.fillStyle=`rgba(0,0,0,${o.dark})`;x.fillRect(0,0,W,H)}
 if(o.tint){x.fillStyle=o.tint;x.fillRect(0,0,W,H)}}
function bigNum(x,lt,t0,txt,y,col=C.gold,size=150,sub){popIn(x,lt,t0,null,()=>{x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=40;ltr(x,txt,540,y,size,'#0b0c10',900);x.restore();
 x.save();x.lineWidth=22;x.strokeStyle='#0b0c10';x.lineJoin='round';x.direction='ltr';x.font=`900 ${size}px Cairo`;x.textAlign='center';x.textBaseline='middle';x.strokeText(txt,540,y);x.fillStyle=col;x.fillText(txt,540,y);x.restore();
 if(sub)rich(x,[[sub,C.paper]],540,y+size*.72,56,{stroke:12,weight:900})},{cy:y,from:.3})}
function blockTag(x,lt,txt,col,t0=.02){popIn(x,lt,t0,null,()=>{pill(x,540,420,Math.min(900,txt.length*34+140),90,45,col);rich(x,[[txt,C.ink]],540,424,46,{weight:900})},{cy:420})}
function redPulse(x,lt){const on=Math.sin(lt*12)>0;x.save();x.globalAlpha=on?.5:.1;const g=x.createRadialGradient(540,960,0,540,960,700);g.addColorStop(0,'rgba(255,40,40,.9)');g.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
const panelImg=(i,dk=.15)=>(x,t,y0,h)=>{if(!ok(i))return;const im=IMG[i],s=Math.max(980/im.naturalWidth,h/im.naturalHeight)*1.05,w=im.naturalWidth*s,hh=im.naturalHeight*s;x.save();x.beginPath();x.rect(0,y0,W,h);x.clip();x.drawImage(im,540-w/2,y0+h/2-hh/2,w,hh);x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(0,y0,W,h);x.restore()};
// SC=[[img,t0,opts,overlay]], OUT={q,a,b,cta,grain}
function runM(SC,OUT){
 const S=SC.map((s,k)=>{const t1=k<SC.length-1?SC[k+1][1]:L(6);return{t0:s[1],t1,draw(x,lt){still(x,s[0],lt,t1-s[1],s[2]);if(s[3])s[3](x,lt);vignette(x,.55)}}});
 S.push({t0:L(6),t1:END+.01,draw(x,lt){voteOutro(x,lt,L(6),OUT.q||'وش بتسوي؟ 🤔',OUT.a,OUT.b,panelImg(8,.2),panelImg(9,.2),7,8,9,OUT.cta)}});
 const T=SC.slice(1).map((s,k)=>({at:s[1],dur:.22,type:(OUT.flash||[]).includes(k+1)?'flash':(k%3===0?'zoom':(k%3===1?'whip':'whipL'))}));
 T.push({at:L(6),dur:.5,type:'circle',col:C.a});
 boot(S,T,(x,t)=>{if(t<L(6)){if(t>2.5)hud(x,t,'قرارك');captions(x,t)}grain(x,t,OUT.grain||.05)});
 window.__ready=Promise.all([window.__ready,...imgP]).then(()=>{window.seek(0);return 1});
}

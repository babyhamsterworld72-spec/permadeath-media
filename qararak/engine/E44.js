// ===== ep44 «اللي ما وقف» (boat part 2, idea 3) =====
KEY=['أسود','غرّقت','عالق','وشافك.','وقف.','أحياء.','راحت.','وثمانين','مرفوض.','بنفسك.','الموظف','الجمس.','عشرين','A:','B:'];
const S=[
// 0 HOOK: black GMC races past, its wave buries your car
{t0:0,t1:L(1),draw(x,lt){storm(x,lt,[.55]);rain(x,lt,.5,120);const gx=lerp(1150,-700,easeIn(prog(lt,0,1.25)));
 const hit=prog(lt,.55,.5);car(x,560,1120,.7,-.08-hit*.14,lt);water(x,lerp(1200,1060,ease(hit)),lt);
 gmc(x,gx,1430,1.05,lt);water(x,1560,lt*1.3,.95,'#4a3520');
 if(lt>.55){burst(x,540,1120,lt,.55,70,'#8a6a45',4,1300,22);burst(x,540,1120,lt,.6,40,'rgba(240,225,190,.8)',8,1100,12)}
 const[sx,sy]=shake(lt,.55,.5,30);if(sx){x.save();x.translate(sx,sy);x.restore()}
 slam(x,lt,.05,'جمس أسود… ما وقف 😡',330,C.gold,C.ink,64);hitFlash(x,lt,.55,'255,255,255',.25,.5);vignette(x,.6)}},
// 1 stuck in the valley with dad and son (Moda 1)
SM(1,L(1),L(2),{z0:1.15,z1:1.0,dy:-40},(x,lt)=>{topLbl(x,lt,'يوم السيل 🌊',C.b)}),
// 2 waved, he saw you, didn't stop (+ dashcam REC)
{t0:L(2),t1:L(3),draw(x,lt){const d=L(3)-L(2);storm(x,lt);rain(x,lt,.45,100);car(x,640,1200,.85,-.1,lt);water(x,1180,lt);
 const gx=lerp(380,120,lt/d);x.save();x.translate(gx,1020);x.scale(-.32,.32);gmc(x,0,0,1,lt,0);x.restore();
 x.save();x.globalAlpha=.6+.4*Math.sin(lt*8);x.fillStyle=C.red;x.beginPath();x.arc(gx-120,1000,22,0,7);x.fill();x.restore();
 drawStick(x,{...BASE,...ME,...P.handsUp,x:720,y:900,ground:null,s:.8,face:'shock',look:-1},lt);
 const on=Math.sin(lt*6)>0;pill(x,860,300,240,80,20,'rgba(0,0,0,.7)');x.fillStyle=on?C.red:'#5a1a16';x.beginPath();x.arc(790,300,13,0,7);x.fill();ltr(x,'REC',880,302,36,'#fff');
 const ts=wd(2,2)-L(2),tn=wd(2,4)-L(2);slam(x,lt,ts,'شافك 👀',500,C.paper,C.ink,64);if(lt>tn)slam(x,lt,tn,'وما وقف ❌',660,C.red,C.paper,64);vignette(x,.65)}},
// 3 everyone survived, but the car is gone
{t0:L(3),t1:L(4),draw(x,lt){const d=L(4)-L(3);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f2a25a');g.addColorStop(.6,'#7a4a3a');g.addColorStop(1,'#2a1d18');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(760,1290);x.rotate(.5);x.scale(.5,.5);car(x,0,0,1,0,lt,false);x.restore();water(x,1360,lt*.4,.95,'#6b5035');
 [[260,DAD,1.0,'sad'],[420,ME,1.1,'happy'],[560,KID,.6,'happy']].forEach(([px,p,s,f],i)=>drawStick(x,{...BASE,...p,...(i===1?P.carry:P.stand),x:px,y:1150,ground:1360,s,face:f,look:1},lt+i));
 const ta=wd(3,3)-L(3),tc=wd(3,6)-L(3);stamp(x,540,480,prog(lt,ta,.16),'كلكم أحياء 🤲',C.green,-.08,600);if(lt>tc){const[sx,sy]=shake(lt,tc,.3,14);stamp(x,700+sx,950+sy,prog(lt,tc,.16),'السيارة راحت',C.red,.1,520)}vignette(x,.55)}},
// 4 insurance 85,000
{t0:L(4),t1:L(5),draw(x,lt){darkBg(x,'#0d1218','#151b24');paper(x,540,1180,.9,-.04,(x)=>{x.fillStyle=C.b;x.fillRect(-300,-400,600,110);rich(x,[['🛡️ وثيقة تأمين شامل',C.ink]],0,-344,46,{weight:900});lines6(x,-220,8);});
 x.save();x.translate(540,1180);x.rotate(-.04);rich(x,[['🚗 تغطية كاملة',C.green]],0,250,56,{weight:900});x.restore();
 counter(x,lt,.3,1.0,0,85000,520,C.gold,180,'ريال تعويض 🚗');vignette(x,.6)}},
// 5 REJECTED (Moda 2)
SM(2,L(5),L(6),{z0:1.0,z1:1.18},(x,lt)=>{const tr=wd(5,3)-L(5);if(lt>tr){const[sx,sy]=shake(lt,tr,.35,22);stamp(x,540+sx,880+sy,prog(lt,tr,.14),'مرفوض ❌',C.red,-.14,520);hitFlash(x,lt,tr,'255,60,60',.3,.4)}
 const tb=wd(5,4)-L(5);slam(x,lt,tb,'«أنت دخلت الوادي بنفسك»',1200,C.paper,C.ink,54)}),
// 6 you look up at the employee
{t0:L(6),t1:L(7),draw(x,lt){const d=L(7)-L(6);bgOffice(x,lt,'#161a20');x.save();cam(x,{z:lerp(1.0,1.3,easeIO(lt/d)),x:540,y:1000});
 drawStick(x,{...BASE,...ME,...P.stand,head:-25,x:300,y:1300,ground:1500,s:1.2,face:'shock',look:1,emote:lt>d*.5?'!':null},lt);
 drawStick(x,{...BASE,...ENEMY,...P.armsCross,x:780,y:1300,ground:1500,s:1.2,face:'sly',look:-1,col:lt<d*.5?'#3a3f4a':ENEMY.col,ghutra:lt<d*.5?'#2a2e36':ENEMY.ghutra},lt);x.restore();
 topLbl(x,lt,'رفعت راسك… 👀',C.gold);vignette(x,.75)}},
// 7 REVEAL: it's the GMC man
{t0:L(7),t1:L(8),draw(x,lt){const rv=wd(7,2)-L(7);x.fillStyle='#14161d';x.fillRect(0,0,W,H);if(lt>rv){x.fillStyle=`rgba(255,59,48,${.45*(1-prog(lt,rv,.35))})`;x.fillRect(0,0,W,H)}
 x.save();const z=lerp(1,1.25,easeIO(prog(lt,0,1.2)));x.translate(540,900);x.scale(z,z);x.translate(-540,-900);bigFace(x,lt,{...BASE,...ENEMY,...P.stand,face:lt>rv?'sly':'neutral'},540,700,2.6);x.restore();
 x.save();x.translate(540,1450);x.scale(.5,.5);gmc(x,0,0,1,lt);x.restore();
 if(lt>rv){popIn(x,lt,rv,null,()=>rich(x,[['!!',C.red]],540,330,170,{stroke:20}),{cy:330,from:2});slam(x,lt,rv,'صاحب الجمس 😳',1150,C.red,C.paper,70)}
 vignette(x,.6)}},
// 8 offer 20,000 to forget it (Moda 3)
SM(3,L(8),L(9),{z0:1.0,z1:1.15},(x,lt)=>{const tn=wd(8,2)-L(8);if(lt>tn){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,W,H);counter(x,lt,tn,.8,0,20000,700,C.gold,180,'…وننسى الموضوع 🤝')}}),
];
runB2(S,9,'تاخذ الـ20 ألف وتسكت','تنشر الداش كام',
 (x,t,y0,h)=>{const gy=y0+h-60;const a=drawStick(x,{...BASE,...ME,...P.holdOut,x:360,y:gy-200,ground:gy,s:.72,face:'sad',look:1},t);const b=drawStick(x,{...BASE,...ENEMY,...P.holdOut,rot:-4,aR1:12,aR2:6,aL1:-75,aL2:-88,x:640,y:gy-200,ground:gy,s:.72,face:'sly',look:-1},t);cash(x,500,gy-250,1.2,0,'20,000')},
 (x,t,y0,h)=>{const gy=y0+h-60;bigPhone(x,760,y0+h/2,.32,.1,(x)=>{miniFlood(x,t,0,0,600,1140);ltr(x,'● REC',0,-480,60,C.red)},1);drawStick(x,{...BASE,...ME,...P.point,x:330,y:gy-200,ground:gy,s:.72,face:'angry',look:1},t)},
 'اكتب حرفك… وأرسلها لأحد ما وقف له أحد 🚗');

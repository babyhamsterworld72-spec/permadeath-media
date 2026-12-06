// ===== ep46 «الدور ١٣» الجزء ١ — قاعدة: لا تفتح بعد الساعة ١٢ =====
KEY=['قاعدة','وحدة:','اثنعش…','تفتح','ليش.','ثلاث','بابك.','سعد.','جمعة.','تكفى.','مسافرة','شهر.','باسمك.','A:','B:'];
const knocksAt=t=>{if(t<wd(2,6))return 0;if(t<L(5))return 3;if(t<L(7))return 5;return Math.min(13,5+Math.floor((t-L(7))*4))};
const HUD46={label:'الليلة ١ · الدور ١٣',clock:[[0,0],[L(2),187],[L(6),189],[L(7),190]],
 counter:t=>({label:'دق الباب',value:String(knocksAt(t)),col:knocksAt(t)?C.red:'#8fa3b8',size:76,ltr:true,flash:t<L(5)?wd(2,6):t<L(7)?L(5):L(7)+Math.floor((t-L(7))*4)/4})};
const corridor=(x,lt)=>{x.fillStyle='#1d1912';x.fillRect(0,0,W,H);x.fillStyle='#2a241a';x.beginPath();x.moveTo(0,1500);x.lineTo(380,1080);x.lineTo(700,1080);x.lineTo(1080,1500);x.closePath();x.fill();
 [[150,1.0],[320,.7],[760,.7],[930,1.0]].forEach(([dx,s])=>{x.fillStyle='#3a2a1d';x.fillRect(dx-70*s,1400-560*s,140*s,560*s)})};
const S=[
// 0 HOOK: the rule sign on your door, red flicker, slam «قاعدة وحدة»
{t0:0,t1:L(1),draw(x,lt){const d=L(1)-L(0);x.save();cam(x,{z:lerp(1.25,1.05,ease(lt/1.2)),x:540,y:900});plate(x,3,lt,d,{z0:1.0,z1:1.06},()=>{darkBg(x,'#0b0a08','#17130d');aptDoor(x,540,1800,'13-B',lt)});
 ruleSign(x,540,980,1.05,lt,-1,[['بعد الساعة 12','#b32018',64],['لا تفتح الباب','#1a1a1a',70],['لأي أحد','#1a1a1a',60]]);x.restore();
 const fl=Math.sin(lt*31)>.7?.25:0;x.fillStyle=`rgba(255,30,20,${.12+fl})`;x.fillRect(0,0,W,H);
 if(lt<.3){x.fillStyle=`rgba(255,255,255,${.5*(1-lt/.3)})`;x.fillRect(0,0,W,H)}vignette(x,.75)}},
// 1 the guard wrote it on every door; nobody says why
{t0:L(1),t1:L(2),draw(x,lt){const d=L(2)-L(1);const se=d*.4;if(lt<se){plate(x,7,lt,se,{z0:1.0,z1:1.15},()=>corridor(x,lt));const p13=.5+.5*Math.sin(lt*14);x.save();x.globalAlpha=.25*p13;x.fillStyle='#ff2a1a';x.fillRect(0,0,W,H);x.restore()}
 else{x.save();cam(x,{z:lerp(1,1.12,(lt-se)/(d-se)),x:540,y:1100});plate(x,2,lt-se,d-se,{z0:1.02,z1:1.1,dark:.15},()=>corridor(x,lt));
 drawStick(x,{...BASE,...GUARD,...P.armsCross,x:540,y:1380,ground:1560,s:.95,face:'zip',look:0},lt);x.restore()}
 const tw=wd(1,6)-L(1);if(lt>tw)slam(x,lt,tw,'وما أحد يقول ليش 🤐',420,'rgba(0,0,0,.85)',C.paper,52);vignette(x,.75)}},
// 2 3:07 — knock knock (bed, red clock slam)
{t0:L(2),t1:L(3),draw(x,lt){const tk=wd(2,6)-L(2);const[sx,sy]=lt>tk?shake(lt,tk,.5,26):[0,0];x.save();x.translate(sx,sy);plate(x,4,lt,L(3)-L(2),{z0:1.02,z1:1.12,dark:.1},()=>nightRoom(x,lt));
 drawStick(x,{...BASE,...HERO,...P.sit,rot:-4,x:640,y:1420,ground:null,s:1.05,face:lt>tk?'shock':'closed',look:0},lt);x.restore();
 popIn(x,lt,.05,null,()=>{pill(x,540,560,560,230,40,'rgba(0,0,0,.85)',C.red,8);ltr(x,'3:07',540,570,170,C.red)},{cy:560});
 if(lt>tk){['طَق','طَق','طَق'].forEach((w,i)=>{const k=prog(lt,tk+i*.22,.2);if(k>0){x.save();x.globalAlpha=k;rich(x,[[w,C.gold]],[260,540,820][i],880,90,{stroke:14});x.restore()}});hitFlash(x,lt,tk,'255,255,255',.2,.35)}
 vignette(x,.7)}},
// 3 peephole: old neighbour Umm Saad
{t0:L(3),t1:L(4),draw(x,lt){const ti=.75;if(ok(5)&&lt<ti){still(x,5,lt,ti,{z0:1.0,z1:1.12});vignette(x,.6);return}peephole(x,lt,(x,lt)=>oldLady(x,lt,540,1760,1.75,'worried',P.stand),2);const tn=wd(3,4)-L(3);if(lt>tn)topLbl(x,lt,'جارتك… أم سعد 👵',C.gold,tn,300);}},
// 4 flashback: she used to bring you dinner every Friday (warm)
{t0:L(4),t1:L(5),draw(x,lt){plate(x,6,lt,L(5)-L(4),{z0:1.04,z1:1.12,dark:.25,tint:'rgba(255,170,60,.08)'},()=>{darkBg(x,'#1a120a','#0d0a07');faceGlow(x,540,1000,700,.4);aptDoor(x,860,1500,'13-B',lt)});
 oldLady(x,lt,430,1500,1.1,'happy',P.holdOut);x.save();x.fillStyle='#c7c2b8';x.beginPath();x.ellipse(600,1250,90,22,0,0,7);x.fill();x.fillStyle='#d8a24a';x.beginPath();x.arc(600,1228,48,Math.PI,0);x.fill();
 for(let i=0;i<3;i++){x.globalAlpha=.4;x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();const yy=1170-((lt*80+i*40)%120);x.moveTo(570+i*30,yy);x.quadraticCurveTo(590+i*30,yy-20,570+i*30,yy-40);x.stroke()}x.restore();
 topLbl(x,lt,'كل جمعة 🍲',C.gold,.05,330);flashFx(x,lt,'');vignette(x,.6)}},
// 5 peephole: crying «زوجي طاح… تكفى»
{t0:L(5),t1:L(6),draw(x,lt){const k5=.05;const[sx,sy]=shake(lt,k5,.4,14);x.save();x.translate(sx,sy);peephole(x,lt,(x,lt)=>oldLady(x,lt,540,1800,1.9,'sad',P.handsUp),2);x.restore();
 const tq=wd(5,2)-L(5);if(lt>tq)slam(x,lt,tq,'«زوجي طاح… تكفى»',1440,C.paper,C.ink,56);}},
// 6 building WhatsApp group: guard «أم سعد مسافرة عند بنتها من شهر»
{t0:L(6),t1:L(7),draw(x,lt){plate(x,1,lt,L(7)-L(6),{z0:1.0,z1:1.1,dark:.5},()=>darkBg(x,'#04060a','#0c111b'));faceGlow(x,540,1000,650,.3);const tg=wd(6,5)-L(6);
 bigPhone(x,540,1010,.95,.02,(x)=>waScreen(x,lt,'قروب العمارة 🏢','٤٠ ساكن',[['الحارس: تذكير… لا أحد يفتح بعد 12',-1,-1,{w:540,fs:30}],['أم سعد مسافرة عند بنتها من شهر ⚠️',tg,-1,{w:540,h:130,fs:32,stroke:C.red}]],{avCol:'#2b3a55',typing:[.1,tg]}),1);
 if(lt>tg){hitFlash(x,lt,tg,'255,59,48',.35,.4);const[sx,sy]=shake(lt,tg,.35,16);x.save();x.translate(sx,sy);stamp(x,540,420,prog(lt,tg+.3,.16),'مسافرة؟!',C.red,-.1,460);x.restore()}vignette(x,.6)}},
// 7 knocks get faster; the voice calls your name; peephole now EMPTY
{t0:L(7),t1:L(8),draw(x,lt){const[sx,sy]=[Math.sin(lt*55)*8,Math.cos(lt*47)*6];x.save();x.translate(sx,sy);if(ok(8))still(x,8,lt,L(8)-L(7),{z0:1.05,z1:1.25});else peephole(x,lt,()=>{});x.restore();
 x.fillStyle=`rgba(255,20,20,${.15+.12*Math.max(0,Math.sin(lt*16))})`;x.fillRect(0,0,W,H);
 const tn=wd(7,4)-L(7);if(lt>tn)slam(x,lt,tn,'…ويناديك باسمك',1440,C.red,C.paper,58);topLbl(x,lt,'ما فيه أحد 😨',C.red,.3,300)}},
];
runR(S,8,HUD46,'أفتح الباب','ما أفتح',
 (x,t,y0,h)=>{const gy=y0+h-40;x.save();x.translate(0,0);door(x,700,gy,.6+.1*Math.sin(t*2),t);x.restore();drawStick(x,{...BASE,...HERO,...P.holdOut,x:330,y:gy-200,ground:gy,s:.72,face:'worried',look:1},t)},
 (x,t,y0,h)=>{const gy=y0+h-40;drawStick(x,{...BASE,...HERO,...P.phone,x:380,y:gy-200,ground:gy,s:.72,face:'shock',look:1},t);rich(x,[['📞 الحارس',C.paper]],740,y0+h/2+20,64,{stroke:10})},
 'علّق بكلمة: أفتح… ولا لا؟');

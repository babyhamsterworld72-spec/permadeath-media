const TOP=(q={})=>({...P.stand,aL1:-80,aL2:-92,...q});
EPS[22]={date:'الأحد 17 يناير',title:'مدرّس ولدك… هو اللي كان يضربك',mood:2,lines:[
 'مدرّس ولدك الجديد… هو اللي كان *يضربك.',
 'قبل *عشرين سنة… قدام الفصل كله.',
 'كسر العصا على يدك… عشان *غلطة وحدة.',
 'واليوم داخل عليه… عشان تنقل ولدك.',
 'بس ولدك ركض وحضنه… *هذا أحسن أستاذ.',
 'لما ضربوني العيال… هو اللي *دافع عني.',
 'والأستاذ عرفك… ونزّل *عيونه.',
 'لو نقلته… ولدك يخسر اللي *يحميه.',
 'ولو سكتّ… تشوفه كل يوم… ويدك *توجعك.',
 'وش بتسوي؟','A: تنقل ولدك.','B: تسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'school',cam:[1.1,540,1080,1.2,540,1090],ac:[['teacher',760,[[0,{...P.stand,aL1:-100,aL2:-150},{face:'neutral',look:-1}]],{hold:'stick:L'}],['kid',540,[[0,'stand',{face:'happy',look:1}]],{s:.75}],['me',270,[[0,'shock',{face:'shock',look:1}],[1,'stand',{face:'angry',look:1}]]]],lbl:[[-.3,'هو اللي كان يضربك!',400,C.red,C.paper,82]],shake:w(6)})},
 {l:1,s:(w,d)=>({set:'school',fb:1,tag:'قبل 20 سنة',ac:[['teacher',720,[[0,{...P.stand,aL1:-120,aL2:-165},{face:'angry',look:-1}]],{hold:'stick:L',s:1.35}],['kid',400,[[0,{...P.stand,aR1:70,aR2:80},{face:'sad',look:1,tear:1}]],{s:.8,name:'أنت'}],['guy2',130,[[0,'stand',{face:'shock',look:1}]],{s:.68}],['bro',240,[[0,'stand',{face:'shock',look:1}]],{s:.68}]]})},
 {l:2,s:(w,d)=>({set:'red',fb:1,bg:(x,lt)=>{const k=prog(lt,w(1),.12);x.save();x.strokeStyle='#8a5a30';x.lineWidth=34;x.lineCap='round';const y=lerp(560,930,ease(k));x.beginPath();x.moveTo(980,y-160);x.lineTo(lt>w(1)+.1?600:420,y);x.stroke();if(lt>w(1)+.1){const q=prog(lt,w(1)+.1,.5);x.translate(430-q*260,930-Math.sin(q*3.1)*300);x.rotate(-q*5);x.beginPath();x.moveTo(-80,0);x.lineTo(80,0);x.stroke()}x.restore();x.save();x.fillStyle='#F6EEE2';x.beginPath();x.roundRect(330,970,300,110,50);x.fill();for(let i=0;i<4;i++){x.beginPath();x.roundRect(560,960+i*32,170-(i===0||i===3?30:0),28,14);x.fill()}x.beginPath();x.roundRect(-60,985,480,80,20);x.fill();x.save();x.translate(430,975);x.rotate(-.7);x.beginPath();x.roundRect(0,-20,130,34,17);x.fill();x.restore();if(lt>w(1)+.1){x.strokeStyle=C.red;x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(380,1000);x.lineTo(600,1040);x.stroke()}x.restore()},st:[[w(4),'غلطة وحدة',C.red,600]],shake:w(1),sfx:[['bonk',w(1)+.08,.9]]})},
 {l:3,s:(w,d)=>({set:'corr',so:{dx:820},bg:(x)=>door(x,820,GY,{w:340}),ac:[['me',[[0,120],[d,560]],[[0,'stand',{face:'angry',look:1}]],{run:0,hold:'paper'}]],lbl:[[w(3),'طلب نقل',700,C.a,C.ink,86]],sfx:[['step',.3,.5],['step',.7,.5],['step',1.1,.5]]})},
 {l:4,s:(w,d)=>({set:'school',ac:[['kid',[[0,300],[.8,610]],[[0,'celebrate',{face:'happy',look:1}],[.85,{...P.stand,aR1:80,aR2:95,aL1:70,aL2:90},{face:'happy',look:1}]],{s:.78,run:1}],['teacher',760,[[0,'stand',{face:'shock',look:-1}],[.9,{...P.stand,aL1:-45,aL2:-30,rot:-5},{face:'happy',look:-1}]]],['me',180,[[0,'stand',{face:'shock',look:1}]]]],say:[[w(4),'هذا أحسن أستاذ!',500,880,60]]})},
 {l:5,s:(w,d)=>({set:'yard',fb:1,ac:[['teacher',560,[[0,{...P.stand,aL1:-95,aL2:-95,aR1:95,aR2:95},{face:'angry',look:-1}]],{s:1.3}],['kid',820,[[0,'sad',{face:'sad',tear:1}]],{s:.78}],['guy2',[[0,240],[d,60]],[[0,'shock',{face:'shock',look:1}]],{s:.95}],['bro',[[0,340],[d,190]],[[0,'shock',{face:'shock',look:1}]],{s:.95}]],lbl:[[w(3),'دافع عني',540,C.green,C.ink,96]],boom:w(3)})},
 {l:6,s:(w,d)=>({set:'school',cam:[1.35,640,1110,1.6,680,1070],ac:[['me',360,[[0,'armsCross',{face:'angry',look:1}]]],['teacher',720,[[0,'stand',{face:'shock',look:-1}],[w(2),'sad',{face:'sad'}]],{hold:'none'}]],beat:1})},
 {l:7,s:(w,d)=>({set:'yard',prev:'A',ac:[['kid',540,[[0,'stand',{face:'worried'}],[w(2),'sad',{face:'sad',tear:1}]],{s:.95}],['guy2',220,[[0,'point',{face:'happy',squint:true,look:1}]]],['bro',860,[[0,'pointL',{face:'happy',squint:true,look:-1}]]]]})},
 {l:8,s:(w,d)=>({set:'corr',so:{dx:900},prev:'B',ac:[['me',300,[[0,'stand',{face:'zip',look:1}],[w(5),{...P.stand,aR1:30,aR2:-120,aL1:-20,aL2:60},{face:'sad',look:1}]]],['teacher',760,[[0,TOP({aL1:-60,aL2:-40}),{face:'worried',look:-1}]]],['kid',600,[[0,'stand',{face:'happy'}]],{s:.72}]]})}
 ],vote:{a:'تنقل ولدك',b:'تسكت',A:[['me',400,[[0,'holdOut',{face:'angry',look:-1}]],{hold:'paper'}],['kid',690,[[0,'sad',{face:'sad'}]],{s:.6}]],B:[['me',290,[[0,'stand',{face:'zip'}]]],['kid',560,[[0,'celebrate',{face:'happy'}]],{s:.6}],['teacher',780,[[0,'stand',{face:'happy',look:-1}]]]]},cover:{s:0,t:1.4,title:['مدرّس ولدك','كان يضربك!'],a:'أنقله',b:'أسكت'}};

EPS[23]={date:'الاثنين 18 يناير',title:'18 ألف… إذا فصلت صديقك',mood:1,lines:[
 'راتبك يصير *ثمنطعش *ألف… إذا فصلت صديقك.',
 'راتبك اليوم *ستة… وعندك قسط متأخر.',
 'وصديقك… من عشر سنين *معك.',
 'دخلت على المدير… توقّع ورقة *الفصل.',
 'قال: قبل لا توقّع… لازم *تعرف.',
 'صديقك… هو اللي *رشّحك للترقية.',
 'كان يقدر ياخذها… وقال: هو *أحق مني.',
 'لو فصلته… راتبك يكبر… وتخسر *أصدق واحد.',
 'ولو رفضت… تبقى على الستة… والقسط *ما يرحم.',
 'وش بتسوي؟','A: تفصله.','B: ترفض الترقية.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'office',cam:[1.1,540,1080,1.2,540,1090],ac:[['boss',780,[[0,TOP(),{face:'sly',look:-1}]],{hold:'paper:L'}],['me',500,[[0,'think',{face:'worried',look:1}]]],['friend',210,[[0,'stand',{face:'happy',look:1}]],{name:'صديقك',nameDy:98}]],num:{to:18000,from:6000,t:-.3,y:470,d:1.1,lab:'راتبك… إذا فصلته'}})},
 {l:1,s:(w,d)=>({set:'dark',list:{y:560,t:.1,step:.4,items:[['راتبك','6,000'],['قسط البيت','4,500'],['متأخر','3 شهور']]},ac:[['me',540,[[0,'facepalm',{face:'sad'}]],{gy:1540,s:1}]]})},
 {l:2,s:(w,d)=>({set:'night',fb:1,tag:'10 سنين',so:{lx:180},ac:[['me',400,[[0,{...P.stand,aR1:70,aR2:60},{face:'happy',squint:true,look:1}]]],['friend',650,[[0,{...P.stand,aL1:-70,aL2:-60},{face:'happy',squint:true,look:-1}]]]]})},
 {l:3,s:(w,d)=>({set:'none',doc:{title:'قرار فصل',col:C.red,tc:C.paper,cy:850,h:760,rows:[['الموظف: صديقك',C.ink,62,.1],['السبب: تخفيض',C.muted,54,.35],'-',['توقيعك:',C.ink,56,.6],['…………………',C.red,60,.7]]},shake:w(5),boom:w(5)})},
 {l:4,s:(w,d)=>({set:'tower',cam:[1.15,600,1110,1.35,660,1090],ac:[['boss',760,[[0,TOP({aL1:-100,aL2:-130}),{face:'neutral',look:-1}]]],['me',360,[[0,'holdLook',{face:'neutral',look:1}],[w(1),'stand',{face:'worried',look:1}]],{hold:'paper'}]],say:[[w(1),'لازم تعرف شي…',600,800,70]]})},
 {l:5,s:(w,d)=>({set:'none',doc:{title:'ترشيح للترقية',col:C.gold,cy:850,h:760,rows:[['المرشّح: أنت',C.ink,72,.1],'-',['رشّحه:',C.muted,54,.35],['صديقك',C.red,104,w(3)]]},boom:w(3)})},
 {l:6,s:(w,d)=>({set:'tower',fb:1,ac:[['friend',360,[[0,'holdOut',{face:'happy',look:1,squint:true}]]],['boss',760,[[0,'shrug',{face:'shock',look:-1}]]]],say:[[w(4),'هو أحق مني',430,810,-20]]})},
 {l:7,s:(w,d)=>({set:'office',prev:'A',ac:[['friend',[[0,560],[d,1000]],[[0,'carry',{face:'sad'}]],{hold:'box:2'}],['me',260,[[0,{...P.stand,aR1:60,aR2:70},{face:'sad',look:1}]],{hold:'cash'}]],st:[[w(5),'خسرته',C.red,600]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',540,[[0,'phone',{face:'worried'}],[w(6),'sad',{face:'sad',sweat:true}]],{sit:1,hold:'phone'}]],lbl:[[w(6),'القسط متأخر',560,C.red,C.paper,86]]})}
 ],vote:{a:'تفصله',b:'ترفض الترقية',A:[['me',340,[[0,'point',{face:'angry',look:1}]]],['friend',730,[[0,'carry',{face:'sad'}]],{hold:'box:2'}]],B:[['me',420,[[0,{...P.stand,aR1:70,aR2:60},{face:'happy',look:1}]]],['friend',670,[[0,{...P.stand,aL1:-70,aL2:-60},{face:'happy',look:-1}]]]]},cover:{s:0,t:1.4,title:['راتبك 18 ألف','بس تفصل صديقك!'],a:'أفصله',b:'أرفض'}};

const nTag=(who,xp,n,col,t,keys,o={})=>[who,xp,keys,{tag:String(n),tagC:col,tagT:t,...o}];
EPS[24]={date:'الثلاثاء 19 يناير',title:'فوق راس كل واحد… كم مرة كذب عليك',mood:1,lines:[
 'فوق راس كل واحد رقم… كم مرة *كذب عليك.',
 'ولد عمك… *ثلاث *مية *وطنعش.',
 'أخوك… *سبعة *وأربعين.',
 'المدير… الرقم ما *يوقف.',
 'ودخلت البيت… وشفت *أمك.',
 'رقمها *واحد.',
 'كذبة وحدة… بـ كل *عمرك.',
 'لو سألتها… يمكن تعرف شي *يكسرك.',
 'ولو سكتّ… تفكر فيها كل *ليلة.',
 'وش بتسوي؟','A: تسألها وش الكذبة.','B: تسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'night',so:{lx:120},cam:[1.06,540,1040,1.14,540,1050],ac:[nTag('cousin',230,312,C.red,-.4,[[0,'stand',{face:'sly',look:1}]]),nTag('boss',860,999,C.red,-.4,[[0,'armsCross',{face:'sly',look:-1}]]),['me',540,[[0,'shock',{face:'shock',look:-1}],[1,'shock',{face:'shock',look:1}]]]],lbl:[[-.3,'كم مرة كذب عليك؟',480,C.gold,C.ink,84]]})},
 {l:1,s:(w,d)=>({set:'majlis',cam:[1.25,560,1080,1.45,560,1030],ac:[nTag('cousin',560,312,C.red,w(2),[[0,'shrug',{face:'happy'}],[w(2),'shrug',{face:'sly'}]])],boom:w(2)})},
 {l:2,s:(w,d)=>({set:'home',cam:[1.25,560,1080,1.45,560,1030],so:{nosofa:1},ac:[nTag('bro',560,47,C.gold,w(1),[[0,'stand',{face:'happy'}],[w(1),'think',{face:'worried'}]])],boom:w(1)})},
 {l:3,s:(w,d)=>({set:'tower',ac:[['boss',540,[[0,'handsUp',{face:'happy',squint:true}]],{s:1.3}]],num:{to:2894,from:900,t:.05,y:560,d:1.3,col:C.red,size:230},shake:.5})},
 {l:4,s:(w,d)=>({set:'home',so:{nosofa:1},ac:[['mom',760,[[0,'holdOut',{face:'happy',look:-1}]],{hold:'plate'}],['me',[[0,60],[.9,320]],[[0,'stand',{face:'happy',look:1}],[w(3),'stand',{face:'shock',look:1}]]]]})},
 {l:5,s:(w,d)=>({set:'dark',cam:[1.35,540,1070,1.6,540,1010],ac:[nTag('mom',540,1,C.b,w(1),[[0,'stand',{face:'happy'}],[w(1),'stand',{face:'worried'}]])],boom:w(1)})},
 {l:6,s:(w,d)=>({set:'home',fb:1,tag:'كل عمرك',so:{nosofa:1},ac:[['mom',620,[[0,TOP({aL1:-50,aL2:-30}),{face:'sad',look:-1}]]],['kid',420,[[0,'stand',{face:'happy',look:1}]],{s:.7}]],st:[[w(1),'كذبة وحدة',C.red,620]]})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',so:{nosofa:1},ac:[['me',340,[[0,'shrug',{face:'worried',look:1}],[w(5),'facepalm',{face:'sad'}]]],['mom',740,[[0,'stand',{face:'worried',look:-1}],[w(3),'sad',{face:'sad',tear:1}]],{tag:'1',tagC:C.b}]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',540,[[0,'think',{face:'worried'}]],{sit:1}]],fg:(x,lt)=>{x.save();x.globalAlpha=.75+.25*Math.sin(lt*4);tx(x,'1',540,820,260,C.b,{st:16});tx(x,'؟',700,860,150,C.paper,{st:12});x.restore()}})}
 ],vote:{a:'تسألها وش الكذبة',b:'تسكت',A:[['me',370,[[0,'point',{face:'worried',look:1}]]],['mom',720,[[0,'sad',{face:'sad'}]]]],B:[['me',390,[[0,'stand',{face:'zip'}]]],['mom',700,[[0,'celebrate',{face:'happy'}]]]]},cover:{s:0,t:1.4,title:['كم مرة','كذبوا عليك؟'],a:'أسألها',b:'أسكت'}};

EPS[25]={date:'الأربعاء 20 يناير',title:'10 ملايين… بس ما تشوف رصيدك أبداً',mood:0,lines:[
 'عشرة *ملايين لك… بس ما تشوف رصيدك *أبداً.',
 'إذا فتحته… الباقي كله *يختفي.',
 'سنة كاملة… بيت… سيارة… *سفر.',
 'وفي عزيمة أهل زوجتك… قلت: الحساب *عليّ.',
 'مررت البطاقة… *مرفوضة.',
 'مرة ثانية… *مرفوضة… والكل يناظرك.',
 'خلصت الفلوس؟ ولا الجهاز *خربان؟',
 'لو فتحت الرصيد… تعرف… وتخسر *الباقي.',
 'ولو كمّلت… يمكن تصرف وأنت *مفلس.',
 'وش بتسوي؟','A: تفتح الرصيد.','B: تكمّل.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'dark',cam:[1.1,540,1080,1.18,540,1090],ac:[['me',540,[[0,'celebrate',{face:'money'}],[w(3),'shock',{face:'shock'}]],{s:1.3,hold:'card'}]],num:{to:10000000,from:8000000,t:-.3,y:470,d:1.1,size:185,lab:'بس لا تفتح الرصيد'},rain:.95})},
 {l:1,s:(w,d)=>({set:'red',ph:{head:'رصيدك',col:C.gold,body:(x,lt)=>{x.save();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.roundRect(-250,-250,500,220,30);x.fill();tx(x,'••••••••',0,-140,90,C.gold);const p=lt>w(2)?1:.92+.05*Math.sin(lt*8);x.scale(p,p);pill(x,0,120,460,130,40,C.red);tx(x,'اعرض الرصيد',0,124,56,C.paper);x.restore()}},st:[[w(4),'يختفي!',C.red,1330]]})},
 {l:2,s:(w,d)=>({set:'road',bg:(x,lt)=>{if(lt>w(3)-.05)car(x,lerp(1500,700,ease(prog(lt,w(3)-.05,.5))),1500,1.1,'#d9b024')},ac:[['rich',260,[[0,'celebrate',{face:'money'}]],{gy:1530,name:'أنت'}]],lbl:[[w(2),'🏠 بيت',470,C.gold,C.ink,80],[w(3),'🚗 سيارة',610,C.b,C.ink,80],[w(4),'✈️ سفر',750,C.green,C.ink,80]]})},
 {l:3,s:(w,d)=>({set:'hall',fg:(x)=>{table(x,540,GY,760,200);food(x,360,GY-206);food(x,700,GY-206)},ac:[['me',540,[[0,'handsUp',{face:'happy'}],[w(4),{...P.stand,aR1:110,aR2:160},{face:'happy',squint:true}]],{hold:'card'}],['old',170,[[0,'stand',{face:'happy',look:1}]]],['wife',820,[[0,'stand',{face:'happy',look:-1}]]],['bro',990,[[0,'stand',{face:'happy',look:-1}]]]],say:[[w(5),'الحساب عليّ!',540,820,0]]})},
 {l:4,s:(w,d)=>({set:'dark',bg:(x,lt)=>{pill(x,540,960,460,640,50,'#2b303b','#4a5260',10);pill(x,540,800,360,190,20,lt>w(2)?'#5a1512':'#123a2c');tx(x,lt>w(2)?'مرفوضة':'…',540,804,86,lt>w(2)?'#ff8a80':C.green);for(let i=0;i<9;i++)pill(x,430+(i%3)*110,960+Math.floor(i/3)*90,84,64,14,'#444c5a');x.save();const k=easeIO(prog(lt,.1,Math.max(.4,w(2)-.3)));x.translate(lerp(60,860,k),610);x.rotate(-.05);pill(x,0,0,320,200,22,'#2b62c9');x.fillStyle=C.gold;x.fillRect(-120,-40,66,50);x.restore()},shake:w(2),boom:w(2),sfx:[['bonk',w(2),.8]]})},
 {l:5,s:(w,d)=>({set:'hall',ac:[['me',540,[[0,'stand',{face:'worried',sweat:true}],[w(2),'shock',{face:'shock',sweat:true}]],{hold:'card'}],['old',190,[[0,'armsCross',{face:'angry',look:1}]]],['wife',800,[[0,'facepalm',{face:'sad',look:-1}]]],['bro',980,[[0,'armsCross',{face:'angry',look:-1}]]]],st:[[w(2),'مرفوضة',C.red,620]]})},
 {l:6,s:(w,d)=>({set:'dark',cam:[1.3,540,1120,1.55,540,1070],ac:[['me',540,[[0,'think',{face:'worried',sweat:true,look:-1}],[w(2),'think',{face:'worried',sweat:true,look:1}]]]],beat:1})},
 {l:7,s:(w,d)=>({set:'dark',prev:'A',ac:[['me',540,[[0,'phone',{face:'neutral'}],[w(3),'shock',{face:'shock'}]],{hold:'phone',gy:1540}]],num:{to:0,from:4200000,t:w(3)-.1,y:600,d:.6,lab:'الباقي',col:C.red,size:180}})},
 {l:8,s:(w,d)=>({set:'road',prev:'B',bg:(x)=>car(x,740,1500,1.05,'#d9b024'),ac:[['me',260,[[0,'shrug',{face:'worried',sweat:true}]],{gy:1530,hold:'card'}]],lbl:[[w(5),'مفلس؟',620,C.red,C.paper,100]]})}
 ],vote:{a:'تفتح الرصيد',b:'تكمّل',A:[['me',540,[[0,'phone',{face:'shock'}]],{hold:'phone'}]],B:[['me',540,[[0,'celebrate',{face:'money'}]],{hold:'card'}]]},cover:{s:0,t:.9,title:['10 ملايين','بس لا تشوف رصيدك!'],a:'أفتحه',b:'أكمّل'}};

const bills=(x,k,cx=560,n=16)=>{const r=rnd(31);for(let i=0;i<n;i++)bill(x,cx-330+r()*660,GY-14+r()*70,1.15,(r()-.5)*2.4)};
EPS[26]={date:'الخميس 21 يناير',title:'رمى عليك 100 ألف… لمّها يا شحاذ',mood:1,lines:[
 'رمى عليك *مية *ألف… وقال: لمّها يا *شحاذ.',
 'قدام *الناس كلهم.',
 'وولدك ماسك *يدك… ويناظرك.',
 'إيجارك متأخر… *ست *شهور.',
 'وبكرة… صاحب البيت *يطلعكم.',
 'والغني يصورك… ويضحك.',
 'وولدك همس: يبه… لا *تنزل.',
 'لو لمّيتها… بيتك *أمان… وولدك ما ينساها.',
 'ولو مشيت… كرامتك *معك… والشارع قدامكم.',
 'وش بتسوي؟','A: تلمّها.','B: تمشي.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'night',so:{lx:900},cam:[1.08,540,1080,1.16,540,1090],ac:[['rich',800,[[0,{...P.stand,aL1:-110,aL2:-100},{face:'happy',squint:true,look:-1}]]],['me',330,[[0,'shock',{face:'shock',look:1}],[1.2,'stand',{face:'angry',look:1}]]],['kid',150,[[0,'stand',{face:'worried',look:1}]],{s:.7}]],fg:(x,lt)=>{bills(x,1,480,9);for(let i=0;i<8;i++){const k=(lt*.8+i/8)%1;bill(x,lerp(690,330+(i%3)*70,k),980-Math.sin(k*Math.PI)*190+k*k*480,1.1,k*7+i)}},num:{to:100000,from:70000,t:-.3,y:470,d:1,lab:'لمّها يا شحاذ!'}})},
 {l:1,s:(w,d)=>({set:'night',so:{lx:540},ac:[['guy',110,[[0,'phone',{face:'shock',look:1}]],{s:1,hold:'phone'}],['guy2',270,[[0,'stand',{face:'happy',squint:true,look:1}]],{s:1}],['cousin',820,[[0,'pointL',{face:'happy',squint:true,look:-1}]],{s:1}],['old',980,[[0,'facepalm',{face:'sad'}]],{s:1}],['me',540,[[0,'stand',{face:'worried',sweat:true}]]]],fg:(x)=>bills(x,1,540,10)})},
 {l:2,s:(w,d)=>({set:'dark',cam:[1.3,520,1180,1.5,480,1200],ac:[['me',600,[[0,{...P.stand,aL1:-24,aL2:-20},{face:'sad',look:-1}]]],['kid',420,[[0,{...P.stand,aR1:60,aR2:75,head:-10},{face:'worried',look:1}]],{s:.8}]],beat:1})},
 {l:3,s:(w,d)=>({set:'none',doc:{title:'إنذار إخلاء',col:C.red,tc:C.paper,cy:880,h:720,rows:[['الإيجار المتأخر',C.muted,54,.1],['',C.red,14],['6 شهور',C.red,110,w(2)],'-',['آخر مهلة: بكرة',C.ink,60,w(2)+.3]]},boom:w(2)})},
 {l:4,s:(w,d)=>({set:'corr',so:{dx:800},ac:[['old',760,[[0,'pointL',{face:'angry',look:-1}]],{name:'صاحب البيت'}],['wife',430,[[0,'sad',{face:'sad',tear:1}]],{s:1.1}],['kid',250,[[0,'sad',{face:'sad'}]],{s:.7}]],fg:(x)=>{box(x,120,1450,1.5)}})},
 {l:5,s:(w,d)=>({set:'night',so:{lx:240},cam:[1.3,560,1100,1.5,560,1060],ac:[['rich',560,[[0,'phone',{face:'happy',squint:true,look:-1}]],{hold:'phone'}]],fg:(x,lt)=>{x.save();x.fillStyle=C.red;x.globalAlpha=.5+.5*Math.sin(lt*7);x.beginPath();x.arc(300,790,22,0,7);x.fill();x.restore();tx(x,'يصورك',450,794,56,C.paper,{st:12})}})},
 {l:6,s:(w,d)=>({set:'dark',cam:[1.25,500,1160,1.4,470,1170],ac:[['me',640,[[0,'stand',{face:'worried',look:-1}],[w(3),'sad',{face:'sad',tear:1}]]],['kid',400,[[0,{...P.stand,aR1:70,aR2:120},{face:'sad',look:1}]],{s:.85}]],say:[[w(2),'يبه… لا تنزل',470,860,-30]]})},
 {l:7,s:(w,d)=>({set:'night',prev:'A',so:{lx:920},ac:[['me',500,[[0,{...P.stand,rot:38,aL1:-20,aL2:-10,aR1:20,aR2:10},{face:'sad'}]],{hold:'cash'}],['kid',220,[[0,'facepalm',{face:'sad',tear:1}]],{s:.75}],['rich',830,[[0,'celebrate',{face:'happy',squint:true,look:-1}]]]],fg:(x)=>bills(x,1,560,12)})},
 {l:8,s:(w,d)=>({set:'road',prev:'B',ac:[['me',[[0,480],[d,860]],[[0,'stand',{face:'neutral',look:1}]],{gy:1530}],['kid',[[0,300],[d,680]],[[0,'stand',{face:'happy',look:1}]],{gy:1530,s:.75}]],lbl:[[w(2),'كرامتك',520,C.gold,C.ink,100]],st:[[w(5),'بدون بيت',C.red,740]]})}
 ],vote:{a:'تلمّها',b:'تمشي',A:[['me',430,[[0,{...P.stand,rot:36,aL1:-20,aL2:-10,aR1:20,aR2:10},{face:'sad'}]],{hold:'cash'}],['rich',750,[[0,'pointL',{face:'happy',squint:true,look:-1}]]]],B:[['me',560,[[0,{...P.stand,aL1:-24,aL2:-20},{face:'neutral'}]]],['kid',430,[[0,{...P.stand,aR1:60,aR2:75},{face:'happy',look:1}]],{s:.55}]],fA:{fg:(x,t,gy)=>{const r=rnd(4);for(let i=0;i<8;i++)bill(x,330+r()*420,gy-4+r()*22,.7,(r()-.5)*2)}}},cover:{s:0,t:1.6,title:['رمى 100 ألف','«لمّها يا شحاذ»'],a:'ألمّها',b:'أمشي'}};

EPS[27]={date:'الجمعة 22 يناير',title:'كل ضغطة 100 ألف… وواحد تعرفه يخسرها',mood:1,lines:[
 'كل ضغطة… *مية *ألف لك.',
 'بس واحد *تعرفه… يخسر نفس المبلغ.',
 'وما تدري *مين.',
 'ضغطت… وصلت المية *ألف.',
 'فرحت… وبعد دقيقة رن *جوالك.',
 'أخوك… *يبكي.',
 'انسحب كل اللي بحسابي… فلوس *العملية.',
 'لو ضغطت مرة ثانية… يمكن *تنقذه… ويمكن يطيح *غيره.',
 'ولو وقفت… عندك مية ألف… وسر *ياكلك.',
 'وش بتسوي؟','A: تضغط مرة ثانية.','B: توقف.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'red',cam:[1.08,540,1080,1.16,540,1090],bg:(x,lt)=>redBtn(x,740,1300,.95,lt%.9<.2?1:0),ac:[['me',330,[[0,'point',{face:'money',look:1}],[1,'celebrate',{face:'money'}]]]],num:{to:100000,from:60000,t:-.3,y:470,d:1,lab:'لكل ضغطة'}})},
 {l:1,s:(w,d)=>({set:'dark',ac:[['mom',170,[[0,'stand',{face:'neutral'}]],{s:.95}],['bro',350,[[0,'stand',{face:'neutral'}]],{s:.95}],['friend',540,[[0,'stand',{face:'neutral'}]],{s:.95}],['wife',730,[[0,'stand',{face:'neutral'}]],{s:.95}],['cousin',910,[[0,'stand',{face:'neutral'}]],{s:.95}]],num:{to:100000,from:0,t:w(3)-.1,y:600,d:.6,pre:'-',col:C.red,lab:'من واحد منهم',size:180}})},
 {l:2,s:(w,d)=>({set:'dark',ac:[['mom',170,[[0,'stand',{face:'worried'}]],{s:.95}],['bro',350,[[0,'stand',{face:'worried'}]],{s:.95}],['friend',540,[[0,'stand',{face:'worried'}]],{s:.95}],['wife',730,[[0,'stand',{face:'worried'}]],{s:.95}],['cousin',910,[[0,'stand',{face:'worried'}]],{s:.95}]],fg:(x,lt)=>{const X=[170,350,540,730,910][Math.floor(lt*6)%5];x.save();x.globalAlpha=.45;x.fillStyle=C.red;x.beginPath();x.moveTo(X-20,380);x.lineTo(X+20,380);x.lineTo(X+110,1500);x.lineTo(X-110,1500);x.fill();x.restore();tx(x,'؟',X,900,170,C.paper,{st:16})}})},
 {l:3,s:(w,d)=>({set:'red',bg:(x,lt)=>redBtn(x,540,1080,1.5,lt<.35?1:0),ph:null,num:{to:100000,from:0,t:w(1)-.1,y:560,d:.6,lab:'وصلت!',col:C.green,pre:'+'},rain:w(1),sfx:[['bonk',.05,.9],['cash',w(1),.6]]})},
 {l:4,s:(w,d)=>({set:'home',ac:[['me',540,[[0,'celebrate',{face:'money'}],[w(4),'phone',{face:'neutral'}]],{hold:'phone'}]],sfx:[['notif',w(3),.8]]})},
 {l:5,s:(w,d)=>({set:'hosp',so:{nobed:1},cam:[1.3,560,1100,1.55,560,1050],ac:[['bro',560,[[0,'phone',{face:'sad',tear:1}]],{hold:'phone',name:'أخوك'}]]})},
 {l:6,s:(w,d)=>({set:'none',doc:{title:'كشف حساب أخوك',col:C.b,cy:850,h:760,rows:[['الرصيد: 100,000',C.ink,60,.1],['انسحب: 100,000-',C.red,68,w(1)],'-',['فلوس العملية',C.ink,66,w(4)],['0 ريال',C.red,100,w(5)]]},boom:w(5)})},
 {l:7,s:(w,d)=>({set:'red',prev:'A',bg:(x,lt)=>redBtn(x,760,1300,.9,lt>w(2)&&lt<w(2)+.3?1:0),ac:[['me',340,[[0,'point',{face:'worried',look:1,sweat:true}]]]],lbl:[[w(4),'تنقذه؟',560,C.green,C.ink,92]],st:[[w(7),'يطيح غيره!',C.red,770]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',540,[[0,'sad',{face:'zip',sweat:true}]],{sit:1,hold:'cash'}]],lbl:[[w(5),'سر ياكلك',560,C.red,C.paper,92]]})}
 ],vote:{a:'تضغط مرة ثانية',b:'توقف',A:[['me',360,[[0,'point',{face:'worried',look:1}]]]],B:[['me',390,[[0,'armsCross',{face:'sad'}]],{}],['bro',700,[[0,'sad',{face:'sad'}]]]],fA:{fg:(x,t,gy)=>redBtn(x,700,gy-130,.6,t%1<.2?1:0)}},cover:{s:0,t:.6,title:['كل ضغطة 100 ألف','وغيرك يخسرها!'],a:'أضغط',b:'أوقف'}};

EPS[28]={date:'السبت 23 يناير',title:'ذهب أمك اختفى… والكل يتهم العاملة',mood:2,lines:[
 'ذهب أمك *اختفى… والكل يتهم *العاملة.',
 'عندكم من *طنعش سنة… وهي اللي *ربّتك.',
 'أخوك اتصل على *الشرطة.',
 'وهي تبكي… وتحلف: والله ما *أخذته.',
 'رحت تشوف *الكاميرا.',
 'الساعة ثلاث الليل… أمك *خبّته بنفسها.',
 'وما تتذكر… أمك بدت *تنسى.',
 'لو قلت الحقيقة… أمك *تنكسر قدام الكل.',
 'ولو تسترت… العاملة تطلع *بريئة بالسر… والتهمة *تبقى.',
 'وش بتسوي؟','A: تقول الحقيقة.','B: تستر على أمك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.08,540,1080,1.17,540,1090],ac:[['bro',250,[[0,'point',{face:'angry',look:1}]]],['maid',540,[[0,'handsUp',{face:'shock'}],[1,'sad',{face:'sad',tear:1}]]],['mom',850,[[0,'pointL',{face:'angry',look:-1}]]]],num:{to:90000,from:60000,t:-.3,y:470,d:1,lab:'ذهب أمك اختفى!'}})},
 {l:1,s:(w,d)=>({set:'home',fb:1,tag:'قبل 12 سنة',so:{nosofa:1},ac:[['maid',620,[[0,TOP({aL1:-60,aL2:-50}),{face:'happy',look:-1}]]],['kid',400,[[0,{...P.stand,aR1:75,aR2:100},{face:'happy',look:1}]],{s:.75,name:'أنت'}]]})},
 {l:2,s:(w,d)=>({set:'red',ac:[['bro',540,[[0,'phone',{face:'angry'}]],{s:1.6,gy:1680,hold:'phone'}]],lbl:[[w(3),'🚨 الشرطة بالطريق',520,C.red,C.paper,84]],sfx:[['notif',.1,.6]]})},
 {l:3,s:(w,d)=>({set:'dark',cam:[1.3,540,1110,1.5,540,1070],ac:[['maid',540,[[0,'sad',{face:'sad',tear:1}],[w(3),{...P.stand,aR1:60,aR2:-60},{face:'sad',tear:1}]]]],say:[[w(3),'والله ما أخذته',540,830,0]]})},
 {l:4,s:(w,d)=>({set:'office',cam:[1.15,540,1100,1.3,540,1080],ac:[['me',380,[[0,'point',{face:'neutral',look:1}]]]],fg:(x,lt)=>{pill(x,740,1080,400,290,16,'#0b1410','#465',10);tx(x,'● REC',620,975,36,C.red,{dir:'ltr'});x.strokeStyle='rgba(120,255,170,.35)';x.lineWidth=4;const y=950+((lt*160)%260);x.beginPath();x.moveTo(550,y);x.lineTo(930,y);x.stroke()}})},
 {l:5,s:(w,d)=>({set:'dark',bg:(x,lt)=>{pill(x,540,900,880,760,16,'#0b1410','#3a4356',12);x.save();x.beginPath();x.rect(110,530,860,740);x.clip();x.fillStyle='#13241b';x.fillRect(100,1180,900,120);x.fillStyle='#1d3a2b';x.fillRect(640,800,240,400);act(x,['mom',[[0,250],[1.2,480]],[[0,'holdLook',{face:'neutral'}],[1.3,'holdOut',{face:'neutral',look:1}]],{gy:1210,s:1.05}],lt);goldBox(x,lt<1.3?lerp(270,500,clamp(lt/1.2)):lerp(560,760,ease(prog(lt,1.3,.5))),lt<1.3?985:960,.32);x.fillStyle='rgba(60,255,140,.13)';x.fillRect(100,520,880,760);x.restore();tx(x,'● REC 03:12',330,575,46,C.red,{dir:'ltr'})},st:[[w(4),'أمك!',C.red,1390,-.07,540,130]],boom:w(4)})},
 {l:6,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.25,560,1100,1.45,580,1070],ac:[['mom',620,[[0,'think',{face:'worried',look:-1}],[w(3),'shrug',{face:'sad'}]]]],lbl:[[w(4),'بدت تنسى',560,C.b,C.ink,92]],beat:1})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',so:{nosofa:1},ac:[['me',230,[[0,'point',{face:'sad',look:1}]]],['mom',560,[[0,'stand',{face:'shock'}],[w(4),'facepalm',{face:'sad',tear:1}]]],['bro',780,[[0,'stand',{face:'shock',look:-1}]],{s:1.1}],['maid',960,[[0,'stand',{face:'sad',look:-1}]],{s:1.1}]]})},
 {l:8,s:(w,d)=>({set:'corr',so:{dx:860},prev:'B',ac:[['me',300,[[0,'holdOut',{face:'sad',look:1}]],{hold:'cash'}],['maid',640,[[0,'sad',{face:'sad',tear:1}]]]],say:[[w(2),'سامحينا…',360,850,-20]],st:[[w(7),'متهمة',C.red,620]]})}
 ],vote:{a:'تقول الحقيقة',b:'تستر على أمك',A:[['me',330,[[0,'point',{face:'sad',look:1}]]],['mom',720,[[0,'facepalm',{face:'sad'}]]]],B:[['me',360,[[0,'stand',{face:'zip'}]]],['maid',700,[[0,'sad',{face:'sad'}]]]]},cover:{s:0,t:.7,title:['ذهب أمك اختفى','واتهموا العاملة!'],a:'أقولها',b:'أستر'}};

EPS[29]={date:'الأحد 24 يناير',title:'البقالة اللي أطعمتك… بتسكّر بسببك',mood:2,lines:[
 'البقالة اللي *أطعمتك يتيم… بتسكّر *بسببك.',
 'كنت صغير… وأمك تاخذ *بالدين.',
 'وعمّك صالح يقول: خذوا… والله *يرزق.',
 'كبرت… وفتحت سوبرماركت *قدامه.',
 'وفي شهرين… راحوا *زباينه.',
 'دخلت تودّعه… وفتح لك *دفتره القديم.',
 'اسم أمك… وجنبه: *مسامحة.',
 'لو قفلت فرعك… تخسر *ثلاث *مية *ألف.',
 'ولو وظّفته عندك… يشتغل عامل… بعد ما كان *صاحب محل.',
 'وش بتسوي؟','A: تقفل فرعك.','B: توظفه عندك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'shop',so:{empty:1,name:'بقالة أبو صالح',cx:640},cam:[1.05,540,990,1.12,540,985],ac:[['old',760,[[0,'sad',{face:'sad',look:-1}]],{t:0}],['me',300,[[0,'shock',{face:'shock',look:1}],[1.1,'sad',{face:'sad',look:1}]]]],fg:(x)=>{x.fillStyle='#6b4a28';x.fillRect(560,1290,560,220);x.fillStyle='#8a6238';x.fillRect(540,1270,600,34)},st:[[-.8,'مغلق بسببك',C.red,660,-.06,540,120]]})},
 {l:1,s:(w,d)=>({set:'shop',fb:1,tag:'قبل 20 سنة',so:{name:'بقالة أبو صالح',cx:680},ac:[['mom',380,[[0,'holdOut',{face:'sad',look:1}]]],['kid',190,[[0,'stand',{face:'worried',look:1}]],{s:.7,name:'أنت'}],['old',830,[[0,TOP(),{face:'happy',look:-1}]],{hold:'plate:L'}]]})},
 {l:2,s:(w,d)=>({set:'shop',fb:1,so:{name:'بقالة أبو صالح',cx:680},cam:[1.08,580,985,1.18,600,975],ac:[['old',800,[[0,'shrug',{face:'happy',look:-1,squint:true}]]],['mom',400,[[0,'holdLook',{face:'happy',look:1,tear:1}]],{hold:'plate:2'}]],say:[[w(3),'خذوا… والله يرزق',690,800,60]]})},
 {l:3,s:(w,d)=>({set:'shop',so:{name:'سوبرماركت فهد',cx:700},ac:[['rich',420,[[0,'celebrate',{face:'happy'}]],{name:'أنت'}]],lbl:[[w(2),'🎉 افتتاح',620,C.green,C.ink,92]],rain:w(1)})},
 {l:4,s:(w,d)=>({set:'shop',so:{name:'بقالة أبو صالح',empty:1,cx:680},ac:[['old',460,[[0,'stand',{face:'worried'}],[w(2),'sad',{face:'sad'}]]]],num:{to:0,from:120,t:w(1)-.1,y:640,d:.8,col:C.red,lab:'زبون باليوم',size:200}})},
 {l:5,s:(w,d)=>({set:'shop',so:{name:'بقالة أبو صالح',empty:1,cx:700},ac:[['me',270,[[0,'stand',{face:'sad',look:1}]]],['old',620,[[0,TOP(),{face:'worried',look:-1}]],{hold:'paper:L'}]]})},
 {l:6,s:(w,d)=>({set:'none',doc:{title:'دفتر الديون',col:C.gold,cy:850,h:760,rows:[['أبو ناصر: 120',C.muted,52,.05],['أم سعد: 85',C.muted,52,.15],['أم فهد: 4,300',C.ink,74,.3],'-',['',C.red,14],['مسامحة',C.red,100,w(3)]]},boom:w(3)})},
 {l:7,s:(w,d)=>({set:'shop',prev:'A',so:{name:'سوبرماركت فهد',empty:1,cx:700},ac:[['me',360,[[0,'holdOut',{face:'sad',look:1}]],{hold:'key'}]],num:{to:300000,from:0,t:w(4)-.1,y:660,d:.7,pre:'-',col:C.red,size:180}})},
 {l:8,s:(w,d)=>({set:'shop',prev:'B',so:{name:'سوبرماركت فهد',cx:700},ac:[['old',480,[[0,'carry',{face:'sad'}]],{hold:'box:2'}],['me',830,[[0,'armsCross',{face:'worried',look:-1}]]]],lbl:[[w(4),'موظف جديد',640,C.b,C.ink,86]]})}
 ],vote:{a:'تقفل فرعك',b:'توظفه عندك',A:[['me',400,[[0,'holdOut',{face:'sad'}]],{hold:'key'}],['old',700,[[0,'celebrate',{face:'happy'}]]]],B:[['old',400,[[0,'carry',{face:'sad'}]],{hold:'box:2'}],['me',710,[[0,'pointL',{face:'neutral',look:-1}]]]]},cover:{s:0,t:1.4,title:['أطعمني وأنا يتيم','وسكّرت محله!'],a:'أقفل فرعي',b:'أوظفه'}};

EPS[30]={date:'الاثنين 25 يناير',title:'ولد أبو فهد كبر… وجاك يطلب وظيفة',mood:1,lines:[
 'ولد *خصمك كبر… وجاك يطلب *وظيفة.',
 'أبو فهد… اللي سرق *راتبك… وسجنته أنت.',
 'والولد ما يدري إنك *أنت.',
 'قال: أبوي انسجن *ظلم.',
 'ومن بعده… أمي *تنظف بيوت.',
 'وأنا بشتغل أي شي… بس لا *تردني.',
 'وبملفه صورة أبوه… يبتسم *لك.',
 'لو قلت له مين أنت… يعرف الحقيقة… ويمكن *يكرهك.',
 'ولو وظّفته وسكتّ… يشكرك كل يوم… وأنت *مخبّي.',
 'وش بتسوي؟','A: تقول له مين أنت.','B: توظفه وتسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'office',cam:[1.1,540,1080,1.2,540,1090],ac:[['bro',330,[[0,'holdOut',{face:'worried',look:1}]],{hold:'paper',name:'ولد خصمك'}],['me',760,[[0,'shock',{face:'shock',look:-1}],[1.1,'armsCross',{face:'worried',look:-1}]]]],lbl:[[-.3,'ولد اللي سرقك!',470,C.red,C.paper,92]]})},
 {l:1,s:(w,d)=>({set:'dark',fb:1,tag:'قبل سنين',ac:[['boss',540,[[0,'holdLook',{face:'angry'}]],{s:1.3}]],fg:(x,lt)=>{const k=ease(prog(lt,w(4)-.1,.25));x.save();x.strokeStyle='#9aa1ad';x.lineWidth=22;x.lineCap='round';for(let i=0;i<8;i++){x.beginPath();x.moveTo(190+i*100,760-(1-k)*1900);x.lineTo(190+i*100,1540-(1-k)*1900);x.stroke()}x.restore()},lbl:[[w(3),'سرق راتبك',560,C.red,C.paper,92]],shake:w(4),boom:w(4)})},
 {l:2,s:(w,d)=>({set:'office',cam:[1.25,700,1100,1.5,740,1060],ac:[['bro',360,[[0,'stand',{face:'happy',look:1}]]],['me',750,[[0,'stand',{face:'worried',sweat:true,look:-1}],[w(4),{...P.stand,aL1:-30,aL2:-172},{face:'zip',look:-1}]]]],beat:1})},
 {l:3,s:(w,d)=>({set:'office',cam:[1.2,440,1100,1.4,420,1070],ac:[['bro',420,[[0,{...P.stand,aR1:60,aR2:90},{face:'sad',look:1}]]],['me',820,[[0,'stand',{face:'shock',look:-1}]]]],say:[[w(1),'أبوي انسجن ظلم',470,820,-30,C.red]],boom:w(3)})},
 {l:4,s:(w,d)=>({set:'home',fb:1,so:{nosofa:1},ac:[['mom',540,[[0,{...P.stand,rot:18,aL1:-10,aL2:20,aR1:20,aR2:10},{face:'sad',tear:1}]],{hold:'cloth'}]],fg:(x)=>{x.fillStyle='#4a78a8';x.beginPath();x.moveTo(720,1360);x.lineTo(860,1360);x.lineTo(840,1500);x.lineTo(740,1500);x.fill();x.fillStyle='#bfe3f5';x.beginPath();x.ellipse(790,1360,70,16,0,0,7);x.fill()}})},
 {l:5,s:(w,d)=>({set:'office',ac:[['bro',380,[[0,'holdLook',{face:'worried',look:1}],[w(5),{...P.stand,aR1:70,aR2:95,aL1:40,aL2:80},{face:'sad',look:1,tear:1}]]],['me',780,[[0,'facepalm',{face:'sad',look:-1}]]]],say:[[w(5),'لا تردني…',440,840,-20]]})},
 {l:6,s:(w,d)=>({set:'dark',bg:(x,lt)=>{const k=back(prog(lt,.1,.4));x.save();x.translate(540,lerp(2200,920,k));x.rotate(-.05);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;pill(x,0,0,640,780,16,'#F4F1EC');x.shadowBlur=0;x.beginPath();x.rect(-280,-350,560,580);x.fillStyle='#cfdbe6';x.fill();x.save();x.clip();act(x,['boss',0,[[0,'stand',{face:'happy',squint:true}]],{s:1.9,gy:620}],lt);x.restore();tx(x,'أبوي ❤️',0,306,80,C.ink);x.restore()},boom:w(4)})},
 {l:7,s:(w,d)=>({set:'office',prev:'A',ac:[['me',740,[[0,{...P.stand,aL1:-30,aL2:-130},{face:'sad',look:-1}]]],['bro',350,[[0,'stand',{face:'worried',look:1}],[w(6),'shock',{face:'shock',look:1}],[w(9),'point',{face:'angry',look:1}]]]],lbl:[[w(3),'أنا اللي سجنته',560,C.a,C.ink,86]]})},
 {l:8,s:(w,d)=>({set:'office',prev:'B',ac:[['bro',380,[[0,'celebrate',{face:'happy',tear:1}]]],['me',760,[[0,'stand',{face:'zip',sweat:true,look:-1}]]]],say:[[w(3),'الله يجزاك خير!',420,790,-20]],st:[[w(7),'سر',C.red,530,-.07,840,120]]})}
 ],vote:{a:'تقول له مين أنت',b:'توظفه وتسكت',A:[['me',700,[[0,{...P.stand,aL1:-30,aL2:-130},{face:'sad',look:-1}]]],['bro',380,[[0,'shock',{face:'shock',look:1}]]]],B:[['me',700,[[0,'stand',{face:'zip',look:-1}]]],['bro',380,[[0,'celebrate',{face:'happy'}]]]]},cover:{s:0,t:1.4,title:['ولد اللي سرقني','يبي وظيفة عندي!'],a:'أقول له',b:'أسكت'}};

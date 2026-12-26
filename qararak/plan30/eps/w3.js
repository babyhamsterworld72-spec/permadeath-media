EPS[15]={date:'الأحد 10 يناير',title:'راتبك 25 ألف وأهلك ما يدرون',mood:2,lines:[
 'راتبك *خمسة *وعشرين *ألف… وقايل لأهلك إنه *خمسة.',
 'خفت يطلبونك… فسكتّ *سنتين.',
 'وعلى السفرة… أخوك لقى *كشف حسابك.',
 'وقف قدام الكل… وقال: هذا وش؟',
 'أبوك ما *صرخ… بس قرّب منك وهمس:',
 'كنت أبيع *أغراضي… عشان *أساعدك.',
 'باع ساعته… وسلاح جدك… لك *أنت.',
 'لو اعترفت… تنكسر قدامهم كلهم.',
 'ولو أنكرت… أبوك يعرف إنك *تكذب.',
 'وش بتسوي؟','A: تعترف.','B: تنكر.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.12,540,1080,1.22,540,1090],ac:[['me',540,[[0,'holdOut',{face:'money'}],[w(4),{...P.holdOut,aL1:-30,aL2:-172},{face:'zip',look:-1}]],{hold:'cash',s:1.3}]],num:{to:25000,from:5000,t:-.3,y:500,d:1.6,lab:'راتبك الحقيقي 🤫'},sfx:[['cash',1.2,.4]]})},
 {l:1,s:(w,d)=>({set:'dark',ph:{head:'قروب العائلة',col:C.green,msgs:[[.1,'كم راتبك يا ولدي؟',1],[.7,'5,000 بس 😔',-1],[w(3),'الله يعينك',1]]}})},
 {l:2,s:(w,d)=>({set:'home',so:{nosofa:1},bg:(x)=>{},ac:[['mom',170,[[0,'stand',{face:'happy',look:1}]],{sit:1,sitH:150,s:1.05}],['dad',880,[[0,'stand',{face:'happy',look:-1}]],{sit:1,sitH:150,s:1.05}],['bro',[[0,640],[.1,640]],[[0,'holdOut',{face:'neutral'}],[w(4),'holdLook',{face:'shock'}]],{hold:'paper'}],['me',380,[[0,'holdLook',{face:'happy'}],[w(4),'stand',{face:'worried',look:1}]]]],fg:(x)=>{table(x,540,GY,620,150);food(x,400,1345);food(x,680,1345)},sfx:[['bonk',w(4),.4]]})},
 {l:3,s:(w,d)=>({set:'home',so:{nosofa:1},ac:[['mom',150,[[0,'stand',{face:'shock',look:1}]],{s:1}],['bro',400,[[0,'point',{face:'angry',look:1}]],{hold:'paper:L'}],['me',720,[[0,'shock',{face:'shock',sweat:true,look:-1}]]],['dad',950,[[0,'stand',{face:'sad',look:-1}]],{s:1}]],st:[[.2,'25,000 ؟!',C.red,600]],shake:.3})},
 {l:4,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.2,560,1110,1.45,570,1080],ac:[['me',430,[[0,'sad',{face:'worried',look:1}]]],['dad',[[0,850],[1.1,640]],[[0,'stand',{look:-1}],[1.2,{...P.stand,aL1:-45,aL2:-110,rot:-6},{face:'sad',look:-1}]]]]})},
 {l:5,s:(w,d)=>({set:'dark',cam:[1.3,540,1100,1.5,540,1060],ac:[['dad',540,[[0,'stand',{face:'sad'}],[w(2),'sad',{face:'sad',tear:1}]]]],say:[[w(1),'أبيع أغراضي…',560,730,-20]],beat:1})},
 {l:6,s:(w,d)=>({set:'dark',fb:1,list:{y:540,h:170,t:.05,step:Math.max(.4,w(2)-.1),items:[['⌚ ساعته','باعها'],['🗡️ سيف جدك','باعه'],['📦 لمين؟','لك أنت',C.gold]]}})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',so:{nosofa:1},ac:[['bro',200,[[0,'armsCross',{face:'angry',look:1}]],{s:1.05}],['me',540,[[0,'facepalm',{face:'sad'}]]],['mom',870,[[0,'sad',{face:'sad',look:-1}]],{s:1.05}]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',so:{nosofa:1},ac:[['me',340,[[0,'shrug',{face:'happy',sweat:true,look:1}]]],['dad',740,[[0,'stand',{face:'sad',look:-1}],[w(3),'sad',{face:'sad',tear:1}]]]],say:[[.3,'مو حسابي!',350,800,-10]]})}
 ],vote:{a:'تعترف',b:'تنكر',A:[['me',400,[[0,'sad',{face:'sad'}]]],['dad',690,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'happy'}]]]],B:[['me',400,[[0,'shrug',{face:'sly',sweat:true}]]],['dad',690,[[0,'sad',{face:'sad'}]]]]},cover:{s:0,t:1.8,title:['راتبك 25 ألف','وقايل لهم 5!'],a:'أعترف',b:'أنكر'}};

EPS[16]={date:'الاثنين 11 يناير',title:'10 ملايين… بس تشهد إنه كان معك',mood:1,lines:[
 '*عشرة *ملايين… بس تشهد إنه كان *معك.',
 'قضيته… سرقة مجوهرات.',
 'وليلتها… أنت كنت بالبيت *لحالك.',
 'قلت للمحامي: هذي شهادة *زور.',
 'قال: هو *بريء فعلاً… بس ما عنده شاهد.',
 'وراك تصوير… يثبت إنه بريء… بس المحكمة *رفضته.',
 'وبدونك… ياخذ *عشر *سنين.',
 'لو شهدت… كذبت عشان *الحق.',
 'ولو رفضت… بريء ينام بالسجن… وأنت *تدري.',
 'وش بتسوي؟','A: تشهد.','B: ترفض.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'court',cam:[1.08,540,1060,1.2,540,1080],ac:[['lawyer',760,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'sly',look:-1}]],{hold:'bag:L'}],['me',310,[[0,'shock',{face:'shock',look:1}],[1,'think',{face:'worried',look:1}]]]],num:{to:10000000,from:8700000,t:-.3,y:470,d:1.1,size:185,lab:'بس قل: كان معي'}})},
 {l:1,s:(w,d)=>({set:'night',fb:1,ac:[['guy2',[[0,150],[d,900]],[[0,'stand',{look:1}]],{run:1,hold:'bag',s:1.15}]],st:[[.35,'سرقة مجوهرات',C.red,600]],sfx:[['step',.2,.5],['step',.5,.5],['step',.8,.5],['step',1.1,.5]]})},
 {l:2,s:(w,d)=>({set:'home',fb:1,tag:'ليلتها',ac:[['me',540,[[0,'phone',{face:'neutral'}]],{sit:1,hold:'phone'}]]})},
 {l:3,s:(w,d)=>({set:'office',ac:[['me',330,[[0,'point',{face:'angry',look:1}]]],['lawyer',760,[[0,'stand',{face:'neutral',look:-1}]]]],st:[[w(4),'شهادة زور',C.red,620]]})},
 {l:4,s:(w,d)=>({set:'office',cam:[1.2,700,1110,1.4,740,1090],ac:[['me',380,[[0,'stand',{face:'shock',look:1}]]],['lawyer',760,[[0,'shrug',{face:'worried',look:-1}]]]],lbl:[[w(2),'بريء فعلاً!',560,C.green,C.ink,86]],boom:w(2)})},
 {l:5,s:(w,d)=>({set:'dark',bg:(x,lt)=>{pill(x,540,800,820,560,16,'#0b1410','#3a4356',12);x.save();x.beginPath();x.rect(140,530,800,540);x.clip();act(x,['man',540+Math.sin(lt)*90,[[0,'phone',{face:'neutral'}]],{gy:1050,s:.85,hold:'phone'}],lt);x.fillStyle='rgba(60,255,140,.10)';x.fillRect(130,520,820,560);x.restore();tx(x,'● REC 02:14',330,580,44,C.red,{dir:'ltr'})},st:[[w(8),'مرفوض',C.red,1200,-.08]]})},
 {l:6,s:(w,d)=>({set:'dark',ac:[['man',540,[[0,'holdLook',{face:'sad'}]],{s:1.4}]],fg:(x,lt)=>jail(x,lt,.15),num:{to:10,from:1,t:.2,y:480,d:1,lab:'سنين سجن',col:C.red},sfx:[['bonk',.2,.6]]})},
 {l:7,s:(w,d)=>({set:'court',prev:'A',ac:[['me',400,[[0,{...P.stand,aR1:120,aR2:175},{face:'worried',sweat:true}]]],['man',760,[[0,'celebrate',{face:'happy',tear:1}]]]],say:[[.3,'كان معي',420,780,-10]]})},
 {l:8,s:(w,d)=>({set:'night',prev:'B',cam:[1,540,960,1,540,960],bg:(x)=>{x.fillStyle='#14161d';x.fillRect(-100,-100,1280,1010);x.fillStyle=C.b;x.fillRect(-100,906,1280,8)},ac:[['man',540,[[0,'sad',{face:'sad'}]],{gy:880,s:1}],['me',560,[[0,'stand',{face:'worried'}],[w(6),'sad',{face:'sad',sweat:true}]],{gy:1530,s:1}]],fg:(x,lt)=>{x.save();x.beginPath();x.rect(0,390,1080,516);x.clip();x.translate(0,-335);jail(x,lt,0);x.restore()}})}
 ],vote:{a:'تشهد',b:'ترفض',A:[['me',400,[[0,{...P.stand,aR1:120,aR2:175},{face:'worried'}]]],['man',720,[[0,'celebrate',{face:'happy'}]]]],B:[['me',300,[[0,'armsCross',{face:'sad'}]]],['man',730,[[0,'sad',{face:'sad'}]]]],fB:{fg:(x,t,gy)=>{x.strokeStyle='#9aa1ad';x.lineWidth=14;for(let i=0;i<6;i++){x.beginPath();x.moveTo(610+i*48,gy-390);x.lineTo(610+i*48,gy);x.stroke()}}}},cover:{s:0,t:1.4,title:['10 ملايين','بس تشهد إنه معك!'],a:'أشهد',b:'أرفض'}};
function jail(x,lt,t0){const k=ease(prog(lt,t0,.25));x.strokeStyle='#9aa1ad';x.lineWidth=22;x.lineCap='round';for(let i=0;i<8;i++){x.beginPath();x.moveTo(190+i*100,700-(1-k)*1100);x.lineTo(190+i*100,1540-(1-k)*1100);x.stroke()}x.lineWidth=28;x.beginPath();x.moveTo(170,740-(1-k)*1100);x.lineTo(910,740-(1-k)*1100);x.stroke()}

EPS[17]={date:'الثلاثاء 12 يناير',title:'محفظتك ضاعت… واللي لقاها فصلته',mood:0,amb:'night',lines:[
 'ضاعت *محفظتك… وفيها *خمسين *ألف.',
 'واتصل اللي لقاها… *سعد.',
 'الموظف اللي *فصلته… قدام الكل.',
 'وقلت له: ما عندنا مكان للي *مثلك.',
 'قال: برجّعها كاملة… بس بـ *شرط.',
 'ترجّعني… *لوظيفتي.',
 'وبالمحفظة ورقة… تثبت إني انفصلت *ظلم.',
 'لو رجّعته… الكل يعرف إنك *غلطت.',
 'ولو بلّغت الشرطة… الورقة *تنتشر.',
 'وش بتسوي؟','A: ترجّعه لوظيفته.','B: تبلّغ الشرطة.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'night',cam:[1.1,540,1080,1.2,540,1100],ac:[['me',540,[[0,'shock',{face:'shock',look:0}],[.6,{...P.stand,aL1:-30,aL2:20,aR1:30,aR2:-20},{face:'worried',look:-1}],[1,{},{face:'worried',look:1}],[1.4,'shock',{face:'shock'}]],{s:1.3}]],num:{to:0,from:50000,t:-.3,y:500,d:1.5,lab:'محفظتك ضاعت!',col:C.red}})},
 {l:1,s:(w,d)=>({set:'dark',id:{who:'worker',name:'سعد',l1:'لقى المحفظة',l2:'الساعة 21:14',title:'مكالمة واردة',col:C.green,face:'sly',rv:w(3)},sfx:[['notif',.1,.6]]})},
 {l:2,s:(w,d)=>({set:'office',fb:1,tag:'قبل شهر',ac:[['me',760,[[0,'pointL',{face:'angry',look:-1}]]],['worker',400,[[0,'carry',{face:'sad'}]],{hold:'box:2'}],['guy',110,[[0,'stand',{face:'shock',look:1}]],{s:.75}],['guy2',220,[[0,'stand',{face:'shock',look:1}]],{s:.75}]],st:[[w(2),'مفصول',C.red,620]]})},
 {l:3,s:(w,d)=>({set:'office',fb:1,ac:[['me',760,[[0,'pointL',{face:'angry',look:-1}]]],['worker',[[0,400],[d,60]],[[0,'carry',{face:'sad'}]],{hold:'box:2'}]],say:[[w(2),'ما عندنا مكان للي مثلك!',700,790,20,C.red]]})},
 {l:4,s:(w,d)=>({set:'night',so:{lx:240},cam:[1.2,560,1130,1.4,580,1110],ac:[['worker',560,[[0,'phone',{face:'neutral'}],[w(4),'phone',{face:'sly'}]],{hold:'wallet:L'}]],lbl:[[w(4),'بس بشرط…',560,C.gold,C.ink,86]]})},
 {l:5,s:(w,d)=>({set:'dark',ph:{head:'سعد',col:C.green,msgs:[[0,'محفظتك معي كاملة',1],[w(1)-.1,'رجّعني لوظيفتي',1,C.gold,C.ink]]}})},
 {l:6,s:(w,d)=>({set:'none',doc:{title:'محضر الفصل',col:C.red,tc:C.paper,cy:850,h:760,rows:[['الموظف: سعد',C.ink,58,.1],['السبب: لا يوجد',C.red,72,.4],'-',['توقيع المدير: أنت',C.ink,54,.7]]},st:[[w(6),'ظلم',C.red,1190,-.14]]})},
 {l:7,s:(w,d)=>({set:'office',prev:'A',ac:[['worker',320,[[0,'celebrate',{face:'happy'}]],{hold:'wallet'}],['me',760,[[0,'sad',{face:'sad',look:-1}]]],['guy',560,[[0,'stand',{face:'sly',look:1}]],{s:.8}]]})},
 {l:8,s:(w,d)=>({set:'dark',prev:'B',list:{y:520,h:140,t:.15,step:.3,items:[['مدير يفصل موظف ظلم!','♥ 12K'],['وين حقوقه؟','♥ 8K'],['لازم يتحاسب','♥ 21K']]},ac:[['me',540,[[0,'phone',{face:'shock',sweat:true}]],{gy:1540,s:.95,hold:'phone'}]]})}
 ],vote:{a:'ترجّعه لوظيفته',b:'تبلّغ الشرطة',A:[['me',400,[[0,'holdOut',{face:'happy',squint:true}]]],['worker',690,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'happy'}]],{hold:'wallet:L'}]],B:[['me',330,[[0,'phone',{face:'angry'}]],{hold:'phone'}],['worker',740,[[0,'shock',{face:'shock'}]],{hold:'wallet'}]]},cover:{s:2,t:1.5,title:['محفظتك عند','اللي فصلته!'],a:'أرجّعه',b:'الشرطة'}};

EPS[18]={date:'الأربعاء 13 يناير',title:'5 سنين تعطي أمك راتبك',mood:2,lines:[
 'خمس سنين… تعطي *أمك راتبك كامل.',
 'كل شهر… *ثمانية *آلاف.',
 'وأمس… زوجتك باعت *ذهبها… عشان الإيجار.',
 'واليوم… أخوك العاطل وقف بسيارة *جديدة.',
 'بكم؟ *تسعين *ألف.',
 'من وين؟ من *راتبك أنت.',
 'أمك كانت تعطيه… وتقول لك: ما *يكفي.',
 'لو وقفت الراتب… أمك *تزعل عليك.',
 'ولو كمّلت… زوجتك ما بقى عندها *شي تبيعه.',
 'وش بتسوي؟','A: توقف الراتب.','B: تكمّل لرضا أمك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.12,540,1080,1.22,540,1090],ac:[['me',340,[[0,'holdOut',{face:'happy',look:1}]],{hold:'cash'}],['mom',720,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'happy',look:-1}]]]],num:{to:480000,from:400000,t:-.3,y:500,d:1.3,lab:'خلال 5 سنين'},sfx:[['cash',.3,.4]]})},
 {l:1,s:(w,d)=>({set:'dark',list:{y:500,h:140,t:0,step:.22,items:[['يناير','8,000'],['فبراير','8,000'],['مارس','8,000'],['… 60 شهر','8,000']]}})},
 {l:2,s:(w,d)=>({set:'shop',so:{name:'محل الذهب',empty:1,cx:500},ac:[['wife',310,[[0,'holdOut',{face:'sad',look:1}],[w(3),'sad',{face:'sad',tear:1}]]]],fg:(x)=>goldBox(x,620,1180,.66)})},
 {l:3,s:(w,d)=>({set:'road',bg:(x,lt)=>{const k=easeIO(prog(lt,.1,1.1));car(x,lerp(1500,640,k),1500,1.15,'#d9b024')},ac:[['me',190,[[0,'stand',{face:'neutral',look:1}],[1.1,'shock',{face:'shock',look:1}]],{gy:1530}],['bro',900,[[0,'celebrate',{face:'happy'}]],{t:1.3,gy:1530}]],sfx:[['whoosh',.8,.6]]})},
 {l:4,s:(w,d)=>({set:'road',bg:(x)=>car(x,540,1500,1.3,'#d9b024'),num:{to:90000,from:0,t:.1,y:620,d:.8,lab:'ريال',col:C.red}})},
 {l:5,s:(w,d)=>({set:'dark',lbl:[[.05,'راتبك 💸',470,C.gold,C.ink,80]],ac:[['me',190,[[0,'shrug',{face:'shock',look:1}]],{gy:1450,s:1.05}],['mom',540,[[0,'stand',{face:'worried'}]],{gy:1450,s:1.05}],['bro',890,[[0,'celebrate',{face:'money'}]],{gy:1450,s:1.05}]],fg:(x,lt)=>{for(let i=0;i<5;i++){const k=(lt*.7+i/5)%1;bill(x,lerp(230,860,k),1000-Math.sin(k*Math.PI)*170,1,k*6)}},boom:w(3)})},
 {l:6,s:(w,d)=>({set:'home',fb:1,so:{nosofa:1},ac:[['mom',540,[[0,'holdOut',{face:'neutral',look:1}],[w(3),{...P.stand,aL1:-95,aL2:-130},{face:'worried',look:-1}]]],['bro',840,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'money',look:-1}]],{hold:'cash:L'}],['me',220,[[0,'stand',{face:'worried',look:1}]]]],say:[[w(5),'ما يكفي!',420,810,20]]})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',so:{nosofa:1},ac:[['me',330,[[0,'shrug',{face:'worried',look:1}]]],['mom',740,[[0,'stand',{face:'shock',look:-1}],[w(4),{...P.armsCross,rot:6},{face:'angry',look:1}]]]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',so:{nosofa:1},ac:[['wife',430,[[0,'sad',{face:'sad',tear:1}]]],['kid',660,[[0,'stand',{face:'sad',look:-1}]],{s:.68}]],fg:(x)=>{},st:[[w(5),'الإيجار متأخر',C.red,600,-.07,540,90]]})}
 ],vote:{a:'توقف الراتب',b:'تكمّل لرضا أمك',A:[['me',400,[[0,'holdOut',{face:'happy'}]],{hold:'cash'}],['wife',690,[[0,'celebrate',{face:'happy',tear:1}]]]],B:[['me',400,[[0,'holdOut',{face:'worried'}]],{hold:'cash'}],['mom',690,[[0,'celebrate',{face:'happy'}]]]]},cover:{s:0,t:1.4,title:['5 سنين راتبك','كامل لأمك…'],a:'أوقف',b:'أكمّل'}};

EPS[19]={date:'الخميس 14 يناير',title:'أختي مغصوبة… ليلة ملكتك',mood:1,lines:[
 'ليلة *ملكتك… أخوها قرّب وهمس: أختي *مغصوبة.',
 'المهر مدفوع… *ستين *ألف.',
 'والشيخ ينتظر… والمجلس كله *ساكت.',
 'بس هذا الأخ… بينك وبينه *خصومة قديمة.',
 'شكيته بالشغل… وانفصل *بسببك.',
 'ممكن *يكذب… وينتقم منك الليلة.',
 'وممكن… هو الوحيد اللي قال *الصدق.',
 'لو وقفت الملكة… تفضحها قدام *الكل.',
 'ولو كمّلت… يمكن تظلمها *العمر كله.',
 'وش بتسوي؟','A: توقف الملكة.','B: تكمّل.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'majlis',cam:[1.1,540,1080,1.35,540,1070],ac:[['rich',440,[[0,'stand',{face:'happy'}],[w(6),'stand',{face:'shock',look:1}]],{name:'أنت',nameC:C.gold}],['guy2',690,[[0,{...P.stand,rot:-7,aL1:-60,aL2:-150},{face:'worried',look:-1}]]]],lbl:[[-.3,'«أختي مغصوبة»',470,C.red,C.paper,104]]})},
 {l:1,s:(w,d)=>({set:'dark',num:{to:60000,from:0,t:.1,y:560,d:.9,lab:'المهر'},ov:(x,lt)=>{for(let i=0;i<5;i++)bill(x,540+(i-2)*90,1120-Math.abs(i-2)*-16,2.4,(i-2)*.18);goldBox(x,540,1290,1)}})},
 {l:2,s:(w,d)=>({set:'majlis',ac:[['old',540,[[0,'holdOut',{face:'neutral'}]],{hold:'paper',name:'الشيخ'}],['guy',160,[[0,'stand',{look:1}]],{s:.95}],['guy2',330,[[0,'stand',{look:1}]],{s:.95}],['guy',770,[[0,'stand',{look:-1}]],{s:.95}],['dad',940,[[0,'stand',{look:-1}]],{s:.95}]],sfx:[['tick',.4,.5],['tick',1,.5],['tick',1.6,.5]]})},
 {l:3,s:(w,d)=>({set:'red',ac:[['me',310,[[0,'armsCross',{face:'angry',look:1}]]],['guy2',770,[[0,'armsCross',{face:'angry',look:-1}]]]],lbl:[[w(4),'خصومة قديمة ⚡',560,C.red,C.paper,82]]})},
 {l:4,s:(w,d)=>({set:'office',fb:1,tag:'قبل 3 سنين',ac:[['boss',820,[[0,'pointL',{face:'angry',look:-1}]]],['guy2',520,[[0,'carry',{face:'angry',look:-1}]],{hold:'box:2'}],['me',190,[[0,'stand',{face:'worried',look:1}]]]],st:[[w(2),'مفصول',C.red,600]]})},
 {l:5,s:(w,d)=>({set:'majlis',cam:[1.4,540,1110,1.6,540,1060],ac:[['guy2',540,[[0,'stand',{face:'neutral'}],[w(1),'sly',{face:'sly'}]]]],tint:C.red})},
 {l:6,s:(w,d)=>({set:'home',cam:[1.35,540,1110,1.5,540,1080],so:{nosofa:1},ac:[['bride',540,[[0,'sad',{face:'sad',tear:1}]]]],tint:C.b,beat:1})},
 {l:7,s:(w,d)=>({set:'majlis',prev:'A',ac:[['guy',130,[[0,'handsUp',{face:'shock'}]],{s:.95}],['me',440,[[0,{...P.stand,aR1:110,aR2:170},{face:'worried'}]]],['old',700,[[0,'stand',{face:'shock',look:-1}]]],['dad',930,[[0,'pointL',{face:'angry',look:-1}]],{s:1}]],sfx:[['crowd',.4,.5]]})},
 {l:8,s:(w,d)=>({set:'hall',prev:'B',ac:[['rich',390,[[0,'stand',{face:'happy',look:1}],[w(3),'stand',{face:'worried',look:1}]]],['bride',700,[[0,'stand',{face:'sad'}],[w(3),'sad',{face:'sad',tear:1}]]]]})}
 ],vote:{a:'توقف الملكة',b:'تكمّل',A:[['me',400,[[0,{...P.stand,aR1:110,aR2:170},{face:'worried'}]]],['old',690,[[0,'stand',{face:'shock'}]],{hold:'paper'}]],B:[['rich',400,[[0,'holdOut',{face:'happy'}]],{hold:'ring'}],['bride',690,[[0,'stand',{face:'sad'}]]]]},cover:{s:0,t:2.6,title:['ليلة ملكتك','«أختي مغصوبة!»'],a:'أوقفها',b:'أكمّل'}};

EPS[20]={date:'الجمعة 15 يناير',title:'أخوك خطب بخاتم جدتك',mood:3,lines:[
 'أخوك خطب… بخاتم جدتك اللي *وصّت فيه *لك.',
 'يسوى… *أربعين *ألف.',
 'جدتك كتبتها بيدها: الخاتم… *لفهد.',
 'أخوك فتح درجك… وأخذه بدون *كلمة.',
 'والحين… هو بيد *العروس.',
 'تبكي من الفرح… وتقول: أحلى *هدية بحياتي.',
 'وأخوك يناظرك… ويهز راسه: *لا.',
 'لو أخذته… تنكسر فرحتها قدام *أهلها.',
 'ولو سكت… راحت وصية *جدتك.',
 'وش بتسوي؟','A: تاخذه.','B: تسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'hall',cam:[1.1,540,1080,1.2,540,1090],ac:[['bro',480,[[0,{...P.crouch,aR1:80,aR2:95,rot:4},{face:'happy',look:1}]],{hold:'ring',s:1.15}],['bride',790,[[0,'celebrate',{face:'happy',look:-1}]]],['me',170,[[0,'shock',{face:'shock',look:1}]]]],lbl:[[-.3,'هذا خاتمي أنا!',470,C.red,C.paper,104]]})},
 {l:1,s:(w,d)=>({set:'none',ov:(x,lt)=>{x.save();x.translate(540,1130);x.rotate(Math.sin(lt*2)*.08);goldRing(x,0,0,2.1);x.restore();for(let i=0;i<5;i++){const a=lt*1.5+i*1.26;star(x,540+Math.cos(a)*330,1110+Math.sin(a)*250,18+8*Math.sin(lt*7+i),'#fff3c4')}},num:{to:40000,from:0,t:.1,y:500,d:.8,lab:'ريال'},sfx:[['glint',.4,.5]]})},
 {l:2,s:(w,d)=>({set:'none',doc:{title:'وصية جدتي',col:C.gold,cy:850,h:740,rows:[['بخط يدي…',C.muted,54,.1],['البيت للجميع',C.ink,60,.3],['والخاتم لفهد',C.red,92,w(3)-.05]]}})},
 {l:3,s:(w,d)=>({set:'home',fb:1,tag:'أمس',so:{nosofa:1},bg:(x)=>{x.fillStyle='#5a3a22';x.fillRect(620,1160,320,340);x.fillStyle='#3d2616';x.fillRect(640,1190,280,90);x.fillRect(640,1300,280,170)},ac:[['bro',470,[[0,{...P.holdOut,rot:10},{face:'sly',look:1}],[w(3),{...P.holdOut,rot:-4},{face:'happy',look:1}]],{hold:'ring'}]],sfx:[['bonk',.4,.3]]})},
 {l:4,s:(w,d)=>({set:'hall',cam:[1.4,560,1150,1.7,560,1110],ac:[['bride',560,[[0,{...P.stand,aR1:60,aR2:130},{face:'happy',look:1}]],{hold:'ring'}]]})},
 {l:5,s:(w,d)=>({set:'hall',ac:[['bride',640,[[0,'celebrate',{face:'happy',tear:1}]]],['mom',870,[[0,'celebrate',{face:'happy'}]],{s:1.1}],['me',240,[[0,'stand',{face:'sad',look:1}]]]],say:[[w(4),'أحلى هدية بحياتي!',620,790,20]]})},
 {l:6,s:(w,d)=>({set:'hall',cam:[1.35,540,1110,1.55,540,1070],ac:[['bro',540,[[0,'stand',{face:'worried',look:-1}],[w(3),{...P.stand,head:-14},{face:'worried',look:-1}],[w(4),{...P.stand,head:14},{face:'worried',look:-1},.12],[w(4)+.2,{...P.stand,head:-14},{face:'worried',look:-1},.12],[w(4)+.4,{...P.stand,head:14},{face:'worried',look:-1},.12]]]],beat:1})},
 {l:7,s:(w,d)=>({set:'hall',prev:'A',ac:[['me',330,[[0,'holdOut',{face:'angry',look:1}]],{hold:'ring'}],['bride',640,[[0,'shock',{face:'shock'}],[w(2),'facepalm',{face:'sad',tear:1}]]],['bro',890,[[0,'handsUp',{face:'angry',look:-1}]],{s:1.1}]]})},
 {l:8,s:(w,d)=>({set:'dark',prev:'B',ov:(x,lt)=>{const k=easeIn(prog(lt,w(2),.8));x.save();x.translate(540,880);[-1,1].forEach(q=>{x.save();x.translate(q*k*120,k*200);x.rotate(q*k*.25);x.beginPath();if(q<0){x.moveTo(-340,-240);x.lineTo(0,-240);x.lineTo(-40,-100);x.lineTo(30,60);x.lineTo(-20,240);x.lineTo(-340,240)}else{x.moveTo(340,-240);x.lineTo(0,-240);x.lineTo(-40,-100);x.lineTo(30,60);x.lineTo(-20,240);x.lineTo(340,240)}x.closePath();x.fillStyle='#F4F1EC';x.fill();x.clip();tx(x,'وصية جدتي',0,-110,86,C.ink);tx(x,'الخاتم لفهد',0,60,100,C.red);x.restore()});x.restore()},sfx:[['flutter',w(2),.5]]})}
 ],vote:{a:'تاخذه',b:'تسكت',A:[['me',330,[[0,'holdOut',{face:'angry',look:1}]],{hold:'ring'}],['bride',740,[[0,'facepalm',{face:'sad'}]]]],B:[['me',300,[[0,'stand',{face:'zip'}]]],['bride',560,[[0,'celebrate',{face:'happy'}]],{hold:'ring'}],['bro',790,[[0,'stand',{face:'happy'}]]]]},cover:{s:0,t:1.6,title:['خطب بخاتم جدتي','اللي وصّته لي!'],a:'آخذه',b:'أسكت'}};

EPS[21]={date:'السبت 16 يناير',title:'شنطة 300 ألف… للي قيّمك نجمة',mood:0,amb:'night',lines:[
 'راكب نسى شنطته بسيارتك… فيها *ثلاث *مية *ألف.',
 'ومين هو؟ نفس اللي قيّمك *نجمة وحدة.',
 'نجمته… وقّفت رزقك *أسبوع.',
 'فتحت الشنطة تدوّر رقمه… ولقيت *ورقة.',
 'بلاغ ثاني… *باسمك أنت.',
 'كاتب إنك *سرقته… بس ما أرسله للحين.',
 'والحين… شنطته كلها *بيدك.',
 'لو رجّعتها… يمكن يرسل *البلاغ.',
 'ولو ساومته… صرت مثل ما *كتب عنك.',
 'وش بتسوي؟','A: ترجّعها له.','B: تساومه على البلاغ.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'road',cam:[1.08,540,1070,1.2,540,1110],bg:(x)=>car(x,730,1500,1.1,'#e8e6e0',{taxi:1}),ac:[['me',300,[[0,'shock',{face:'shock'}],[1,'holdLook',{face:'money'}]],{gy:1530}]],fg:(x,lt)=>bag(x,300,1440,.62,1),num:{to:300000,from:240000,t:-.3,y:500,d:1.2,lab:'نساها راكب بسيارتك',size:200}})},
 {l:1,s:(w,d)=>({set:'dark',id:{who:'man',name:'الراكب',l1:'التقييم:',l2:'★☆☆☆☆',title:'آخر مشوار',col:C.gold,rv:w(3)}})},
 {l:2,s:(w,d)=>({set:'home',fb:1,tag:'الأسبوع الماضي',ac:[['me',540,[[0,'phone',{face:'sad'}]],{sit:1,hold:'phone'}],],st:[[w(1),'الحساب موقوف',C.red,600,-.07,540,96]]})},
 {l:3,s:(w,d)=>({set:'car',ac:[['me',540,[[0,{...P.holdLook,head:16},{face:'neutral'}],[w(6),'holdOut',{face:'shock',look:1}]],{gy:1560,s:1.3}]],fg:(x,lt)=>{bag(x,540,1400,1,1);if(lt>w(6)){x.save();x.translate(760,1010);x.scale(1.5,1.5);HOLD.paper(x,[0,20]);x.restore()}}})},
 {l:4,s:(w,d)=>({set:'dark',doc:{title:'بلاغ رسمي',col:C.red,tc:C.paper,cy:840,h:780,rows:[['ضد السائق:',C.muted,58,.05],['فهد',C.ink,130,w(2)-.05],'-',['لوحة: ر س د 417',C.ink,54,.5]]},boom:w(2),shake:w(2)})},
 {l:5,s:(w,d)=>({set:'dark',doc:{t:-1,title:'بلاغ رسمي',col:C.red,tc:C.paper,cy:840,h:780,rows:[['ضد السائق: فهد',C.muted,54,-1],['«سرق شنطتي»',C.red,96,w(2)-.05],'-',['الحالة: لم يُرسل',C.ink,60,w(4)]]}})},
 {l:6,s:(w,d)=>({set:'night',cam:[1.25,540,1120,1.45,540,1090],ac:[['me',540,[[0,'stand',{face:'worried'}],[w(2),'sly',{face:'sly'}]],{hold:'bag'}]],beat:1})},
 {l:7,s:(w,d)=>({set:'road',prev:'A',ac:[['me',340,[[0,'holdOut',{face:'worried',look:1}]],{hold:'bag',gy:1530}],['man',750,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'neutral',look:-1}],[w(3),'phone',{face:'sly'}]],{gy:1530}]],st:[[w(3),'تم الإرسال',C.red,620]]})},
 {l:8,s:(w,d)=>({set:'road',prev:'B',ac:[['me',330,[[0,{...P.stand,aR1:90,aR2:170},{face:'sly',look:1}]],{hold:'paper',gy:1530}],['man',760,[[0,'handsUp',{face:'shock',look:-1}]],{gy:1530}]],st:[[w(3),'حرامي؟',C.red,620]]})}
 ],vote:{a:'ترجّعها له',b:'تساومه على البلاغ',A:[['me',340,[[0,'holdOut',{face:'happy',squint:true}]],{hold:'bag'}],['man',740,[[0,'celebrate',{face:'happy'}]]]],B:[['me',330,[[0,{...P.stand,aR1:90,aR2:150},{face:'sly',look:1}]],{hold:'paper'}],['man',740,[[0,'shock',{face:'shock'}]]]]},cover:{s:0,t:1.6,title:['شنطة 300 ألف','للي قيّمك نجمة!'],a:'أرجّعها',b:'أساومه'}};

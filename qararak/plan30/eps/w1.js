EPS[1]={date:'الأحد 27 ديسمبر',title:'راتب مديرك نزل بحسابك',lines:[
 'رن جوالك… ونزل بحسابك *ستة *وأربعين *ألف.',
 'راتبك؟ لا… هذا راتب *مديرك.',
 'نفس المدير… اللي خصم عليك ثلاثة أيام.',
 'لأنك كنت مع *أمك… بالمستشفى.',
 'ومع الحوالة… وصلتك رسالته للمحاسب بالغلط:',
 'اخصم من فهد… ما *بيلاحظ.',
 'والحين راتبه كله… *عندك *أنت.',
 'لو رجّعته… يمكن يخصم عليك مرة ثانية.',
 'ولو سكت… بيتصل عليك بعد *دقايق.',
 'وش بتسوي؟','A: ترجّعها الآن.','B: ما ترجّعها… لين يرجع حقك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',cam:[1.12,540,1080,1.25,540,1100],ac:[['me',540,[[0,'phone',{face:'neutral',look:.6}],[.5,'phone',{face:'shock',emote:'!'}],[w(3),'handsUp',{face:'money'}]],{hold:'phone',s:1.25}]],num:{to:46000,from:18200,t:-.3,y:520,lab:'ريال نزلت بحسابك',d:1.5},rain:w(3),sfx:[['notif',.02,.6],['cash',w(3),.5]]})},
 {l:1,s:(w,d)=>({id:{who:'boss',name:'أبو سالم',l1:'مديرك بالشغل',l2:'راتب 46,000',title:'كشف راتب',rv:w(3)},set:'dark'})},
 {l:2,s:(w,d)=>({set:'office',fb:1,tag:'قبل أسبوع',ac:[['boss',760,[[0,'armsCross',{face:'angry',look:-1}],[w(3),'pointL',{face:'angry',look:-1}]],{}],['me',330,[[0,'stand',{face:'worried',look:1}],[w(3)+.2,'sad',{face:'sad'}]],{}]],st:[[w(3)+.15,'خصم 3 أيام',C.red,640]]})},
 {l:3,s:(w,d)=>({set:'hosp',cam:[1.1,560,1100,1.3,600,1180],bg:(x,lt)=>lying(x,'mom',700,GY,lt),ac:[['me',330,[[0,'sad',{face:'sad',look:1}],[.6,{...P.holdOut,head:16},{face:'worried',look:1}]],{}]],beat:0,sfx:[['tick',.4,.4],['tick',1.0,.4],['tick',1.6,.4]]})},
 {l:4,s:(w,d)=>({set:'dark',ph:{head:'المدير',col:C.red,buzz:.5,msgs:[[w(4),'للمحاسب…',1]]},sfx:[['notif',.1,.5]]})},
 {l:5,s:(w,d)=>({set:'dark',ph:{t:-1,head:'المدير',col:C.red,msgs:[[-1,'للمحاسب…',1],[0,'اخصم من فهد 3 أيام',1],[w(3),'ما بيلاحظ 😏',1,'#5a1f1f']]},boom:w(3),shake:w(3)})},
 {l:6,s:(w,d)=>({set:'home',cam:[1.2,540,1150,1.4,540,1130],ac:[['me',540,[[0,'phone',{face:'worried',sweat:true}],[.7,{head:-14},{look:-1,face:'worried'}],[w(4),'phone',{face:'sly'}]],{hold:'phone'}]],num:{to:46000,from:46000,t:.1,y:470,d:.1,size:170,lab:'تحت يدك'},beat:1})},
 {l:7,s:(w,d)=>({set:'office',prev:'A',ac:[['me',330,[[0,'holdOut',{face:'happy',squint:true,look:1}],[w(2),'shrug',{face:'shock'}]],{}],['boss',760,[[0,'stand',{look:-1}],[w(2),'pointL',{face:'angry',look:-1}]],{}]],fg:(x,lt)=>{if(lt<w(2)){for(let i=0;i<3;i++)bill(x,520+i*20+lt*60,1150-i*10,1.1,.1*i)}},st:[[w(4),'خصم!',C.red,640,-.1]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',360,[[0,'sly',{face:'sly',look:1}],[w(3),'shock',{face:'shock',sweat:true,look:1}]],{}]],ov:(x,lt)=>{if(lt>w(2)-.1){const r=Math.sin(lt*50)*.03;x.save();x.translate(730,900);x.rotate(r);x.scale(.55,.55);x.translate(-540,-900);phoneBig(x,lt-w(2)+.1,{rot:0,bg:'#2a1216',body:(x)=>{tx(x,'المدير',0,-250,110,C.paper);tx(x,'يتصل بك…',0,-110,64,'#c9c5bd');[[-140,C.red],[140,C.green]].forEach(([a,c])=>{x.fillStyle=c;x.beginPath();x.arc(a,300,84,0,7);x.fill()})}});x.restore()}},sfx:[['notif',w(2),.6],['notif',w(2)+.7,.6]]})}
 ],vote:{a:'ترجّعها الآن',b:'لين يرجع حقك',A:[['me',330,[[0,'holdOut',{face:'happy',squint:true}]],{hold:'cash'}],['boss',740,[[0,'celebrate',{face:'happy'}]]]],B:[['me',330,[[0,'armsCross',{face:'sly',look:1}]]],['boss',740,[[0,'shock',{face:'shock',sweat:true}]]]]},cover:{s:0,t:1.5,title:['راتب مديرك','نزل بحسابك!'],a:'ترجّعها',b:'حقي أول'}};

EPS[2]={date:'الاثنين 28 ديسمبر',title:'سر أبوك بـ70 ألف',mood:1,lines:[
 'أبوك طلب منك تحوّل *سبعين *ألف… لاسم غريب.',
 'وقال لك: لا تعلّم *أحد.',
 'بعد ثلاثة أيام… *مات.',
 'في العزا… إخوانك فتحوا حسابه.',
 'وقالوا قدام الكل: أنت *أكلتها.',
 'رحت تدوّر الاسم الغريب… وفتحت لك *حرمة.',
 'زوجة أبوك *الثانية… ومعها ولد.',
 'لو تكلمت… تنكسر *أمك اليوم.',
 'ولو سكت… تعيش *حرامي قدام إخوانك.',
 'وش بتسوي؟','A: تكشف سر أبوك.','B: تتحمل التهمة.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.1,540,1080,1.22,540,1100],ac:[['dad',740,[[0,'pointL',{face:'worried',look:-1}]],{}],['me',340,[[0,'phone',{face:'neutral',look:.8}],[w(4),'phone',{face:'shock',look:1}]],{hold:'phone'}]],num:{to:70000,from:52000,t:-.3,y:520,d:1.2,lab:'حوّلها لاسم ما تعرفه'},sfx:[['cash',.9,.4]]})},
 {l:1,s:(w,d)=>({set:'home',cam:[1.35,640,1130,1.6,700,1090],so:{nosofa:1},ac:[['dad',740,[[0,{...P.stand,aL1:-30,aL2:-172},{face:'worried',look:-1}]]],['me',400,[[0,'stand',{face:'worried',look:1}]]]],say:[[.35,'لا تعلّم أحد',690,850,30,C.red]]})},
 {l:2,s:(w,d)=>({set:'hosp',so:{flat:1},tag:'بعد 3 أيام',bg:(x,lt)=>lying(x,'dad',700,GY,lt),ac:[['me',300,[[0,'stand',{face:'worried',look:1}],[w(3),'facepalm',{face:'sad',tear:1}]]]],boom:w(3),sfx:[['drone',w(3),.35]]})},
 {l:3,s:(w,d)=>({set:'majlis',tag:'يوم العزا',ac:[['guy',150,[[0,'sad',{face:'sad'}]],{s:.8}],['guy',930,[[0,'sad',{face:'sad'}]],{s:.8}],['bro',420,[[0,'phone',{face:'neutral',look:.6}],[w(3),'phone',{face:'angry'}]],{hold:'phone'}],['cousin',680,[[0,'think',{face:'neutral',look:-1}],[w(3),'shock',{face:'shock',look:-1}]]]]})},
 {l:4,s:(w,d)=>({set:'majlis',ac:[['guy',120,[[0,'stand',{face:'shock',look:1}]],{s:.8}],['guy',970,[[0,'stand',{face:'shock',look:-1}]],{s:.8}],['bro',310,[[0,'point',{face:'angry',look:1}]]],['cousin',860,[[0,'pointL',{face:'angry',look:-1}]],{s:1.05}],['me',590,[[0,'stand',{face:'worried'}],[w(4),'shock',{face:'shock',sweat:true}]]]],say:[[w(3),'أنت أكلتها!',330,820,20,C.red]],st:[[w(4)+.15,'70,000؟',C.red,560]],shake:w(4)})},
 {l:5,s:(w,d)=>({set:'corr',so:{open:clamp((0)),dx:760},bg:(x,lt)=>{const k=easeIO(prog(lt,w(5),.5));door(x,760,GY,{num:'12',w:320,open:k})},ac:[['wife',780,[[0,'stand',{face:'worried',look:-1}]],{t:w(5)+.2,s:1.05}],['me',[[0,120],[1.2,430]],[[0,'stand',{look:1}],[1.3,{...P.holdOut,aR1:100,aR2:120},{look:1}],[w(5)+.3,'shock',{face:'shock',look:1}]],{}]],sfx:[['knock',w(3),.6]]})},
 {l:6,s:(w,d)=>({set:'corr',so:{open:1,light:1},cam:[1.15,600,1120,1.4,720,1150],ac:[['wife',740,[[0,'sad',{face:'sad',look:-1}]],{s:1.05}],['kid',910,[[0,'stand',{face:'worried',look:-1}]],{s:.62,t:w(3)}],['me',330,[[0,'stand',{face:'shock',look:1}]]]],lbl:[[w(2),'الزوجة الثانية',560,C.red,C.paper,84]],boom:w(2)})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',ac:[['me',320,[[0,{...P.holdOut},{face:'worried',look:1}]]],['mom',740,[[0,'stand',{face:'neutral',look:-1}],[w(2),'facepalm',{face:'sad',tear:1}]]]]})},
 {l:8,s:(w,d)=>({set:'majlis',prev:'B',ac:[['bro',180,[[0,'point',{face:'angry',look:1}]],{s:.95}],['cousin',900,[[0,'pointL',{face:'angry',look:-1}]],{s:.95}],['me',540,[[0,'sad',{face:'zip'}]]]],st:[[w(4),'حرامي',C.red,620,-.1]]})}
 ],vote:{a:'تكشف سر أبوك',b:'تتحمل التهمة',A:[['me',340,[[0,'point',{face:'worried',look:1}]]],['mom',740,[[0,'shock',{face:'shock'}]]]],B:[['bro',250,[[0,'point',{face:'angry',look:1}]]],['me',600,[[0,'sad',{face:'zip'}]]]]},cover:{s:0,t:1.6,title:['سر أبوك','بـ 70 ألف'],a:'أكشفه',b:'أتحمّل'}};

EPS[3]={date:'الثلاثاء 29 ديسمبر',title:'ورثك… ريال واحد',mood:0,lines:[
 'أخوك ورث البيت… وأنت ورثت *ريال *واحد.',
 'ضحك وقال: هذا *قدرك عند أبوي.',
 'قلبت الريال… ولقيت عليه رقم *صندوق.',
 'رحت البنك… وفتحته.',
 'فيه *ثلاثة *ملايين… وورقة من أبوك.',
 'لا تقول لأخوك… إلا إذا سأل عن *حالك.',
 'مر شهر… واتصل *أخوك.',
 'ما سأل عنك… قال: البيت بينباع، وأبي *سلفة.',
 'لو قلت له… يطالب بنصها.',
 'ولو سكت… يخسر بيت أبوك.',
 'وش بتسوي؟','A: تقول له.','B: تسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.1,540,1060,1.18,540,1080],ac:[['bro',760,[[0,{...P.celebrate},{face:'happy',look:-1}]],{hold:'key'}],['me',310,[[0,'holdLook',{face:'sad'}],[w(6),'holdLook',{face:'shock'}]],{}]],fg:(x,lt)=>riyal(x,310,1270,.8,lt),lbl:[[-.3,'ورثك: 1 ريال',480,C.gold,C.ink,110]]})},
 {l:1,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.2,560,1120,1.3,600,1120],ac:[['bro',760,[[0,'pointL',{face:'happy',squint:true,look:-1}]],{}],['me',310,[[0,'sad',{face:'angry',look:1}]]]],say:[[w(2),'هذا قدرك عند أبوي',620,830,60,C.red]]})},
 {l:2,s:(w,d)=>({set:'none',ov:(x,lt)=>{const k=easeIO(prog(lt,.25,.5));x.save();x.translate(540,860);x.scale(Math.max(.02,Math.abs(Math.cos(k*Math.PI))),1);riyal(x,0,0,5.4,lt,k>.5&&lt>w(3)?'صندوق 214':null);x.restore()},boom:w(5)})},
 {l:3,s:(w,d)=>({set:'bank',ac:[['me',[[0,60],[.8,330]],[[0,'stand',{look:1}],[.9,'holdOut',{face:'worried',look:1}]],{hold:'key'}]],fg:(x,lt)=>safeBox(x,770,1270,.95,lt>w(2)?.6*easeIO(prog(lt,w(2),.4)):0),sfx:[['bonk',w(2),.4]]})},
 {l:4,s:(w,d)=>({set:'none',bg:(x,lt)=>safeBox(x,540,1240,1.35,.7),num:{to:3000000,from:0,t:.05,y:520,d:1,lab:'ريال',size:190},rain:.4,sfx:[['cash',.8,.6]]})},
 {l:5,s:(w,d)=>({set:'none',doc:{title:'وصية أبوك',col:C.gold,cy:840,h:760,rows:[['يا ولدي…',C.ink,60,.2],['لا تقول لأخوك',C.ink,74,.35],['إلا إذا سأل عن حالك',C.red,74,w(4)],'-',['أبوك',C.muted,50,w(5)]]}})},
 {l:6,s:(w,d)=>({set:'home',tag:'بعد شهر',ac:[['me',540,[[0,'stand',{}],[w(2),'phone',{face:'worried',look:.6}]],{hold:'phone'}]],sfx:[['notif',w(2),.6]]})},
 {l:7,s:(w,d)=>({set:'dark',bg:(x)=>{x.fillStyle='#1d2433';x.fillRect(-100,0,1280,950);x.fillStyle=C.a;x.fillRect(-100,948,1280,8)},ac:[['bro',540,[[0,'phone',{face:'neutral'}],[w(4),'phone',{face:'worried',sweat:true}]],{gy:900,s:1.05,hold:'phone',name:'أخوك',nameDy:120}],['me',540,[[0,'phone',{face:'neutral'}],[w(3),'phone',{face:'sad'}]],{gy:1530,s:1.05,hold:'phone'}]],say:[[w(6),'أبي سلفة',820,560,-60,C.red]],lbl:[[w(2)+.1,'ما سأل عن حالك',1040,C.red,C.paper,58]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'A',so:{nosofa:1},ac:[['me',320,[[0,'holdOut',{face:'worried',look:1}]],{hold:'paper'}],['bro',750,[[0,'shock',{face:'shock',look:-1}],[w(3),'pointL',{face:'angry',look:-1}]]]],lbl:[[w(4),'1,500,000 لي!',600,C.red,C.paper,80]]})},
 {l:9,s:(w,d)=>({set:'night',so:{lx:200},prev:'B',bg:(x,lt)=>{x.fillStyle='#6b4a30';x.fillRect(520,900,440,600);x.fillStyle='#8a3b30';x.beginPath();x.moveTo(480,900);x.lineTo(740,740);x.lineTo(1000,900);x.fill();x.fillStyle='#3a2414';x.fillRect(680,1230,120,270);x.fillStyle='#ffd58a';x.fillRect(570,1000,90,100);x.fillRect(820,1000,90,100)},ac:[['bro',330,[[0,'sad',{face:'sad',look:1,tear:1}]],{hold:'box'}]],st:[[w(2),'للبيع',C.red,1080,-.12,740,100]]})}
 ],vote:{a:'تقول له',b:'تسكت',A:[['me',330,[[0,'holdOut',{face:'happy',squint:true}]],{hold:'cash'}],['bro',740,[[0,'celebrate',{face:'happy'}]]]],B:[['me',330,[[0,'sly',{face:'zip',look:1}]]],['bro',740,[[0,'sad',{face:'sad'}]],{hold:'box'}]]},cover:{s:0,t:1.6,title:['أخوك ورث البيت','وأنت… ريال!'],a:'أقول له',b:'أسكت'}};
function riyal(x,cx,cy,s,t,txt){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#d8c08a';x.strokeStyle='#7a5d2a';x.lineWidth=2;x.beginPath();x.roundRect(-70,-36,140,72,5);x.fill();x.stroke();x.strokeRect(-62,-28,124,56);if(txt){tx(x,txt,0,3,22,C.red)}else{x.beginPath();x.arc(-36,0,17,0,7);x.stroke();tx(x,'1',28,-2,40,'#5a4318');tx(x,'ريال',28,21,11,'#5a4318')}x.restore()}

EPS[4]={date:'الأربعاء 30 ديسمبر',title:'يا أنا يا أبوك بعرسك',mood:2,lines:[
 'قبل عرسك بيومين… أمك قالت: يا أنا… يا *أبوك.',
 'طلّقها وأنت عمرك *خمس سنين.',
 'وهي ربّتك *لحالها… وباعت ذهبها عشان دراستك.',
 'رحت تلغي عزيمته… وصاحب القاعة وقّفك.',
 'العرس مدفوع كامل… *ثمانين *ألف.',
 'ومن اللي دفع؟ *أبوك… وقال لا تعلّمونه.',
 'لو حضر أبوك… أمك ما بتشوف عرسك.',
 'ولو منعته… يوقف برا القاعة *لحاله.',
 'مين يحضر عرسك؟','A: أمك.','B: أبوك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'hall',cam:[1.12,540,1080,1.2,540,1080],ac:[['mom',250,[[0,'point',{face:'angry',look:1}]]],['me',540,[[0,'shrug',{face:'worried',look:-1}],[w(6),'shrug',{face:'shock',look:1}]],{s:1.15}],['dad',830,[[0,'sad',{face:'sad',look:-1}]]]],lbl:[[-.3,'يا أنا… يا أبوك!',470,C.red,C.paper,100]]})},
 {l:1,s:(w,d)=>({set:'home',fb:1,tag:'قبل 25 سنة',so:{nosofa:1},ac:[['dad',[[.4,700],[2.6,1180]],[[0,'stand',{look:1}]],{hold:'bag',keepArms:0}],['mom',330,[[0,'sad',{face:'sad',look:1,tear:1}]]],['kid',490,[[0,'stand',{face:'sad',look:1}]],{s:.6}]],st:[[.5,'طلاق',C.red,600]]})},
 {l:2,s:(w,d)=>({set:'shop',so:{name:'محل الذهب',cx:480,empty:1},fb:1,ac:[['mom',300,[[0,'holdOut',{face:'sad',look:1}]]],['kid',150,[[0,'stand',{face:'happy',look:1}]],{s:.6}]],fg:(x,lt)=>{goldBox(x,560,1190,.62)},lbl:[[w(4),'باعت ذهبها',560,C.gold,C.ink,84]]})},
 {l:3,s:(w,d)=>({set:'hall',ac:[['me',[[0,90],[1,350]],[[0,'stand',{look:1}],[1.1,'stand',{face:'neutral',look:1}],[w(5),'shock',{face:'shock',look:1}]]],['guy2',760,[[0,'stand',{look:-1}],[w(5),{...P.stand,aL1:-95,aL2:-130},{face:'worried',look:-1}]],{hold:'paper',name:'صاحب القاعة'}]]})},
 {l:4,s:(w,d)=>({set:'dark',doc:{title:'فاتورة القاعة',col:C.gold,cy:830,h:760,rows:[['القاعة 45,000',C.ink,58,.1],['العشاء 28,000',C.ink,58,.3],['التصوير 7,000',C.ink,58,.5],'-',['المجموع 80,000',C.red,78,w(3)-.1]]},st:[[w(3)+.4,'مدفوعة',C.green,1290,-.12]],sfx:[['cash',w(3),.4]]})},
 {l:5,s:(w,d)=>({set:'hall',fb:1,tag:'قبل شهر',ac:[['dad',360,[[0,'holdOut',{face:'worried',look:1}],[w(5),{...P.holdOut,aL1:-30,aL2:-172},{face:'sad',look:1}]],{hold:'cash'}],['guy2',760,[[0,'stand',{face:'neutral',look:-1}]]]],say:[[w(5),'لا تعلّمونه',400,820,-20]],boom:w(3)})},
 {l:6,s:(w,d)=>({set:'hall',ac:[['me',430,[[0,'stand',{face:'worried',look:1}]]],['dad',250,[[0,'celebrate',{face:'happy'}]]],['mom',[[.7,640],[2.6,1150]],[[0,'stand',{face:'angry',look:1}]]]],tint:C.b})},
 {l:7,s:(w,d)=>({set:'night',so:{lx:300},tint:C.a,cam:[1.15,540,1120,1.35,480,1150],bg:(x)=>{door(x,830,GY,{open:0,w:260,col:'#6b2f4a'});glow(x,830,900,300,'rgba(255,200,140,.25)');tx(x,'قاعة الأفراح',830,770,50,C.gold)},ac:[['dad',400,[[0,'stand',{face:'worried',look:1}],[w(3),'sad',{face:'sad',tear:1}]]]],beat:1})}
 ],vote:{q:'مين يحضر عرسك؟',a:'أمك',b:'أبوك',A:[['me',400,[[0,'celebrate',{face:'happy'}]]],['mom',690,[[0,'celebrate',{face:'happy',tear:1}]]]],B:[['me',400,[[0,'celebrate',{face:'happy'}]]],['dad',690,[[0,'stand',{face:'happy',tear:1}]]]]},cover:{s:0,t:1.6,title:['يا أنا…','يا أبوك بعرسك!'],a:'أمي',b:'أبوي'}};

EPS[5]={date:'الخميس 31 ديسمبر',title:'دقيقة وحدة ترجع لها',mood:1,amb:'night',lines:[
 'آخر ليلة في السنة… وقدامك *زر يرجّعك *دقيقة *وحدة.',
 'مرة وحدة بس… ثم يختفي.',
 'أول دقيقة… أبوك يتصل عليك.',
 'وأنت تقول: بعدين… *مشغول.',
 'كانت آخر *مكالمة منه.',
 'الدقيقة الثانية… شريكك يعطيك ورقة.',
 'وتوقّع بدون ما تقرأ… وتخسر *مئتين *ألف.',
 'لو رديت على أبوك… تبقى غرقان بالدين.',
 'ولو منعت التوقيع… ما تسمع صوته أبد.',
 'أي دقيقة تختار؟','A: مكالمة أبوك.','B: التوقيع.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'night',so:{lx:180},cam:[1.05,540,1050,1.18,540,1090],bg:(x,lt)=>{for(let i=0;i<4;i++){const k=(lt*.5+i*.27)%1,r=rnd(i+3+Math.floor(lt*.5+i*.27)*7),cx=150+r()*780,cy=520+r()*260;for(let q=0;q<14;q++){const a=q/14*Math.PI*2;x.globalAlpha=1-k;x.fillStyle=[C.gold,C.a,C.b,C.green][i];x.beginPath();x.arc(cx+Math.cos(a)*k*170,cy+Math.sin(a)*k*170+k*k*60,7,0,7);x.fill()}}x.globalAlpha=1},ac:[['me',300,[[0,'shock',{face:'shock',look:1}],[.8,'holdOut',{face:'worried',look:1}]]]],fg:(x,lt)=>{redBtn(x,740,1360,.85,0);clockBig(x,740,1120,130,11,59)},lbl:[[-.3,'ترجع دقيقة وحدة ⏪',430,C.red,C.paper,92]],sfx:[['tick',.3,.6],['tick',.9,.6],['tick',1.5,.6]]})},
 {l:1,s:(w,d)=>({set:'red',ov:(x,lt)=>{redBtn(x,540,1130,1.7,Math.max(0,Math.sin(lt*6))*.3);tx(x,'1',540,640,420,C.paper,{st:26});tx(x,'مرة وحدة بس',540,900,76,C.gold,{st:14})},boom:w(4)})},
 {l:2,s:(w,d)=>({set:'home',fb:1,tag:'الدقيقة الأولى',ov:(x,lt)=>callPh(x,lt,'أبوي','يتصل بك…',900,1),sfx:[['rewind',.05,.5],['notif',.8,.6],['notif',1.5,.6]]})},
 {l:3,s:(w,d)=>({set:'office',fb:1,ac:[['me',430,[[0,'phone',{face:'neutral'}],[w(3),{...P.stand,aR1:60,aR2:40},{face:'neutral',look:-1}]],{hold:'phone'}]],say:[[w(2),'بعدين… مشغول',560,840,-60]],st:[[w(3)+.08,'مرفوضة',C.red,560,-.08]]})},
 {l:4,s:(w,d)=>({set:'dark',cam:[1.2,540,1130,1.45,540,1100],ac:[['me',540,[[0,'phone',{face:'worried'}],[w(2),'sad',{face:'sad',tear:1}]],{hold:'phone'}]],lbl:[[w(1),'آخر مكالمة منه',600,C.ink2,C.red,82]],boom:w(2),beat:1})},
 {l:5,s:(w,d)=>({set:'office',fb:1,tag:'الدقيقة الثانية',ac:[['friend',760,[[0,'pointL',{face:'sly',look:-1}]],{hold:'paper:L',name:'شريكك'}],['me',330,[[0,'stand',{face:'happy',look:1}]]]],sfx:[['rewind',.05,.4]]})},
 {l:6,s:(w,d)=>({set:'dark',doc:{title:'عقد الشراكة',cy:800,h:620,rows:[['…………………………',C.muted,50],['…………………………',C.muted,50],['التوقيع: فهد',C.ink,76,.5]]},num:{to:200000,from:0,t:w(6)-.15,y:1310,d:.6,col:C.red,size:170,pre:'-'},shake:w(6),boom:w(6)})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',ac:[['me',540,[[0,'phone',{face:'happy',tear:1}]],{hold:'phone'}]],say:[[.4,'هلا يا يبه…',700,850,-60]],lbl:[[w(5),'الدين 200,000',560,C.red,C.paper,78]]})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',540,[[0,'celebrate',{face:'money'}],[w(3),'sad',{face:'sad'}]]]],ov:(x,lt)=>{if(lt>w(4)){x.save();x.globalAlpha=ease(prog(lt,w(4),.3));callPh(x,9,'أبوي','ما فيه رد…',760,.55);x.restore()}}})}
 ],vote:{q:'أي دقيقة تختار؟',a:'مكالمة أبوك',b:'التوقيع',A:[['me',330,[[0,'phone',{face:'happy',tear:1}]],{hold:'phone'}],['dad',740,[[0,'phone',{face:'happy'}]],{hold:'phone'}]],B:[['me',330,[[0,'armsCross',{face:'sly',look:1}]]],['friend',740,[[0,'shock',{face:'shock'}]],{hold:'paper'}]]},cover:{s:0,t:1.3,title:['معك دقيقة وحدة','ترجع لها!'],a:'أبوي',b:'التوقيع'}};
function callPh(x,lt,name,sub,cy,s){phoneBig(x,lt,{cy,s,rot:0,buzz:99,bg:'#182c3a',body:(x)=>{x.fillStyle='#2c4a5e';x.beginPath();x.arc(0,-190,130,0,7);x.fill();x.save();x.beginPath();x.arc(0,-190,130,0,7);x.clip();act(x,['dad',0,[[0,'stand',{face:'happy'}]],{s:1.4,gy:350}],lt);x.restore();tx(x,name,0,20,100,C.paper);tx(x,sub,0,120,56,'#b9c4cc');[[-140,C.red],[140,C.green]].forEach(([a,c])=>{x.fillStyle=c;x.beginPath();x.arc(a,340,84,0,7);x.fill()})}})}

EPS[6]={date:'الجمعة 1 يناير',title:'صديقك الملياردير ودينك',mood:3,lines:[
 'صديقك صار *ملياردير… ولك عنده *أربعين *ألف.',
 'أخذها منك قبل عشر سنين… وقال: أردّها بكرة.',
 'واليوم أنت مديون… وإيجارك متأخر.',
 'رحت مكتبه تطلب حقك… ولقيت *قائمة على الطاولة.',
 'أسماء كل اللي طلبوه *فلوس… مية وعشرين اسم.',
 'واسمك لحاله… تحت.',
 'الوحيد… اللي ما *طلبني.',
 'لو طلبت حقك… تصير رقم مية وواحد وعشرين.',
 'ولو سكت… ترجع لبيتك *مديون.',
 'وش بتسوي؟','A: تطلب حقك.','B: تسكت.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'tower',cam:[1.1,540,1080,1.2,540,1080],ac:[['rich',750,[[0,'celebrate',{face:'money'}]],{s:1.2}],['me',300,[[0,'shrug',{face:'sad',look:1}]],{s:1.05}]],rain:-1,num:{to:40000,from:31000,t:-.3,y:500,d:1,lab:'دينك عنده… ما رجع',col:C.red}})},
 {l:1,s:(w,d)=>({set:'night',fb:1,tag:'قبل 10 سنين',ac:[['me',340,[[0,'holdOut',{face:'happy',look:1}]],{hold:'cash'}],['friend',740,[[0,{...P.stand,aL1:-85,aL2:-95},{face:'happy',look:-1}]]]],say:[[w(6),'أردّها بكرة!',720,840,0]]})},
 {l:2,s:(w,d)=>({set:'dark',list:{items:[['الإيجار متأخر','12,000'],['القسط','4,800'],['البطاقة','9,300']],y:500,step:.35},ac:[['me',540,[[0,'facepalm',{face:'sad'}]],{s:.95,gy:1530}]]})},
 {l:3,s:(w,d)=>({set:'tower',ac:[['me',[[0,60],[1.1,400]],[[0,'stand',{look:1}],[1.2,'stand',{face:'worried',look:1}],[w(5),{...P.holdLook,rot:12},{face:'shock',look:1}]]]],fg:(x,lt)=>{x.save();x.translate(790,1225);x.rotate(-.05);x.fillStyle=C.paper;x.fillRect(-90,-24,180,34);x.restore();if(lt>w(5))glow(x,790,1210,200,'rgba(255,197,61,.5)')}})},
 {l:4,s:(w,d)=>({set:'none',doc:{title:'اللي طلبوني فلوس',col:C.red,tc:C.paper,cy:860,h:980,rows:[['1. ولد عمي',C.ink,56,.1],['2. زميل الجامعة',C.ink,56,.25],['3. جارنا القديم',C.ink,56,.4],['4. خال زوجتي',C.ink,56,.55],['…',C.ink,56,.7],['120. مدرّب النادي',C.red,56,w(5)]]}})},
 {l:5,s:(w,d)=>({set:'none',ov:(x,lt)=>{const k=easeIO(prog(lt,0,.5));x.save();x.translate(540,900);x.scale(1+k*.12,1+k*.12);pill(x,0,0,860,360,24,'#F4F1EC');x.fillStyle='#cfc8bb';x.fillRect(-370,-90,740,12);tx(x,'فهد',0,60,170,C.ink);x.restore();if(lt>w(2)){x.strokeStyle=C.red;x.lineWidth=16;x.beginPath();x.ellipse(540,966,230,130,-.05,0,Math.PI*2*ease(prog(lt,w(2),.4)));x.stroke()}},boom:w(2)})},
 {l:6,s:(w,d)=>({set:'tower',cam:[1.3,420,1110,1.5,420,1080],ac:[['me',420,[[0,{...P.holdOut,head:14},{face:'shock',look:1}],[w(2),{...P.holdOut,head:16},{face:'sad',tear:1,look:1}]],{hold:'paper'}]],lbl:[[.05,'«الوحيد اللي ما طلبني»',560,C.gold,C.ink,76]]})},
 {l:7,s:(w,d)=>({set:'tower',prev:'A',ac:[['me',320,[[0,'holdOut',{face:'worried',look:1}]]],['rich',750,[[0,'stand',{face:'happy',look:-1}],[w(3),'sad',{face:'sad',look:-1}]]]],st:[[w(4),'رقم 121',C.red,640]]})},
 {l:8,s:(w,d)=>({set:'night',prev:'B',ac:[['me',[[0,760],[d,420]],[[0,'sad',{face:'sad'}]]]],beat:1})}
 ],vote:{a:'تطلب حقك',b:'تسكت',A:[['me',330,[[0,'point',{face:'angry',look:1}]]],['rich',740,[[0,'shrug',{face:'sad'}]]]],B:[['me',330,[[0,'stand',{face:'zip'}]]],['rich',740,[[0,'holdOut',{face:'happy',look:-1}]]]]},cover:{s:0,t:1.3,title:['صديقك ملياردير','وما رد دينك!'],a:'أطلبه',b:'أسكت'}};

EPS[7]={date:'السبت 2 يناير',title:'2 الفجر… وما جا إلا واحد',mood:1,amb:'night',lines:[
 'الساعة *ثنتين الفجر… سيارتك خربت بنص الطريق.',
 'اتصلت على *عشرة أصحاب.',
 'نايم… مشغول… بعيد… ولا *رد.',
 'وفجأة… نور سيارة يوقف وراك.',
 'نزل واحد… *قاطعته من سنتين.',
 'على *خمسة *آلاف… أكلها عليك.',
 'صلّح سيارتك… وطلع *أبوك من الظلام.',
 'أنا خرّبت السيارة… أبيك تعرف *أصحابك.',
 'لو نسيتها… راحت فلوسك.',
 'ولو طلبتها… خسرت الوحيد اللي *جاك.',
 'وش بتسوي؟','A: تنسى الخمسة.','B: تشكره وتطلبها.','أرسلها لصاحبك اللي بيجيك…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'road',cam:[1.08,540,1080,1.2,540,1120],bg:(x,lt)=>{car(x,700,1500,1.05,'#a8362c',{hood:1,off:1});smoke(x,440,1230,lt)},ac:[['me',270,[[0,'shock',{face:'shock',look:1}],[.8,'facepalm',{face:'sad'}]],{gy:1530}]],lbl:[[-.3,'الساعة 2 الفجر',470,C.gold,C.ink,110]],sfx:[['bonk',.2,.5]]})},
 {l:1,s:(w,d)=>({set:'road',bg:(x,lt)=>car(x,760,1500,1,'#a8362c',{hood:1,off:1}),ac:[['me',330,[[0,'phone',{face:'worried',sweat:true}]],{gy:1530,hold:'phone'}]],num:{to:10,from:1,t:.1,y:560,d:1.1,lab:'اتصالات'}})},
 {l:2,s:(w,d)=>({set:'dark',list:{y:480,h:140,t:-.05,step:(w(3)-w(0))/3,items:[['سعود','نايم 😴'],['بدر','مشغول'],['تركي','بعيد'],['ماجد','ما رد']]}})},
 {l:3,s:(w,d)=>({set:'road',bg:(x,lt)=>{car(x,860,1500,1,'#a8362c',{hood:1,off:1});const k=easeIO(prog(lt,.1,1.2));glow(x,lerp(-300,60,k),1390,620,'rgba(255,245,200,.75)');car(x,lerp(-500,-60,k),1500,1,'#3a4a5a')},ac:[['me',470,[[0,'phone',{face:'sad'}],[w(2),'shock',{face:'shock',look:-1}]],{gy:1530}]]})},
 {l:4,s:(w,d)=>({set:'road',cam:[1.15,540,1100,1.35,440,1110],ac:[['friend',[[0,100],[.9,330]],[[0,'stand',{face:'neutral',look:1}]],{gy:1530,name:'خالد',nameT:.9}],['me',700,[[0,'shock',{face:'shock',look:-1}]],{gy:1530}]],lbl:[[w(2),'مقاطعه سنتين',430,C.red,C.paper,82]],boom:w(2)})},
 {l:5,s:(w,d)=>({set:'home',fb:1,tag:'قبل سنتين',so:{nosofa:1},ac:[['friend',320,[[0,'shrug',{face:'neutral',look:1}]]],['me',750,[[0,'pointL',{face:'angry',look:-1}]]]],st:[[w(1),'5,000 ريال',C.red,620]]})},
 {l:6,s:(w,d)=>({set:'road',bg:(x,lt)=>car(x,640,1500,1,'#a8362c',{hood:lt<w(1)}),ac:[['friend',230,[[0,{...P.crouch},{face:'neutral',look:1}],[w(1),'celebrate',{face:'happy'}]],{gy:1530}],['me',500,[[0,'stand',{face:'worried',look:-1}],[w(4),'shock',{face:'shock',look:1}]],{gy:1540}],['dad',[[w(3),1150],[w(5),880]],[[0,'stand',{face:'neutral',look:-1}]],{gy:1530,t:w(2)}]],sfx:[['bonk',.3,.4],['bonk',.6,.4]],boom:w(4)})},
 {l:7,s:(w,d)=>({set:'road',cam:[1.25,700,1110,1.4,740,1100],ac:[['dad',800,[[0,'pointL',{face:'happy',look:-1}]],{gy:1530}],['me',480,[[0,'stand',{face:'shock',look:1}]],{gy:1530}]],say:[[w(3),'أبيك تعرف أصحابك',700,820,60]]})},
 {l:8,s:(w,d)=>({set:'road',prev:'A',ac:[['me',380,[[0,'holdOut',{face:'happy',squint:true,look:1}]],{gy:1530}],['friend',720,[[0,{...P.stand,aL1:-80,aL2:-90},{face:'happy',look:-1}]],{gy:1530}]],fg:(x,lt)=>{for(let i=0;i<5;i++){const k=clamp((lt-w(2)-i*.08)*1.2);bill(x,540+i*30,1000-k*700,1,.3*i,1-k)}}})},
 {l:9,s:(w,d)=>({set:'road',prev:'B',ac:[['me',330,[[0,'point',{face:'angry',look:1}]],{gy:1530}],['friend',[[w(2),700],[d,1120]],[[0,'sad',{face:'sad',look:-1}]],{gy:1530}]]})}
 ],vote:{a:'تنسى الخمسة',b:'تشكره وتطلبها',A:[['me',400,[[0,'holdOut',{face:'happy',squint:true}]]],['friend',690,[[0,{...P.stand,aL1:-80,aL2:-90},{face:'happy'}]]]],B:[['me',330,[[0,{...P.holdOut},{face:'worried',look:1}]]],['friend',740,[[0,'facepalm',{face:'sad'}]],{hold:'cash:L'}]]},cover:{s:0,t:1.3,title:['اتصلت على 10','وما جا إلا واحد'],a:'أنسى',b:'أطلبها'}};

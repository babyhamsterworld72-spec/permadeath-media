EPS[8]={date:'الأحد 3 يناير',title:'أخذت المليون… وصديقي عرف',mood:1,amb:'night',lines:[
 'أخذت *المليون… وقطعت أعز أصدقائك.',
 'واليوم… *عرف.',
 'واقف قدام بابك… ويصرخ: بعتني *بكم؟',
 'بس فيه سر… ما يعرفه إلا أنت.',
 'المليون… *أبوه هو اللي دفعه.',
 'استلفه وغرق بالديون… عشان يبعد ولده عن طريق *خطر.',
 'وحلّفك… لا تقول له *أبد.',
 'لو قلت الحقيقة… تكسر *أبوه قدامه.',
 'ولو سكت… يكرهك طول عمره.',
 'وش بتسوي؟','A: تقول له الحقيقة.','B: تخليه يكرهك.','أرسلها لأعز أصحابك…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'night',so:{lx:200},cam:[1.1,540,1080,1.2,540,1100],ac:[['me',340,[[0,{...P.stand,aR1:20,aR2:10},{face:'sad',look:-1}]],{hold:'bag'}],['friend',[[0,650],[d,980]],[[0,'sad',{face:'sad',look:1}]]]],num:{to:1000000,from:870000,t:-.3,y:500,d:1.1,lab:'ثمن أعز صديق',size:200}})},
 {l:1,s:(w,d)=>({set:'red',ac:[['friend',540,[[0,'phone',{face:'neutral'}],[w(1),'phone',{face:'angry'}]],{s:1.7,gy:1700,hold:'phone'}]],st:[[w(1),'عرف!',C.red,520,-.08,540,170]]})},
 {l:2,s:(w,d)=>({set:'corr',so:{dx:330},bg:(x,lt)=>door(x,330,GY,{w:320,open:easeIO(prog(lt,.5,.4))}),ac:[['me',330,[[0,'stand',{face:'shock',look:1}]],{t:.7}],['friend',760,[[0,'handsUp',{face:'angry',look:-1}],[w(4),'pointL',{face:'angry',look:-1}]]]],say:[[w(4),'بعتني بكم؟!',740,820,20,C.red]],shake:w(4),sfx:[['knock',.05,.8]]})},
 {l:3,s:(w,d)=>({set:'dark',cam:[1.25,540,1120,1.55,540,1050],ac:[['me',540,[[0,'sad',{face:'worried',sweat:true}],[w(3),{...P.stand,aL1:-30,aL2:-172},{face:'zip'}]]]],beat:1})},
 {l:4,s:(w,d)=>({set:'home',fb:1,tag:'قبل سنة',so:{nosofa:1},ac:[['old',750,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'sad',look:-1}]],{hold:'bag:L',name:'أبو صديقك'}],['me',310,[[0,'shock',{face:'shock',look:1}]]]],boom:w(1)})},
 {l:5,s:(w,d)=>({set:'dark',fb:1,list:{y:500,step:.3,items:[['قرض البنك','600,000'],['رهن البيت','300,000'],['سلفة','100,000']],stamp:[w(4),'عشان ولده',C.gold]},ac:[['old',540,[[0,'facepalm',{face:'sad'}]],{gy:1540,s:1}]]})},
 {l:6,s:(w,d)=>({set:'home',fb:1,so:{nosofa:1},cam:[1.3,560,1110,1.45,600,1090],ac:[['old',740,[[0,{...P.stand,aL1:-80,aL2:-90},{face:'worried',look:-1,tear:1}]]],['me',380,[[0,{...P.stand,aR1:80,aR2:90},{face:'sad',look:1}]]]],say:[[.2,'احلف ما تقول له',620,800,60,C.red]]})},
 {l:7,s:(w,d)=>({set:'corr',so:{dx:900},prev:'A',ac:[['me',220,[[0,'point',{face:'worried',look:1}]]],['friend',530,[[0,'stand',{face:'worried'}],[w(3),'shock',{face:'shock',look:1}]]],['old',850,[[0,'sad',{face:'sad',tear:1}]]]]})},
 {l:8,s:(w,d)=>({set:'night',so:{lx:240},prev:'B',ac:[['me',330,[[0,'sad',{face:'zip',look:1}]]],['friend',[[w(2),650],[d+.2,1150]],[[0,'pointL',{face:'angry',look:-1}],[w(2),'stand',{face:'angry',look:1}]]]],st:[[w(3),'خاين',C.red,620]]})}
 ],vote:{a:'تقول له الحقيقة',b:'تخليه يكرهك',A:[['me',250,[[0,'point',{face:'worried',look:1}]]],['friend',500,[[0,'shock',{face:'shock',look:1}]]],['old',760,[[0,'sad',{face:'sad'}]]]],B:[['me',330,[[0,'stand',{face:'zip'}]]],['friend',740,[[0,'pointL',{face:'angry',look:-1}]]]]},cover:{s:0,t:1.2,title:['أخذت المليون','وصديقي عرف!'],a:'أقوله',b:'أسكت'}};

EPS[9]={date:'الاثنين 4 يناير',title:'زميلك سرق مشروعك… وفيه غلطة',mood:0,lines:[
 'زميلك سرق *مشروعك… وبيعرضه بعد *عشر دقايق.',
 'غيّر الاسم… وحط *اسمه.',
 'بس ما يدري… إن فيه غلطة *بمليونين ريال.',
 'صفر زايد… ما شافه إلا *أنت.',
 'لو عرضه كذا… ينفصل *قدام الكل.',
 'ومعه… *أربعة *عشر موظف من فريقه.',
 'لو نبّهته… ياخذ الترقية *بتعبك.',
 'ولو سكت… يطيحون معه ناس مالهم *ذنب.',
 'وش بتسوي؟','A: تنبّهه.','B: تخليه يطيح.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'meet',cam:[1.08,540,1080,1.2,540,1080],bg:(x,lt)=>{[90,150,120,210].forEach((h,i)=>{x.fillStyle=[C.b,C.a,C.b,C.gold][i];x.fillRect(330+i*110,840-h,70,h)})},ac:[['cousin',770,[[0,'pointL',{face:'sly',look:-1}]],{name:'زميلك'}],['me',270,[[0,'shock',{face:'shock',look:1}],[1,'point',{face:'angry',look:1}]]]],lbl:[[-.3,'سرق مشروعك!',400,C.red,C.paper,96]],sfx:[['tick',.5,.5],['tick',1,.5],['tick',1.5,.5]]})},
 {l:1,s:(w,d)=>({set:'dark',doc:{title:'مشروع النخبة',cy:850,h:760,rows:[['إعداد:',C.muted,56],['فهد',C.ink,130]],body:(x,lt)=>{const k=ease(prog(lt,.4,.3));if(k>0){x.strokeStyle=C.red;x.lineWidth=18;x.beginPath();x.moveTo(-170,-55);x.lineTo(-170+340*k,-55);x.stroke()}if(lt>w(3)-.1){const q=back(prog(lt,w(3)-.1,.3));x.save();x.translate(0,190);x.scale(q,q);tx(x,'مازن',0,0,170,C.red);x.restore()}}},sfx:[['bonk',.4,.3],['stamp',w(3),.5]]})},
 {l:2,s:(w,d)=>({set:'red',num:{to:2000000,from:200000,t:.3,y:640,d:1.2,lab:'ريال… خسارة',col:C.red,size:190},ac:[['me',540,[[0,'holdLook',{face:'neutral'}],[w(5),'holdLook',{face:'shock'}]],{hold:'phone',s:1.2}],],boom:w(6)})},
 {l:3,s:(w,d)=>({set:'dark',ov:(x,lt)=>{pill(x,540,860,900,330,30,'#F4F1EC');tx(x,'2,000,00',470,870,170,C.ink,{dir:'ltr'});const p=.5+.5*Math.sin(lt*12);tx(x,'0',880,870,170,C.red);x.strokeStyle=C.red;x.lineWidth=14;x.globalAlpha=.6+.4*p;x.beginPath();x.arc(880,862,100,0,7);x.stroke();x.globalAlpha=1},lbl:[[w(3),'محد شافه غيرك 👀',1180,C.gold,C.ink,72]]})},
 {l:4,s:(w,d)=>({set:'meet',ac:[['boss',300,[[0,'point',{face:'angry',look:1}]]],['cousin',740,[[0,'shock',{face:'shock',sweat:true,look:-1}]]]],st:[[w(3),'مفصول',C.red,640]]})},
 {l:5,s:(w,d)=>({set:'office',bg:(x,lt)=>{for(let i=0;i<14;i++){const px=90+(i%7)*150,row=Math.floor(i/7);act(x,[['guy','guy2','worker','man'][i%4],px,[[0,'sad',{face:'sad'}]],{s:.72,gy:1330+row*190}],lt+i*.2)}},num:{to:14,from:1,t:.1,y:560,d:.9,lab:'موظف معه',col:C.red}})},
 {l:6,s:(w,d)=>({set:'meet',prev:'A',ac:[['cousin',740,[[0,'celebrate',{face:'happy'}]]],['me',300,[[0,'stand',{face:'worried',look:1}],[w(4),'sad',{face:'angry',look:1}]]]],fg:(x)=>{star(x,740,840,60,C.gold)},lbl:[[w(2),'ترقية لمازن!',560,C.gold,C.ink,80]]})},
 {l:7,s:(w,d)=>({set:'office',prev:'B',ac:[['guy2',[[0,300],[d,40]],[[0,'carry',{face:'sad'}]],{hold:'box:2',s:1}],['worker',[[0,560],[d,280]],[[0,'carry',{face:'sad'}]],{hold:'box:2',s:1}],['man',[[0,820],[d,520]],[[0,'carry',{face:'sad'}]],{hold:'box:2',s:1}]]})}
 ],vote:{a:'تنبّهه',b:'تخليه يطيح',A:[['me',330,[[0,'holdOut',{face:'worried',look:1}]],{hold:'paper'}],['cousin',740,[[0,'shock',{face:'shock'}]]]],B:[['me',330,[[0,'armsCross',{face:'sly',look:1}]]],['cousin',740,[[0,'sad',{face:'sad'}]],{hold:'box'}]]},cover:{s:0,t:1.5,title:['سرق مشروعك','وفيه غلطة بمليونين'],a:'أنبّهه',b:'يطيح'}};

EPS[10]={date:'الأحد 3 يناير',title:'مديري أهانني… وأنا المالك',mood:3,lines:[
 'مديري صرخ علي قدام الكل… يا *فاشل!',
 'وما يدري… إني شريت الشركة أمس بـ *خمسين *مليون.',
 'اليوم فتحت ملفه… عشان *أفصله.',
 'ولقيت تحويل كل شهر… *ألفين *ريال.',
 'إيجار بيت عامل النظافة… من راتبه *هو.',
 'وما قال *لأحد.',
 'لو فصلته… العامل يطلع *للشارع.',
 'ولو تركته… بيهين غيري *بكرة.',
 'لو كنت مكاني… وش بتسوي؟','A: تفصله.','B: تعطيه فرصة.','اكتب حرفك في التعليقات…'
],scenes:[
{l:0,s:(w,d)=>({set:'office',cam:[2.05,700,1075,1.45,600,1090,w(5)-.15,.45],ac:[['guy',120,[[0,'stand',{face:'shock',look:1}]],{s:.8}],['guy2',960,[[0,'stand',{face:'shock',look:-1}]],{s:.8}],['me',350,[[0,'stand',{face:'worried',look:1}],[w(5),'sad',{face:'sad'}]]],['boss',700,[[0,'pointL',{face:'angry',look:-1}],[w(5),'handsUp',{face:'angry',look:-1}],[w(5)+.6,'pointL',{face:'angry',look:-1}]]]],lbl:[[-.3,'يا فاشل!',470,C.red,C.paper,150]],shake:w(5)})},
{l:1,s:(w,d)=>({set:'tower',cam:[1.15,540,1080,1.27,530,1050],ac:[['me',360,[[0,'stand',{face:'sly',look:1}],[w(6),'celebrate',{face:'money'}]]],['lawyer',760,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'happy',look:-1}]],{hold:'paper:L'}]],num:{to:50000000,from:20000000,t:.15,y:480,d:1.1,size:175,lab:'ثمن الشركة… وأنا المالك'},rain:w(6)})},
{l:2,s:(w,d)=>({set:'office',cam:[1.2,540,1100,1.4,540,1100],ac:[['me',360,[[0,'holdOut',{face:'angry',look:1}]],{hold:'paper'}],['boss',740,[[0,'stand',{face:'neutral',look:-1}],[w(4),'sad',{face:'shock',look:-1}]]]],st:[[w(4),'فصل؟',C.red,560,-.08]]})},
{l:3,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.35,540,1130,1.5,540,1130],ac:[['me',540,[[0,'phone',{face:'worried'}],[w(4),'phone',{face:'shock'}]],{hold:'phone',s:1.15}]],num:{to:2000,from:0,t:.2,y:520,d:.9,size:210,lab:'تحويل… كل شهر',col:C.b}})},
{l:4,s:(w,d)=>({set:'home',fb:1,so:{nosofa:1},cam:[1.15,540,1100,1.3,560,1110],ac:[['worker',330,[[0,'stand',{face:'happy',look:1,tear:1}]],{name:'عامل النظافة'}],['kid',530,[[0,'celebrate',{face:'happy'}]],{s:.62}],['boss',780,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'happy',look:-1}]],{hold:'cash:L'}]],boom:w(5)})},
{l:5,s:(w,d)=>({set:'office',cam:[1.7,740,1090,1.95,750,1070],ac:[['boss',760,[[0,'sad',{face:'sad'}]]]]})},
{l:6,s:(w,d)=>({set:'night',prev:'A',cam:[1.2,560,1120,1.35,560,1130],ac:[['worker',470,[[0,'sad',{face:'sad',look:1,tear:1}]],{hold:'bag'}],['kid',680,[[0,'sad',{face:'sad',look:-1}]],{s:.62}]]})},
{l:7,s:(w,d)=>({set:'office',prev:'B',cam:[1.2,540,1100,1.35,560,1100],ac:[['boss',750,[[0,'pointL',{face:'angry',look:-1}]]],['guy2',320,[[0,'sad',{face:'sad'}]]]],say:[[w(2),'يا فاشل!',720,820,20,C.red]]})}
],vote:{a:'تفصله',b:'تعطيه فرصة',A:[['me',330,[[0,'point',{face:'angry',look:1}]]],['boss',740,[[0,'sad',{face:'sad'}]],{hold:'box'}]],B:[['me',400,[[0,'holdOut',{face:'happy',squint:true}]]],['boss',690,[[0,{...P.stand,aL1:-80,aL2:-90},{face:'shock'}]]]]},cover:{s:0,t:.6,title:['أهانني… وما يدري','إني مالك الشركة'],a:'أفصله',b:'فرصة'}};

EPS[11]={date:'الأربعاء 6 يناير',title:'30 مليون… بس ما تكلم أمك',mood:1,lines:[
 '*ثلاثين *مليون… بس ما تكلم *أمك خمس سنين.',
 'لا اتصال… لا رسالة… لا زيارة.',
 'وقّعت… ونزلت الفلوس بحسابك.',
 'أول ليلة… وصلتك رسالة *منها.',
 'سوّيت عشاك… متى *تجي؟',
 'ما رديت… وصلت *الثانية.',
 'برد العشا يا ولدي… أنا أنتظرك *عند *الباب.',
 'لو كمّلت… تنتظرك *خمس سنين.',
 'ولو انسحبت… ترجع كل الفلوس وترجع *لديونك.',
 'وش بتسوي؟','A: تكمّل.','B: تنسحب.','اكتب حرفك… وأرسلها لأمك…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.1,540,1080,1.2,540,1090],ac:[['mom',290,[[0,'holdOut',{face:'worried',look:1}]]],['me',760,[[0,'stand',{face:'money'}],[w(4),'stand',{face:'worried',look:-1}]],{hold:'bag'}]],fg:(x,lt)=>{x.save();x.strokeStyle=C.red;x.lineWidth=14;x.setLineDash([30,20]);x.beginPath();x.moveTo(530,820);x.lineTo(530,1490);x.stroke();x.restore()},num:{to:30000000,from:26000000,t:-.3,y:500,d:1.1,size:175,lab:'ولا كلمة لأمك'}})},
 {l:1,s:(w,d)=>({set:'dark',list:{y:560,h:170,t:0,step:w(2)-w(0),items:[['📞 اتصال','ممنوع'],['💬 رسالة','ممنوع'],['🏠 زيارة','ممنوع']]}})},
 {l:2,s:(w,d)=>({set:'tower',ac:[['me',320,[[0,'holdOut',{face:'worried',look:1}],[w(1),'celebrate',{face:'money'}]]],['rich',760,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'sly',look:-1}]],{hold:'paper:L'}]],rain:w(1),sfx:[['stamp',.4,.5],['cash',w(2),.5]]})},
 {l:3,s:(w,d)=>({set:'home',tag:'أول ليلة',ac:[['me',540,[[0,'stand',{face:'happy'}],[w(2),'phone',{face:'worried'}]],{hold:'phone'}]],sfx:[['notif',w(2),.7]]})},
 {l:4,s:(w,d)=>({set:'dark',ph:{head:'أمي',col:'#a58be0',msgs:[[.15,'سوّيت عشاك يا ولدي',1],[w(2),'متى تجي؟ ❤️',1]]}})},
 {l:5,s:(w,d)=>({set:'home',cam:[1.35,540,1120,1.55,540,1070],ac:[['me',540,[[0,'phone',{face:'sad'}],[w(3),'phone',{face:'sad',tear:1}]],{hold:'phone'}]],sfx:[['notif',w(2),.7]],beat:1})},
 {l:6,s:(w,d)=>({set:'corr',so:{open:1,light:1},cam:[1.1,600,1100,1.4,740,1150],ac:[['mom',740,[[0,'stand',{face:'worried',look:-1}],[w(5),'sad',{face:'sad'}]],{hold:'plate'}]]})},
 {l:7,s:(w,d)=>({set:'corr',so:{open:1,light:1},prev:'A',cam:[1.2,700,1120,1.2,700,1120],ac:[['mom',740,[[0,'sad',{face:'sad',tear:1}]],{s:1.15}]],num:{to:5,from:1,t:.2,y:520,size:170,d:1.4,lab:'سنين',col:C.red}})},
 {l:8,s:(w,d)=>({set:'home',prev:'B',ac:[['me',400,[[0,'holdOut',{face:'happy',squint:true,look:1}]]],['mom',680,[[0,'celebrate',{face:'happy',tear:1}]]]],lbl:[[w(6),'الديون رجعت!',560,C.red,C.paper,80]]})}
 ],vote:{a:'تكمّل',b:'تنسحب',A:[['me',540,[[0,'celebrate',{face:'money'}]]]],fA:{fg:(x,t,gy)=>{for(let i=0;i<4;i++)bill(x,[190,320,760,880][i],gy-90+Math.sin(t*3+i)*18,.9,Math.sin(t*2+i)*.4)}},B:[['me',400,[[0,'holdOut',{face:'happy',squint:true}]]],['mom',690,[[0,'celebrate',{face:'happy'}]]]]},cover:{s:0,t:1.3,title:['30 مليون','بس ما تكلم أمك!'],a:'أكمّل',b:'أنسحب'}};

EPS[12]={date:'الخميس 7 يناير',title:'تذكرة الافتتاح… ولا دينك',mood:2,lines:[
 'معك تذكرة الافتتاح… وواحد يبي يشتريها بـ *خمسة *آلاف.',
 'وعليك دين… *خمسة آلاف بالضبط.',
 'موعده… *الليلة.',
 'أبوك عمره… ما دخل *ملعب.',
 'يشوف المنتخب من التلفزيون… من *أربعين سنة.',
 'قال لك: بعها يا ولدي… *دينك أهم.',
 'ودخلت غرفته… ولقيت شماغه مكوي… و*جاهز.',
 'لو بعتها… ينطوي الشماغ *مرة *ثانية.',
 'ولو أخذته… الليلة صاحب الدين عند *بابك.',
 'وش بتسوي؟','A: تبيعها.','B: تودّي أبوك.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'stadium',cam:[1.05,540,1060,1.15,540,1080],ac:[['me',330,[[0,'celebrate',{face:'happy'}]],{hold:'ticket'}],['man',770,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'sly',look:-1}]],{hold:'cash:L'}]],num:{to:5000,from:3900,t:-.3,y:520,d:1,lab:'بع لي التذكرة!'},sfx:[['crowd',.2,.5]]})},
 {l:1,s:(w,d)=>({set:'dark',list:{y:640,h:200,t:.05,items:[['دين أبو ناصر','5,000']]},ac:[['me',540,[[0,'facepalm',{face:'sad'}]],{gy:1530}]]})},
 {l:2,s:(w,d)=>({set:'red',ov:(x,lt)=>clockBig(x,540,860,300,8,lt*20),lbl:[[w(1),'الليلة!',1290,C.red,C.paper,110]],sfx:[['tick',.1,.6],['tick',.5,.6],['tick',.9,.6]]})},
 {l:3,s:(w,d)=>({set:'home',ac:[['dad',560,[[0,'stand',{face:'sad',look:-1}]],{sit:1,name:'أبوك'}]],fg:(x,lt)=>tvSet(x,170,1180,lt),cam:[1.1,480,1090,1.25,480,1120]})},
 {l:4,s:(w,d)=>({set:'home',fb:1,tag:'من 40 سنة',ac:[['guy',640,[[0,'celebrate',{face:'happy',look:-1}]],{sit:1,s:1.15}],['kid',420,[[0,'celebrate',{face:'happy',look:-1}]],{sit:1,s:.7}]],fg:(x,lt)=>tvSet(x,170,1180,lt),sfx:[['crowd',.4,.4]]})},
 {l:5,s:(w,d)=>({set:'home',so:{nosofa:1},ac:[['dad',740,[[0,{...P.stand,aL1:-80,aL2:-95},{face:'happy',look:-1}]]],['me',360,[[0,'holdOut',{face:'sad',look:1}]],{hold:'ticket'}]],say:[[w(2),'بعها… دينك أهم',680,820,50]]})},
 {l:6,s:(w,d)=>({set:'home',so:{nosofa:1},cam:[1.1,540,1080,1.3,560,1120],bg:(x,lt)=>{table(x,720,GY,360,260);x.save();x.translate(720,1230);x.scale(2.5,1.5);HOLD.cloth(x,[0,-22]);x.restore();glow(x,720,1200,260,'rgba(255,220,150,.35)')},ac:[['me',[[0,60],[1,330]],[[0,'stand',{look:1}],[w(4),'shock',{face:'shock',look:1}],[w(5),'sad',{face:'sad',tear:1,look:1}]]]],boom:w(6)})},
 {l:7,s:(w,d)=>({set:'home',prev:'A',ac:[['dad',560,[[0,'sad',{face:'sad',look:-1}]],{sit:1,hold:'cloth'}]],fg:(x,lt)=>tvSet(x,170,1180,lt)})},
 {l:8,s:(w,d)=>({set:'stadium',prev:'B',ac:[['dad',640,[[0,'celebrate',{face:'happy',tear:1}]]],['me',360,[[0,'stand',{face:'happy',look:1}],[w(4),'phone',{face:'worried'}]],{hold:'phone'}]],sfx:[['crowd',.1,.5],['notif',w(4),.6]]})}
 ],vote:{a:'تبيعها',b:'تودّي أبوك',A:[['me',330,[[0,'holdOut',{face:'sad',look:1}]],{hold:'ticket'}],['man',740,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'sly',look:-1}]],{hold:'cash:L'}]],B:[['me',400,[[0,'celebrate',{face:'happy'}]]],['dad',690,[[0,'celebrate',{face:'happy',tear:1}]]]]},cover:{s:0,t:1.2,title:['تذكرة الافتتاح','ولا دينك؟'],a:'أبيعها',b:'أبوي'}};
function tvSet(x,cx,cy,t){x.save();x.translate(cx,cy);pill(x,0,0,300,210,16,'#111','#333',8);x.beginPath();x.rect(-136,-90,272,180);x.clip();x.fillStyle='#23803f';x.fillRect(-140,-95,280,190);x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.moveTo(0,-95);x.lineTo(0,95);x.stroke();x.beginPath();x.arc(0,0,36,0,7);x.stroke();for(let i=0;i<6;i++){x.fillStyle=i%2?'#fff':'#d23b3b';x.beginPath();x.arc(Math.sin(t*1.3+i*2)*110,Math.cos(t*1.1+i*1.7)*62,9,0,7);x.fill()}x.restore();x.fillStyle='#3a2a1c';x.fillRect(cx-120,cy+105,240,GY-cy-105)}

EPS[13]={date:'الجمعة 8 يناير',title:'راعي القطّة بدبي',mood:3,lines:[
 'جمعتوا قطّة السفر… *أربعة *وعشرين *ألف.',
 'وراعيها… صوّر من *دبي!',
 'ستة أصحاب… انحرموا من سفرتهم.',
 'سكّر جواله… *أسبوع كامل.',
 'ثم رجع… وعيونه *حمرا.',
 'ما رحت أتمشى… أمي كانت تسوي *عملية.',
 'المستشفى طلب المبلغ *بليلتها… واستحيت أقول لكم.',
 'لو سامحتوه… راحت فلوسكم.',
 'ولو اشتكيتوه… أمه للحين *بالعناية.',
 'وش بتسوون؟','A: تسامحونه.','B: تشتكونه.','أرسلها لقروب القطّة…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'majlis',cam:[1.08,540,1080,1.18,540,1090],ac:[['cousin',170,[[0,'celebrate',{face:'happy'}]],{s:1}],['bro',900,[[0,'celebrate',{face:'happy'}]],{s:1}],['me',360,[[0,'holdOut',{face:'happy',look:1}]],{hold:'cash'}],['friend',650,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'money'}]],{}]],num:{to:24000,from:19000,t:-.3,y:520,d:1.1,lab:'قطّة السفر'}})},
 {l:1,s:(w,d)=>({set:'dark',ph:{cy:900,head:'بندر',col:C.gold,body:(x,lt)=>{x.fillStyle='#ff9a5c';x.fillRect(-302,-360,604,872);x.fillStyle='#ffd48a';x.beginPath();x.arc(120,-160,80,0,7);x.fill();x.fillStyle='#5b4a6b';x.beginPath();x.moveTo(-120,420);x.lineTo(-96,-120);x.lineTo(-88,-260);x.lineTo(-80,-120);x.lineTo(-50,420);x.fill();[[-270,190,110],[20,240,90],[130,120,80],[220,260,90]].forEach(([a,b,c])=>x.fillRect(a,b,c,400));act(x,['friend',60,[[0,'celebrate',{face:'happy'}]],{s:.95,gy:500}],lt);tx(x,'📍 دبي',-150,-300,54,C.ink)}},st:[[w(3),'خاين!',C.red,1200,-.1]]})},
 {l:2,s:(w,d)=>({set:'home',ac:[['me',300,[[0,'shrug',{face:'shock'}]],{s:1.05}],['cousin',540,[[0,'handsUp',{face:'angry'}]],{s:1.05}],['bro',790,[[0,'facepalm',{face:'sad'}]],{s:1.05}]],lbl:[[.3,'السفرة ملغية ✈️',560,C.red,C.paper,80]]})},
 {l:3,s:(w,d)=>({set:'dark',ph:{head:'بندر',col:C.gold,msgs:[[0,'وينك؟',-1],[.3,'رد يا نصاب!',-1],[.6,'7 مكالمات لم يرد عليها',-1,'#5a1f1f']]}})},
 {l:4,s:(w,d)=>({set:'corr',so:{open:1,light:1,dx:760},ac:[['friend',750,[[0,'sad',{face:'sad',look:-1}],[w(3),'sad',{face:'sad',tear:1}]]],['me',280,[[0,'point',{face:'angry',look:1}]]]]})},
 {l:5,s:(w,d)=>({set:'hosp',fb:1,tag:'الحقيقة',bg:(x,lt)=>lying(x,'mom',700,GY,lt),ac:[['friend',300,[[0,'sad',{face:'sad',look:1,tear:1}]]]],boom:w(4)})},
 {l:6,s:(w,d)=>({set:'dark',fb:1,doc:{title:'فاتورة العملية',cy:850,h:700,rows:[['عملية قلب عاجلة',C.ink,60,.15],['المطلوب الليلة',C.muted,50,.3],['24,000 ريال',C.red,100,.5]]},st:[[w(4),'استحيت أقول',C.gold,1270,-.06,540,76]]})},
 {l:7,s:(w,d)=>({set:'majlis',prev:'A',ac:[['me',380,[[0,'holdOut',{face:'happy',squint:true,look:1}]]],['friend',690,[[0,'sad',{face:'sad',tear:1}]]]],fg:(x,lt)=>{for(let i=0;i<6;i++){const k=clamp((lt-w(2)-i*.08)*1.1);bill(x,300+i*90,950-k*600,1,.3*i,1-k)}}})},
 {l:8,s:(w,d)=>({set:'hosp',prev:'B',bg:(x,lt)=>lying(x,'mom',700,GY,lt),ac:[['friend',290,[[0,'shock',{face:'shock'}]]]],st:[[w(1),'بلاغ',C.red,620]],beat:1})}
 ],vote:{q:'وش بتسوون؟',a:'تسامحونه',b:'تشتكونه',A:[['me',400,[[0,'holdOut',{face:'happy',squint:true}]]],['friend',690,[[0,{...P.stand,aL1:-80,aL2:-90},{face:'sad',tear:1}]]]],B:[['me',330,[[0,'phone',{face:'angry'}]],{hold:'phone'}],['friend',740,[[0,'shock',{face:'shock'}]]]]},cover:{s:0,t:1.3,title:['أكل قطّة السفر','وراح دبي!'],a:'نسامحه',b:'نشتكيه'}};

EPS[14]={date:'السبت 9 يناير',title:'جارك ما فتح بابه 3 أيام',mood:3,amb:'night',lines:[
 'جارك ما فتح بابه… *ثلاثة أيام… والضو *شغال.',
 'أكياس الخبز… للحين عند الباب.',
 'ومعك *مفتاح شقته.',
 'وقال لك مرة: لا تستخدمه… إلا إذا *متّ.',
 'اتصلت عليه… والجوال يرن *جوا.',
 'وفجأة… أحد *قفله.',
 'يعني فيه أحد… *داخل.',
 'لو فتحت… يمكن يكون محتاجك… ويمكن مو *هو.',
 'ولو انتظرت الشرطة… يمكن *يفوت الوقت.',
 'وش بتسوي؟','A: تفتح الباب.','B: تنتظر الشرطة.','اكتب حرفك في التعليقات…'
 ],scenes:[
 {l:0,s:(w,d)=>({set:'corr',so:{light:1},cam:[1.08,560,1080,1.25,640,1110],ac:[['me',400,[[0,{...P.stand,aR1:100,aR2:120},{face:'worried',look:1}],[1,'shock',{face:'shock',look:1}]]]],fg:(x)=>bread(x,760,GY),lbl:[[-.3,'اليوم 3… وما فتح!',460,C.gold,C.ink,94]],sfx:[['knock',.05,.8],['knock',1.2,.6]]})},
 {l:1,s:(w,d)=>({set:'corr',so:{light:1},cam:[1.7,760,1330,2.1,760,1380],fg:(x)=>bread(x,760,GY),sfx:[['drone',.1,.4]]})},
 {l:2,s:(w,d)=>({set:'none',ov:(x,lt)=>{x.save();x.translate(540,880);x.rotate(Math.sin(lt*3)*.12);key(x,0,0,4.2);x.restore();glow(x,540,880,460,'rgba(255,197,61,.25)')},lbl:[[w(1),'شقة 12',1230,C.ink2,C.gold,84]],sfx:[['glint',.2,.5]]})},
 {l:3,s:(w,d)=>({set:'corr',fb:1,tag:'قبل سنة',ac:[['old',740,[[0,{...P.stand,aL1:-80,aL2:-92},{face:'worried',look:-1}]],{hold:'key:L',name:'جارك'}],['me',330,[[0,'holdOut',{face:'neutral',look:1}]]]],say:[[w(6),'إلا إذا متّ',720,690,20,C.red]],boom:w(8)})},
 {l:4,s:(w,d)=>({set:'corr',so:{light:1},ac:[['me',400,[[0,'phone',{face:'worried',look:1}],[w(4),'phone',{face:'shock',look:1}]],{hold:'phone'}]],fg:(x,lt)=>{if(lt>w(2)){for(let i=0;i<3;i++){const k=(lt*1.5+i/3)%1;x.strokeStyle=`rgba(255,197,61,${1-k})`;x.lineWidth=10;x.beginPath();x.arc(760,1180,40+k*170,0,7);x.stroke()}}},sfx:[['notif',w(2),.6],['notif',w(2)+.6,.6]]})},
 {l:5,s:(w,d)=>({set:'red',ph:{t:-1,head:'جاري أبو صالح',col:C.gold,msgs:[[-1,'يرن…',-1],[w(1),'تم رفض المكالمة ❌',1,'#5a1f1f']]},shake:w(1),boom:w(1)})},
 {l:6,s:(w,d)=>({set:'corr',so:{light:1},cam:[1.15,600,1150,1.3,610,1190],fg:(x,lt)=>{const k=Math.sin(lt*2.4);x.fillStyle='rgba(0,0,0,.85)';x.fillRect(720+k*70,GY-12,70,16)},ac:[['me',430,[[0,'shock',{face:'shock',sweat:true,look:1}]]]],beat:1})},
 {l:7,s:(w,d)=>({set:'corr',so:{light:1},prev:'A',ac:[['me',470,[[0,{...P.stand,aR1:88,aR2:96},{face:'worried',sweat:true,look:1}]],{hold:'key'}]],bg:(x,lt)=>{const k=easeIO(prog(lt,w(3),.8));door(x,760,GY,{w:320,open:k,in:'#0a0a0c',num:'12'});if(lt>w(6)){x.fillStyle=C.red;[-26,26].forEach(q=>{x.beginPath();x.arc(790+q,1080,9,0,7);x.fill()})}}})},
 {l:8,s:(w,d)=>({set:'corr',so:{light:1},prev:'B',ac:[['me',380,[[0,'phone',{face:'worried',sweat:true}]],{hold:'phone'}]],ov:(x,lt)=>{const q=Math.sin(lt*9)>0;x.fillStyle=q?'rgba(255,40,40,.12)':'rgba(40,90,255,.14)';x.fillRect(0,0,W,H);clockBig(x,740,720,130,2,lt*15)},sfx:[['tick',.2,.6],['tick',.8,.6],['tick',1.4,.6]]})}
 ],vote:{a:'تفتح الباب',b:'تنتظر الشرطة',A:[['me',420,[[0,'holdOut',{face:'worried',look:1}]],{hold:'key'}]],fA:{bg:(x,t,gy)=>door(x,700,gy,{w:190,h:350,num:'12'})},B:[['me',540,[[0,'phone',{face:'worried',sweat:true}]],{hold:'phone'}]]},cover:{s:0,t:1.5,title:['جارك ما فتح بابه','3 أيام!'],a:'أفتح',b:'الشرطة'}};
function bread(x,cx,gy){[[-90,0],[0,1],[84,2]].forEach(([d,i])=>{x.fillStyle=['#d8b06a','#c99a52','#e0bd7c'][i];x.beginPath();x.roundRect(cx+d-46,gy-84+i*6,92,84-i*6,14);x.fill();x.fillStyle='#fff';x.fillRect(cx+d-46,gy-84+i*6,92,18)})}

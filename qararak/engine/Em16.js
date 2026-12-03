// ep16 Moda version: «وش تسوي لو السيل حبس جارك»
function rain(x,t,al=.35,n=90){const r=rnd(7);x.save();x.strokeStyle=`rgba(180,200,230,${al})`;x.lineWidth=3;for(let i=0;i<n;i++){const sx=r()*1300-100,sp=1400+r()*900,ph=r();const y=((t*sp/H+ph)%1)*(H+200)-100;x.beginPath();x.moveTo(sx,y);x.lineTo(sx-18,y+70);x.stroke()}x.restore()}
KEY=['السيل','علق','اشتكى','خمسين','ستين','حبل','أبداً.','الصغير','ويبكي.','A:','B:'];
runM([
 [1,0,{z0:1.18,z1:1.02,dy:-40},(x,lt)=>{slam(x,lt,.05,'السيل جاي… 🌊',260,C.b,C.ink,70);rain(x,lt,.35,70)}],
 [3,wd(0,5)-.05,{z0:1.0,z1:1.22,shake:.05},(x,lt)=>{topLbl(x,lt,'😱 جاري علق وراي',C.red);rain(x,lt,.35,70)}],
 [2,L(1),{tint:'rgba(120,90,40,.22)',z0:1.05,z1:1.18},(x,lt)=>{blockTag(x,lt,'المحكمة ⏪',C.b);bigNum(x,lt,wd(1,7)-L(1),'50,000',980,C.red,190,'خسّرني بالمحكمة 💸')}],
 [7,L(2),{z0:1.25,z1:1.0,shake:wd(2,3)-L(2)},(x,lt)=>{bigNum(x,lt,wd(2,3)-L(2),'60',720,C.gold,260,'ثانية بس ⏱');rain(x,lt,.35,70)}],
 [4,L(3),{z0:1.04,z1:1.2,dx:-40},(x,lt)=>{topLbl(x,lt,'🪢 معي حبل سحب',C.gold);slam(x,lt,wd(3,7)-L(3),'«لا ترجع أبداً» ❌',1230,C.red,C.paper,62);rain(x,lt,.3,60)}],
 [6,L(4),{z0:1.0,z1:1.25,shake:.05},(x,lt)=>{hitFlash(x,lt,wd(4,2)-L(4),'255,255,255',.25,.45);rain(x,lt,.3,60)}],
 [5,L(5),{z0:1.06,z1:1.24,dy:30},(x,lt)=>{slam(x,lt,wd(5,2)-L(5),'ولده الصغير… يبكي 😢',1230,C.gold,C.ink,62)}],
 [10,wd(5,4)-.05,{z0:1.0,z1:1.15,shake:.04},(x,lt)=>{hitFlash(x,lt,.02,'255,40,40',.3,.35);rain(x,lt,.35,70)}],
],{a:'ترجع تسحبه بالحبل',b:'تبلّغ وتبقى مكانك',cta:'اكتب حرفك… وأرسلها لأحد عنده جار مثله 🔁',flash:[3,5]});

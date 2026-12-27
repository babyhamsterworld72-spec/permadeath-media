const fs=require('fs');const o={};
for(const w of [1,2,3,4]){const s=fs.readFileSync(__dirname+`/../eps/w${w}.js`,'utf8');
for(const m of s.matchAll(/^EPS\[(\d+)\]=\{date:'([^']*)',title:'([^']*)'[\s\S]*?lines:\[([\s\S]*?)\n ?\]/gm))o[m[1]]={date:m[2],title:m[3],raw:m[4]}}
for(const k in o){try{o[k].lines=eval('['+o[k].raw+']')}catch(e){console.error(k,e.message)}delete o[k].raw}
fs.writeFileSync(__dirname+'/lines.json',JSON.stringify(o,null,0));
const a=process.argv[2]|0||1,b=process.argv[3]|0;for(let k=a;k<=b;k++)console.log('#'+k,o[k].title+'\n'+o[k].lines.map((l,i)=>i+' '+(typeof l=='string'?l:JSON.stringify(l))).join('\n'))

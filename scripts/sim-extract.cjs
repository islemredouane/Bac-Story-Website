// Usage: node extract.js <repo> -> prints JSON of streams/subjects/papers (no URLs of Drive needed except counts)
const fs=require('fs'),path=require('path');
const repo=process.argv[2];
const noop=()=>{};
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='style'||k==='classList'||k==='dataset'?el():(k==='length'?0:el()),apply:()=>el(),set:()=>true});
global.window=global;global.document=new Proxy({},{get:(t,k)=>k==='addEventListener'?noop:el()});
global.localStorage={getItem(){return null},setItem(){},removeItem(){}};global.history={state:null,replaceState:noop,pushState:noop};
global.navigator={};global.location={href:'',search:'',hash:'',pathname:'/simulation'};global.addEventListener=noop;global.setInterval=noop;global.dataLayer=[];
let src=fs.readFileSync(path.join(repo,'simulation-term.js'),'utf8')+'\n'+fs.readFileSync(path.join(repo,'simulation.js'),'utf8');
src=src.replace(/\bconst (examData|simTermData)\b/g,'var $1').replace(/\nsimApp\.init\(\);\s*$/,'\n');
const f=new Function(src+';return examData;');
const ex=f();
const out={};
for(const [k,v] of Object.entries(ex)){out[k]={label:v.label,icon:v.icon,order:v.order,subjects:v.subjects.map(s=>({
 name:s.name,duration:s.duration,icon:s.icon,
 term:(s.termExams||[]).map(t=>({label:t.label,duration:t.duration,source:t.sourceLabel||''})),
 bac:[{label:'البكالوريا التجريبية للقناة',year:'2026',duration:s.duration}].filter(()=>!!s.examUrl).concat((s.extraExams||[]).map(e=>({label:e.label,year:e.year||'',duration:e.duration||s.duration})))}))}}
process.stdout.write(JSON.stringify(out));

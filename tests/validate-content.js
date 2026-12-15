'use strict';
// Run with: node tests/validate-content.js
const fs=require('fs'), path=require('path'), vm=require('vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx=vm.createContext({});
function load(file,name){vm.runInContext(read(file)+`\nthis.${name}=${name};`,ctx,{filename:file});return ctx[name]}
const html=read('structure-lab.html');
const dataSource=(html.match(/const data=(\[[\s\S]*?\]);\s*const groups=/)||[])[1];
if(!dataSource)throw new Error('basic examples were not found in structure-lab.html');
vm.runInContext(`this.data=${dataSource};`,ctx);
const extras=load('structure-questions.js','STRUCTURE_EXTRA');
const stage2=load('structure-questions-stage2.js','STRUCTURE_STAGE2');
const stage3=load('structure-questions-stage3.js','STAGE3');
const basic=ctx.data.map(x=>({id:'base-'+x.id,pattern:x.id,en:x.parts.join(' ')+'.',jp:x.jp}));
const all=[...basic,...extras,...stage2,...stage3];
const ids=new Map(), raw=new Map(), normalized=new Map(), stripped=new Map();
const valid=new Set(ctx.data.map(x=>x.id));
const norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();
const strip=s=>norm(s).replace(/\b(?:in|on) section [a-z]+\d+\b/g,'').trim();
for(const q of all){
  if(!q.id||!q.pattern||!q.en||!q.jp)throw new Error(`missing field: ${q.id||'<unknown>'}`);
  if(!valid.has(q.pattern))throw new Error(`invalid pattern: ${q.id} ${q.pattern}`);
  for(const [map,key] of [[ids,q.id],[raw,q.en],[normalized,norm(q.en)],[stripped,strip(q.en)]]){if(map.has(key))throw new Error(`duplicate ${key}: ${q.id} / ${map.get(key)}`);map.set(key,q.id)}
  if(/\s[.!?]\s|\.{2,}|,,/.test(q.en))throw new Error(`suspicious punctuation: ${q.id}`);
}
const counts=new Map();for(const q of all)counts.set(q.pattern,(counts.get(q.pattern)||0)+1);
if(counts.size!==64)throw new Error(`expected 64 patterns, got ${counts.size}`);
for(const p of valid)if(!counts.has(p))throw new Error(`missing pattern: ${p}`);
const sw=read('sw.js');for(const f of ['structure-questions-stage2.js','structure-questions-stage3.js','structure-bank.js'])if(!sw.includes(f))throw new Error(`offline asset missing: ${f}`);
console.log(JSON.stringify({basic:basic.length,extras:extras.length,stage2:stage2.length,stage3:stage3.length,total:all.length,uniqueEnglish:raw.size,patterns:Object.fromEntries([...counts].sort()),offline:true},null,2));

'use strict';
// Run with: node tests/validate-content.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

const html = read('structure-lab.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({});
const run = (src, filename) => vm.runInContext(src, ctx, {filename});
const basic = html.match(/const data=\[[\s\S]*?\];(?=\s*const groups=)/);
assert.ok(basic, 'Missing basic examples');
run(basic[0], 'structure-lab.html');
for (const file of scripts) {
  if (/^structure-(questions.*|bank|alternatives)\.js$/.test(file)) run(read(file), file);
  if (['structure-random.js','structure-audio.js'].includes(file)) {
    assert.equal(run('typeof STRUCTURE_BANK'), 'object', 'Bank must load before '+file);
  }
}
const {data, extras, stage2, stage3, expansion, bank, byId, alternatives} = run(
  '({data, extras:STRUCTURE_EXTRA, stage2:STRUCTURE_STAGE2, stage3:STAGE3, expansion:STRUCTURE_EXPANSION, bank:STRUCTURE_BANK, byId:STRUCTURE_BY_ID, alternatives:STRUCTURE_ALTERNATIVES})'
);
// Retired in the v23 review. Never reuse these for unrelated learning records.
const retired = [
  'extra-067', 'extra-710', 'extra-879', 'extra-921', 'extra-1002',
  'extra-1003', 'extra-1046', 'extra-1159', 'extra-1222', 'extra-1223',
  'extra-1233', 'extra-1294', 'stage2-001', 'stage2-025', 'stage2-029',
  'stage2-033', 'stage2-049', 'stage2-050', 'stage2-055', 'stage3-S01-curated',
  'stage3-VC03-curated', 'stage3-VC07-curated', 'stage3-O01-curated', 'stage3-M03-curated', 'exp-a-O01-01',
  'exp-a-O05-04', 'exp-a-O06-02', 'exp-a-C06-04', 'exp-a-M09-01', 'exp-b-VC04-01',
  'exp-b-O07-07', 'exp-b-C04-07', 'exp-b-C05-02', 'exp-b-M07-03', 'exp-c-S06-06',
  'exp-c-S09-08', 'exp-c-C03-01', 'exp-c-C05-05', 'exp-c-M02-07', 'exp-c-M05-04',
  'exp-d-VC03-54', 'exp-d-VC04-03', 'exp-d-VC04-17', 'exp-d-VC04-31', 'exp-d-VC04-38',
  'exp-d-VC04-45', 'exp-d-VC07-34', 'exp-d-VC09-30', 'exp-d-VC09-47', 'exp-d-VC09-50'
];
for (const id of retired) {
  assert.ok(!byId.has(id), 'Reused retired ID '+id);
  assert.ok(byId.has(id+'-r2'), 'Missing replacement for '+id);
}
const genres = new Set(['daily','work','family','feelings','travel','it','security','news','study','other']);
for (const q of byId.values()) {
  if(q.genre)assert.ok(genres.has(q.genre),'Unselectable genre '+q.id);
  assert.match(q.en, /^[A-Z].*[.!?]$/, q.id);
  assert.doesNotMatch(q.en, /  |\s[?.!,]|[\u3040-\u30ff]/, q.id);
  assert.match(q.jp, /[\u3040-\u30ff]/, q.id);
}
const patterns = new Set(data.map(q => q.id));
assert.equal(data.length, 64);
assert.equal(patterns.size, 64);
const additions = stage3.filter(q=>q.id.endsWith('-practice'));
assert.equal(additions.length, patterns.size);
assert.deepEqual(new Set(additions.map(q=>q.pattern)),patterns);
const total = data.length + extras.length + stage2.length + stage3.length + expansion.length;
assert.equal(byId.size, total, 'Duplicate or lost question ID');
assert.equal(bank.flatMap(q => q.ids).length, total, 'Missing question links');
for (const id of Object.keys(alternatives)) assert.ok(byId.has(id), 'Unknown alternative for '+id);

const normalize = s => s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();
// The reference lessons teach these four sentences from two different perspectives.
const shared = new Set(['base-S01/base-V01','base-V02/base-M01','base-VC02/base-O08','extra-017/stage2-026']);
const unique = new Map(), counts = new Map();
for (const q of bank) {
  assert.ok(q.meta && patterns.has(q.pattern) && q.meta.id===q.pattern, 'Invalid pattern for '+q.id);
  for (const id of q.ids) {
    const source = byId.get(id);
    assert.ok(id && source.jp?.trim() && source.en?.trim(), 'Missing field for '+id);
    assert.ok(!/^stage3-[A-Z]+\d+-\d+$/.test(id), 'Reused legacy ID '+id);
    assert.equal(source.pattern, q.pattern);
    assert.equal(source.en, q.en);
    // Only the existing repeated rows may alias another question. New rows must be distinct.
    if (id !== q.id) {
      const oldTrain = id==='stage2-012' && q.id==='extra-222';
      const oldPair = !['C07','C08','C09'].includes(q.pattern) && id==='stage3-'+q.pattern+'-curated'+(q.id.endsWith('-r2')?'-r2':'') &&
        stage2.some(s => s.pattern===q.pattern && s.en===q.en && q.ids.includes(s.id));
      assert.ok(oldTrain || oldPair, 'Duplicate question '+id+' / '+q.id);
    }
  }
  assert.doesNotMatch(q.en, /\s[.!?]\s|\.{2,}|,,|\b(?:in|on) section [a-z]+\d+\b/i, q.id);
  const key = normalize(q.en);
  if (unique.has(key)) {
    const pair = unique.get(key)+'/'+q.id;
    assert.ok(shared.has(pair), 'Duplicate English '+pair+' '+q.en);
  } else unique.set(key,q.id);
  counts.set(q.pattern, (counts.get(q.pattern)||0)+1);
}
for (const p of patterns) {
  const minimum = p.startsWith('VC') ? 100 : 50;
  assert.ok(counts.get(p)>=minimum, 'Fewer than '+minimum+' questions in '+p);
}
assert.ok(bank.length>=3700, 'Fewer than 3,700 distinct questions by pattern');
const alternativeTexts = new Set(Object.values(alternatives).flat().map(a=>normalize(a.en)));
for (const q of [...additions, ...expansion]) {
  assert.ok(!alternativeTexts.has(normalize(q.en)), 'Repeats an alternative: '+q.id);
}
const expansionIds = new Set(expansion.map(q=>q.id));
const originalAnswers = new Set(Object.entries(alternatives)
  .filter(([id])=>!expansionIds.has(id)).flatMap(([,items])=>items.map(a=>normalize(a.en))));
const japanesePrompts = new Set(Array.from(byId.values()).filter(q=>!expansionIds.has(q.id))
  .map(q=>q.pattern+'|'+q.jp.trim()));
for (const q of expansion) {
  assert.match(q.jp, /[\u3040-\u30ff]/, q.id);
  const prompt = q.pattern+'|'+q.jp.trim();
  assert.ok(!japanesePrompts.has(prompt), 'Repeated Japanese prompt: '+q.id);
  japanesePrompts.add(prompt);
  for (const a of alternatives[q.id]||[]) {
    const answer = normalize(a.en);
    assert.ok(!unique.has(answer) && !originalAnswers.has(answer), 'Repeated alternative: '+q.id);
    assert.ok(a.note.trim(), 'Missing note: '+q.id);
    originalAnswers.add(answer);
  }
}
const rules = run(read('structure-rules.js').split('(()=>')[0]+'\nSTRUCTURE_RULES', 'structure-rules.js');
assert.equal(new Set(rules.map(r=>r.id)).size, rules.length, 'Duplicate rule ID');
for(const r of rules) {
  assert.ok(patterns.has(r.pattern) && r.choices.includes(r.answer), r.id);
  assert.equal(new Set(r.choices).size,r.choices.length,r.id);
}
for(const [file,name,n] of [['transform','TRANSFORMS',64],['combined','COMBINED',30],['expansion','EXPANSIONS',64]]) {
  const path='structure-'+file+'.js';
  const set=run(read(path).split('(()=>')[0]+'\nSTRUCTURE_'+name,path);
  assert.equal(set.length,n);
  assert.equal(new Set(set.map(q=>q.id)).size,n);
  if(file==='combined')for(const q of set)assert.ok(q.steps.length===3&&q.steps.every(s=>s.en&&s.jp),q.id);
  if(file==='expansion')assert.deepEqual(new Set(set.map(q=>q.id)),patterns);
}
const chunks=JSON.parse(read('chunk-lab.html').match(/<script id="course-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chunkQuestions=chunks.levels.flatMap(l=>l.questions);
assert.equal(new Set(chunkQuestions.map(q=>q.id)).size,chunkQuestions.length);
for(const q of chunkQuestions) {
  assert.ok(q.answer && q.jp && (!q.options || q.options.includes(q.answer)),q.id);
  if(q.kind==='boundary')assert.equal(q.parts.map(p=>p[0]).join(' ')+'.',q.prompt.split('\n')[0],q.id);
}
const course=vm.runInNewContext(read('data.js')+'\nlessons.flatMap(l=>l.examples)');
assert.equal(course.length,38);
for(const q of course)for(const [text,role] of q.parts){
  assert.ok(['S','V','O','C','M','clause','link'].includes(role),text);
  if(role==='M')assert.doesNotMatch(text,/^I /);
}

const sample=run('practiceSample');
let seed=529582;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const empty=()=>null, draws=new Map(data.map(p=>[p.id,0]));
for(const limit of [50,100]) {
  const candidates=sample(bank,limit,empty,random);
  assert.equal(new Set(candidates.map(q=>q.en)).size,limit);
  assert.equal(new Set(candidates.map(q=>q.pattern)).size,Math.min(limit,64));
  for(const n of [5,10])assert.equal(sample(candidates,n,empty,random).length,n);
}
assert.equal(sample([],10,empty,random).length,0);
assert.equal(sample(bank.filter(q=>q.en==='I work.'),10,empty,random).length,1);
const history = new Map(bank.slice(0,500).map((q,i)=>[q.id,{last:i%2?'retry':'ok'}]));
const mix=sample(bank,10,q=>history.get(q.id),random);
assert.equal(mix.filter(q=>!history.has(q.id)).length,5);
assert.equal(mix.filter(q=>history.get(q.id)?.last==='retry').length,3);
assert.equal(mix.filter(q=>history.get(q.id)?.last==='ok').length,2);
for(let i=0;i<200;i++){
  const batch=sample(bank,10,empty,random);
  assert.equal(new Set(batch.map(q=>q.pattern)).size,10);
  assert.equal(new Set(batch.map(q=>q.en)).size,10);
  for(const q of batch)draws.set(q.pattern,draws.get(q.pattern)+1);
}
const connections=data.filter(p=>p.g==='VC').reduce((n,p)=>n+draws.get(p.id),0);
assert.ok(connections>240&&connections<390 && Math.min(...draws.values())>0);
console.log({sampleSize:2000, connections, min:Math.min(...draws.values()),max:Math.max(...draws.values()),chunks:chunkQuestions.length});
const assets = vm.runInNewContext(read('sw.js')+'\nASSETS', {
  self:{registration:{scope:'https://example.org/english-builder/'}, addEventListener(){}}, URL
});
for (const file of [...scripts,'index.html','structure-lab.html','chunk-lab.html','app.js','data.js']) {
  assert.ok(assets.includes('./'+file),'Offline asset missing: '+file);
}
for (const file of assets) assert.ok(fs.existsSync(path.join(__dirname,'..',file)), 'Unknown asset '+file);
console.log({basic:data.length,extras:extras.length,stage2:stage2.length,stage3:stage3.length,expansion:expansion.length,
  total, distinctByPattern:bank.length, uniqueEnglish:unique.size, patterns:counts.size,
  minPerPattern:Math.min(...counts.values()), minForVerbConnections:Math.min(...data.filter(p=>p.g==='VC').map(p=>counts.get(p.id))),
  alternativeQuestions:Object.keys(alternatives).length, rules:rules.length, offlineAssets:assets.length});

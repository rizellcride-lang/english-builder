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
const {data, extras, stage2, stage3, bank, byId, alternatives} = run(
  '({data, extras:STRUCTURE_EXTRA, stage2:STRUCTURE_STAGE2, stage3:STAGE3, bank:STRUCTURE_BANK, byId:STRUCTURE_BY_ID, alternatives:STRUCTURE_ALTERNATIVES})'
);
const patterns = new Set(data.map(q => q.id));
assert.equal(data.length, 64);
assert.equal(patterns.size, 64);
const additions = stage3.filter(q=>q.id.endsWith('-practice'));
assert.equal(additions.length, patterns.size);
assert.deepEqual(new Set(additions.map(q=>q.pattern)),patterns);
const total = data.length + extras.length + stage2.length + stage3.length;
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
      const oldPair = !['C07','C08','C09'].includes(q.pattern) && id==='stage3-'+q.pattern+'-curated' &&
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
for (const p of patterns) assert.ok(counts.has(p), 'Missing pattern '+p);
const alternativeTexts = new Set(Object.values(alternatives).flat().map(a=>normalize(a.en)));
for (const q of additions) assert.ok(!alternativeTexts.has(normalize(q.en)), 'Repeats an alternative: '+q.id);
const rules = run(read('structure-rules.js').split('(()=>')[0]+'\nSTRUCTURE_RULES', 'structure-rules.js');
assert.equal(new Set(rules.map(r=>r.id)).size, rules.length, 'Duplicate rule ID');
const assets = vm.runInNewContext(read('sw.js')+'\nASSETS', {
  self:{registration:{scope:'https://example.org/english-builder/'}, addEventListener(){}}, URL
});
for (const file of [...scripts,'index.html','structure-lab.html','chunk-lab.html','app.js','data.js']) {
  assert.ok(assets.includes('./'+file),'Offline asset missing: '+file);
}
for (const file of assets) assert.ok(fs.existsSync(path.join(__dirname,'..',file)), 'Unknown asset '+file);
console.log({basic:data.length,extras:extras.length,stage2:stage2.length,stage3:stage3.length,
  total, distinctByPattern:bank.length, uniqueEnglish:unique.size, patterns:counts.size,
  minPerPattern:Math.min(...counts.values()), rules:rules.length, offlineAssets:assets.length});

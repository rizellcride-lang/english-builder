'use strict';
// Keep the original records for saved sessions. Group identical prompts within a
// pattern so they have one place in the practice pool, even across genres.
const STRUCTURE_BY_ID = new Map();
const STRUCTURE_BANK = (() => {
  const patterns = new Map(data.map(x => [x.id, x]));
  const questions = new Map();
  const basic = data.map(x => ({id:'base-'+x.id, pattern:x.id, en:x.parts.join(' ')+'.', jp:x.jp}));
  for (const source of [...basic, ...STRUCTURE_EXTRA, ...STRUCTURE_STAGE2, ...STAGE3, ...STRUCTURE_EXPANSION]) {
    const key = source.pattern + ':' + source.en;
    const q = {...source, meta:patterns.get(source.pattern)};
    if (!questions.has(key)) questions.set(key, {...q, ids:[], genres:[]});
    const item = questions.get(key);
    item.ids.push(q.id);
    if (q.genre && !item.genres.includes(q.genre)) item.genres.push(q.genre);
    STRUCTURE_BY_ID.set(q.id, {...q, ids:item.ids});
  }
  return [...questions.values()];
})();

// Give every eligible pattern one turn before repeating it. A 100-item
// connection pattern should not have twice the weight of a 50-item pattern.
function practiceSample(items, count, recordFor, random = Math.random) {
  const selected = [], used = new Set(), counts = new Map();
  const groups = {fresh:[], retry:[], done:[]};
  for (const item of items) {
    const record = recordFor(item);
    groups[!record ? 'fresh' : record.last === 'retry' ? 'retry' : 'done'].push(item);
  }
  function take(list, n) {
    if (n <= 0) return;
    const buckets = new Map();
    for (const item of list) {
      if (used.has(item.en)) continue;
      if (!buckets.has(item.pattern)) buckets.set(item.pattern, []);
      buckets.get(item.pattern).push(item);
    }
    while (n > 0 && buckets.size) {
      const keys = [...buckets.keys()];
      const min = Math.min(...keys.map(key => counts.get(key) || 0));
      const tied = keys.filter(key => (counts.get(key) || 0) === min);
      const pattern = tied[Math.floor(random() * tied.length)];
      const bucket = buckets.get(pattern);
      const index = Math.floor(random() * bucket.length);
      const item = bucket[index];
      bucket[index] = bucket[bucket.length - 1];
      bucket.pop();
      if (!bucket.length) buckets.delete(pattern);
      if (used.has(item.en)) continue;
      selected.push(item);
      used.add(item.en);
      counts.set(pattern, min + 1);
      n--;
    }
  }
  take(groups.fresh, Math.ceil(count * 0.5));
  take(groups.retry, Math.floor(count * 0.3));
  take(groups.done, Math.min(count - selected.length, Math.ceil(count * 0.2)));
  take(items, count - selected.length);
  return selected;
}

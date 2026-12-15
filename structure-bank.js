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

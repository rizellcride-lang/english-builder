'use strict';
// Single source of truth for random practice and audio practice.
const STRUCTURE_BANK = [
  ...data.map(x=>({id:'base-'+x.id,pattern:x.id,en:x.parts.join(' ')+'.',jp:x.jp})),
  ...STRUCTURE_EXTRA,...STRUCTURE_STAGE2,...STAGE3
].map(q=>({...q,meta:data.find(x=>x.id===q.pattern)}));

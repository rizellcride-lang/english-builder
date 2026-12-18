'use strict';

const assert = require('node:assert/strict');
const lessons = require('../curriculum/pilot');

const rolesByPattern = {
  SV: ['S', 'V'], SVC: ['S', 'V', 'C'], SVO: ['S', 'V', 'O'],
  SVOO: ['S', 'V', 'O1', 'O2'], SVOC: ['S', 'V', 'O', 'C']
};
const stageByRole = {S:'STEP-02', V:'STEP-03', O:'STEP-04', O1:'STEP-04', O2:'STEP-04', C:'STEP-05', M:'STEP-06'};
const modeForRole = role => /^O[12]$/.test(role) ? 'O' : role;

function publishSentence(lesson, key, variant, stages, modes, practiceTypes, wordCount, locator) {
  const roles = [...rolesByPattern[lesson.sentencePattern], 'M'];
  assert.ok(Object.keys(variant.parts).every(role => roles.includes(role)), lesson.id + ' ' + key);
  const wordsByRole = {...lesson.base.parts, ...variant.parts};
  let en = '';
  const grammarParts = roles.filter(role => Object.hasOwn(wordsByRole, role)).map(role => {
    const text = wordsByRole[role];
    assert.ok(text.trim() === text && text.length > 0 && !/[.!?]/.test(text));
    if (en) en += ' ';
    const start = en.length;
    en += text;
    return {role, spans:[[start, en.length]]};
  });
  en += '.';
  // Meaning groups may contain several grammatical parts. Validate that they
  // cover the sentence in order and derive offsets from the authored roles.
  const covered = variant.chunks.flatMap(([sequence]) => sequence.split(' '));
  assert.deepEqual(covered, grammarParts.map(part => part.role), lesson.id + ' ' + key + ' chunks');
  const boundaries = new Map(grammarParts.map(part => [part.role, part.spans[0]]));
  const meaningChunks = variant.chunks.map(([sequence, chunkJp]) => {
    assert.ok(chunkJp.trim(), lesson.id + ' ' + key + ' translation');
    const group = sequence.split(' ');
    return {spans:[[boundaries.get(group[0])[0], boundaries.get(group.at(-1))[1]]], chunkJp};
  });
  assert.ok(variant.jp.trim(), lesson.id + ' ' + key + ' translation');
  return {
    id: lesson.id + '-' + key, pattern: null, sentencePattern: lesson.sentencePattern,
    en, jp: variant.jp, genre: null, structureLevel: null, wordCount: wordCount(en),
    grammarParts, meaningChunks, alternatives: [],
    source: {file:'curriculum/pilot.js', id:lesson.id, locator},
    learningStages: stages, courseModes: modes, practiceTypes,
    ...(variant.note && {note: variant.note})
  };
}

module.exports = function exportPilot(wordCount) {
  assert.deepEqual(lessons.map(lesson => lesson.sentencePattern), Object.keys(rolesByPattern));
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length);
  return lessons.map(lesson => {
    const roles = rolesByPattern[lesson.sentencePattern];
    assert.deepEqual(Object.keys(lesson.base.parts), roles);
    assert.ok(Object.values(lesson.base.parts).every(text => wordCount(text) === 1));
    assert.deepEqual(lesson.expansions.map(row => row.focus), [...roles, 'M']);
    const sentence = (key, variant, stages, modes, activities, locator = [key]) =>
      publishSentence(lesson, key, variant, stages, modes, activities, wordCount, locator);
    const base = sentence('base', lesson.base, ['STEP-01'], ['minimal'], ['color']);
    const expansions = lesson.expansions.map((variant, index) => {
      const {focus, agreement = []} = variant;
      assert.deepEqual(Object.keys(variant.parts), [focus, ...agreement]);
      assert.ok(variant.parts[focus] !== lesson.base.parts[focus]);
      assert.ok(agreement.length === 0 || (focus === 'S' && agreement.length === 1 &&
        agreement[0] === 'V' && variant.parts.V !== lesson.base.parts.V));
      const stages = focus === 'V' ? ['STEP-03'] : [stageByRole[focus]];
      const modes = focus === 'V' ? ['V','VC'] : [modeForRole(focus)];
      return {
        focus, agreement,
        sentence: sentence(focus, variant, stages, modes,
          ['color','compare','spotChange','expand','fill','composePart'], ['expansions', index])
      };
    });
    assert.ok(Object.keys(lesson.replacement.parts).every(role => roles.includes(role)));
    const replacement = sentence('replacement', lesson.replacement, ['STEP-01'],
      ['minimal'], ['substitute','composeFull']);
    assert.ok(Object.entries(lesson.combination.parts).filter(([role, value]) =>
      lesson.base.parts[role] !== value).length > 1);
    const combination = sentence('combination', lesson.combination, ['STEP-07','STEP-08'],
      ['combination','composition'], ['color','orderParts','composeFull']);
    return {id:lesson.id, sentencePattern:lesson.sentencePattern, label:lesson.label, base, expansions, replacement, combination};
  });
};

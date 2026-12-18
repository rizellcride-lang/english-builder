'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const exportPilot = require('./export-pilot');

const root = path.resolve(__dirname, '..');
const destination = path.join(root, 'dist-data', 'curriculum.json');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const from = (file, id, locator) => ({file, id, ...(locator && {locator})});
const copy = value => JSON.parse(JSON.stringify(value));
const wordCount = en => en?.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length ?? null;
const unique = (rows, label) => {
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length, label + ' duplicate IDs');
  return rows;
};

const learningStages = [
  '基本5文型の最小構造', '主語', '動詞と接続', '目的語', '補語',
  '追加情報', '複数パーツの組み合わせ', '総合英作文・音声表現'
].map((label, index) => ({id: 'STEP-' + String(index + 1).padStart(2, '0'), label}));
const courseModes = {
  minimal: '最小5文型', S: '主語', V: '動詞', O: '目的語', C: '補語', M: '追加情報',
  VC: '動詞接続', combination: '組み合わせ', composition: '総合英作文', voice: '音声英作文'
};
const practiceTypes = {
  color: '色分け構造表示', compare: '短長比較', spotChange: '変更箇所特定',
  expand: '拡張', substitute: '語彙入替', orderWithin: 'パーツ内部並べ替え',
  orderParts: 'パーツ単位並べ替え', fill: '穴埋め', composePart: '対象パーツ英作文',
  composeFull: '全文英作文', composeVoice: '音声英作文'
};
const stageFor = {S:'STEP-02', V:'STEP-03', VC:'STEP-03', O:'STEP-04', C:'STEP-05', M:'STEP-06'};
// Copy the existing pattern-level estimate. It does not assess individual sentences.
const levelOne = new Set('S01 S02 V01 V02 O01 O02 C01 C03 M01 M02 M03'.split(' '));
const levelThree = new Set('S06 S09 S10 O06 O09 O10 C09 C10 M08 M09 M10 M11 M12'.split(' '));
const levelFor = id => levelOne.has(id) ? 1 : levelThree.has(id) ? 3 : 2;

function readExisting() {
  const context = vm.createContext({}, {codeGeneration: {strings: false, wasm: false}});
  function evaluate(code, filename) {
    return vm.runInContext(code, context, {filename, timeout: 5000});
  }
  const html = read('structure-lab.html');
  const patternSource = html.match(/const data=\[[\s\S]*?\];(?=\s*const groups=)/);
  assert.ok(patternSource, 'structure-lab.html pattern data');
  evaluate(patternSource[0], 'structure-lab.html');
  const sourceFiles = {
    'structure-questions.js': 'STRUCTURE_EXTRA',
    'structure-questions-stage2.js': 'STRUCTURE_STAGE2',
    'structure-questions-stage3.js': 'STAGE3',
    'structure-questions-expansion.js': 'STRUCTURE_EXPANSION'
  };
  const sources = new Map();
  const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
  for (const file of files) {
    if (Object.hasOwn(sourceFiles, file)) {
      for (const row of evaluate(read(file) + '\n' + sourceFiles[file], file)) {
        assert.ok(!sources.has(row.id), row.id);
        sources.set(row.id, from(file, row.id));
      }
    } else if (['structure-bank.js', 'structure-alternatives.js'].includes(file)) {
      evaluate(read(file), file);
    }
  }
  const value = name => copy(evaluate(name, 'curriculum export'));
  const table = (file, name) => copy(evaluate(read(file).split('(()=>')[0] + '\n' + name, file));
  const chunkData = read('chunk-lab.html').match(/<script id="course-data"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(chunkData, 'chunk-lab.html course-data');
  const patternRows = value('data');
  for (const row of patternRows) sources.set('base-' + row.id, from('structure-lab.html', row.id));
  return {
    patternRows, sources, bank: value('STRUCTURE_BANK'), byId: new Map(value('[...STRUCTURE_BY_ID]')),
    alternativeRows: value('STRUCTURE_ALTERNATIVES'),
    expansionRows: table('structure-expansion.js', 'STRUCTURE_EXPANSIONS'),
    transformRows: table('structure-transform.js', 'STRUCTURE_TRANSFORMS'),
    connectionRows: table('structure-rules.js', 'STRUCTURE_RULES'),
    themeRows: table('structure-combined.js', 'STRUCTURE_COMBINED'),
    basics: table('data.js', 'lessons'), chunks: JSON.parse(chunkData[1]).levels
  };
}

function buildCurriculum() {
  const input = readExisting();
  const patterns = unique(input.patternRows.map(row => ({
    ...row, source: from('structure-lab.html', row.id), structureLevel: levelFor(row.id),
    learningStages: [stageFor[row.g]], courseModes: [row.g], practiceTypes: ['color', 'composeFull']
  })), 'patterns');
  const patternById = new Map(patterns.map(row => [row.id, row]));
  const alternatives = [];
  const alternativeIds = new Map();
  for (const [questionId, answers] of Object.entries(input.alternativeRows)) {
    assert.ok(input.byId.has(questionId), 'Orphan alternative: ' + questionId);
    alternativeIds.set(questionId, answers.map((answer, index) => {
      const id = questionId + ':' + (index + 1);
      alternatives.push({...answer, id, questionId, source: from('structure-alternatives.js', questionId, [index])});
      return id;
    }));
  }
  const seen = new Set();
  const questions = unique(input.bank.map(row => {
    const pattern = patternById.get(row.pattern);
    assert.ok(pattern, row.id + ' has an unknown pattern');
    const sourceRows = row.ids.map(id => {
      const original = input.byId.get(id);
      assert.ok(original && input.sources.has(id) && !seen.has(id), id + ' missing or repeated');
      seen.add(id);
      assert.equal(original.pattern, row.pattern, id);
      assert.equal(original.en, row.en, id);
      return {id, jp: original.jp, genre: original.genre ?? null, source: input.sources.get(id)};
    });
    assert.equal(row.id, row.ids[0], 'canonical ID');
    return {
      id: row.id, pattern: row.pattern, en: row.en, jp: row.jp,
      genre: row.genre ?? null, genres: row.genres, wordCount: wordCount(row.en),
      structureLevel: pattern.structureLevel, sentencePattern: null,
      grammarParts: null, meaningChunks: null,
      alternatives: row.ids.flatMap(id => alternativeIds.get(id) ?? []),
      source: input.sources.get(row.id), sourceRows,
      learningStages: pattern.learningStages, courseModes: pattern.courseModes,
      practiceTypes: ['composeFull']
    };
  }), 'questions');
  assert.equal(seen.size, input.byId.size);
  assert.equal(seen.size, input.sources.size);

  const expansionPairs = unique(input.expansionRows.map(row => {
    const pattern = patternById.get(row.id);
    assert.ok(pattern, row.id);
    return {...row, pattern: row.id, source: from('structure-expansion.js', row.id),
      learningStages: [...pattern.learningStages, 'STEP-07'],
      practiceTypes: ['compare', 'expand'], courseModes: [pattern.g, 'combination']};
  }), 'expansionPairs');
  assert.equal(expansionPairs.length, patterns.length);
  const transformations = unique(input.transformRows.map(row => ({
    ...row, source: from('structure-transform.js', row.id),
    learningStages: ['STEP-08'], practiceTypes: ['composeFull'], courseModes: ['composition']
  })), 'transformations');
  const connections = unique(input.connectionRows.map(row => {
    assert.equal(patternById.get(row.pattern)?.g, 'VC', row.id);
    assert.ok(row.choices.includes(row.answer), row.id);
    // Existing choices include selection of a complete pair as well as gap-fill.
    return {...row, source: from('structure-rules.js', row.id),
      learningStages: ['STEP-03'], practiceTypes: row.prompt.includes('___') ? ['fill'] : [], courseModes: ['VC']};
  }), 'connections');
  const themes = unique(input.themeRows.map(row => ({
    ...row, source: from('structure-combined.js', row.id),
    learningStages: ['STEP-07','STEP-08'], practiceTypes: ['composeFull'],
    courseModes: ['combination','composition']
  })), 'themes');
  for (const row of themes) assert.equal(row.steps.length, 3, row.id);
  const basicExamples = input.basics.flatMap((lesson, lessonIndex) => lesson.examples.map((row, index) => ({
    ...row, id: 'basic-' + (lessonIndex + 1) + '-' + (index + 1), lessonTitle: lesson.title,
    source: from('data.js', null, ['lessons', lessonIndex, 'examples', index])
  })));
  const chunkQuestions = unique(input.chunks.flatMap(level => level.questions.map(row => ({
    ...row, levelId: level.id, source: from('chunk-lab.html', row.id, ['course-data', level.id])
  }))), 'chunkQuestions');
  const counts = {
    questions: questions.length, uniqueEnglish: new Set(questions.map(row => row.en)).size,
    sourceQuestionIds: seen.size, patterns: patterns.length,
    patternGroups: Object.fromEntries(Object.keys(stageFor).map(g => [g, patterns.filter(p => p.g === g).length])),
    alternativeQuestionIds: alternativeIds.size, alternatives: alternatives.length,
    expansionPairs: expansionPairs.length, transformations: transformations.length,
    connections: connections.length, themes: themes.length,
    themeSteps: themes.reduce((sum, row) => sum + row.steps.length, 0),
    basicExamples: basicExamples.length, chunkQuestions: chunkQuestions.length
  };
  assert.deepEqual(counts, {
    questions: 3700, uniqueEnglish: 3696, sourceQuestionIds: 3762, patterns: 64,
    patternGroups: {S:10, V:12, VC:10, O:10, C:10, M:12},
    alternativeQuestionIds: 179, alternatives: 179, expansionPairs: 64, transformations: 64,
    connections: 105, themes: 30, themeSteps: 90, basicExamples: 38, chunkQuestions: 181
  }, 'Source counts differ from the reviewed snapshot');
  return {schemaVersion: 1, counts, learningStages, practiceTypes, courseModes, patterns, questions,
    alternatives, expansionPairs, transformations, connections, themes, basicExamples, chunkQuestions,
    pilotLessons: exportPilot(wordCount)};
}

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'Usage: node tools/export-curriculum.js [--check]');
const curriculum = buildCurriculum();
const json = JSON.stringify(curriculum, null, 2) + '\n';
if (args.includes('--check')) {
  assert.ok(fs.readFileSync(destination, 'utf8').replace(/\r\n/g, '\n') === json,
    'Export differs from existing curriculum.json');
} else {
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  const temporary = destination + '.' + process.pid + '.tmp';
  fs.writeFileSync(temporary, json, {flag: 'wx'});
  try {
    fs.renameSync(temporary, destination);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}
console.log(JSON.stringify(curriculum.counts, null, 2));

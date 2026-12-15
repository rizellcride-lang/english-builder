'use strict';
const assert = require('node:assert/strict');

const button = (root, name) => root.getByRole('button', { name, exact: true });
const click = (root, name) => button(root, name).click();

async function homeAndChunks(page, base) {
  await page.goto(base + 'index.html');
  const app = page.locator('#app');
  await app.locator('.lesson').first().click();
  await click(app, '組み立て練習');
  await click(app.locator('#pool'), 'I');
  await click(app.locator('#pool'), 'work');
  await click(app, '答え合わせ');
  assert.equal(await app.locator('#result h3').innerText(), '正解！');
  await page.reload();
  assert.equal(await app.locator('progress').getAttribute('value'), '1');
  await click(app, '前回のレッスンから再開');
  assert.equal(await app.locator('h3').innerText(), '私は働きます。');

  await page.getByRole('link', { name: 'チャンク研究室を開く' }).click();
  await app.locator('.lesson').first().click();
  await click(app, '練習を始める');
  await click(app, 'sushi');
  assert.equal(await app.locator('#result h3').innerText(), '正解！');
  await click(app, '中断・ホーム');
  await app.locator('.lesson').nth(1).click();
  await click(app, '練習を始める');
  const pool = app.locator('#pool');
  await click(pool, 'what');
  await click(app.locator('#target'), 'what');
  assert.ok(await button(pool, 'what').isEnabled());
  for (const word of ['what', 'you', 'want']) await click(pool, word);
  await click(app, '答え合わせ');
  assert.equal(await app.locator('#result h3').innerText(), '正解！');
  await page.reload();
  assert.equal(await app.locator('progress').getAttribute('value'), '2');
  await click(app, '前回から再開');
  assert.match(await app.locator('pre').innerText(), /You want sushi\./);
}

async function patternsAndExpansion(page) {
  await page.getByRole('link', { name: '構造研究室へ' }).click();
  await click(page.locator('#groups'), '全項目');
  assert.equal(await page.locator('#list article').count(), 64);
  const pattern = page.locator('#S01');
  await click(pattern, '英作文練習');
  await pattern.getByRole('textbox').fill('I work.');
  await click(pattern, '答え合わせ');
  assert.match(await pattern.locator('[aria-live]').innerText(), /^正解：I work\./);
  await pattern.locator('select').selectOption('3');
  await click(page.locator('#groups'), '動詞');
  await page.reload();
  assert.equal(await page.locator('#summary').innerText(), '会話で使える 1 / 64');
  await click(page.locator('#structure-reference'), '前回から再開');
  assert.equal(await pattern.locator('select').inputValue(), '3');

  const expansion = page.locator('#expansion-practice');
  await expansion.locator('select').selectOption('S01');
  await expansion.getByRole('textbox').fill('We work together.');
  await click(expansion, '見本を見る');
  assert.match(await expansion.innerText(), /We work together\./);
  await click(expansion, '次のパターン');
  assert.equal(await expansion.locator('select').inputValue(), 'S02');
}

async function saveAndResume(page, section) {
  await click(section, '中断して保存');
  await page.reload();
  const saved = await section.innerText();
  await click(section, '途中から再開');
  return saved;
}

async function writing(page, selector, start, stages) {
  const section = page.locator(selector);
  await click(section, start);
  const input = section.getByRole('textbox');
  const prompt = await section.innerText();
  await input.fill('My unfinished sentence');
  await saveAndResume(page, section);
  assert.equal(await section.innerText(), prompt);
  assert.equal(await input.inputValue(), 'My unfinished sentence');
  for (let stage = 0; stage < stages; stage++) {
    if (stage > 0) await input.fill('My second sentence');
    await click(section, '見本を見る');
    assert.ok(await input.isDisabled());
    await click(section, stage === 0 ? 'もう一度練習' : 'できた');
  }
  assert.match(await saveAndResume(page, section), /学習済み 1/);
  assert.match(await section.locator('h2').innerText(), / 2 \/ 5$/);
  assert.equal(await input.inputValue(), '');
}

async function rules(page) {
  const section = page.locator('#rule-practice');
  await click(section, '開始');
  const choices = section.locator('.row button');
  const order = await choices.allInnerTexts();
  await choices.first().click();
  const feedback = await section.locator('[aria-live]').innerText();
  assert.match(feedback, /^正解(。|は )/);
  assert.match(await saveAndResume(page, section), /学習済み 1問/);
  assert.deepEqual(await choices.allInnerTexts(), order);
  assert.ok(await choices.first().isDisabled());
  assert.equal(await section.locator('[aria-live]').innerText(), feedback);
  await click(section, '次へ');
  assert.equal(await section.locator('h2').innerText(), '接続ルール 2 / 5');
}

// Requires a fresh browser context. Exercises the same navigation and save controls as a learner.
module.exports = async function regression(page, base) {
  await homeAndChunks(page, base);
  await patternsAndExpansion(page);
  await writing(page, '#transform-practice', '変換練習を開始', 1);
  await writing(page, '#combined-practice', '総合練習を開始', 2);
  await rules(page);
};

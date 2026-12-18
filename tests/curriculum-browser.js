'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const {pilotLessons} = require('../dist-data/curriculum.json');
const key = 'english-builder-curriculum-pilot-v1';
const colorsByRole = {S:'rgb(215, 235, 251)', V:'rgb(249, 221, 221)', O:'rgb(220, 239, 224)',
  O1:'rgb(220, 239, 224)', O2:'rgb(220, 239, 224)', C:'rgb(235, 223, 247)', M:'rgb(250, 237, 188)'};
const history = page => page.evaluate(pilotKey => Object.fromEntries(
  Object.entries(localStorage).filter(([name]) => name !== pilotKey)), key);
const click = (root, name) => root.getByRole('button', {name, exact:true}).click();
const span = (sentence, part) => part.spans.map(([start,end]) => sentence.en.slice(start,end)).join(' ');

async function screenshot(page, name) {
  if (process.env.CURRICULUM_SCREENSHOTS) {
    await page.screenshot({path:path.join(process.env.CURRICULUM_SCREENSHOTS, name + '.png'), fullPage:true});
  }
}

async function exactAnswer(workspace, text) {
  await workspace.getByRole('textbox').fill(text);
  await click(workspace, '答え合わせ');
  assert.match(await workspace.locator('.feedback').innerText(), /見本と一致しました/);
}

module.exports = async function curriculumBrowser(page, base, mobile) {
  await page.goto(base + 'structure-lab.html');
  const previousHistory = await history(page);
  assert.ok(Object.keys(previousHistory).length, 'Should exercise the pilot with existing history');
  await page.getByRole('link', {name:'5文型から英文を広げる'}).click();
  const workspace = page.locator('#pilot-workspace');
  const courses = page.getByRole('navigation', {name:'文型を選ぶ'});
  await workspace.getByRole('heading', {name:'文の骨格を読む'}).waitFor();

  for (const lesson of pilotLessons) {
    await courses.getByRole('button', {name:new RegExp('^' + lesson.sentencePattern + '(?: |$)')}).click();
    const baseRoles = await workspace.locator('.parts .part').evaluateAll(nodes => nodes.map(node => node.dataset.role));
    assert.deepEqual(baseRoles, lesson.base.grammarParts.map(part => part.role));
    const colors = await workspace.locator('.parts .part').evaluateAll(nodes => nodes.map(node => getComputedStyle(node).backgroundColor));
    assert.deepEqual(colors, baseRoles.map(role => colorsByRole[role]));
    await workspace.getByText('意味のまとまり（チャンク訳）', {exact:true}).click();
    assert.deepEqual(await workspace.locator('.meaning-list span').allTextContents(),
      lesson.base.meaningChunks.map(chunk => span(lesson.base, chunk)));
    await click(workspace, 'パーツの練習を始める');

    for (const variant of lesson.expansions) {
      await workspace.locator('input[type=radio][value=' + variant.focus + ']').check();
      await click(workspace, '答え合わせ');
      assert.match(await workspace.locator('.feedback').innerText(), /見本と一致しました/);
      const expanded = workspace.locator('.comparison article').last();
      assert.equal(await expanded.locator('.focus').getAttribute('data-role'), variant.focus);
      assert.equal(await expanded.locator('.focus').evaluate(
        node => getComputedStyle(node).backgroundColor), colorsByRole[variant.focus]);
      const linked = await expanded.locator('.agreement').evaluateAll(nodes => nodes.map(node => node.dataset.role));
      assert.deepEqual(linked, variant.agreement);
      if (!mobile && lesson.id === 'pilot-svc' && variant.focus === 'S') await screenshot(page, 'comparison-desktop');
      await click(workspace, '次の練習');
    }

    const verb = lesson.expansions.find(variant => variant.focus === 'V').sentence;
    if (lesson.id === 'pilot-sv') {
      await workspace.getByRole('textbox').fill(verb.en.slice(0, 6));
      await page.reload();
      assert.equal(await workspace.getByRole('textbox').inputValue(), verb.en.slice(0, 6));
      await workspace.getByRole('textbox').fill('I go.');
      await click(workspace, '答え合わせ');
      assert.match(await workspace.locator('.feedback').innerText(), /見本と異なります/);
      await click(workspace, 'もう一度解く');
    }
    await exactAnswer(workspace, verb.en);
    await click(workspace, '次の練習');
    await exactAnswer(workspace, lesson.base.en);
    await click(workspace, '次の練習');
    await exactAnswer(workspace, lesson.replacement.en);
    await click(workspace, '次の練習');

    const fillRole = {SV:'V', SVC:'C', SVO:'O', SVOO:'O2', SVOC:'C'}[lesson.sentencePattern];
    const fill = lesson.expansions.find(variant => variant.focus === fillRole).sentence;
    await exactAnswer(workspace, span(fill, fill.grammarParts.find(part => part.role === fillRole)));
    await click(workspace, '次の練習');
    const modifier = lesson.expansions.find(variant => variant.focus === 'M').sentence;
    await exactAnswer(workspace, span(modifier, modifier.grammarParts.at(-1)));
    await click(workspace, '次の練習');

    const combined = lesson.combination;
    const pool = workspace.getByRole('group', {name:'選べるパーツ'});
    for (const part of combined.grammarParts) await click(pool, span(combined, part));
    await click(workspace, '答え合わせ');
    assert.match(await workspace.locator('.feedback').innerText(), /見本と一致しました/);
    if (mobile && lesson.id === 'pilot-svoc') await screenshot(page, 'combination-mobile');
    await click(workspace, '次の練習');

    assert.equal(await workspace.locator('.sentence').count(), 0, 'Final prompt should only show Japanese');
    if (!mobile && lesson.id === 'pilot-svoo') await screenshot(page, 'composition-desktop');
    await exactAnswer(workspace, combined.en);
    await click(workspace, 'この文型の練習を完了');
    assert.match(await workspace.locator('.completion').innerText(), /練習を完了しました/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.context().setOffline(true);
  try {
    assert.ok((await page.reload()).fromServiceWorker());
    await workspace.locator('.completion').waitFor();
    assert.match(await workspace.locator('.completion').innerText(), /SVOC/);
    assert.deepEqual(await history(page), previousHistory);
  } finally {
    await page.context().setOffline(false);
  }
  console.log(page.viewportSize(), 'PASS: all five pilot courses, review and resume, offline, previous history unchanged');
};

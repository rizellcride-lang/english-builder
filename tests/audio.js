'use strict';
// Run with: node tests/audio.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'structure-audio.js'), 'utf8');

function player() {
  const events = {}, timers = new Map(), spoken = [];
  let timerId = 0;
  function element(tag) {
    return {
      tag, children: [],
      append(...items) {
        this.children.push(...items);
        if (tag === 'select') this.value ??= items[0].value;
      },
      setAttribute(key, value) { this[key] = value; }
    };
  }
  const host = element('section');
  const listen = (event, fn) => { events[event] = fn; };
  const context = {
    document: { getElementById: () => host, createElement: element, addEventListener: listen },
    addEventListener: listen,
    groups: { all: '全項目', S: '主語' },
    STRUCTURE_BANK: [{ jp: '働く。', en: 'I work.', meta: { g: 'S' } }],
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    speechSynthesis: {
      cancellations: 0,
      cancel() { this.cancellations++; },
      speak(u) { spoken.push(u); }
    },
    setTimeout(fn, ms) { timers.set(++timerId, { fn, ms }); return timerId; },
    clearTimeout(id) { timers.delete(id); }
  };
  context.window = context;
  vm.runInNewContext(source, context, { filename: 'structure-audio.js' });
  const [start, stop] = host.children.filter(n => n.tag === 'button').map(n => n.onclick);
  const status = host.children.find(n => n['aria-live'] === 'polite');
  function tick(ms) {
    assert.equal(timers.size, 1);
    const [id, task] = timers.entries().next().value;
    assert.equal(task.ms, ms);
    timers.delete(id);
    task.fn();
  }
  return { start, stop, status, context, events, timers, tick, spoken };
}

test('音声学習は日本語の後に英文を2回読み上げて終了する', () => {
  const p = player();
  p.start();
  p.spoken[0].onend();
  p.tick(3000);
  p.spoken[1].onend();
  p.tick(900);
  p.spoken[2].onend();
  assert.deepEqual(p.spoken.map(u => [u.lang, u.text]), [
    ['ja-JP', '働く。'], ['en-US', 'I work.'], ['en-US', 'I work.']
  ]);
  assert.equal(p.status.textContent, '終了');
  assert.equal(p.timers.size, 0);
});

test('読み上げエラーで停止し、遅れて届いた終了通知を無視する', () => {
  const p = player();
  p.start();
  const utterance = p.spoken[0];
  const before = p.context.speechSynthesis.cancellations;
  utterance.onerror?.({ error: 'voice-unavailable' });
  assert.match(p.status.textContent, /読み上げを続けられませんでした/);
  assert.equal(p.context.speechSynthesis.cancellations, before + 1);
  utterance.onend();
  assert.equal(p.timers.size, 0);
});

test('音声エラー後の再開で日本語から英語に進める', () => {
  const p = player();
  p.start();
  p.spoken[0].onerror({ error: 'voice-unavailable' });
  p.start();
  assert.equal(p.spoken[1].lang, 'ja-JP');
  p.spoken[1].onend();
  p.tick(3000);
  assert.equal(p.spoken[2].lang, 'en-US');
  p.stop();
  assert.equal(p.status.textContent, '停止中');
});

test('再生し直した後に前回の通知が届いても現在の再生と停止を妨げない', () => {
  const p = player();
  p.start();
  const old = p.spoken[0];
  p.start();
  p.spoken[1].onend();
  old.onend();
  old.onerror?.({ error: 'canceled' });
  assert.match(p.status.textContent, /1 \/ 1/);
  p.tick(3000);
  assert.equal(p.spoken[2].lang, 'en-US');
  p.spoken[2].onend();
  p.stop();
  assert.equal(p.timers.size, 0);
  assert.equal(p.status.textContent, '停止中');
});

test('タイマーから読み上げた時の同期例外も停止して通知する', () => {
  const p = player();
  p.start();
  p.spoken[0].onend();
  p.context.speechSynthesis.speak = () => { throw new Error('unavailable'); };
  p.tick(3000);
  assert.match(p.status.textContent, /読み上げを続けられませんでした/);
  assert.equal(p.timers.size, 0);
});

test('ページ移動と別の読み上げ開始で保留中の再生を中止する', () => {
  const p = player();
  for (const event of ['pagehide', 'structure-stop-audio']) {
    p.start();
    p.spoken.at(-1).onend();
    p.events[event]();
    assert.equal(p.timers.size, 0);
    assert.equal(p.status.textContent, '停止中');
  }
});

test('読み上げに必要なAPIがない場合は再生せずに案内する', () => {
  for (const name of ['speechSynthesis', 'SpeechSynthesisUtterance']) {
    const p = player();
    delete p.context[name];
    p.start();
    assert.match(p.status.textContent, /読み上げに対応していません/);
    assert.equal(p.spoken.length, 0);
  }
});

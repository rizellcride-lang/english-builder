'use strict';
// Requires Playwright with Chromium. Set BROWSER_CHANNEL=msedge to use installed Edge.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const regression = require('./browser-regression');
const quality = require('./quality');
const curriculum = require('./curriculum-browser');

const key = 'english-builder-random-v1';
const click = (root,name) => root.getByRole('button',{name,exact:true}).click();
const readState = page => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
async function seed(page,state) {
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,state]);
  await page.reload();
}
async function fits(page) {
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow '+page.url());
}

async function randomPractice(page) {
  const root = page.locator('#random-practice');
  const state = await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
  const retry = {attempts:3,correct:2,last:'retry'};
  const ok = {attempts:1,correct:1,last:'ok'};
  for (const id of ['stage3-S01-1','stage3-S01-2']) {
    const records = {'base-S01':ok,[id]:retry};
    const session = {ids:['base-S01',id,'base-V02','base-M02'],modes:['type','order','type','oral'],
      index:1,results:[true],revealed:true,typed:'old draft',order:[0],pool:[1,0,2,3,4,5,6]};
    await seed(page,{records,session});
    assert.match(await root.innerText(),/累計：4回答 .*75%/);
    assert.match(await root.innerText(),/旧版の記録 1件（要復習 1件）/);
    await click(root,'前回の練習を再開');
    assert.match(await root.innerText(),/第2問 \/ 3[\s\S]*昨日働いた/);
    const input = root.getByRole('textbox');
    assert.equal(await input.inputValue(),'');
    await input.fill('I worked yesterday.');
    await click(root,'中断して保存');
    const saved = await readState(page);
    assert.deepEqual(saved.records,records);
    assert.deepEqual(saved.previousSession,session);
    assert.deepEqual(saved.session.modes,['type','type','oral']);
    assert.deepEqual(saved.session.order,[]);
    await page.reload();
    await click(root,'前回の練習を再開');
    assert.equal(await input.inputValue(),'I worked yesterday.');
    await click(root,'答えを見る');
    assert.match(await root.innerText(),/見本と一致/);
    await click(root,'できた');
    assert.match(await root.innerText(),/口頭英作文/);
    await click(root,'答えを見る');
    await click(root,'もう一度練習');
    assert.match(await root.innerText(),/2 \/ 3 問できた/);
    assert.deepEqual((await readState(page)).records[id],retry);
  }

  const seen = await page.evaluate(()=>Object.fromEntries(STRUCTURE_BANK.filter(
    q=>q.pattern==='S01' && !q.id.startsWith('stage3-')
  ).map(q=>[q.id,{attempts:1,correct:1,last:'ok'}])));
  await seed(page,{records:seen,settings:{scope:'S01',review:'new',mode:'type'}});
  assert.match(await root.innerText(),/現在の候補：1問/);
  await click(root,'学習開始');
  assert.match(await root.innerText(),/マヤはバイオリンを弾く/);
  await root.getByRole('textbox').fill('Maya plays the violin.');
  await click(root,'答えを見る');
  assert.match(await root.innerText(),/見本と一致/);
  await click(root,'できた');
  assert.equal((await readState(page)).records['stage3-S01-practice'].correct,1);
  await page.reload();
  assert.match(await root.innerText(),/現在の候補：0問/);
  assert.ok(await root.getByText('学習開始').isDisabled());

  const remaining = await page.evaluate(()=>{
    const questions = STRUCTURE_BANK.filter(q=>q.pattern==='VC03');
    if(questions.length<100)throw new Error('VC03 has fewer than 100 questions');
    return Object.fromEntries(questions.filter(q=>q.id!=='exp-d-VC03-01')
      .map(q=>[q.id,{attempts:1,correct:1,last:'ok'}]));
  });
  await seed(page,{records:remaining,settings:{scope:'VC03',review:'new',mode:'type'}});
  assert.match(await root.innerText(),/現在の候補：1問/);
  await click(root,'学習開始');
  assert.match(await root.innerText(),/アイロンがシューッと音を立て始めた/);
  await root.getByRole('textbox').fill('The iron began hissing.');
  await click(root,'答えを見る');
  assert.match(await root.innerText(),/登録した別の表現と一致しました/);
  await click(root,'できた');
  await page.reload();
  assert.equal((await readState(page)).records['exp-d-VC03-01'].correct,1);
  assert.ok(await root.getByText('学習開始').isDisabled());

  // One V02 prompt has several original IDs and two genre labels.
  await seed(page,{records:{'stage2-012':retry},settings:{scope:'V02',genre:'travel',review:'retry',mode:'order'}});
  await click(root,'学習開始');
  for (const word of ['We','missed','the','last','train']) await click(root,word);
  await click(root,'中断して保存');
  await page.reload();
  await click(root,'前回の練習を再開');
  await click(root,'答えを見る');
  assert.match(await root.innerText(),/見本と一致/);
  await click(root,'できた');
  await click(root,'設定に戻る');
  assert.match(await root.innerText(),/累計：4回答 .*75%/);
  assert.match(await root.innerText(),/現在の候補：0問/);
  assert.deepEqual((await readState(page)).records['stage2-012'],retry);

  // Old versions graded the same prompt independently under two IDs.
  // Until the learner answers again we cannot tell which result came last.
  for (const [first,second] of [[ok,retry],[retry,ok]]) {
    const records = {'extra-222':first,'stage2-012':second};
    await seed(page,{records,settings:{scope:'V02',review:'retry',mode:'oral'}});
    assert.match(await root.innerText(),/累計：4回答 .*75% .*要復習 1件/);
    assert.match(await root.innerText(),/現在の候補：1問/);
    assert.deepEqual((await readState(page)).records,records);
    await click(root,'学習開始');
    await click(root,'答えを見る');
    assert.match(await root.innerText(),/We missed the last train/);
    await click(root,'できた');
    await page.reload();
    assert.match(await root.innerText(),/累計：5回答 .*80% .*要復習 0件/);
    assert.match(await root.innerText(),/現在の候補：0問/);
    const after = (await readState(page)).records;
    assert.deepEqual(after['stage2-012'],second);
    assert.equal(after['extra-222'].attempts,first.attempts+1);
  }

  await seed(page,{settings:{count:'10',mode:'mixed'}});
  await click(root,'学習開始');
  const active = await readState(page);
  const sentences = await page.evaluate(ids=>ids.map(id=>STRUCTURE_BY_ID.get(id).en),active.session.ids);
  assert.equal(new Set(sentences).size,10);
  await fits(page);
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')}});
  await click(root,'中断して保存');
  assert.match(await page.getByRole('alert').innerText(),/保存できません/);
  assert.deepEqual(await readState(page),active);
  await page.reload();
  for (const [name,value] of Object.entries(state)) {
    if(name!==key)assert.equal(await page.evaluate(k=>localStorage.getItem(k),name),value,'Other course changed: '+name);
  }
}

async function audioError(page) {
  const audio = page.locator('#audio-practice');
  await page.evaluate(()=>{
    speechSynthesis.speak=u=>u.dispatchEvent(new SpeechSynthesisErrorEvent('error',{utterance:u,error:'voice-unavailable'}));
  });
  await click(audio,'10問を再生');
  assert.match(await audio.innerText(),/読み上げを続けられませんでした/);
  await click(audio,'停止');
  assert.match(await audio.innerText(),/停止中/);
}

async function offline(page,base) {
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
  const saved = await readState(page);
  const assets = await page.evaluate(async()=>{
    const keys = await caches.keys();
    const cache = await caches.open(keys.find(k=>/^english-builder-v\d+$/.test(k)));
    return (await cache.keys()).map(r=>r.url);
  });
  assert.ok(assets.length>=20);
  await page.context().setOffline(true);
  const missing = await page.evaluate(async urls=>{
    const status = await Promise.all(urls.map(async url=>(await fetch(url+'?v=test')).ok));
    return urls.filter((_,i)=>!status[i]);
  },assets);
  assert.deepEqual(missing,[]);
  for (const [url,selector] of [['','#app .lesson'],['index.html','#app .lesson'],['chunk-lab.html?bookmark=1','#app .lesson'],
    ['structure-lab.html?bookmark=1','#random-practice h2']]) {
    const response = await page.goto(base+url);
    assert.ok(response.fromServiceWorker());
    assert.ok(await page.locator(selector).first().isVisible());
    await fits(page);
  }
  assert.deepEqual(await readState(page),saved);
  assert.equal(await page.evaluate(()=>STRUCTURE_BANK.filter(q=>q.id.endsWith('-practice')).length),64);
  assert.ok(await page.evaluate(()=>STRUCTURE_BANK.length>=3700));
  assert.match(await page.evaluate(()=>STRUCTURE_ALTERNATIVES['exp-a-S08-01'][0].en),/take courage/);
  const root = page.locator('#random-practice');
  await click(root,'前回の練習を再開');
  await click(root,'答えを見る');
  await click(root,'できた');
  await page.reload();
  assert.equal((await readState(page)).session.index,1);
  await page.context().setOffline(false);
}

async function check(browser,base,mobile) {
  const context = await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:900},
    isMobile:mobile,hasTouch:mobile});
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(6500);
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',msg=>{if(['error','warning'].includes(msg.type()))errors.push(msg.text()+' '+msg.location().url)});
    page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));
    const first = mobile?'chunk-lab.html':'index.html';
    await page.goto(base+first);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    assert.ok(await page.locator('#app .lesson').first().isVisible());
    await context.setOffline(false);
    await regression(page,base);
    await randomPractice(page);
    await audioError(page);
    await offline(page,base);
    await quality(page,base);
    await curriculum(page,base,mobile);
    assert.deepEqual(errors,[]);
    console.log(page.viewportSize(),'PASS: existing courses, random practice, history, audio error, offline, 88 draws, colors, drafts, 0 browser errors');
  } finally { await context.close(); }
}

async function main() {
  const types = {html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json',
    css:'text/css',json:'application/json'};
  const server = http.createServer((req,res)=>{
    const url = new URL(req.url,'http://127.0.0.1');
    const file = url.pathname.replace(/^\/english-builder\//,'') || 'index.html';
    const type = types[file.split('.').pop()];
    if((file!=='dist-data/curriculum.json'&&!/^[\w.-]+$/.test(file))||!type)return res.writeHead(404).end();
    fs.readFile(path.join(__dirname,'..',file),(err,content)=>{
      if(err)return res.writeHead(404).end();
      res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'}).end(content);
    });
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base = 'http://127.0.0.1:'+server.address().port+'/english-builder/';
  let browser;
  try {
    browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL});
    console.log(process.env.BROWSER_CHANNEL||'chromium',browser.version());
    for (const mobile of [false,true])await check(browser,base,mobile);
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(err=>{console.error(err);process.exitCode=1});

'use strict';
// Requires Git history, Playwright and Chromium or BROWSER_CHANNEL=msedge.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname,'..');
const key = 'english-builder-random-v1';
const cases = [
  ['42f364b','v18','base-S01','I work.'],
  ['ad4f95d','v21','exp-c-S01-01','I knit on the train.'],
  ['5295e82','v22','exp-d-VC03-01','The iron began to hiss.'],
  ['b0d9059','v23','base-S01','I work.']
];

async function upgrade(browser,[revision,version,id,answer]) {
  const files=new Map();
  const types={js:'application/javascript',html:'text/html',webmanifest:'application/manifest+json',png:'image/png',
    css:'text/css',json:'application/json'};
  for(const file of execFileSync('git',['ls-tree','--name-only',revision],{cwd:root,encoding:'utf8'}).trim().split(/\r?\n/)){
    if(types[file.split('.').pop()])files.set(file,execFileSync('git',['show',revision+':'+file],{cwd:root}));
  }
  let updated=false;
  const server=http.createServer((req,res)=>{
    const file=new URL(req.url,'http://localhost').pathname.replace(/^\/english-builder\//,'')||'index.html';
    if(file!=='dist-data/curriculum.json'&&!/^[\w.-]+\.(js|webmanifest|html|png|css)$/.test(file))return res.writeHead(404).end();
    const content=updated?fs.readFileSync(path.join(root,file)):files.get(file);
    if(!content)return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()]+';charset=utf-8','Cache-Control':'no-store'}).end(content);
  });
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try {
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const base='http://127.0.0.1:'+server.address().port+'/english-builder/';
    const page=await context.newPage(), errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
    await page.goto(base+'structure-lab.html');
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
    const state={records:{[id]:{attempts:1,correct:0,last:'retry'}},session:{
      ids:[id],modes:['type'],index:0,results:[],typed:answer,order:[],revealed:false
    }};
    await page.evaluate(async([key,state,version])=>{
      if(!(await caches.keys()).includes('english-builder-'+version))throw Error('Old cache missing');
      localStorage.setItem(key,JSON.stringify(state));
      localStorage.setItem('english-builder-v1','{"records":{"1-0":{"last":true,"correct":1}}}');
    },[key,state,version]);
    updated=true;
    // update() may resolve while the old worker still controls the page.
    await page.evaluate(async()=>{
      const registration=await navigator.serviceWorker.ready;
      window.originalWorker=navigator.serviceWorker.controller;
      await registration.update();
    });
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==window.originalWorker &&
      navigator.serviceWorker.controller?.state==='activated');
    assert.deepEqual(await page.evaluate(()=>caches.keys()),['english-builder-v24']);
    await context.setOffline(true);
    const response=await page.goto(base+'structure-lab.html?upgrade=1');
    assert.ok(response.fromServiceWorker());
    assert.equal(await page.evaluate(()=>STRUCTURE_BANK.length),3700);
    assert.deepEqual(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),state);
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('english-builder-v1')).records['1-0'].correct),1);
    const random=page.locator('#random-practice');
    await random.getByRole('button',{name:'前回の練習を再開'}).click();
    assert.equal(await random.getByRole('textbox').inputValue(),answer);
    await random.getByRole('button',{name:'答えを見る'}).click();
    assert.match(await random.innerText(),/見本と一致しました/);
    await random.getByRole('button',{name:'できた',exact:true}).click();
    const read=()=>page.evaluate(([k,i])=>JSON.parse(localStorage.getItem(k)).records[i],[key,id]);
    await page.reload();
    assert.equal((await read()).attempts,2);
    assert.equal((await read()).correct,1);
    await context.setOffline(false);
    await page.goto(base+'index.html');
    assert.equal(await page.evaluate(()=>navigator.onLine),true);
    await page.goto(base+'structure-lab.html');
    assert.equal(await page.evaluate(()=>STRUCTURE_BANK.length),3700);
    assert.equal((await read()).attempts,2);
    assert.deepEqual(errors,[]);
    const pilot=await page.goto(base+'curriculum-pilot.html');
    if(!pilot.ok())throw Error('Pilot page unavailable');
    await page.getByRole('heading',{name:'文の骨格を読む'}).waitFor();
    assert.deepEqual(errors,[]);
    console.log(version+' -> v24 PASS: offline draft, history, grading, reconnect and pilot');
  } finally {
    await context.close();
    server.close();
  }
}

(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL});
  try {
    for(const item of cases)await upgrade(browser,item);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});

'use strict';
const assert = require('node:assert/strict');
const key = 'english-builder-random-v1';
const click = (root,name) => root.getByRole('button',{name,exact:true}).click();
const saved = page => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
async function seed(page, state) {
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,state]);
  await page.reload();
}

async function coverage(page) {
  const result = await page.evaluate(key=>{
    const root = document.querySelector('#random-practice');
    const click = text => [...root.querySelectorAll('button')].find(b=>b.textContent===text).click();
    const select = (i,value) => {
      const el = root.querySelectorAll('select')[i];
      el.value = value;
      if (!el.value) throw Error('Missing option '+value);
      el.dispatchEvent(new Event('change'));
    };
    const confirm = window.confirm;
    window.confirm = ()=>true; // Replace only the disposable test session.
    let n=0;
    function draw(check,count=10) {
      const available = Number(root.textContent.match(/現在の候補：(\d+)問/)[1]);
      if (!available) throw Error('Empty filter '+n);
      click('学習開始');
      const session=JSON.parse(localStorage.getItem(key)).session;
      const questions=session.ids.map(id=>STRUCTURE_BY_ID.get(id));
      if (questions.length!==Math.min(available,count) || new Set(questions.map(q=>q.en)).size!==questions.length ||
          !questions.every(check)) throw Error('Wrong draw '+n+' '+session.ids);
      click('中断して保存');
      n++;
    }
    try {
      for(const [i,pattern] of data.entries()){
        const count=i%2?5:10, max=i%2?50:100;
        select(0,String(count));
        select(1,pattern.id);
        select(3,String(max));
        if(!root.textContent.includes('現在の候補：'+Math.min(max,pattern.g==='VC'?100:50)+'問'))throw Error(pattern.id);
        draw(q=>q.pattern===pattern.id,count);
      }
      select(0,'10');select(1,'all');select(3,'all');
      for(const g of Object.keys(groups).filter(k=>k!=='all')){
        select(1,g); draw(q=>q.meta.g===g);
      }
      select(1,'all');
      for(const stars of ['4','5']){
        select(2,stars);draw(q=>q.meta.star>=Number(stars));
      }
      select(2,'all');
      for(const genre of [...root.querySelectorAll('select')[4].options].slice(1).map(o=>o.value)){
        select(4,genre);
        draw(q=>!q.genre||q.ids.some(id=>STRUCTURE_BY_ID.get(id).genre===genre));
      }
      select(4,'all');
      for(const length of ['1','2','3']){
        select(5,length);draw(q=>{
          const words=q.en.split(' ').length;
          return length===(words<=5?'1':words<=9?'2':'3');
        });
      }
      select(5,'all');
      for(const level of ['1','2','3']){
        select(6,level);
        draw(q=>level===(/^(S06|[SOC](09|10)|O06|M(08|09|1[012]))$/.test(q.pattern)?'3':
          /^(S0[12]|V0[12]|O0[12]|C0[13]|M0[123])$/.test(q.pattern)?'1':'2'));
      }
      return n;
    } finally {window.confirm=confirm}
  },key);
  assert.equal(result,88);
}

async function reference(page) {
  await click(page.locator('#groups'),'全項目');
  await page.evaluate(()=>{
    const colors=new Map();
    for(const form of document.querySelectorAll('#forms .row')){
      const tags=[...form.querySelectorAll('.chunk')];
      if(tags.map(t=>t.classList[1]).join('')!==form.querySelector('small').textContent)throw Error('form');
      for(const t of tags)colors.set(t.classList[1],getComputedStyle(t).backgroundColor);
    }
    colors.set('M',getComputedStyle(document.querySelector('#M01 .M')).backgroundColor);
    if(new Set(colors.values()).size!==5)throw Error('colors');
    for(const p of data){
      const row=document.querySelector('#'+p.id+' .row');
      const text=[...row.children].map(t=>t.textContent).join(' ');
      if(text!==p.parts.join(' ')+'.')throw Error(p.id+text);
      const marks=[...row.querySelectorAll('.'+p.g)];
      if(!marks.length||marks.some(t=>getComputedStyle(t).backgroundColor!==colors.get(p.g==='VC'?'V':p.g)))throw Error(p.id);
      if(p.g!=='VC' && p.g!=='V' && marks[0].textContent.replace(/\.$/,'')!==p.parts[p.g==='S'?0:1])throw Error(p.id+' span');
    }
    for(const id of ['V02','V04','V05','V09','V11'])if(!document.querySelector('#'+id+' .M'))throw Error(id);
    const selector=document.querySelector('#expansion-practice select');
    if(selector.options.length!==64)throw Error('expansion');
    for(const p of data){
      const el=document.querySelector('#expansion-practice select');
      el.value=p.id; el.dispatchEvent(new Event('change'));
      const example=STRUCTURE_EXPANSIONS.find(x=>x.id===p.id);
      const section=document.querySelector('#expansion-practice');
      section.querySelector('button').click();
      if(!section.textContent.includes(example.long))throw Error('expansion '+p.id);
    }
  });
  await click(page.locator('#S01'),'英作文練習');
  await page.fill('#S01 input','I wor');
  await page.fill('#expansion-practice input','unfinished');
  await page.reload();
  await click(page.locator('#S01'),'英作文練習');
  assert.equal(await page.inputValue('#S01 input'),'I wor');
  assert.equal(await page.inputValue('#expansion-practice input'),'unfinished');
}

async function alternatives(page) {
  const entries=await page.evaluate(()=>Object.entries(STRUCTURE_ALTERNATIVES).flatMap(
    ([id,list])=>list.map(item=>[id,item.en])));
  const wrong='exp-d-VC06-36';
  const ramp=entries.find(([id])=>id==='exp-d-VC06-35')[1];
  assert.match(ramp,/wheelchair users/);
  const prompts=[[wrong,ramp],...entries];
  await seed(page,{session:{ids:prompts.map(([id])=>id),modes:prompts.map(()=>'type'),
    typed:'',order:[],index:0,results:[],revealed:false}});
  await click(page.locator('#random-practice'),'前回の練習を再開');
  await page.evaluate(prompts=>{
    const root=document.querySelector('#random-practice');
    const click=text=>[...root.querySelectorAll('button')].find(b=>b.textContent===text).click();
    for(const [id,answer] of prompts){
      const input=root.querySelector('input');
      input.value=answer; input.dispatchEvent(new Event('input'));
      click('答えを見る');
      if(!root.textContent.includes(STRUCTURE_BY_ID.get(id).jp))throw Error('Wrong prompt '+id);
      if(id==='exp-d-VC06-36'){
        if(root.textContent.includes(answer)||root.textContent.includes('一致しました'))throw Error('Wrong match '+id);
      }else if(!root.textContent.includes('登録した別の表現と一致しました'))throw Error('Missing match '+id);
      click('できた');
    }
  },prompts);
  return entries.length;
}

async function history(page) {
  const root=page.locator('#random-practice');
  const old='stage2-001',retry={attempts:2,correct:1,last:'retry'};
  const session={ids:[old,'extra-1196','base-M01'],modes:['type','type','type'],index:0,results:[],typed:'old text',order:[],revealed:false};
  await seed(page,{records:{[old]:retry},previousSession:{typed:'even older'},session});
  await click(root,'前回の練習を再開');
  assert.equal(await root.getByRole('textbox').inputValue(),'');
  await root.getByRole('textbox').fill('She is excited about the school trip.');
  await click(root,'答えを見る');
  assert.match(await root.innerText(),/見本と一致/);
  await root.evaluate(node=>{
    const button=[...node.querySelectorAll('button')].find(b=>b.textContent==='できた');
    button.click();button.click();
  });
  const data=await saved(page);
  assert.deepEqual(data.previousSession,session);
  assert.equal(data.previousSessions[0].typed,'even older');
  assert.deepEqual(data.records[old],retry);
  assert.equal(data.records[old+'-r2'],undefined);
  assert.equal(data.records['extra-1196'].attempts,1);
  assert.equal(data.session.index,1);
  await seed(page,{session:{...session,ids:['extra-318'],modes:['order'],order:[2],pool:[0,1,2,3,4,5]}});
  await click(root,'前回の練習を再開');
  assert.match(await root.innerText(),/並べ替えを最初から/);
  assert.deepEqual((await saved(page)).session.order,[]);
  assert.deepEqual((await saved(page)).previousSession.order,[2]);
  await seed(page,{records:{'base-M01':retry},settings:{review:'retry',mode:'oral'}});
  await click(root,'学習開始');
  assert.match(await root.innerText(),/第1問 \/ 1/);
  await click(root,'答えを見る');await click(root,'できた');await click(root,'次のセット');
  assert.match(await root.innerText(),/現在の候補：0問/);
  const literal='{"broken":';
  await page.evaluate(([k,v])=>localStorage.setItem(k,v),[key,literal]);
  await page.reload();
  await root.locator('select').first().selectOption('5');
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),literal);
  assert.match(await page.getByRole('alert').innerText(),/元の記録/);
}

async function draftsAndNavigation(page,base){
  await page.goto(base+'index.html');
  const app=page.locator('#app');
  for(const title of ['基本動詞','30の型','入れ替え','復習','ホーム']){
    await click(page.locator('#nav'),title);
    if(title==='基本動詞')assert.equal(await app.locator('section').count(),8);
    if(title==='30の型')assert.equal(await app.locator('section').count(),30);
  }
  await app.locator('.lesson').first().click();await click(app,'瞬間英作文');
  await page.fill('#typed','I wor');await page.reload();await click(app,'前回のレッスンから再開');
  await click(app,'瞬間英作文');assert.equal(await page.inputValue('#typed'),'I wor');
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
  await page.fill('#typed','another draft');
  assert.match(await page.getByRole('alert').innerText(),/保存できません/);
  await page.locator('a[href$="chunk-lab.html"]').first().click();
  await app.locator('.lesson').nth(1).click();await click(app,'練習を始める');
  await click(app,'入力で答える');await page.fill('#typed','what you');
  await page.reload();await click(app,'前回から再開');
  assert.equal(await page.inputValue('#typed'),'what you');
  await page.locator('a[href$="index.html"]').first().click();
  await page.locator('a[href$="structure-lab.html"]').first().click();
  await page.locator('a[href$="chunk-lab.html"]').first().click();
  await page.locator('a[href$="structure-lab.html"]').first().click();
  await page.locator('a[href$="index.html"]').first().click();
  await page.locator('a[href$="structure-lab.html"]').first().click();
  for(const link of await page.locator('nav a[href^="#"]').all()){
    await link.click();
    assert.equal(new URL(page.url()).hash,await link.getAttribute('href'));
  }
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
  await page.locator('#expansion-practice input').fill('failed write');
  await page.locator('#filter').selectOption('5');
  assert.equal(await page.getByRole('alert').count(),2);
}

// Each active record is exercised once, rotating the three practice formats.
// Use a synthetic session per pattern so no prompt is skipped by random sampling.
async function allQuestions(page) {
  const totals={order:0,type:0,oral:0};
  for(const pattern of await page.evaluate(()=>data.map(p=>p.id))){
    const ids=await page.evaluate(p=>STRUCTURE_BANK.filter(q=>q.pattern===p).map(q=>q.id),pattern);
    const modes=ids.map((_,i)=>['order','type','oral'][i%3]);
    await seed(page,{session:{ids,modes,results:[],index:0,order:[],typed:'',revealed:false}});
    await page.evaluate(({ids,modes})=>{
      const root=document.querySelector('#random-practice');
      const click=text=>[...root.querySelectorAll('button')].find(b=>b.textContent===text&&!b.disabled).click();
      click('前回の練習を再開');
      for(const [index,id] of ids.entries()){
        const q=STRUCTURE_BY_ID.get(id);
        if(!root.textContent.includes(q.jp))throw Error('Wrong prompt '+id);
        const mode=modes[index];
        if(mode==='order')for(const word of q.en.replace(/[.!?]$/,'').split(' '))click(word);
        if(mode==='type'){
          const field=root.querySelector('input');
          field.value=q.en;
          field.dispatchEvent(new Event('input'));
        }
        click('答えを見る');
        if(!root.textContent.includes(q.en)||mode!=='oral'&&!root.textContent.includes('見本と一致しました。'))throw Error('Match '+id);
        if(document.documentElement.scrollWidth>innerWidth)throw Error('Overflow '+id);
        click('できた');
      }
    },{ids,modes});
    const {records}=await saved(page);
    assert.equal(Object.keys(records).length,ids.length);
    for(const id of ids)assert.ok(records[id].correct===1&&records[id].attempts===1,id);
    for(const mode of modes)totals[mode]++;
  }
  console.log('All questions',totals);
}

module.exports=async(page,base)=>{
  await seed(page,{});
  await coverage(page);
  if(page.viewportSize().width===390 && !process.env.BROWSER_CHANNEL)await allQuestions(page);
  await reference(page);
  assert.equal(await alternatives(page),179);
  await history(page);
  await seed(page,{}); // End the malformed-storage scenario before simulating a quota error.
  await draftsAndNavigation(page,base);
};

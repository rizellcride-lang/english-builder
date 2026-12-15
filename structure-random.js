'use strict';
(() => {
const host=document.getElementById('random-practice');
const bank=STRUCTURE_BANK;
const genres={all:'全ジャンル',daily:'日常生活',work:'仕事・物流',family:'家族・人間関係',feelings:'気持ち・意見',travel:'旅行・外出',it:'IT・プログラミング',security:'セキュリティ',news:'経済・ニュース',other:'その他（未分類）'};
function inferGenre(q){if(q.genre)return q.genre;const t=q.en.toLowerCase();if(/\b(password|suspicious|security|logs)\b/.test(t))return 'security';if(/\b(computer|software|app|file|files|screen|code|error|ai|internet)\b/.test(t))return 'it';if(/\b(truck|cargo|warehouse|delivery|brakes|tires|driver|engine|loading|unloading)\b/.test(t))return 'work';if(/\b(airport|hotel|flight|train|abroad|passport|travel|station)\b/.test(t))return 'travel';if(/\b(family|son|daughter|children|parents|wife|husband|brother|sister)\b/.test(t))return 'family';if(/\b(worried|upset|miss|regret|proud|afraid|believe)\b/.test(t))return 'feelings';return 'other'}
function difficulty(q){const n=q.en.trim().split(/\s+/).length;return n<=5?'1':n<=9?'2':'3'}
function complexity(q){if(['S06','S09','S10','O06','O09','O10','C09','C10','M08','M09','M10','M11','M12'].includes(q.pattern))return '3';if(['S01','S02','V01','V02','O01','O02','C01','C03','M01','M02','M03'].includes(q.pattern))return '1';return '2'}
const alternatives=q=>typeof STRUCTURE_ALTERNATIVES==='object'?(STRUCTURE_ALTERNATIVES[q.id]||[]):[];
const key='english-builder-random-v1';
let saved={},readFailed=false;
try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{readFailed=true}
const records=saved.records||{};
let skipped=false;
// Numeric Stage 3 IDs have been removed or reused for different sentences.
// Retain the original draft and score. Never put its input into another prompt.
function restoreSession(s){
  if(!s || s.index>=s.ids.length)return null;
  const keep=s.ids.map((id,i)=>i<s.index || STRUCTURE_BY_ID.has(id));
  if(keep.every(Boolean))return s;
  skipped=true;
  saved.previousSession=JSON.parse(JSON.stringify(s));
  const remaining={...s,ids:s.ids.filter((_,i)=>keep[i]),modes:s.modes.filter((_,i)=>keep[i])};
  if(!keep[s.index])Object.assign(remaining,{typed:'',order:[],pool:null,revealed:false});
  return remaining.index<remaining.ids.length ? remaining : null;
}
let session=restoreSession(saved.session);
function recordFor(q){
  const primary=records[q.ids[0]];
  if(q.ids.length===1 || primary?.gradedAsGroup)return primary;
  // Old IDs have no timestamps. Keep any retry until the next shared grade.
  const prior=q.ids.map(id=>records[id]);
  return prior.find(rec=>rec?.last==='retry') || prior.find(Boolean);
}
let settings={count:'10',scope:'all',priority:'all',pool:'all',mode:'mixed',genre:'all',difficulty:'all',review:'balanced',complexity:'all',...(saved.settings||{})};
const make=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
function button(t,fn){const b=make('button',t);b.type='button';b.onclick=fn;return b}
const warning=make('p','学習記録を保存できません。再読み込みや移動をすると今回の変更が失われます。');
warning.setAttribute('role','alert');
warning.className='bad';
if(readFailed)host.before(warning);
function persist(){
  if(readFailed)return;
  try{
    localStorage.setItem(key,JSON.stringify({...saved,records,session,settings}));
    warning.remove();
  }catch{host.before(warning)}
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function eligible(){
  return bank.filter(q=>{
    const rec=recordFor(q);
    return (settings.scope==='all'||q.meta.g===settings.scope||q.pattern===settings.scope)
      && (settings.priority==='all'||q.meta.star>=+settings.priority)
      && (settings.genre==='all'||q.genres.includes(settings.genre)||inferGenre(q)===settings.genre)
      && (settings.difficulty==='all'||difficulty(q)===settings.difficulty)
      && (settings.complexity==='all'||complexity(q)===settings.complexity)
      && (settings.review!=='new'||!rec)
      && (settings.review!=='retry'||rec?.last==='retry');
  });
}
function pick(pool,n){const chosen=[];const take=(items,k)=>{let added=0;const pending=shuffle(items);while(pending.length&&added<k){pending.sort((a,b)=>chosen.filter(x=>x.pattern===a.pattern).length-chosen.filter(x=>x.pattern===b.pattern).length);const q=pending.shift();if(chosen.some(x=>x.en===q.en))continue;chosen.push(q);added++}};
take(pool.filter(q=>!recordFor(q)),Math.ceil(n*.5));take(pool.filter(q=>recordFor(q)?.last==='retry'),Math.floor(n*.3));take(pool.filter(q=>recordFor(q)?.last==='ok'),Math.min(n-chosen.length,Math.ceil(n*.2)));take(pool.filter(q=>!chosen.includes(q)),n-chosen.length);return shuffle(chosen).slice(0,n)}
function start(){let pool=eligible();if(settings.pool!=='all'){const unseen=shuffle(pool.filter(q=>!recordFor(q)));const seen=shuffle(pool.filter(q=>recordFor(q)));const max=+settings.pool;const reserve=Math.min(seen.length,Math.floor(max*.4));pool=[...unseen.slice(0,max-reserve),...seen.slice(0,reserve)];if(pool.length<max){const all=eligible().filter(q=>!pool.includes(q));pool.push(...shuffle(all).slice(0,max-pool.length))}}
const qs=pick(pool,Math.min(+settings.count,new Set(pool.map(q=>q.en)).size));if(!qs.length)return;session={ids:qs.map(q=>q.id),modes:qs.map(()=>settings.mode==='mixed'?shuffle(['type','oral','order'])[0]:settings.mode),index:0,results:[],revealed:false,typed:'',order:[]};persist();renderSession()}
function select(label,k,opts){const l=make('label',label),s=make('select');for(const [v,t] of opts){const o=make('option',t);o.value=v;s.append(o)}s.value=settings[k];s.onchange=()=>{settings[k]=s.value;persist();render()};l.append(s);return l}
function home(){
  const totals=Object.values(records);
  const attempts=totals.reduce((n,r)=>n+(r.attempts||0),0);
  const correct=totals.reduce((n,r)=>n+(r.correct||0),0);
  const previous=Object.keys(records).filter(id=>!STRUCTURE_BY_ID.has(id));
  const attempted=bank.filter(recordFor);
  host.append(make('p','累計：'+attempts+'回答 ／ 自己評価でできた '+(attempts?Math.round(100*correct/attempts)+'%':'—')+' ／ 要復習 '+attempted.filter(q=>recordFor(q).last==='retry').length+'件'));
  if(previous.length){
    const retry=previous.filter(id=>records[id].last==='retry').length;
    host.append(make('p','旧版の記録 '+previous.length+'件（要復習 '+retry+'件）は累計に含みます。現在の出題対象からは除いています。'));
  }
  if(skipped){
    host.append(make('p','旧版の問題を含む練習です。'+(session?'再開時は現在もある問題だけを出題します。':'残りの問題はすべて旧版のため、新しい練習を始めてください。')));
  }
  skipped=false;
  host.append(make('h2','ランダム学習'),make('p','問題バンク '+new Set(bank.map(q=>q.en)).size+'種類（分類別 '+bank.length+'件） ／ 出題経験 '+attempted.length+'問'));
host.append(select('1回の問題数','count',[['5','5問'],['10','10問']]),select('出題範囲','scope',[['all','全パターン'],...Object.entries(groups).filter(([k])=>k!=='all'),...data.map(x=>[x.id,x.id+' '+x.title])]),select('重要度','priority',[['all','すべて'],['4','★4以上'],['5','★5のみ']]),select('候補の上限','pool',[['all','全候補'],['50','最大50問'],['100','最大100問']]),select('ジャンル','genre',Object.entries(genres)),select('英文の長さ（難易度の目安）','difficulty',[['all','すべて'],['1','短い：5語以下'],['2','標準：6〜9語'],['3','長い：10語以上']]),select('構造の難易度（分類による目安）','complexity',[['all','すべて'],['1','基本の部品'],['2','複数語・動作の接続'],['3','小さな文を含む構造']]),select('復習方法','review',[['balanced','新規・復習を混ぜる'],['new','未出題のみ'],['retry','苦手のみ']]),select('練習形式','mode',[['mixed','混合'],['type','英作文'],['oral','口頭英作文'],['order','単語並べ替え']]));
const n=new Set(eligible().map(q=>q.en)).size;host.append(make('p','現在の候補：'+n+'問（設定より少ない場合は実際の候補数まで）'));if(!n)host.append(make('p','条件に合う問題がありません。ジャンル・重要度・難易度などを広げてください。'));const b=button('学習開始',()=>{if(session&&session.index<session.ids.length&&!confirm('前回の途中の練習を終了して新しく始めますか？'))return;start()});b.disabled=!n;host.append(b);
if(session&&session.index<session.ids.length)host.append(button('前回の練習を再開',renderSession));
const detail=make('details');detail.append(make('summary','形式別・パターン別の学習記録'));for(const [k,t] of [['type','英作文'],['oral','口頭英作文'],['order','並べ替え']]){let a=0,b=0;for(const rec of Object.values(records)){a+=rec.byMode?.[k]?.attempts||0;b+=rec.byMode?.[k]?.correct||0}detail.append(make('p',t+'：'+b+' / '+a+'（今回の更新以降）'))}for(const m of data){const qs=bank.filter(q=>q.pattern===m.id),done=qs.filter(q=>recordFor(q));if(done.length)detail.append(make('p',m.id+' '+m.title+'：出題 '+done.length+' / '+qs.length+'、要復習 '+done.filter(q=>recordFor(q).last==='retry').length))}host.append(detail);host.append(make('p','未出題・要復習・正解済みを混ぜます。英作文は別の自然な答えもあり得るため、自己評価で記録します。'))}
function render(){host.replaceChildren();home()}
function renderSession(){
  host.replaceChildren();
  const q=STRUCTURE_BY_ID.get(session.ids[session.index]);
const mode=session.modes[session.index];host.append(make('h2','第'+(session.index+1)+'問 / '+session.ids.length),make('p',q.jp),make('p','形式：'+({type:'英作文',oral:'口頭英作文',order:'並べ替え'}[mode])));
if(mode==='type'){const input=make('input');input.type='text';input.setAttribute('aria-label','英文');input.value=session.typed||'';input.oninput=()=>{session.typed=input.value;persist()};input.disabled=session.revealed;host.append(input)}
if(mode==='oral')host.append(make('p','声に出して答えてから見本を表示してください。音声自動採点はありません。'));
if(mode==='order'){const words=q.en.replace(/[.!?]$/,'').split(' ');if(!session.pool){session.pool=shuffle(words.map((_,i)=>i));persist()}const target=make('p',(session.order||[]).map(i=>words[i]).join(' ')||'ここに単語を並べる');host.append(target);const row=make('div');row.className='row';for(const i of session.pool){const b=button(words[i],()=>{session.order.push(i);persist();renderSession()});b.disabled=session.revealed||session.order.includes(i);row.append(b)}host.append(row);const undo=button('一つ戻す',()=>{session.order.pop();persist();renderSession()});undo.disabled=session.revealed;host.append(undo)}
if(!session.revealed){host.append(button('答えを見る',()=>{session.revealed=true;persist();renderSession()}),button('中断して保存',()=>{persist();render()}));return}
const answer=make('p',q.en);answer.style.fontWeight='bold';host.append(answer,make('p',q.meta.id+' '+q.meta.title+'：'+q.meta.why),button('英語を聞く',()=>say(q.en)),button('日本語を聞く',()=>say(q.jp,'ja-JP')));
const alt=alternatives(q);if(alt.length){const d=make('div');d.append(make('h3','別の自然な言い方'));for(const a of alt)d.append(make('p',a.en),make('p',a.note),button('別の表現を聞く',()=>say(a.en)));host.append(d)}
if(mode!=='oral'){const actual=mode==='type'?session.typed:session.order.map(i=>q.en.replace(/[.!?]$/,'').split(' ')[i]).join(' ');const norm=t=>String(t||'').toLowerCase().replace(/[’‘]/g,"'").replace(/\b(i'm|you're|we're|they're|i've|we've|they've|you've|i'll|you'll|we'll|they'll|don't|doesn't|didn't|can't|won't|isn't|aren't|haven't|hasn't|shouldn't)\b/g,m=>({"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","he's":"he is","she's":"she is","it's":"it is","i've":"i have","we've":"we have","they've":"they have","you've":"you have","i'll":"i will","you'll":"you will","we'll":"we will","they'll":"they will","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","isn't":"is not","aren't":"are not","haven't":"have not","hasn't":"has not","shouldn't":"should not"}[m])).replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();host.append(make('p',norm(actual)===norm(q.en)?'見本と一致しました。':mode==='type'&&alt.some(a=>norm(actual)===norm(a.en))?'登録した別の表現と一致しました。意味やニュアンスを確認してください。':'見本と比較してください。別の自然な答えもあり得ます。'))}
function grade(ok){
  const rec=records[q.ids[0]]||{attempts:0,correct:0};
  rec.attempts++;
  if(ok)rec.correct++;
  rec.last=ok?'ok':'retry';
  if(q.ids.length>1)rec.gradedAsGroup=true;
  rec.byMode=rec.byMode||{};const mr=rec.byMode[mode]||{attempts:0,correct:0};mr.attempts++;if(ok)mr.correct++;rec.byMode[mode]=mr;
  records[q.ids[0]]=rec;
  session.results.push(ok);session.index++;session.typed='';session.order=[];session.pool=null;session.revealed=false;persist();if(session.index>=session.ids.length){host.replaceChildren();host.append(make('h2','今回の学習結果'),make('p',session.results.filter(Boolean).length+' / '+session.ids.length+' 問できた'),button('次のセット',start),button('設定に戻る',render));}else renderSession()}
host.append(button('できた',()=>grade(true)),button('もう一度練習',()=>grade(false)),button('中断して保存',()=>{persist();render()}))}
genres.study='英語学習';
render();
})();

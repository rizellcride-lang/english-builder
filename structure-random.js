'use strict';
(() => {
const host=document.getElementById('random-practice');
const bank=[...data.map(x=>({id:'base-'+x.id,pattern:x.id,en:x.parts.join(' ')+'.',jp:x.jp})),...STRUCTURE_EXTRA].map(q=>({...q,meta:data.find(x=>x.id===q.pattern)}));
const key='english-builder-random-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
let records=saved.records||{},session=saved.session||null;
let settings=saved.settings||{count:'10',scope:'all',priority:'all',pool:'all',mode:'mixed'};
const make=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
function button(t,fn){const b=make('button',t);b.type='button';b.onclick=fn;return b}
function persist(){try{localStorage.setItem(key,JSON.stringify({records,session,settings}));return true}catch{return false}}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function eligible(){return bank.filter(q=>(settings.scope==='all'||q.meta.g===settings.scope||q.pattern===settings.scope)&&(settings.priority==='all'||q.meta.star>=+settings.priority))}
function pick(pool,n){const chosen=[];const take=(items,k)=>{let added=0;for(const q of shuffle(items)){if(added>=k)break;if(chosen.some(x=>x.en===q.en))continue;chosen.push(q);added++}};
take(pool.filter(q=>!records[q.id]),Math.ceil(n*.5));take(pool.filter(q=>records[q.id]?.last==='retry'),Math.floor(n*.3));take(pool.filter(q=>records[q.id]?.last==='ok'),Math.min(n-chosen.length,Math.ceil(n*.2)));take(pool.filter(q=>!chosen.includes(q)),n-chosen.length);return shuffle(chosen).slice(0,n)}
function start(){let pool=eligible();if(settings.pool!=='all'){const unseen=shuffle(pool.filter(q=>!records[q.id]));const seen=shuffle(pool.filter(q=>records[q.id]));const max=+settings.pool;const reserve=Math.min(seen.length,Math.floor(max*.4));pool=[...unseen.slice(0,max-reserve),...seen.slice(0,reserve)];if(pool.length<max){const all=eligible().filter(q=>!pool.includes(q));pool.push(...shuffle(all).slice(0,max-pool.length))}}
const qs=pick(pool,Math.min(+settings.count,new Set(pool.map(q=>q.en)).size));if(!qs.length)return;session={ids:qs.map(q=>q.id),modes:qs.map(()=>settings.mode==='mixed'?shuffle(['type','oral','order'])[0]:settings.mode),index:0,results:[],revealed:false,typed:'',order:[]};persist();renderSession()}
function select(label,k,opts){const l=make('label',label),s=make('select');for(const [v,t] of opts){const o=make('option',t);o.value=v;s.append(o)}s.value=settings[k];s.onchange=()=>{settings[k]=s.value;persist();render()};l.append(s);return l}
function home(){host.append(make('h2','ランダム学習'),make('p','問題バンク '+new Set(bank.map(q=>q.en)).size+'種類（分類別 '+bank.length+'件） ／ 出題経験 '+bank.filter(q=>records[q.id]).length+'問'));
host.append(select('1回の問題数','count',[['5','5問'],['10','10問']]),select('出題範囲','scope',[['all','全パターン'],...Object.entries(groups).filter(([k])=>k!=='all'),...data.map(x=>[x.id,x.id+' '+x.title])]),select('重要度','priority',[['all','すべて'],['4','★4以上'],['5','★5のみ']]),select('候補の上限','pool',[['all','全候補'],['50','最大50問'],['100','最大100問']]),select('練習形式','mode',[['mixed','混合'],['type','英作文'],['oral','口頭英作文'],['order','単語並べ替え']]));
const n=new Set(eligible().map(q=>q.en)).size;host.append(make('p','現在の候補：'+n+'問（設定より少ない場合は実際の候補数まで）'));const b=button('学習開始',()=>{if(session&&session.index<session.ids.length&&!confirm('前回の途中の練習を終了して新しく始めますか？'))return;start()});b.disabled=!n;host.append(b);
if(session&&session.index<session.ids.length)host.append(button('前回の練習を再開',renderSession));
host.append(make('p','未出題・要復習・正解済みを混ぜます。英作文は別の自然な答えもあり得るため、自己評価で記録します。'))}
function render(){host.replaceChildren();home()}
function renderSession(){host.replaceChildren();const q=bank.find(x=>x.id===session.ids[session.index]);if(!q){session=null;persist();render();return}
const mode=session.modes[session.index];host.append(make('h2','第'+(session.index+1)+'問 / '+session.ids.length),make('p',q.jp),make('p','形式：'+({type:'英作文',oral:'口頭英作文',order:'並べ替え'}[mode])));
if(mode==='type'){const input=make('input');input.type='text';input.setAttribute('aria-label','英文');input.value=session.typed||'';input.oninput=()=>{session.typed=input.value;persist()};input.disabled=session.revealed;host.append(input)}
if(mode==='oral')host.append(make('p','声に出して答えてから見本を表示してください。音声自動採点はありません。'));
if(mode==='order'){const words=q.en.replace(/[.!?]$/,'').split(' ');if(!session.pool){session.pool=shuffle(words.map((_,i)=>i));persist()}const target=make('p',(session.order||[]).map(i=>words[i]).join(' ')||'ここに単語を並べる');host.append(target);const row=make('div');row.className='row';for(const i of session.pool){const b=button(words[i],()=>{session.order.push(i);persist();renderSession()});b.disabled=session.revealed||session.order.includes(i);row.append(b)}host.append(row);const undo=button('一つ戻す',()=>{session.order.pop();persist();renderSession()});undo.disabled=session.revealed;host.append(undo)}
if(!session.revealed){host.append(button('答えを見る',()=>{session.revealed=true;persist();renderSession()}),button('中断して保存',()=>{persist();render()}));return}
const answer=make('p',q.en);answer.style.fontWeight='bold';host.append(answer,make('p',q.meta.id+' '+q.meta.title+'：'+q.meta.why),button('英語を聞く',()=>say(q.en)),button('日本語を聞く',()=>say(q.jp,'ja-JP')));
if(mode!=='oral'){const actual=mode==='type'?session.typed:session.order.map(i=>q.en.replace(/[.!?]$/,'').split(' ')[i]).join(' ');const norm=t=>String(t||'').toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();host.append(make('p',norm(actual)===norm(q.en)?'見本と一致しました。':'見本と比較してください。別の自然な答えもあり得ます。'))}
function grade(ok){const rec=records[q.id]||{attempts:0,correct:0};rec.attempts++;if(ok)rec.correct++;rec.last=ok?'ok':'retry';records[q.id]=rec;session.results.push(ok);session.index++;session.typed='';session.order=[];session.pool=null;session.revealed=false;persist();if(session.index>=session.ids.length){host.replaceChildren();host.append(make('h2','今回の学習結果'),make('p',session.results.filter(Boolean).length+' / '+session.ids.length+' 問できた'),button('次のセット',start),button('設定に戻る',render));}else renderSession()}
host.append(button('できた',()=>grade(true)),button('もう一度練習',()=>grade(false)),button('中断して保存',()=>{persist();render()}))}
render();
})();
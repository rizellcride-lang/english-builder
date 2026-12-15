'use strict';
const $=id=>document.getElementById(id), app=$('app');
const roles={S:'誰が・何が (S)',V:'どうする・動詞 (V)',O:'対象・内容 (O)',C:'状態・説明 (C)',M:'追加情報 (M)',clause:'主語と動詞を含む節',link:'節をつなぐ語句'};
const all=lessons.flatMap((l,li)=>l.examples.map((e,ei)=>({...e,id:`${li}-${ei}`,li,ei})));
const courseStore=openStudyStore('english-builder-v1',app);
const state=courseStore.value;
state.drafts=state.drafts||{};
state.records=state.records||{};let page='home',li=0,ei=0,mode='build',pool=[],selected=[],current=null,review=[],ri=0;
const save=()=>courseStore.save();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sentence=e=>e.parts.map(p=>p[0]).join(' ')+(e.jp.endsWith('？')?'?':'.');
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\bthat's\b/g,'that is').replace(/\bi am\b/g,"i'm").replace(/\byou are\b/g,"you're").replace(/[.!?。？！]/g,'').replace(/\s+/g,' ').trim();
const chunks=parts=>`<div class="chunks">${parts.map(p=>`<div class="chunk ${p[1]}"><small>${roles[p[1]]}</small><b>${esc(p[0])}</b><small>${esc(p[2])}</small></div>`).join('')}</div>`;
const button=(text,fn,cl='')=>`<button class="${cl}" onclick="${fn}">${text}</button>`;
function speak(s){if(!('speechSynthesis'in window)){alert('この端末では読み上げが利用できません。');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.82;speechSynthesis.speak(u)}
function sayCurrent(){if(current)speak(sentence(current))}
function renderNav(){ $('nav').innerHTML=[['home','ホーム'],['cores','基本動詞'],['patterns','30の型'],['free','入れ替え'],['review','復習']].map(([k,t])=>button(t,`go('${k}')`,page===k?'active':'')).join('')}
function go(p){page=p;renderNav();if(p==='home')home();if(p==='cores')showCores();if(p==='patterns')showPatterns();if(p==='free')free();if(p==='review')startReview();window.scrollTo(0,0)}
function home(){let done=all.filter(e=>state.records[e.id]?.last===true).length;app.innerHTML=`<section><h2>学習を始める</h2><p>英文の骨組み → 部品の中身 → 自分で組み立てる。</p><progress max="${all.length}" value="${done}"></progress><p class="muted">直近正解 ${done} / ${all.length} 文</p>${state.last?button('前回のレッスンから再開',`openLesson(${state.last[0]},${state.last[1]})`,'primary'):''}</section><div class="lessonlist">${lessons.map((l,i)=>`<button class="lesson" onclick="openLesson(${i},0)"><strong>${esc(l.title)}</strong><small>${esc(l.desc)}</small></button>`).join('')}</div>`}
function openLesson(l,e=0){li=l;ei=e;page='lesson';mode='learn';state.last=[li,ei];save();renderNav();showLesson();window.scrollTo(0,0)}
function showLesson(){current=all.find(e=>e.li===li&&e.ei===ei);const l=lessons[li];app.innerHTML=`<section><p class="muted">レッスン ${li+1} / ${lessons.length} ・例文 ${ei+1} / ${l.examples.length}</p><h2>${esc(l.title)}</h2><p>${esc(l.desc)}</p><h3>${esc(current.jp)}</h3>${chunks(current.parts)}${current.inner.length?`<div class="nested"><b>部品の中にある小さな文</b>${chunks(current.inner)}</div>`:''}<p><b>${esc(sentence(current))}</b></p><div class="actions">${button('🔊 読み上げ','sayCurrent()')}${button('組み立て練習',"startPractice('build')",'primary')}${button('瞬間英作文',"startPractice('type')")}${button('口頭で答える',"startPractice('oral')")}</div></section><div class="actions">${button('前の例文','step(-1)')}${button('次の例文','step(1)','primary')}${button('ホーム',"go('home')")}</div>`}
function step(d){let n=all.findIndex(e=>e.li===li&&e.ei===ei)+d;if(n<0||n>=all.length){go('home');return}openLesson(all[n].li,all[n].ei)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startPractice(m){mode=m;selected=[];pool=shuffle(current.parts.map((p,i)=>({text:p[0],id:i})));renderPractice()}
function renderPractice(){app.innerHTML=`<section><p class="muted">${page==='review'?'復習 '+(ri+1)+' / '+review.length:'練習'} · ${mode==='build'?'並べ替え':mode==='type'?'入力':'口頭で英作文'}</p><h2>${esc(current.jp)}</h2>${mode==='build'?`<div class="target" id="target"></div><div id="pool" class="actions"></div>`:mode==='type'?'<label for="typed">英文を入力</label><input id="typed" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type in English">':'<p>英文を声に出してから、答えを表示してください。自動音声採点はありません。</p>'}<div class="actions">${button(mode==='oral'?'答えを見る':'答え合わせ','grade()','primary')}${button('ヒント','hint()')}${button('やり直し','retryPractice()')}</div><div id="hint"></div><div id="result" aria-live="polite"></div></section>${button('戻る',page==='review'?"go('home')":'showLesson()')}`;if(mode==='build')drawParts();if(mode==='type'){
  const field=$('typed'), id=current.id;
  field.value=state.drafts[id]||'';
  field.oninput=()=>{state.drafts[id]=field.value;save()};
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)grade()};
}}
function retryPractice(){
  if(mode==='type'){delete state.drafts[current.id];save()}
  startPractice(mode);
}
function drawParts(){ $('target').innerHTML=selected.length?selected.map((n,i)=>button(esc(pool[n].text),`removePart(${i})`)).join(' '):'<span class="muted">ここに英文を作る</span>';$('pool').innerHTML=pool.map((p,i)=>`<button onclick="addPart(${i})" ${selected.includes(i)?'disabled':''}>${esc(p.text)}</button>`).join('')}
function addPart(i){if(!selected.includes(i)){selected.push(i);drawParts()}}function removePart(i){selected.splice(i,1);drawParts()}
function hint(){ $('hint').innerHTML='<p class="muted">部品の順番：'+current.parts.map(p=>roles[p[1]]).join(' → ')+'</p>'}
function record(ok){if(mode==='type'){delete state.drafts[current.id];$('typed').disabled=true}let r=state.records[current.id]||{tries:0,wrong:0};r.tries++;if(!ok)r.wrong++;r.last=ok;r.time=Date.now();state.records[current.id]=r;save()}
function grade(){if($('result').dataset.graded)return;if(mode==='oral'){$('result').innerHTML=`${chunks(current.parts)}<p>${esc(sentence(current))}</p>${button('言えた','oralResult(true)','primary')}${button('難しかった','oralResult(false)')}${button('🔊','sayCurrent()')}`;return}let a=mode==='build'?selected.map(n=>pool[n].text).join(' '):$('typed').value;if(!a.trim())return;let ok=norm(a)===norm(sentence(current));record(ok);finish(ok)}
function oralResult(ok){if($('result').dataset.graded)return;record(ok);finish(ok)}
function finish(ok){$('result').dataset.graded='1';$('result').innerHTML=`<h3 class="${ok?'good':'bad'}">${ok?'正解！':'見本と比較しましょう'}</h3>${chunks(current.parts)}${current.inner.length?`<div class="nested">${chunks(current.inner)}</div>`:''}<p>${esc(sentence(current))}</p><p class="muted">入力は登録した見本と比較します。別の自然な表現もあり得ます。</p><div class="actions">${button('🔊 読み上げ','sayCurrent()')}${button('もう一度','startPractice(mode)')}${button('次へ','nextPractice()','primary')}</div>`}
function nextPractice(){if(page==='review'){ri++;if(ri>=review.length){app.innerHTML='<section><h2>復習完了</h2>'+button('ホーム',"go('home')",'primary')+'</section>';return}current=review[ri];startPractice('build')}else step(1)}
function startReview(){review=all.filter(e=>state.records[e.id]&&(!state.records[e.id].last||Date.now()-state.records[e.id].time>86400000)).sort((a,b)=>(state.records[b.id].wrong||0)-(state.records[a.id].wrong||0));ri=0;if(!review.length){app.innerHTML='<section><h2>復習</h2><p>現在、復習対象はありません。練習で間違えた文と、最後の練習から1日経った文が表示されます。</p>'+button('学習へ',"go('home')",'primary')+'</section>';return}current=review[0];startPractice('build')}
function showCores(){app.innerHTML='<h2>基本動詞8個</h2>'+cores.map((c,i)=>`<section><h3>${esc(c[0])} — ${esc(c[1])}</h3><p>${esc(c[2])}</p><p class="muted">${esc(c[3])}</p>${button('🔊 読み上げ',`speak(cores[${i}][2])`)}</section>`).join('')}
function showPatterns(){app.innerHTML='<h2>基本パターン30種類</h2><p class="muted">会話用の型です。厳密な文型の区切りとは異なることがあります。</p>'+patterns.map((p,i)=>`<section><h3>${i+1}. ${esc(p[0])} ～</h3><p>${esc(p[1])}</p><p><b>${esc(p[0]+' / '+p[2])}</b></p>${button('🔊 読み上げ',`speak(patterns[${i}][0]+' '+patterns[${i}][2])`)}</section>`).join('')}
const freeVerbs=[['know','知っています'],["don't know",'分かりません'],['understand','理解しています'],['want to know','知りたいです'],['need to know','知る必要があります']];const freeContents=[['what happened','何が起きたのか'],['what you mean','あなたの言いたいこと'],['where to park the truck','トラックをどこに停めるべきか'],['when to unload','いつ荷降ろしすべきか'],['why it happened','なぜ起きたのか'],['how it works','どう動くのか'],['who did it','誰がやったのか']];
function free(){app.innerHTML=`<section><h2>自由に部品を入れ替える</h2><p>会話の部品を入れ替えます。ここでは want to know なども動詞を中心とする一つの表現として示します。</p><label>主語<select id="fs" onchange="updateFree()"><option>I</option><option>You</option><option>We</option></select></label><label>動詞<select id="fv" onchange="updateFree()">${freeVerbs.map((x,i)=>`<option value="${i}">${esc(x[0])} — ${esc(x[1])}</option>`).join('')}</select></label><label>内容<select id="fc" onchange="updateFree()">${freeContents.map((x,i)=>`<option value="${i}">${esc(x[0])} — ${esc(x[1])}</option>`).join('')}</select></label><div id="freeout"></div>${button('🔊 読み上げ','speak(freeSentence())')}</section>`;updateFree()}
function freeSentence(){return $('fs').value+' '+freeVerbs[$('fv').value][0]+' '+freeContents[$('fc').value][0]+'.'}function updateFree(){let s=$('fs').value,v=freeVerbs[$('fv').value],c=freeContents[$('fc').value],j={I:'私は',You:'あなたは',We:'私たちは'}[s];$('freeout').innerHTML=chunks([[s,'S',j],[v[0],'V',v[1]],[c[0],'O',c[1]]])+`<p>${j}${esc(c[1])}${c[0]==='what you mean'?(v[0]==="don't know"?'が':'を'):'、'}${esc(v[1])}。</p>`}
go('home');
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('オフライン用の登録に失敗しました。',error));
}

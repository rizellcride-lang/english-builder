'use strict';
(()=>{
const host=document.getElementById('audio-practice');let timer=null,run=0;
const e=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
const button=(text,fn)=>{const n=e('button',text);n.type='button';n.onclick=fn;return n};
host.append(e('h2','音声学習'),e('p','日本語を聞いて考えた後、英文を2回聞きます。'));
const select=e('select');for(const [v,t] of [['all','全パターン'],...Object.entries(groups).filter(([k])=>k!=='all')]){const o=e('option',t);o.value=v;select.append(o)}
const pause=e('select');for(const seconds of [3,5,8]){const o=e('option',seconds+'秒考える');o.value=seconds;pause.append(o)}
const status=e('p','停止中');status.setAttribute('aria-live','polite');host.append(select,pause,status);
function stop(){
  run++;
  clearTimeout(timer);
  timer=null;
  window.speechSynthesis?.cancel();
  status.textContent='停止中';
}
function start(){
  stop();
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance!=='function'){
    status.textContent='この端末は読み上げに対応していません。';
    return;
  }
  const token=run;
  const pool=STRUCTURE_BANK.filter(q=>select.value==='all'||q.meta?.g===select.value);
  const queue=[], seen=new Set();
  while(pool.length && queue.length<10){
    const i=Math.floor(Math.random()*pool.length);
    const q=pool[i];
    pool[i]=pool[pool.length-1];
    pool.pop();
    if(!seen.has(q.en))queue.push(q);
    seen.add(q.en);
  }
  let index=0;
  function failed(){
    if(token!==run)return;
    stop();
    status.textContent='読み上げを続けられませんでした。';
  }
  function speak(text,lang,done){
    if(token!==run)return;
    try{
      const u=new SpeechSynthesisUtterance(text);
      u.lang=lang;
      u.rate=.85;
      u.onend=()=>{if(token===run)done()};
      u.onerror=failed;
      speechSynthesis.speak(u);
    }catch{failed()}
  }
  function next(){
    if(token!==run)return;
    if(index>=queue.length){run++;status.textContent='終了';return}
    const q=queue[index++];
    status.textContent=index+' / '+queue.length+'　'+q.jp;
    speak(q.jp,'ja-JP',()=>{
      timer=setTimeout(()=>speak(q.en,'en-US',()=>{
        timer=setTimeout(()=>speak(q.en,'en-US',next),900);
      }),+pause.value*1000);
    });
  }
  next();
}
host.append(button('10問を再生',start),button('停止',stop));window.addEventListener('pagehide',stop);document.addEventListener('structure-stop-audio',stop);
})();

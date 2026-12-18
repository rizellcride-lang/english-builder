'use strict';

(() => {
  const workspace = document.querySelector('#pilot-workspace');
  const courses = document.querySelector('#pilot-courses');
  const store = openStudyStore('english-builder-curriculum-pilot-v1', workspace);
  const roleNames = {S:'主語', V:'動詞', O:'目的語', O1:'受け手', O2:'渡すもの', C:'補語', M:'追加情報'};
  const normalize = value => value.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]$/, '');
  const spanText = (sentence, part) => part.spans.map(([start,end]) => sentence.en.slice(start,end)).join(' ');
  const label = role => role + ' ' + roleNames[role];
  let lessons, catalog, lesson, steps;
  let state = {...store.value, records:{...store.value.records}};

  function element(tag, text, css = '') {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    return node;
  }
  function button(text, onClick, css) {
    const node = element('button', text, css);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }
  function save() {
    store.save(state);
  }

  function buildSteps(current) {
    const byRole = role => current.expansions.find(item => item.focus === role).sentence;
    const fillRole = {SV:'V', SVC:'C', SVO:'O', SVOO:'O2', SVOC:'C'}[current.sentencePattern];
    return [
      {id:'base', title:'文の骨格を読む', kind:'read', model:current.base},
      ...current.expansions.map(variant => ({
        id:'spot-' + variant.focus, title:roleNames[variant.focus] + 'だけを広げる',
        kind:'spot', model:variant.sentence, ...variant
      })),
      {id:'expand', title:'短い文を広げる', kind:'write', model:byRole('V'), given:current.base,
        instruction:'意味に合わせて動詞を変え、英文全体を書きましょう。'},
      {id:'shorten', title:'広げた文を短く戻す', kind:'write', model:current.base, stage:'STEP-03', given:byRole('V'),
        instruction:'動詞を元の形に戻し、文の骨格を書きましょう。'},
      {id:'substitute', title:'同じ骨格で語彙を入れ替える', kind:'write', model:current.replacement, given:current.base,
        instruction:'文型を保ちながら、日本語に合う語を選びましょう。'},
      {id:'fill', title:'空欄を埋める', kind:'write', model:byRole(fillRole), role:fillRole, frame:true,
        instruction:'空欄に入るパーツだけを書きましょう。'},
      {id:'part', title:'追加情報を英語にする', kind:'write', model:byRole('M'), given:current.base, role:'M',
        instruction:'元の英文に足す追加情報だけを英語で書きましょう。'},
      {id:'combine', title:'パーツを並べて組み合わせる', kind:'order', model:current.combination},
      {id:'final', title:'総合英作文', kind:'write', model:current.combination, stage:'STEP-08',
        instruction:'日本語を見て英文を作りましょう。'}
    ];
  }
  const record = () => state.records[lesson.id];
  const currentStep = () => steps.find(step => step.id === record().stepId) ?? steps[0];
  const response = step => record().answers[step.id] ?? {};

  function saveAnswer(step, answer) {
    record().answers[step.id] = answer;
    save();
  }
  function navigate(step) {
    record().stepId = step.id;
    save();
    render(true);
  }
  function selectLesson(next, focus = true) {
    lesson = next;
    steps = buildSteps(lesson);
    state.activeLesson = lesson.id;
    const prior = state.records[lesson.id];
    state.records[lesson.id] = {
      ...prior,
      stepId: prior?.stepId ?? steps[0].id,
      answers: {...prior?.answers}
    };
    if (focus) save();
    renderCourses();
    render(focus);
  }
  function renderCourses() {
    courses.replaceChildren(...lessons.map(item => {
      const option = button('', () => selectLesson(item), 'course');
      option.append(element('strong', item.sentencePattern), element('span', item.label));
      if (item.id === lesson.id) option.setAttribute('aria-current', 'true');
      return option;
    }));
  }

  function sentenceCard(sentence, title, focus, agreement = []) {
    const card = element('article', '', 'sentence');
    card.append(element('h3', title));
    const phrase = element('p', '', 'parts');
    phrase.lang = 'en';
    for (const part of sentence.grammarParts) {
      const box = element('span', '', 'part role-' + part.role);
      box.dataset.role = part.role;
      box.append(element('b', part.role), element('span', spanText(sentence, part)));
      if (focus === part.role) box.classList.add('focus');
      if (agreement.includes(part.role)) box.classList.add('agreement');
      phrase.append(box);
    }
    card.append(phrase, element('p', sentence.jp, 'translation'));
    const details = element('details');
    details.append(element('summary', '意味のまとまり（チャンク訳）'));
    const list = element('ul', '', 'meaning-list');
    for (const chunk of sentence.meaningChunks) {
      const line = element('li');
      const english = element('span', spanText(sentence, chunk));
      english.lang = 'en';
      line.append(english, ' ／ ' + chunk.chunkJp);
      list.append(line);
    }
    details.append(list);
    card.append(details);
    return card;
  }
  function answerActions(step, matched, show) {
    const actions = element('div', '', 'actions');
    let enabled = false;
    const submit = button('答え合わせ', () => {
      if (!enabled) return;
      saveAnswer(step, {...response(step), checked:true, matched:matched()});
      render(true, '.feedback');
    }, 'primary');
    actions.append(submit, button('見本を表示', () => {
      saveAnswer(step, {...response(step), checked:true});
      render(true, '.feedback');
    }));
    const update = value => {
      enabled = !!value;
      submit.disabled = !enabled;
    };
    show(update);
    workspace.append(actions);
  }
  function feedback(step, answer, includeModel = true) {
    const message = answer.matched === true ? '見本と一致しました。' :
      answer.matched === false ? (step.kind === 'write' ? '見本と異なります。語順や語形を確認しましょう。' : '見本と異なります。説明と見比べましょう。') :
        '見本を確認しましょう。';
    const box = element('div', message, 'feedback' + (answer.matched === false ? ' differs' : ''));
    box.tabIndex = -1;
    box.setAttribute('role', 'status');
    if (step.model.note) box.append(element('p', step.model.note, 'note'));
    workspace.append(box);
    if (includeModel) workspace.append(sentenceCard(step.model, '見本', step.role));
  }
  function showComparison(step, answer) {
    workspace.append(element('p', '短い文と広げた文を読み、情報を足したパーツを選びましょう。'));
    const pair = element('div', '', 'comparison');
    pair.append(sentenceCard(lesson.base, '元の文', answer.checked ? step.focus : null, answer.checked ? step.agreement : []),
      sentenceCard(step.model, '広げた文', answer.checked ? step.focus : null, answer.checked ? step.agreement : []));
    workspace.append(pair);
    if (answer.checked) {
      workspace.append(element('p', '実線は広げたパーツ。' +
        (step.agreement.length ? '破線は主語との一致のために変わった動詞です。' : 'ほかのパーツは同じ形です。'), 'mark-guide'));
      feedback(step, answer, false);
      return;
    }
    const choices = element('fieldset');
    choices.append(element('legend', '情報を足したパーツ'));
    const options = element('div', '', 'choices');
    for (const {role} of step.model.grammarParts) {
      const option = element('label', '', 'choice');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'changed-part';
      radio.value = role;
      radio.checked = answer.role === role;
      option.append(radio, label(role));
      options.append(option);
    }
    choices.append(options);
    workspace.append(choices);
    answerActions(step, () => response(step).role === step.focus, setEnabled => {
      setEnabled(answer.role);
      choices.addEventListener('change', event => {
        saveAnswer(step, {role:event.target.value});
        setEnabled(true);
      });
    });
  }
  function showWriting(step, answer) {
    workspace.append(element('p', step.instruction), element('p', step.model.jp, 'prompt'));
    if (step.given) workspace.append(sentenceCard(step.given, '元の文'));
    if (step.frame) {
      const parts = step.model.grammarParts.map(part => part.role === step.role ? '［' + label(step.role) + '］' : spanText(step.model, part));
      workspace.append(element('p', parts.join(' '), 'frame'));
    }
    const inputLabel = element('label', step.role ? label(step.role) + 'の英語' : '英文', 'answer-label');
    inputLabel.htmlFor = 'pilot-answer';
    const input = element('textarea');
    input.id = 'pilot-answer';
    input.lang = 'en';
    input.spellcheck = false;
    input.value = answer.text ?? '';
    input.readOnly = !!answer.checked;
    workspace.append(inputLabel, input);
    if (answer.checked) {
      feedback(step, answer);
      return;
    }
    const model = step.role ? spanText(step.model, step.model.grammarParts.find(part => part.role === step.role)) : step.model.en;
    answerActions(step, () => normalize(input.value) === normalize(model), setEnabled => {
      setEnabled(input.value.trim());
      input.addEventListener('input', () => {
        saveAnswer(step, {text:input.value});
        setEnabled(input.value.trim());
      });
    });
  }
  function showOrder(step, answer) {
    workspace.append(element('p', '日本語に合うように、英文のまとまりを順番に選びましょう。'),
      element('p', step.model.jp, 'prompt'));
    // A fixed, solvable word order. Each tile represents one authored part.
    const parts = step.model.grammarParts;
    const available = new Set(parts.map(part => part.role));
    const selected = Array.isArray(answer.order) ? [...new Set(answer.order)].filter(role => available.has(role)) : [];
    const pool = element('div', '', 'choices');
    const sequence = element('div', '', 'choices sequence');
    pool.setAttribute('aria-label', '選べるパーツ');
    pool.setAttribute('role', 'group');
    sequence.setAttribute('aria-label', '並べたパーツ');
    sequence.setAttribute('role', 'group');
    const addTile = (part, isSelected) => {
      const tile = button(spanText(step.model, part), () => {
        const next = isSelected ? selected.filter(role => role !== part.role) : [...selected, part.role];
        saveAnswer(step, {order:next});
        render();
        (workspace.querySelector('[aria-label="選べるパーツ"] button') ??
          workspace.querySelector('.actions .primary')).focus();
      });
      tile.lang = 'en';
      tile.disabled = !!answer.checked;
      return tile;
    };
    pool.append(...[...parts].reverse().filter(part => !selected.includes(part.role)).map(part => addTile(part, false)));
    sequence.append(...selected.map(role => addTile(parts.find(part => part.role === role), true)));
    if (!selected.length) sequence.append(element('p', '選んだパーツがここに入ります。'));
    workspace.append(pool, sequence);
    if (answer.checked) {
      feedback(step, answer);
      return;
    }
    answerActions(step, () => parts.every((part, index) => selected[index] === part.role),
      setEnabled => setEnabled(selected.length === parts.length));
  }
  function render(focus = false, target = 'h2') {
    const step = currentStep();
    const index = steps.indexOf(step);
    const answer = response(step);
    const stage = step.stage ?? step.model.learningStages[0];
    const comparing = step.kind === 'spot' && !answer.checked;
    const heading = element('h2', comparing ? '広げたパーツを探す' : step.title);
    heading.tabIndex = -1;
    const overview = element('div', '', 'overview');
    const stageLabel = catalog.get(stage);
    overview.append(element('p', comparing ? 'パーツの比較' : stage.replace('STEP-', 'STEP ') + '  ' + stageLabel, 'stage'),
      element('p', lesson.sentencePattern + ' ｜ ' + (index + 1) + ' / ' + steps.length, 'progress-label'));
    const progress = element('progress');
    progress.max = steps.length;
    progress.value = record().complete ? steps.length : index + 1;
    progress.setAttribute('aria-label', '練習の進み具合');
    workspace.dataset.step = step.id;
    workspace.replaceChildren(overview, progress, heading);
    if (step.kind === 'read') {
      workspace.append(element('p', lesson.label + 'を表す文です。色と記号でパーツの役割を確認しましょう。'),
        sentenceCard(step.model, '最小の文'),
        element('p', step.model.grammarParts.map(part => label(part.role)).join(' ＋ '), 'note'));
    } else if (step.kind === 'spot') showComparison(step, answer);
    else if (step.kind === 'order') showOrder(step, answer);
    else showWriting(step, answer);
    const controls = element('div', '', 'actions navigation');
    if (index > 0) controls.append(button('前の練習', () => navigate(steps[index - 1])));
    if (answer.checked) controls.append(button('もう一度解く', () => {
      const {checked, matched, ...draft} = answer;
      record().complete = false;
      saveAnswer(step, draft);
      render(true);
    }));
    if (index + 1 < steps.length) {
      controls.append(button(step.kind === 'read' ? 'パーツの練習を始める' : '次の練習',
        () => navigate(steps[index + 1]), 'primary'));
      controls.lastChild.disabled = step.kind !== 'read' && !answer.checked;
    } else if (!record().complete) {
      controls.append(button('この文型の練習を完了', () => {
        record().complete = true;
        save();
        render(true, '.completion');
      }, 'primary'));
      controls.lastChild.disabled = !answer.checked;
    } else {
      const complete = element('p', lesson.sentencePattern + 'の練習を完了しました。左または上の一覧から別の文型を選べます。', 'completion');
      complete.tabIndex = -1;
      complete.setAttribute('role', 'status');
      workspace.append(complete);
      controls.append(button('最初から見直す', () => navigate(steps[0])));
    }
    workspace.append(controls);
    if (focus) {
      const node = workspace.querySelector(target) ?? heading;
      node.focus({preventScroll:true});
      if (node.getBoundingClientRect().top < 0 || node.getBoundingClientRect().bottom > innerHeight) {
        node.scrollIntoView({block:'nearest'});
      }
    }
  }

  async function load() {
    try {
      const res = await fetch('dist-data/curriculum.json');
      if (!res.ok) throw new Error('教材を取得できません');
      const data = await res.json();
      if (data.schemaVersion !== 1 || !Array.isArray(data.pilotLessons) || data.pilotLessons.length !== 5) {
        throw new Error('教材形式が一致しません');
      }
      lessons = data.pilotLessons;
      catalog = new Map(data.learningStages.map(stage => [stage.id, stage.label]));
      selectLesson(lessons.find(item => item.id === state.activeLesson) ?? lessons[0], false);
    } catch {
      workspace.replaceChildren(element('p', '教材を読み込めませんでした。接続を確認してから、もう一度お試しください。'),
        button('読み込み直す', load));
    }
  }
  load();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      const notice = element('p', 'オフライン用の準備に失敗しました。オンラインで練習できます。', 'bad');
      notice.setAttribute('role', 'status');
      workspace.before(notice);
    });
  }
})();

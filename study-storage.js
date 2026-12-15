'use strict';

// Keep warnings outside the practice area so that a redraw cannot erase them.
function openStudyStore(key, host) {
  const warning = document.createElement('p');
  warning.className = 'bad';
  warning.setAttribute('role', 'alert');
  function warn(message) {
    warning.textContent = message;
    host.before(warning);
    return false;
  }
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  let value = {}, last, blocked = false;
  try {
    last = localStorage.getItem(key);
    const data = last === null ? {} : JSON.parse(last);
    if (!object(data) || ('records' in data && !object(data.records))) throw Error();
    value = data;
  } catch {
    blocked = true;
    warn('学習記録を読み込めません。元の記録を保護するため、変更は保存できません。');
  }
  function save(next = value) {
    if (blocked) return false;
    try {
      if (localStorage.getItem(key) !== last) {
        return warn('他の画面で記録が更新されたため保存できません。入力を控えてから再読み込みしてください。');
      }
      const json = JSON.stringify(next);
      localStorage.setItem(key, json);
      last = json;
      warning.remove();
      return true;
    } catch {
      return warn('学習記録を保存できません。再読み込みや移動をすると今回の変更が失われます。');
    }
  }
  return {value, save};
}

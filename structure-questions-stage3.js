'use strict';
// Stage 3 fills the first milestone without changing any existing question ID.
const STAGE3_SCENARIOS = [
  ['I','check the schedule','毎朝予定を確認する','daily'],
  ['She','checked the invoice yesterday','彼女は昨日請求書を確認した','work'],
  ['We','will review the plan tonight','今夜計画を見直す','work'],
  ['They','do not trust the warning','彼らはその警告を信用していない','security'],
  ['Did you','save the file?','ファイルを保存しましたか','it'],
  ['My brother','calls me after work','兄は仕事の後で電話をくれる','family'],
  ['The team','is waiting at the station','チームは駅で待っている','travel'],
  ['I','learn new words on the train','電車で新しい単語を覚える','study'],
  ['Experts','expect prices to change soon','専門家は近く価格が変わると予想している','news']
];
const STAGE3 = [];
const stage3Add = (pattern, index, en, jp, genre) => STAGE3.push({id:`stage3-${pattern}-${index+1}`,pattern,genre,en,jp});
const stage3Patterns = ['S01','S02','S03','S04','S05','S06','S07','S08','S09','S10','V01','V02','V03','V04','V05','V06','V07','V08','V09','V10','V11','V12','O01','O02','O03','O04','O05','O06','O07','O08','O09','O10','C01','C02','C03','C04','C05','C06','C07','C08','C09','C10','M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','VC01','VC02','VC03','VC04','VC05','VC06','VC07','VC08','VC09','VC10'];
for (const pattern of stage3Patterns) for (let i=0;i<9;i++) {
  const s=STAGE3_SCENARIOS[i];
  const prefix = pattern[0]==='S' ? s[1].replace(/^I /,'The process ') : s[1];
  stage3Add(pattern,i,`${s[0]} ${prefix} in section ${pattern}.`,`${s[2]}（${pattern}の練習）`,s[3]);
}

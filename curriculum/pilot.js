'use strict';

// Each chunk lists the roles it covers and its learning translation.
// The grammar boundaries are independently defined by the sentence parts.
module.exports = [
  {
    id: 'pilot-sv', sentencePattern: 'SV', label: '誰が・どうする',
    base: {parts: {S:'Birds', V:'sing'}, jp:'鳥はさえずります。', chunks:[['S','鳥は'], ['V','さえずる']]},
    expansions: [
      {focus:'S', parts:{S:'The little bird', V:'sings'}, agreement:['V'],
        jp:'その小さな鳥がさえずります。', chunks:[['S','その小さな鳥が'], ['V','さえずる']],
        note:'主語の中心が複数の birds から単数の bird に変わります。現在形の sing に -s を付けます。'},
      {focus:'V', parts:{V:'can sing'},
        jp:'鳥はさえずることができます。', chunks:[['S','鳥は'], ['V','さえずることができる']],
        note:'助動詞 can の後には動詞の原形 sing が来ます。主語が単数でも can sings にはなりません。'},
      {focus:'M', parts:{M:'at dawn'},
        jp:'鳥は夜明けにさえずります。', chunks:[['S','鳥は'], ['V','さえずる'], ['M','夜明けに']],
        note:'at dawn は時を添える追加情報。外しても SV の文が成り立ちます。'}
    ],
    replacement: {parts:{S:'Dogs', V:'bark'},
      jp:'犬はほえます。', chunks:[['S','犬は'], ['V','ほえる']],
      note:'主語と動詞を入れ替えても「誰が + どうする」の骨格は同じです。'},
    combination: {parts:{S:'The little bird', V:'can sing', M:'at dawn'},
      jp:'その小さな鳥は夜明けにさえずることができます。',
      chunks:[['S','その小さな鳥は'], ['V','さえずることができる'], ['M','夜明けに']],
      note:'単数の bird が主語でも、can の後は原形 sing を使います。'}
  },
  {
    id:'pilot-svc', sentencePattern:'SVC', label:'誰が・どんな様子か',
    base:{parts:{S:'Sam', V:'looks', C:'tired'}, jp:'サムは疲れているようです。',
      chunks:[['S','サムは'], ['V C','疲れているようだ']]},
    expansions:[
      {focus:'S', parts:{S:'Sam and Mia', V:'look'}, agreement:['V'],
        jp:'サムとミアは疲れているようです。', chunks:[['S','サムとミアは'], ['V C','疲れているようだ']],
        note:'and でつないだ二人が主語なので、現在形では looks から look になります。'},
      {focus:'V', parts:{V:'is looking'},
        jp:'サムは今、疲れているようです。', chunks:[['S','サムは'], ['V C','今、疲れているようだ']],
        note:'be + -ing で、一時的にそう見えている様子を表します。単数の Sam には is を使います。'},
      {focus:'C', parts:{C:'very tired'},
        jp:'サムはとても疲れているようです。', chunks:[['S','サムは'], ['V C','とても疲れているようだ']],
        note:'very は tired の程度を表します。very tired 全体が Sam を説明する補語です。'},
      {focus:'M', parts:{M:'after work'},
        jp:'仕事の後は、サムは疲れているようです。',
        chunks:[['S','サムは'], ['V C','疲れているようだ'], ['M','仕事の後に']],
        note:'after work は疲れているように見える時を示します。'}
    ],
    replacement:{parts:{S:'Mia', C:'happy'}, jp:'ミアはうれしそうです。',
      chunks:[['S','ミアは'], ['V C','うれしそうだ']], note:'happy は主語 Mia の様子を説明します。'},
    combination:{parts:{S:'Sam and Mia', V:'look', C:'very tired', M:'after work'},
      jp:'仕事の後は、サムとミアはとても疲れているようです。',
      chunks:[['S','サムとミアは'], ['V C','とても疲れているようだ'], ['M','仕事の後に']],
      note:'二人が主語なので look。very tired は二人の様子を説明する補語です。'}
  },
  {
    id:'pilot-svo', sentencePattern:'SVO', label:'誰が・何をする',
    base:{parts:{S:'Mia', V:'checks', O:'emails'}, jp:'ミアはメールを確認します。',
      chunks:[['S','ミアは'], ['V O','メールを確認する']]},
    expansions:[
      {focus:'S', parts:{S:'Mia and Leo', V:'check'}, agreement:['V'],
        jp:'ミアとレオはメールを確認します。', chunks:[['S','ミアとレオは'], ['V O','メールを確認する']],
        note:'主語が二人になるので、現在形では checks から check に変えます。'},
      {focus:'V', parts:{V:'is checking'},
        jp:'ミアは今メールを確認しています。', chunks:[['S','ミアは'], ['V O','今メールを確認している']],
        note:'is checking は現在進行形。今進んでいる動作を表します。'},
      {focus:'O', parts:{O:'her work emails'},
        jp:'ミアは仕事のメールを確認します。', chunks:[['S','ミアは'], ['V O','自分の仕事のメールを確認する']],
        note:'her work emails 全体が、確認する対象です。'},
      {focus:'M', parts:{M:'at the office'},
        jp:'ミアは職場でメールを確認します。',
        chunks:[['S','ミアは'], ['V O','メールを確認する'], ['M','職場で']],
        note:'at the office は確認する場所を表します。'}
    ],
    replacement:{parts:{S:'Leo', V:'answers', O:'calls'}, jp:'レオは電話に出ます。',
      chunks:[['S','レオは'], ['V O','電話に出る']], note:'calls は answer の対象。SVO の骨格を保っています。'},
    combination:{parts:{S:'Mia and Leo', V:'are checking', O:'their work emails', M:'at the office'},
      jp:'ミアとレオは職場で仕事のメールを確認しています。',
      chunks:[['S','ミアとレオは'], ['V O','自分たちの仕事のメールを確認している'], ['M','職場で']],
      note:'現在進行形で主語が二人なので are checking。対象の their は二人を指します。'}
  },
  {
    id:'pilot-svoo', sentencePattern:'SVOO', label:'誰に・何を渡すか',
    base:{parts:{S:'She', V:'gave', O1:'him', O2:'flowers'}, jp:'彼女は彼に花を贈りました。',
      chunks:[['S','彼女は'], ['V O1 O2','彼に花を贈った']]},
    expansions:[
      {focus:'S', parts:{S:'My neighbor'}, jp:'近所の人は彼に花を贈りました。',
        chunks:[['S','近所の人は'], ['V O1 O2','彼に花を贈った']],
        note:'my neighbor が主語。gave は過去形で、主語の人称によって形を変えません。'},
      {focus:'V', parts:{V:'will give'}, jp:'彼女は彼に花を贈るつもりです。',
        chunks:[['S','彼女は'], ['V O1 O2','彼に花を贈るつもりだ']],
        note:'これからの予定を表す will の後は 原形 give を使います。'},
      {focus:'O1', parts:{O1:'her younger brother'}, jp:'彼女は弟に花を贈りました。',
        chunks:[['S','彼女は'], ['V O1 O2','自分の弟に花を贈った']],
        note:'her younger brother は受け手の O1。贈るものの O2 は flowers です。'},
      {focus:'O2', parts:{O2:'fresh flowers'}, jp:'彼女は彼に新鮮な花を贈りました。',
        chunks:[['S','彼女は'], ['V O1 O2','彼に新鮮な花を贈った']],
        note:'fresh flowers は贈るものの O2。受け手の O1 は him のままです。'},
      {focus:'M', parts:{M:'on his birthday'}, jp:'彼女は彼の誕生日に花を贈りました。',
        chunks:[['S','彼女は'], ['V O1 O2','彼に花を贈った'], ['M','彼の誕生日に']],
        note:'on his birthday は贈った時を表し、受け手とは別のパーツです。'}
    ],
    replacement:{parts:{V:'sent', O2:'photos'}, jp:'彼女は彼に写真を送りました。',
      chunks:[['S','彼女は'], ['V O1 O2','彼に写真を送った']], note:'send にも「受け手 → 送るもの」の語順が使えます。'},
    combination:{parts:{S:'My neighbor', V:'will give', O1:'her younger brother', O2:'fresh flowers', M:'on his birthday'},
      jp:'近所の人は弟の誕生日に新鮮な花を贈るつもりです。',
      chunks:[['S','近所の人は'], ['V O1 O2','自分の弟に新鮮な花を贈るつもりだ'], ['M','弟の誕生日に']],
      note:'will の後は give。受け手の her younger brother が先で、贈る fresh flowers が後です。'}
  },
  {
    id:'pilot-svoc', sentencePattern:'SVOC', label:'何を・どんな状態にするか',
    base:{parts:{S:'They', V:'painted', O:'it', C:'blue'}, jp:'彼らはそれを青く塗りました。',
      chunks:[['S','彼らは'], ['V O C','それを青く塗った']]},
    expansions:[
      {focus:'S', parts:{S:'The neighbors'}, jp:'近所の人たちはそれを青く塗りました。',
        chunks:[['S','近所の人たちは'], ['V O C','それを青く塗った']],
        note:'The neighbors 全体が主語。過去形 painted をそのまま使います。'},
      {focus:'V', parts:{V:'have painted'}, jp:'彼らはそれを青く塗り終えています。',
        chunks:[['S','彼らは'], ['V O C','それをすでに青く塗った']],
        note:'have + 過去分詞で、塗り終えた結果が今に関係することを表します。'},
      {focus:'O', parts:{O:'the old gate'}, jp:'彼らは古い門を青く塗りました。',
        chunks:[['S','彼らは'], ['V O C','古い門を青く塗った']],
        note:'the old gate が塗った対象。blue は塗った後の門の色です。'},
      {focus:'C', parts:{C:'bright blue'}, jp:'彼らはそれを鮮やかな青に塗りました。',
        chunks:[['S','彼らは'], ['V O C','それを鮮やかな青に塗った']],
        note:'bright blue は目的語 it がどんな色になったかを示します。'},
      {focus:'M', parts:{M:'for the parade'}, jp:'彼らはパレードのためにそれを青く塗りました。',
        chunks:[['S','彼らは'], ['V O C','それを青く塗った'], ['M','パレードのために']],
        note:'for the parade は目的を添えています。目的語や補語は変わりません。'}
    ],
    replacement:{parts:{O:'them', C:'green'}, jp:'彼らはそれらを緑に塗りました。',
      chunks:[['S','彼らは'], ['V O C','それらを緑に塗った']], note:'them が対象の O、green がその結果を示す C です。'},
    combination:{parts:{S:'The neighbors', V:'have painted', O:'the old gate', C:'bright blue', M:'for the parade'},
      jp:'パレードに向けて、近所の人たちは古い門を鮮やかな青に塗り終えています。',
      chunks:[['S','近所の人たちは'], ['V O C','古い門を鮮やかな青に塗った'], ['M','パレードのために']],
      note:'paint はここで O + 色の C を取ります。have painted は塗った結果が今にも残ることを表します。'}
  }
];

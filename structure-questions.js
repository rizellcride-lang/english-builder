'use strict';
const STRUCTURE_EXTRA = [
  {
    "id": "extra-001",
    "pattern": "VC01",
    "en": "I finished washing my truck.",
    "jp": "トラックを洗い終わった。"
  },
  {
    "id": "extra-002",
    "pattern": "VC01",
    "en": "She enjoys cooking for her family.",
    "jp": "彼女は家族のために料理するのが好きだ。"
  },
  {
    "id": "extra-003",
    "pattern": "VC01",
    "en": "I avoid driving at night.",
    "jp": "夜の運転は避けている。"
  },
  {
    "id": "extra-004",
    "pattern": "VC01",
    "en": "I don't mind waiting here.",
    "jp": "ここで待っても構わない。"
  },
  {
    "id": "extra-005",
    "pattern": "VC01",
    "en": "He keeps making the same mistake.",
    "jp": "彼は同じ間違いを繰り返す。"
  },
  {
    "id": "extra-006",
    "pattern": "VC01",
    "en": "I practice speaking English every day.",
    "jp": "毎日英語を話す練習をしている。"
  },
  {
    "id": "extra-007",
    "pattern": "VC01",
    "en": "I miss talking to you.",
    "jp": "あなたと話せなくて寂しい。"
  },
  {
    "id": "extra-008",
    "pattern": "VC01",
    "en": "We considered moving to Osaka.",
    "jp": "大阪への引っ越しを検討した。"
  },
  {
    "id": "extra-009",
    "pattern": "VC01",
    "en": "She suggested taking a break.",
    "jp": "彼女は休憩しようと提案した。"
  },
  {
    "id": "extra-010",
    "pattern": "VC01",
    "en": "I can't help laughing.",
    "jp": "どうしても笑ってしまう。"
  },
  {
    "id": "extra-011",
    "pattern": "VC01",
    "en": "He quit smoking last year.",
    "jp": "彼は去年タバコをやめた。"
  },
  {
    "id": "extra-012",
    "pattern": "VC01",
    "en": "I admitted making a mistake.",
    "jp": "自分が間違えたことを認めた。"
  },
  {
    "id": "extra-013",
    "pattern": "VC02",
    "en": "I need to check the delivery address.",
    "jp": "配送先の住所を確認する必要がある。"
  },
  {
    "id": "extra-014",
    "pattern": "VC02",
    "en": "We decided to leave early.",
    "jp": "早めに出発することに決めた。"
  },
  {
    "id": "extra-015",
    "pattern": "VC02",
    "en": "I hope to see you again.",
    "jp": "また会えるといいな。"
  },
  {
    "id": "extra-016",
    "pattern": "VC02",
    "en": "She plans to visit Japan next year.",
    "jp": "彼女は来年日本に来る予定だ。"
  },
  {
    "id": "extra-017",
    "pattern": "VC02",
    "en": "I forgot to charge my phone.",
    "jp": "スマホを充電するのを忘れた。"
  },
  {
    "id": "extra-018",
    "pattern": "VC02",
    "en": "He promised to call me.",
    "jp": "彼は電話すると約束した。"
  },
  {
    "id": "extra-019",
    "pattern": "VC02",
    "en": "I managed to fix the problem.",
    "jp": "何とか問題を解決できた。"
  },
  {
    "id": "extra-020",
    "pattern": "VC02",
    "en": "They agreed to help us.",
    "jp": "彼らは私たちを手伝うことに同意した。"
  },
  {
    "id": "extra-021",
    "pattern": "VC02",
    "en": "I refused to sign the document.",
    "jp": "その書類への署名を断った。"
  },
  {
    "id": "extra-022",
    "pattern": "VC02",
    "en": "I learned to drive a truck.",
    "jp": "トラックを運転できるようになった。"
  },
  {
    "id": "extra-023",
    "pattern": "VC02",
    "en": "I expect to arrive before noon.",
    "jp": "正午前には着く見込みだ。"
  },
  {
    "id": "extra-024",
    "pattern": "VC02",
    "en": "She offered to carry my bag.",
    "jp": "彼女は私の荷物を持とうかと言ってくれた。"
  },
  {
    "id": "extra-025",
    "pattern": "VC03",
    "en": "It started raining.",
    "jp": "雨が降り始めた。"
  },
  {
    "id": "extra-026",
    "pattern": "VC03",
    "en": "It began to snow.",
    "jp": "雪が降り始めた。"
  },
  {
    "id": "extra-027",
    "pattern": "VC03",
    "en": "I love listening to music.",
    "jp": "音楽を聞くのが大好きだ。"
  },
  {
    "id": "extra-028",
    "pattern": "VC03",
    "en": "I like to get up early.",
    "jp": "早起きするのが好きだ。"
  },
  {
    "id": "extra-029",
    "pattern": "VC03",
    "en": "She continued working after lunch.",
    "jp": "彼女は昼食後も仕事を続けた。"
  },
  {
    "id": "extra-030",
    "pattern": "VC03",
    "en": "He began learning Japanese.",
    "jp": "彼は日本語を学び始めた。"
  },
  {
    "id": "extra-031",
    "pattern": "VC04",
    "en": "I stopped to buy some coffee.",
    "jp": "コーヒーを買うために立ち止まった。"
  },
  {
    "id": "extra-032",
    "pattern": "VC04",
    "en": "I remember meeting him in Fukuoka.",
    "jp": "福岡で彼に会ったことを覚えている。"
  },
  {
    "id": "extra-033",
    "pattern": "VC04",
    "en": "Remember to lock the door.",
    "jp": "忘れずにドアに鍵をかけてね。"
  },
  {
    "id": "extra-034",
    "pattern": "VC04",
    "en": "Try restarting your computer.",
    "jp": "試しにパソコンを再起動してみて。"
  },
  {
    "id": "extra-035",
    "pattern": "VC04",
    "en": "I tried to open the door.",
    "jp": "ドアを開けようとした。"
  },
  {
    "id": "extra-036",
    "pattern": "VC04",
    "en": "I'll never forget seeing the ocean for the first time.",
    "jp": "初めて海を見たことは絶対に忘れない。"
  },
  {
    "id": "extra-037",
    "pattern": "VC05",
    "en": "Let me check.",
    "jp": "ちょっと確認させて。"
  },
  {
    "id": "extra-038",
    "pattern": "VC05",
    "en": "The news made me cry.",
    "jp": "その知らせを聞いて泣いてしまった。"
  },
  {
    "id": "extra-039",
    "pattern": "VC05",
    "en": "I had him check the brakes.",
    "jp": "彼にブレーキを点検してもらった。"
  },
  {
    "id": "extra-040",
    "pattern": "VC05",
    "en": "I saw her cross the street.",
    "jp": "彼女が道路を渡るのを見た。"
  },
  {
    "id": "extra-041",
    "pattern": "VC05",
    "en": "I heard him say my name.",
    "jp": "彼が私の名前を言うのを聞いた。"
  },
  {
    "id": "extra-042",
    "pattern": "VC05",
    "en": "Let me know when you arrive.",
    "jp": "着いたら知らせて。"
  },
  {
    "id": "extra-043",
    "pattern": "VC06",
    "en": "I asked him to wait outside.",
    "jp": "彼に外で待つよう頼んだ。"
  },
  {
    "id": "extra-044",
    "pattern": "VC06",
    "en": "She told me to call later.",
    "jp": "彼女は後で電話するよう私に言った。"
  },
  {
    "id": "extra-045",
    "pattern": "VC06",
    "en": "I want you to listen carefully.",
    "jp": "よく聞いてほしい。"
  },
  {
    "id": "extra-046",
    "pattern": "VC06",
    "en": "They allowed us to park here.",
    "jp": "彼らはここに駐車することを許可してくれた。"
  },
  {
    "id": "extra-047",
    "pattern": "VC06",
    "en": "I reminded him to bring his keys.",
    "jp": "彼に鍵を持ってくるよう念を押した。"
  },
  {
    "id": "extra-048",
    "pattern": "VC06",
    "en": "We encouraged her to apply for the job.",
    "jp": "私たちは彼女にその仕事に応募するよう勧めた。"
  },
  {
    "id": "extra-049",
    "pattern": "VC07",
    "en": "I saw a man walking his dog.",
    "jp": "男性が犬を散歩させているのを見た。"
  },
  {
    "id": "extra-050",
    "pattern": "VC07",
    "en": "I heard someone knocking on the door.",
    "jp": "誰かがドアをノックしている音が聞こえた。"
  },
  {
    "id": "extra-051",
    "pattern": "VC07",
    "en": "We watched the children playing in the park.",
    "jp": "子どもたちが公園で遊んでいるのを見ていた。"
  },
  {
    "id": "extra-052",
    "pattern": "VC07",
    "en": "I found him sleeping on the sofa.",
    "jp": "彼がソファで寝ているのを見つけた。"
  },
  {
    "id": "extra-053",
    "pattern": "VC07",
    "en": "Don't keep me waiting.",
    "jp": "待たせないで。"
  },
  {
    "id": "extra-054",
    "pattern": "VC08",
    "en": "I had my hair cut yesterday.",
    "jp": "昨日髪を切ってもらった。"
  },
  {
    "id": "extra-055",
    "pattern": "VC08",
    "en": "I got my phone repaired.",
    "jp": "スマホを修理してもらった。"
  },
  {
    "id": "extra-056",
    "pattern": "VC08",
    "en": "Please keep the door closed.",
    "jp": "ドアは閉めたままにしてください。"
  },
  {
    "id": "extra-057",
    "pattern": "VC08",
    "en": "I found the window broken.",
    "jp": "窓が割れているのを見つけた。"
  },
  {
    "id": "extra-058",
    "pattern": "VC08",
    "en": "We had the package delivered to our house.",
    "jp": "荷物を自宅に届けてもらった。"
  },
  {
    "id": "extra-059",
    "pattern": "VC09",
    "en": "I don't know where to park.",
    "jp": "どこに駐車すればいいか分からない。"
  },
  {
    "id": "extra-060",
    "pattern": "VC09",
    "en": "She learned how to use the software.",
    "jp": "彼女はそのソフトの使い方を覚えた。"
  },
  {
    "id": "extra-061",
    "pattern": "VC09",
    "en": "We haven't decided when to leave.",
    "jp": "いつ出発するかまだ決めていない。"
  },
  {
    "id": "extra-062",
    "pattern": "VC09",
    "en": "I can't decide which one to buy.",
    "jp": "どれを買うか決められない。"
  },
  {
    "id": "extra-063",
    "pattern": "VC09",
    "en": "He explained how to reset the password.",
    "jp": "彼はパスワードのリセット方法を説明した。"
  },
  {
    "id": "extra-064",
    "pattern": "VC09",
    "en": "Tell me what to bring.",
    "jp": "何を持っていけばいいか教えて。"
  },
  {
    "id": "extra-065",
    "pattern": "VC10",
    "en": "We talked about moving abroad.",
    "jp": "海外に引っ越すことについて話した。"
  },
  {
    "id": "extra-066",
    "pattern": "VC10",
    "en": "I'm looking forward to seeing you.",
    "jp": "会えるのを楽しみにしている。"
  },
  {
    "id": "extra-067",
    "pattern": "VC10",
    "en": "He gave up trying to fix it.",
    "jp": "彼はそれを直そうとするのを諦めた。"
  },
  {
    "id": "extra-068",
    "pattern": "VC10",
    "en": "Thank you for helping me.",
    "jp": "手伝ってくれてありがとう。"
  },
  {
    "id": "extra-069",
    "pattern": "VC10",
    "en": "She insisted on paying for dinner.",
    "jp": "彼女は夕食代を払うと言って譲らなかった。"
  },
  {
    "id": "extra-070",
    "pattern": "VC10",
    "en": "I succeeded in solving the problem.",
    "jp": "問題を解決することができた。"
  },
  {
    "id": "extra-071",
    "pattern": "S01",
    "en": "She works here.",
    "jp": "彼女はここで働いている。"
  },
  {
    "id": "extra-072",
    "pattern": "S02",
    "en": "My car needs repairs.",
    "jp": "私の車は修理が必要だ。"
  },
  {
    "id": "extra-073",
    "pattern": "S03",
    "en": "A large white truck stopped outside.",
    "jp": "大きな白いトラックが外に止まった。"
  },
  {
    "id": "extra-074",
    "pattern": "S04",
    "en": "The keys on the desk are mine.",
    "jp": "机の上の鍵は私のものだ。"
  },
  {
    "id": "extra-075",
    "pattern": "S05",
    "en": "My wife and I are going shopping.",
    "jp": "妻と買い物に行く予定だ。"
  },
  {
    "id": "extra-076",
    "pattern": "S06",
    "en": "The woman who helped me was very kind.",
    "jp": "手伝ってくれた女性はとても親切だった。"
  },
  {
    "id": "extra-077",
    "pattern": "S07",
    "en": "Driving at night makes me tired.",
    "jp": "夜の運転は疲れる。"
  },
  {
    "id": "extra-078",
    "pattern": "S08",
    "en": "To master a language takes time.",
    "jp": "言語を身につけるには時間がかかる。"
  },
  {
    "id": "extra-079",
    "pattern": "S09",
    "en": "What happened yesterday was unexpected.",
    "jp": "昨日起きたことは予想外だった。"
  },
  {
    "id": "extra-080",
    "pattern": "S10",
    "en": "That she remembered my name surprised me.",
    "jp": "彼女が私の名前を覚えていたことに驚いた。"
  },
  {
    "id": "extra-081",
    "pattern": "V01",
    "en": "I check my tires every morning.",
    "jp": "毎朝タイヤを確認する。"
  },
  {
    "id": "extra-082",
    "pattern": "V02",
    "en": "I delivered the cargo yesterday.",
    "jp": "昨日荷物を届けた。"
  },
  {
    "id": "extra-083",
    "pattern": "V03",
    "en": "I'm waiting for a reply.",
    "jp": "返事を待っている。"
  },
  {
    "id": "extra-084",
    "pattern": "V04",
    "en": "I've already eaten lunch.",
    "jp": "もう昼食は済ませた。"
  },
  {
    "id": "extra-085",
    "pattern": "V05",
    "en": "I'll call you later.",
    "jp": "後で電話するよ。"
  },
  {
    "id": "extra-086",
    "pattern": "V06",
    "en": "I can read this message.",
    "jp": "このメッセージは読める。"
  },
  {
    "id": "extra-087",
    "pattern": "V07",
    "en": "I have to get up early tomorrow.",
    "jp": "明日は早起きしなければならない。"
  },
  {
    "id": "extra-088",
    "pattern": "V08",
    "en": "You should take a break.",
    "jp": "休憩したほうがいいよ。"
  },
  {
    "id": "extra-089",
    "pattern": "V09",
    "en": "We're going to visit our parents this weekend.",
    "jp": "今週末は両親を訪ねる予定だ。"
  },
  {
    "id": "extra-090",
    "pattern": "V10",
    "en": "The package was delivered this morning.",
    "jp": "荷物は今朝届けられた。"
  },
  {
    "id": "extra-091",
    "pattern": "V11",
    "en": "Please turn off the engine.",
    "jp": "エンジンを切ってください。"
  },
  {
    "id": "extra-092",
    "pattern": "V12",
    "en": "I cook and clean on Sundays.",
    "jp": "日曜日は料理と掃除をする。"
  },
  {
    "id": "extra-093",
    "pattern": "O01",
    "en": "I trust you.",
    "jp": "あなたを信頼している。"
  },
  {
    "id": "extra-094",
    "pattern": "O02",
    "en": "I lost my wallet.",
    "jp": "財布をなくした。"
  },
  {
    "id": "extra-095",
    "pattern": "O03",
    "en": "She bought a comfortable chair.",
    "jp": "彼女は座り心地のいい椅子を買った。"
  },
  {
    "id": "extra-096",
    "pattern": "O04",
    "en": "I found the bag under the seat.",
    "jp": "座席の下にあったバッグを見つけた。"
  },
  {
    "id": "extra-097",
    "pattern": "O05",
    "en": "I need a pen and some paper.",
    "jp": "ペンと紙が必要だ。"
  },
  {
    "id": "extra-098",
    "pattern": "O06",
    "en": "I read the message you sent me.",
    "jp": "あなたが送ってくれたメッセージを読んだ。"
  },
  {
    "id": "extra-099",
    "pattern": "O07",
    "en": "I enjoy learning new things.",
    "jp": "新しいことを学ぶのが好きだ。"
  },
  {
    "id": "extra-100",
    "pattern": "O08",
    "en": "I hope to travel abroad someday.",
    "jp": "いつか海外旅行したいと思っている。"
  },
  {
    "id": "extra-101",
    "pattern": "O09",
    "en": "I understand why you're upset.",
    "jp": "あなたがなぜ怒っているのか分かる。"
  },
  {
    "id": "extra-102",
    "pattern": "O10",
    "en": "I believe that we can do it.",
    "jp": "私たちならできると信じている。"
  },
  {
    "id": "extra-103",
    "pattern": "C01",
    "en": "The food smells good.",
    "jp": "料理はいい匂いがする。"
  },
  {
    "id": "extra-104",
    "pattern": "C02",
    "en": "I'm extremely busy today.",
    "jp": "今日はものすごく忙しい。"
  },
  {
    "id": "extra-105",
    "pattern": "C03",
    "en": "She became a nurse.",
    "jp": "彼女は看護師になった。"
  },
  {
    "id": "extra-106",
    "pattern": "C04",
    "en": "He is an experienced mechanic.",
    "jp": "彼は経験豊富な整備士だ。"
  },
  {
    "id": "extra-107",
    "pattern": "C05",
    "en": "The room is clean and quiet.",
    "jp": "部屋はきれいで静かだ。"
  },
  {
    "id": "extra-108",
    "pattern": "C06",
    "en": "I'm worried about the weather.",
    "jp": "天気が心配だ。"
  },
  {
    "id": "extra-109",
    "pattern": "C07",
    "en": "My favorite activity is walking in the park.",
    "jp": "一番好きなのは公園を散歩することだ。"
  },
  {
    "id": "extra-110",
    "pattern": "C08",
    "en": "Our plan is to leave at six.",
    "jp": "私たちの予定は6時に出発することだ。"
  },
  {
    "id": "extra-111",
    "pattern": "C09",
    "en": "That's what I meant.",
    "jp": "そういう意味だったんだ。"
  },
  {
    "id": "extra-112",
    "pattern": "C10",
    "en": "The good news is that everyone is safe.",
    "jp": "幸いなことに全員無事だ。"
  },
  {
    "id": "extra-113",
    "pattern": "M01",
    "en": "I'll see you tomorrow.",
    "jp": "また明日会おう。"
  },
  {
    "id": "extra-114",
    "pattern": "M02",
    "en": "She lives near the station.",
    "jp": "彼女は駅の近くに住んでいる。"
  },
  {
    "id": "extra-115",
    "pattern": "M03",
    "en": "I sometimes work on weekends.",
    "jp": "時々週末も働く。"
  },
  {
    "id": "extra-116",
    "pattern": "M04",
    "en": "I paid by credit card.",
    "jp": "クレジットカードで払った。"
  },
  {
    "id": "extra-117",
    "pattern": "M05",
    "en": "He speaks very slowly.",
    "jp": "彼はとてもゆっくり話す。"
  },
  {
    "id": "extra-118",
    "pattern": "M06",
    "en": "We waited for two hours.",
    "jp": "2時間待った。"
  },
  {
    "id": "extra-119",
    "pattern": "M07",
    "en": "I went outside to get some fresh air.",
    "jp": "新鮮な空気を吸うため外に出た。"
  },
  {
    "id": "extra-120",
    "pattern": "M08",
    "en": "I stayed home because I was sick.",
    "jp": "体調が悪かったので家にいた。"
  },
  {
    "id": "extra-121",
    "pattern": "M09",
    "en": "Call me if you need help.",
    "jp": "助けが必要なら電話して。"
  },
  {
    "id": "extra-122",
    "pattern": "M10",
    "en": "I was sleeping when you called.",
    "jp": "電話をくれたときは寝ていた。"
  },
  {
    "id": "extra-123",
    "pattern": "M11",
    "en": "Wash your hands before you eat.",
    "jp": "食べる前に手を洗って。"
  },
  {
    "id": "extra-124",
    "pattern": "M12",
    "en": "I listened to music while I cooked.",
    "jp": "料理をしながら音楽を聞いた。"
  }
];

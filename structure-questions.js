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
    "id": "extra-067-r2",
    "pattern": "VC10",
    "en": "He gave up on trying to fix it.",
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
  },
  {
    "id": "extra-125",
    "pattern": "S01",
    "en": "They live nearby.",
    "jp": "彼らは近くに住んでいる。"
  },
  {
    "id": "extra-126",
    "pattern": "S02",
    "en": "Our manager is on vacation.",
    "jp": "うちの責任者は休暇中だ。"
  },
  {
    "id": "extra-127",
    "pattern": "S03",
    "en": "An old wooden bridge crosses the river.",
    "jp": "古い木の橋が川に架かっている。"
  },
  {
    "id": "extra-128",
    "pattern": "S04",
    "en": "The woman next to me is a nurse.",
    "jp": "私の隣の女性は看護師だ。"
  },
  {
    "id": "extra-129",
    "pattern": "S05",
    "en": "My phone and wallet are missing.",
    "jp": "スマホと財布が見当たらない。"
  },
  {
    "id": "extra-130",
    "pattern": "S06",
    "en": "The truck that I bought last year broke down.",
    "jp": "去年買ったトラックが故障した。"
  },
  {
    "id": "extra-131",
    "pattern": "S06",
    "en": "The person I called yesterday didn't answer.",
    "jp": "昨日電話した相手は出なかった。"
  },
  {
    "id": "extra-132",
    "pattern": "S07",
    "en": "Getting enough sleep is important.",
    "jp": "十分に眠ることは大切だ。"
  },
  {
    "id": "extra-133",
    "pattern": "S08",
    "en": "To change careers takes courage.",
    "jp": "転職するには勇気がいる。"
  },
  {
    "id": "extra-134",
    "pattern": "S09",
    "en": "How you spend your time matters.",
    "jp": "時間をどう使うかが大事だ。"
  },
  {
    "id": "extra-135",
    "pattern": "S09",
    "en": "What I need is more practice.",
    "jp": "私に必要なのはもっと練習することだ。"
  },
  {
    "id": "extra-136",
    "pattern": "S10",
    "en": "That nobody noticed the mistake surprised me.",
    "jp": "誰もそのミスに気づかなかったことに驚いた。"
  },
  {
    "id": "extra-137",
    "pattern": "V01",
    "en": "She usually takes the bus.",
    "jp": "彼女は普段バスに乗る。"
  },
  {
    "id": "extra-138",
    "pattern": "V02",
    "en": "I left my keys at home.",
    "jp": "家に鍵を忘れた。"
  },
  {
    "id": "extra-139",
    "pattern": "V03",
    "en": "They're repairing the road.",
    "jp": "道路を修理しているところだ。"
  },
  {
    "id": "extra-140",
    "pattern": "V04",
    "en": "I've lost my keys.",
    "jp": "鍵をなくしてしまった。"
  },
  {
    "id": "extra-141",
    "pattern": "V05",
    "en": "I'll help you with that.",
    "jp": "それを手伝うよ。"
  },
  {
    "id": "extra-142",
    "pattern": "V06",
    "en": "Can you hear me?",
    "jp": "私の声が聞こえる？"
  },
  {
    "id": "extra-143",
    "pattern": "V07",
    "en": "We don't have to hurry.",
    "jp": "急ぐ必要はない。"
  },
  {
    "id": "extra-144",
    "pattern": "V08",
    "en": "You shouldn't skip breakfast.",
    "jp": "朝食を抜かないほうがいいよ。"
  },
  {
    "id": "extra-145",
    "pattern": "V09",
    "en": "It's going to rain.",
    "jp": "雨が降りそうだ。"
  },
  {
    "id": "extra-146",
    "pattern": "V10",
    "en": "The files were deleted by mistake.",
    "jp": "ファイルが誤って削除された。"
  },
  {
    "id": "extra-147",
    "pattern": "V11",
    "en": "I picked up my son from school.",
    "jp": "息子を学校まで迎えに行った。"
  },
  {
    "id": "extra-148",
    "pattern": "V11",
    "en": "Please fill out this form.",
    "jp": "この用紙に記入してください。"
  },
  {
    "id": "extra-149",
    "pattern": "V12",
    "en": "I opened the door and stepped inside.",
    "jp": "ドアを開けて中に入った。"
  },
  {
    "id": "extra-150",
    "pattern": "O01",
    "en": "Please call me.",
    "jp": "私に電話してください。"
  },
  {
    "id": "extra-151",
    "pattern": "O02",
    "en": "I found your keys under the couch.",
    "jp": "ソファの下に君の鍵があったよ。"
  },
  {
    "id": "extra-152",
    "pattern": "O03",
    "en": "We need a reliable internet connection.",
    "jp": "安定したインターネット接続が必要だ。"
  },
  {
    "id": "extra-153",
    "pattern": "O04",
    "en": "I like the house near the river.",
    "jp": "川の近くにある家が好きだ。"
  },
  {
    "id": "extra-154",
    "pattern": "O05",
    "en": "She speaks English and Thai.",
    "jp": "彼女は英語とタイ語を話す。"
  },
  {
    "id": "extra-155",
    "pattern": "O06",
    "en": "I want the laptop that you recommended.",
    "jp": "あなたが勧めてくれたノートパソコンが欲しい。"
  },
  {
    "id": "extra-156",
    "pattern": "O07",
    "en": "He hates getting up early.",
    "jp": "彼は早起きするのが嫌いだ。"
  },
  {
    "id": "extra-157",
    "pattern": "O08",
    "en": "We decided to take the train.",
    "jp": "電車で行くことに決めた。"
  },
  {
    "id": "extra-158",
    "pattern": "O09",
    "en": "Do you know where she lives?",
    "jp": "彼女がどこに住んでいるか知ってる？"
  },
  {
    "id": "extra-159",
    "pattern": "O09",
    "en": "I wonder when the store opens.",
    "jp": "その店はいつ開くんだろう。"
  },
  {
    "id": "extra-160",
    "pattern": "O09",
    "en": "I don't understand what he means.",
    "jp": "彼の言いたいことが分からない。"
  },
  {
    "id": "extra-161",
    "pattern": "O10",
    "en": "I heard that the road is closed.",
    "jp": "道路が通行止めだと聞いた。"
  },
  {
    "id": "extra-162",
    "pattern": "O10",
    "en": "I hope you feel better soon.",
    "jp": "早く元気になるといいね。"
  },
  {
    "id": "extra-163",
    "pattern": "C01",
    "en": "You look tired.",
    "jp": "疲れているように見えるよ。"
  },
  {
    "id": "extra-164",
    "pattern": "C02",
    "en": "This coffee is too hot.",
    "jp": "このコーヒーは熱すぎる。"
  },
  {
    "id": "extra-165",
    "pattern": "C03",
    "en": "He became a teacher.",
    "jp": "彼は教師になった。"
  },
  {
    "id": "extra-166",
    "pattern": "C04",
    "en": "She is a very patient person.",
    "jp": "彼女はとても辛抱強い人だ。"
  },
  {
    "id": "extra-167",
    "pattern": "C05",
    "en": "The instructions are simple and clear.",
    "jp": "説明は簡単で分かりやすい。"
  },
  {
    "id": "extra-168",
    "pattern": "C06",
    "en": "I'm afraid of making mistakes.",
    "jp": "間違えるのが怖い。"
  },
  {
    "id": "extra-169",
    "pattern": "C07",
    "en": "His job is repairing computers.",
    "jp": "彼の仕事はパソコンの修理だ。"
  },
  {
    "id": "extra-170",
    "pattern": "C08",
    "en": "My dream is to start my own business.",
    "jp": "夢は自分の事業を始めることだ。"
  },
  {
    "id": "extra-171",
    "pattern": "C09",
    "en": "This is how I usually do it.",
    "jp": "普段はこうやっているよ。"
  },
  {
    "id": "extra-172",
    "pattern": "C10",
    "en": "The truth is that I forgot.",
    "jp": "実は忘れていたんだ。"
  },
  {
    "id": "extra-173",
    "pattern": "M01",
    "en": "I woke up at six this morning.",
    "jp": "今朝6時に起きた。"
  },
  {
    "id": "extra-174",
    "pattern": "M02",
    "en": "We met at the station.",
    "jp": "駅で会った。"
  },
  {
    "id": "extra-175",
    "pattern": "M03",
    "en": "I rarely eat out.",
    "jp": "外食はめったにしない。"
  },
  {
    "id": "extra-176",
    "pattern": "M04",
    "en": "I sent the document by email.",
    "jp": "メールで書類を送った。"
  },
  {
    "id": "extra-177",
    "pattern": "M05",
    "en": "Please speak more clearly.",
    "jp": "もう少しはっきり話してください。"
  },
  {
    "id": "extra-178",
    "pattern": "M06",
    "en": "I've lived here for ten years.",
    "jp": "ここに10年間住んでいる。"
  },
  {
    "id": "extra-179",
    "pattern": "M07",
    "en": "I called to ask a question.",
    "jp": "質問するために電話した。"
  },
  {
    "id": "extra-180",
    "pattern": "M08",
    "en": "I took a taxi because I was late.",
    "jp": "遅刻しそうだったのでタクシーに乗った。"
  },
  {
    "id": "extra-181",
    "pattern": "M09",
    "en": "If it rains, we'll stay home.",
    "jp": "雨なら家にいよう。"
  },
  {
    "id": "extra-182",
    "pattern": "M10",
    "en": "Text me when you get home.",
    "jp": "家に着いたらメッセージを送って。"
  },
  {
    "id": "extra-183",
    "pattern": "M11",
    "en": "I checked the mirrors before changing lanes.",
    "jp": "車線変更の前にミラーを確認した。"
  },
  {
    "id": "extra-184",
    "pattern": "M12",
    "en": "Please wait here while I check the address.",
    "jp": "住所を確認している間ここで待ってください。"
  },
  {
    "id": "extra-185",
    "pattern": "VC01",
    "en": "She denied taking the money.",
    "jp": "彼女はお金を取ったことを否定した。"
  },
  {
    "id": "extra-186",
    "pattern": "VC01",
    "en": "I put off calling the bank.",
    "jp": "銀行に電話するのを後回しにした。"
  },
  {
    "id": "extra-187",
    "pattern": "VC01",
    "en": "Would you mind closing the door?",
    "jp": "ドアを閉めていただけますか？"
  },
  {
    "id": "extra-188",
    "pattern": "VC01",
    "en": "He risked losing his job.",
    "jp": "彼は仕事を失う危険を冒した。"
  },
  {
    "id": "extra-189",
    "pattern": "VC01",
    "en": "I recommend checking the manual.",
    "jp": "説明書を確認することを勧める。"
  },
  {
    "id": "extra-190",
    "pattern": "VC02",
    "en": "I can't afford to buy a new computer.",
    "jp": "新しいパソコンを買う余裕がない。"
  },
  {
    "id": "extra-191",
    "pattern": "VC02",
    "en": "She failed to notice the warning.",
    "jp": "彼女は警告に気づかなかった。"
  },
  {
    "id": "extra-192",
    "pattern": "VC02",
    "en": "He seems to understand the problem.",
    "jp": "彼は問題を理解しているようだ。"
  },
  {
    "id": "extra-193",
    "pattern": "VC02",
    "en": "I tend to forget people's names.",
    "jp": "人の名前を忘れがちだ。"
  },
  {
    "id": "extra-194",
    "pattern": "VC02",
    "en": "We chose to wait outside.",
    "jp": "外で待つことにした。"
  },
  {
    "id": "extra-195",
    "pattern": "VC03",
    "en": "I hate waiting in long lines.",
    "jp": "長い列に並ぶのが嫌いだ。"
  },
  {
    "id": "extra-196",
    "pattern": "VC03",
    "en": "She started to feel better.",
    "jp": "彼女は体調が良くなり始めた。"
  },
  {
    "id": "extra-197",
    "pattern": "VC04",
    "en": "I regret telling him the truth.",
    "jp": "彼に本当のことを言ったのを後悔している。"
  },
  {
    "id": "extra-198",
    "pattern": "VC04",
    "en": "I regret to inform you that the event is canceled.",
    "jp": "残念ながらイベントは中止になりました。"
  },
  {
    "id": "extra-199",
    "pattern": "VC05",
    "en": "Let us help you.",
    "jp": "私たちに手伝わせてください。"
  },
  {
    "id": "extra-200",
    "pattern": "VC05",
    "en": "The joke made everyone laugh.",
    "jp": "その冗談でみんなが笑った。"
  },
  {
    "id": "extra-201",
    "pattern": "VC06",
    "en": "I need you to check this file.",
    "jp": "このファイルを確認してほしい。"
  },
  {
    "id": "extra-202",
    "pattern": "VC06",
    "en": "They invited me to join the meeting.",
    "jp": "会議に参加するよう招待された。"
  },
  {
    "id": "extra-203",
    "pattern": "VC07",
    "en": "I caught him looking at my screen.",
    "jp": "彼が私の画面を見ているところを見つけた。"
  },
  {
    "id": "extra-204",
    "pattern": "VC07",
    "en": "She felt her phone vibrating.",
    "jp": "彼女はスマホが振動しているのを感じた。"
  },
  {
    "id": "extra-205",
    "pattern": "VC08",
    "en": "I had my tires replaced.",
    "jp": "タイヤを交換してもらった。"
  },
  {
    "id": "extra-206",
    "pattern": "VC08",
    "en": "He got his passport renewed.",
    "jp": "彼はパスポートを更新してもらった。"
  },
  {
    "id": "extra-207",
    "pattern": "VC09",
    "en": "Show me how to install the app.",
    "jp": "アプリのインストール方法を教えて。"
  },
  {
    "id": "extra-208",
    "pattern": "VC09",
    "en": "I'm not sure what to say.",
    "jp": "何と言えばいいのか分からない。"
  },
  {
    "id": "extra-209",
    "pattern": "VC10",
    "en": "I'm tired of hearing the same excuse.",
    "jp": "同じ言い訳を聞くのはうんざりだ。"
  },
  {
    "id": "extra-210",
    "pattern": "VC10",
    "en": "He apologized for being late.",
    "jp": "彼は遅刻したことを謝った。"
  },
  {
    "id": "extra-211",
    "pattern": "S01",
    "genre": "daily",
    "en": "He seems busy.",
    "jp": "彼は忙しそうだ。"
  },
  {
    "id": "extra-212",
    "pattern": "S02",
    "genre": "work",
    "en": "Our driver has arrived.",
    "jp": "うちの運転手が到着した。"
  },
  {
    "id": "extra-213",
    "pattern": "S03",
    "genre": "it",
    "en": "A small software company hired her.",
    "jp": "小さなソフトウェア会社が彼女を雇った。"
  },
  {
    "id": "extra-214",
    "pattern": "S04",
    "genre": "travel",
    "en": "The hotel near the airport is full.",
    "jp": "空港近くのホテルは満室だ。"
  },
  {
    "id": "extra-215",
    "pattern": "S05",
    "genre": "family",
    "en": "My parents and my sister live nearby.",
    "jp": "両親と妹は近くに住んでいる。"
  },
  {
    "id": "extra-216",
    "pattern": "S06",
    "genre": "work",
    "en": "The driver who delivered the goods is waiting outside.",
    "jp": "荷物を届けた運転手が外で待っている。"
  },
  {
    "id": "extra-217",
    "pattern": "S07",
    "genre": "daily",
    "en": "Eating too much sugar is bad for you.",
    "jp": "砂糖を取りすぎるのは体によくない。"
  },
  {
    "id": "extra-218",
    "pattern": "S08",
    "genre": "it",
    "en": "To build a reliable system requires patience.",
    "jp": "信頼できるシステムを作るには忍耐が必要だ。"
  },
  {
    "id": "extra-219",
    "pattern": "S09",
    "genre": "it",
    "en": "What caused the error is still unclear.",
    "jp": "何がエラーを引き起こしたのかはまだ不明だ。"
  },
  {
    "id": "extra-220",
    "pattern": "S10",
    "genre": "family",
    "en": "That she called me first meant a lot to me.",
    "jp": "彼女が先に電話してくれたことが私にはとても嬉しかった。"
  },
  {
    "id": "extra-221",
    "pattern": "V01",
    "genre": "work",
    "en": "I deliver goods to supermarkets.",
    "jp": "スーパーに商品を届けている。"
  },
  {
    "id": "extra-222",
    "pattern": "V02",
    "genre": "travel",
    "en": "We missed the last train.",
    "jp": "終電に乗り遅れた。"
  },
  {
    "id": "extra-223",
    "pattern": "V03",
    "genre": "it",
    "en": "I'm downloading the update.",
    "jp": "更新ファイルをダウンロードしている。"
  },
  {
    "id": "extra-224",
    "pattern": "V04",
    "genre": "work",
    "en": "I've just arrived at the warehouse.",
    "jp": "ちょうど倉庫に着いたところだ。"
  },
  {
    "id": "extra-225",
    "pattern": "V05",
    "genre": "family",
    "en": "I'll pick you up at seven.",
    "jp": "7時に迎えに行くよ。"
  },
  {
    "id": "extra-226",
    "pattern": "V06",
    "genre": "it",
    "en": "I can access the files remotely.",
    "jp": "遠隔でファイルにアクセスできる。"
  },
  {
    "id": "extra-227",
    "pattern": "V07",
    "genre": "work",
    "en": "I have to submit the delivery slip.",
    "jp": "納品書を提出しなければならない。"
  },
  {
    "id": "extra-228",
    "pattern": "V08",
    "genre": "security",
    "en": "You should change your password.",
    "jp": "パスワードを変更したほうがいい。"
  },
  {
    "id": "extra-229",
    "pattern": "V09",
    "genre": "daily",
    "en": "I'm going to make dinner.",
    "jp": "夕食を作るつもりだ。"
  },
  {
    "id": "extra-230",
    "pattern": "V10",
    "genre": "security",
    "en": "The account was locked yesterday.",
    "jp": "昨日アカウントがロックされた。"
  },
  {
    "id": "extra-231",
    "pattern": "V11",
    "genre": "it",
    "en": "Please back up your files.",
    "jp": "ファイルをバックアップしてください。"
  },
  {
    "id": "extra-232",
    "pattern": "V12",
    "genre": "daily",
    "en": "I washed the dishes and took out the trash.",
    "jp": "皿を洗ってゴミを出した。"
  },
  {
    "id": "extra-233",
    "pattern": "O01",
    "genre": "family",
    "en": "I miss her.",
    "jp": "彼女に会えなくて寂しい。"
  },
  {
    "id": "extra-234",
    "pattern": "O02",
    "genre": "work",
    "en": "Please show me your delivery slip.",
    "jp": "納品書を見せてください。"
  },
  {
    "id": "extra-235",
    "pattern": "O03",
    "genre": "it",
    "en": "I need a faster internet connection.",
    "jp": "もっと速いインターネット接続が必要だ。"
  },
  {
    "id": "extra-236",
    "pattern": "O04",
    "genre": "daily",
    "en": "I bought the shoes in the window.",
    "jp": "ショーウィンドウにあった靴を買った。"
  },
  {
    "id": "extra-237",
    "pattern": "O05",
    "genre": "work",
    "en": "We loaded furniture and appliances.",
    "jp": "家具と家電を積み込んだ。"
  },
  {
    "id": "extra-238",
    "pattern": "O06",
    "genre": "it",
    "en": "I installed the software you suggested.",
    "jp": "勧めてくれたソフトをインストールした。"
  },
  {
    "id": "extra-239",
    "pattern": "O07",
    "genre": "daily",
    "en": "I dislike wasting food.",
    "jp": "食べ物を無駄にするのが嫌いだ。"
  },
  {
    "id": "extra-240",
    "pattern": "O08",
    "genre": "travel",
    "en": "We plan to rent a car.",
    "jp": "レンタカーを借りる予定だ。"
  },
  {
    "id": "extra-241",
    "pattern": "O09",
    "genre": "security",
    "en": "I need to know who accessed the account.",
    "jp": "誰がアカウントにアクセスしたのか知る必要がある。"
  },
  {
    "id": "extra-242",
    "pattern": "O10",
    "genre": "news",
    "en": "I think that fuel prices will rise.",
    "jp": "燃料価格が上がると思う。"
  },
  {
    "id": "extra-243",
    "pattern": "C01",
    "genre": "daily",
    "en": "This soup tastes strange.",
    "jp": "このスープは変な味がする。"
  },
  {
    "id": "extra-244",
    "pattern": "C02",
    "genre": "work",
    "en": "I'm completely exhausted.",
    "jp": "へとへとに疲れている。"
  },
  {
    "id": "extra-245",
    "pattern": "C03",
    "genre": "family",
    "en": "My sister is a pharmacist.",
    "jp": "姉は薬剤師だ。"
  },
  {
    "id": "extra-246",
    "pattern": "C04",
    "genre": "it",
    "en": "He's a skilled software developer.",
    "jp": "彼は腕のいいソフトウェア開発者だ。"
  },
  {
    "id": "extra-247",
    "pattern": "C05",
    "genre": "daily",
    "en": "The apartment is bright and spacious.",
    "jp": "その部屋は明るくて広い。"
  },
  {
    "id": "extra-248",
    "pattern": "C06",
    "genre": "feelings",
    "en": "I'm proud of you.",
    "jp": "あなたを誇りに思う。"
  },
  {
    "id": "extra-249",
    "pattern": "C07",
    "genre": "work",
    "en": "My main responsibility is delivering goods safely.",
    "jp": "主な仕事は荷物を安全に届けることだ。"
  },
  {
    "id": "extra-250",
    "pattern": "C08",
    "genre": "security",
    "en": "Our goal is to prevent data loss.",
    "jp": "目標はデータの消失を防ぐことだ。"
  },
  {
    "id": "extra-251",
    "pattern": "C09",
    "genre": "feelings",
    "en": "That's why I'm worried.",
    "jp": "だから心配しているんだ。"
  },
  {
    "id": "extra-252",
    "pattern": "C10",
    "genre": "work",
    "en": "The problem is that the warehouse is closed.",
    "jp": "問題は倉庫が閉まっていることだ。"
  },
  {
    "id": "extra-253",
    "pattern": "M01",
    "genre": "work",
    "en": "I arrived before noon.",
    "jp": "正午前に着いた。"
  },
  {
    "id": "extra-254",
    "pattern": "M02",
    "genre": "travel",
    "en": "We stayed near the beach.",
    "jp": "海岸の近くに泊まった。"
  },
  {
    "id": "extra-255",
    "pattern": "M03",
    "genre": "daily",
    "en": "I go for a walk twice a week.",
    "jp": "週に2回散歩する。"
  },
  {
    "id": "extra-256",
    "pattern": "M04",
    "genre": "it",
    "en": "I solved the problem by reading the manual.",
    "jp": "説明書を読んで問題を解決した。"
  },
  {
    "id": "extra-257",
    "pattern": "M05",
    "genre": "feelings",
    "en": "I really appreciate your help.",
    "jp": "手伝ってくれて本当に感謝している。"
  },
  {
    "id": "extra-258",
    "pattern": "M06",
    "genre": "work",
    "en": "I've been driving for six hours.",
    "jp": "6時間運転している。"
  },
  {
    "id": "extra-259",
    "pattern": "M07",
    "genre": "security",
    "en": "I checked the logs to find the cause.",
    "jp": "原因を見つけるためにログを確認した。"
  },
  {
    "id": "extra-260",
    "pattern": "M08",
    "genre": "travel",
    "en": "We changed our plans because the flight was canceled.",
    "jp": "飛行機が欠航したので予定を変更した。"
  },
  {
    "id": "extra-261",
    "pattern": "M09",
    "genre": "it",
    "en": "Restart the app if it freezes.",
    "jp": "アプリが固まったら再起動して。"
  },
  {
    "id": "extra-262",
    "pattern": "M10",
    "genre": "work",
    "en": "I'll call you when I reach the warehouse.",
    "jp": "倉庫に着いたら電話するよ。"
  },
  {
    "id": "extra-263",
    "pattern": "M11",
    "genre": "daily",
    "en": "I brush my teeth after eating breakfast.",
    "jp": "朝食の後に歯を磨く。"
  },
  {
    "id": "extra-264",
    "pattern": "M12",
    "genre": "family",
    "en": "She cooked dinner while I cleaned the room.",
    "jp": "私が部屋を掃除している間に彼女が夕食を作った。"
  },
  {
    "id": "extra-265",
    "pattern": "VC01",
    "genre": "security",
    "en": "We finished reviewing the logs.",
    "jp": "ログの確認が終わった。"
  },
  {
    "id": "extra-266",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I enjoy walking in the rain.",
    "jp": "雨の中を散歩するのが好きだ。"
  },
  {
    "id": "extra-267",
    "pattern": "VC01",
    "genre": "work",
    "en": "Avoid blocking the entrance.",
    "jp": "入り口をふさがないようにしてください。"
  },
  {
    "id": "extra-268",
    "pattern": "VC01",
    "genre": "feelings",
    "en": "I can't imagine living without music.",
    "jp": "音楽なしの生活は想像できない。"
  },
  {
    "id": "extra-269",
    "pattern": "VC02",
    "genre": "security",
    "en": "We need to investigate the incident.",
    "jp": "その件について調査する必要がある。"
  },
  {
    "id": "extra-270",
    "pattern": "VC02",
    "genre": "travel",
    "en": "I hope to visit Thailand someday.",
    "jp": "いつかタイを訪れたい。"
  },
  {
    "id": "extra-271",
    "pattern": "VC02",
    "genre": "work",
    "en": "I arranged to meet the customer at noon.",
    "jp": "正午に顧客と会う手配をした。"
  },
  {
    "id": "extra-272",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I forgot to turn off the lights.",
    "jp": "電気を消し忘れた。"
  },
  {
    "id": "extra-273",
    "pattern": "VC03",
    "genre": "family",
    "en": "My son started to read on his own.",
    "jp": "息子は自分で本を読み始めた。"
  },
  {
    "id": "extra-274",
    "pattern": "VC03",
    "genre": "work",
    "en": "We continued unloading the truck.",
    "jp": "トラックの荷降ろしを続けた。"
  },
  {
    "id": "extra-275",
    "pattern": "VC04",
    "genre": "daily",
    "en": "I tried using a different shampoo.",
    "jp": "試しに別のシャンプーを使ってみた。"
  },
  {
    "id": "extra-276",
    "pattern": "VC04",
    "genre": "work",
    "en": "I stopped to check the tires.",
    "jp": "タイヤを確認するために停車した。"
  },
  {
    "id": "extra-277",
    "pattern": "VC04",
    "genre": "feelings",
    "en": "I'll never forget hearing those words.",
    "jp": "あの言葉を聞いたことは決して忘れない。"
  },
  {
    "id": "extra-278",
    "pattern": "VC05",
    "genre": "it",
    "en": "Let me restart the server.",
    "jp": "サーバーを再起動させて。"
  },
  {
    "id": "extra-279",
    "pattern": "VC05",
    "genre": "family",
    "en": "My parents let me choose my own career.",
    "jp": "両親は私に自分の進路を選ばせてくれた。"
  },
  {
    "id": "extra-280",
    "pattern": "VC05",
    "genre": "work",
    "en": "I saw the truck leave the warehouse.",
    "jp": "トラックが倉庫を出るのを見た。"
  },
  {
    "id": "extra-281",
    "pattern": "VC06",
    "genre": "work",
    "en": "I asked the staff to open the gate.",
    "jp": "スタッフに門を開けるよう頼んだ。"
  },
  {
    "id": "extra-282",
    "pattern": "VC06",
    "genre": "security",
    "en": "The manager told us to report suspicious emails.",
    "jp": "責任者は不審なメールを報告するよう私たちに言った。"
  },
  {
    "id": "extra-283",
    "pattern": "VC06",
    "genre": "family",
    "en": "I want my children to enjoy learning.",
    "jp": "子どもたちには学ぶことを楽しんでほしい。"
  },
  {
    "id": "extra-284",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I heard the baby crying.",
    "jp": "赤ちゃんが泣いている声が聞こえた。"
  },
  {
    "id": "extra-285",
    "pattern": "VC07",
    "genre": "work",
    "en": "I noticed the engine making a strange noise.",
    "jp": "エンジンが変な音を立てていることに気づいた。"
  },
  {
    "id": "extra-286",
    "pattern": "VC08",
    "genre": "work",
    "en": "We had the brakes inspected.",
    "jp": "ブレーキを点検してもらった。"
  },
  {
    "id": "extra-287",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had my suit cleaned.",
    "jp": "スーツをクリーニングしてもらった。"
  },
  {
    "id": "extra-288",
    "pattern": "VC09",
    "genre": "travel",
    "en": "Do you know how to get to the station?",
    "jp": "駅への行き方を知っていますか？"
  },
  {
    "id": "extra-289",
    "pattern": "VC09",
    "genre": "security",
    "en": "I'm learning how to analyze network traffic.",
    "jp": "ネットワーク通信の分析方法を学んでいる。"
  },
  {
    "id": "extra-290",
    "pattern": "VC09",
    "genre": "daily",
    "en": "I don't know what to wear.",
    "jp": "何を着ればいいか分からない。"
  },
  {
    "id": "extra-291",
    "pattern": "VC10",
    "genre": "feelings",
    "en": "I'm worried about making the wrong decision.",
    "jp": "間違った判断をするのではないかと心配だ。"
  },
  {
    "id": "extra-292",
    "pattern": "VC10",
    "genre": "work",
    "en": "We talked about changing the delivery schedule.",
    "jp": "配送予定の変更について話した。"
  },
  {
    "id": "extra-293",
    "pattern": "VC10",
    "genre": "it",
    "en": "I'm interested in developing my own app.",
    "jp": "自分のアプリを開発することに興味がある。"
  },
  {
    "id": "extra-294",
    "pattern": "S01",
    "genre": "daily",
    "en": "You look familiar.",
    "jp": "どこかでお会いしたような気がします。"
  },
  {
    "id": "extra-295",
    "pattern": "S02",
    "genre": "family",
    "en": "His mother works at a hospital.",
    "jp": "彼のお母さんは病院で働いている。"
  },
  {
    "id": "extra-296",
    "pattern": "S03",
    "genre": "daily",
    "en": "A cold glass of water sounds good.",
    "jp": "冷たい水が一杯あるといいね。"
  },
  {
    "id": "extra-297",
    "pattern": "S04",
    "genre": "work",
    "en": "The boxes by the entrance are ready.",
    "jp": "入り口そばの箱は準備できている。"
  },
  {
    "id": "extra-298",
    "pattern": "S05",
    "genre": "it",
    "en": "The keyboard and mouse aren't working.",
    "jp": "キーボードとマウスが動かない。"
  },
  {
    "id": "extra-299",
    "pattern": "S06",
    "genre": "travel",
    "en": "The bus that goes to the airport is late.",
    "jp": "空港行きのバスが遅れている。"
  },
  {
    "id": "extra-300",
    "pattern": "S07",
    "genre": "feelings",
    "en": "Talking to someone can help.",
    "jp": "誰かに話すと楽になることがある。"
  },
  {
    "id": "extra-301",
    "pattern": "S08",
    "genre": "work",
    "en": "To work safely is more important than working quickly.",
    "jp": "安全に働くことは速く働くことよりも大事だ。"
  },
  {
    "id": "extra-302",
    "pattern": "S09",
    "genre": "security",
    "en": "How the data was stolen remains unclear.",
    "jp": "データがどのように盗まれたのかはまだ不明だ。"
  },
  {
    "id": "extra-303",
    "pattern": "S10",
    "genre": "news",
    "en": "That prices have risen is no surprise.",
    "jp": "物価が上昇したことは驚くようなことではない。"
  },
  {
    "id": "extra-304",
    "pattern": "V01",
    "genre": "daily",
    "en": "I take a shower before bed.",
    "jp": "寝る前にシャワーを浴びる。"
  },
  {
    "id": "extra-305",
    "pattern": "V02",
    "genre": "work",
    "en": "The customer changed the delivery time.",
    "jp": "顧客が配送時間を変更した。"
  },
  {
    "id": "extra-306",
    "pattern": "V03",
    "genre": "family",
    "en": "The children are doing their homework.",
    "jp": "子どもたちは宿題をしている。"
  },
  {
    "id": "extra-307",
    "pattern": "V04",
    "genre": "security",
    "en": "We've found the cause of the alert.",
    "jp": "警報の原因が分かった。"
  },
  {
    "id": "extra-308",
    "pattern": "V05",
    "genre": "work",
    "en": "I'll be there in ten minutes.",
    "jp": "あと10分で着くよ。"
  },
  {
    "id": "extra-309",
    "pattern": "V06",
    "genre": "travel",
    "en": "Can we pay by card?",
    "jp": "カードで払えますか？"
  },
  {
    "id": "extra-310",
    "pattern": "V07",
    "genre": "daily",
    "en": "You don't have to bring anything.",
    "jp": "何も持ってこなくていいよ。"
  },
  {
    "id": "extra-311",
    "pattern": "V08",
    "genre": "feelings",
    "en": "You should talk to her about it.",
    "jp": "それについて彼女と話したほうがいいよ。"
  },
  {
    "id": "extra-312",
    "pattern": "V09",
    "genre": "it",
    "en": "We're going to test the new version.",
    "jp": "新しいバージョンをテストする予定だ。"
  },
  {
    "id": "extra-313",
    "pattern": "V10",
    "genre": "work",
    "en": "The goods were damaged during transport.",
    "jp": "輸送中に商品が破損した。"
  },
  {
    "id": "extra-314",
    "pattern": "V11",
    "genre": "daily",
    "en": "I ran out of milk.",
    "jp": "牛乳を切らしてしまった。"
  },
  {
    "id": "extra-315",
    "pattern": "V12",
    "genre": "security",
    "en": "I collected the logs and wrote a report.",
    "jp": "ログを集めて報告書を書いた。"
  },
  {
    "id": "extra-316",
    "pattern": "O01",
    "genre": "feelings",
    "en": "I appreciate it.",
    "jp": "ありがたいです。"
  },
  {
    "id": "extra-317",
    "pattern": "O02",
    "genre": "daily",
    "en": "I forgot my umbrella.",
    "jp": "傘を忘れた。"
  },
  {
    "id": "extra-318",
    "pattern": "O03",
    "genre": "work",
    "en": "We need a bigger storage area.",
    "jp": "もっと広い保管場所が必要だ。"
  },
  {
    "id": "extra-319",
    "pattern": "O04",
    "genre": "daily",
    "en": "I cleaned the room upstairs.",
    "jp": "2階の部屋を掃除した。"
  },
  {
    "id": "extra-320",
    "pattern": "O05",
    "genre": "it",
    "en": "I use Python and JavaScript.",
    "jp": "PythonとJavaScriptを使っている。"
  },
  {
    "id": "extra-321",
    "pattern": "O06",
    "genre": "daily",
    "en": "I returned the jacket I bought online.",
    "jp": "ネットで買ったジャケットを返品した。"
  },
  {
    "id": "extra-322",
    "pattern": "O07",
    "genre": "family",
    "en": "She enjoys spending time with her grandchildren.",
    "jp": "彼女は孫たちと過ごすのが好きだ。"
  },
  {
    "id": "extra-323",
    "pattern": "O08",
    "genre": "work",
    "en": "I agreed to work overtime.",
    "jp": "残業することに同意した。"
  },
  {
    "id": "extra-324",
    "pattern": "O09",
    "genre": "news",
    "en": "I wonder why the price of oil is falling.",
    "jp": "なぜ原油価格が下がっているんだろう。"
  },
  {
    "id": "extra-325",
    "pattern": "O10",
    "genre": "security",
    "en": "We suspect that someone used a stolen password.",
    "jp": "誰かが盗んだパスワードを使ったのではないかと疑っている。"
  },
  {
    "id": "extra-326",
    "pattern": "C01",
    "genre": "daily",
    "en": "The milk smells sour.",
    "jp": "牛乳が酸っぱい匂いをしている。"
  },
  {
    "id": "extra-327",
    "pattern": "C02",
    "genre": "feelings",
    "en": "I feel much better now.",
    "jp": "今はずっと気分がいい。"
  },
  {
    "id": "extra-328",
    "pattern": "C03",
    "genre": "work",
    "en": "She is our new supervisor.",
    "jp": "彼女が私たちの新しい上司だ。"
  },
  {
    "id": "extra-329",
    "pattern": "C04",
    "genre": "family",
    "en": "He's a very responsible father.",
    "jp": "彼はとても責任感のある父親だ。"
  },
  {
    "id": "extra-330",
    "pattern": "C05",
    "genre": "travel",
    "en": "The hotel room was small but comfortable.",
    "jp": "ホテルの部屋は狭かったが快適だった。"
  },
  {
    "id": "extra-331",
    "pattern": "C06",
    "genre": "feelings",
    "en": "I'm disappointed with the result.",
    "jp": "結果にがっかりしている。"
  },
  {
    "id": "extra-332",
    "pattern": "C07",
    "genre": "it",
    "en": "The hardest part is finding the bug.",
    "jp": "一番難しいのはバグを見つけることだ。"
  },
  {
    "id": "extra-333",
    "pattern": "C08",
    "genre": "work",
    "en": "My next task is to unload the truck.",
    "jp": "次の仕事はトラックの荷降ろしだ。"
  },
  {
    "id": "extra-334",
    "pattern": "C09",
    "genre": "daily",
    "en": "That's where I bought this jacket.",
    "jp": "そこでこのジャケットを買ったんだ。"
  },
  {
    "id": "extra-335",
    "pattern": "C10",
    "genre": "it",
    "en": "The issue is that the app doesn't start.",
    "jp": "問題はアプリが起動しないことだ。"
  },
  {
    "id": "extra-336",
    "pattern": "M01",
    "genre": "family",
    "en": "We had dinner together last night.",
    "jp": "昨夜は一緒に夕食を食べた。"
  },
  {
    "id": "extra-337",
    "pattern": "M02",
    "genre": "work",
    "en": "The truck is parked behind the warehouse.",
    "jp": "トラックは倉庫の裏に停まっている。"
  },
  {
    "id": "extra-338",
    "pattern": "M03",
    "genre": "it",
    "en": "I back up my files once a week.",
    "jp": "週に1回ファイルをバックアップする。"
  },
  {
    "id": "extra-339",
    "pattern": "M04",
    "genre": "daily",
    "en": "She opened the bottle with a spoon.",
    "jp": "彼女はスプーンで瓶を開けた。"
  },
  {
    "id": "extra-340",
    "pattern": "M05",
    "genre": "feelings",
    "en": "I almost gave up.",
    "jp": "もう少しで諦めるところだった。"
  },
  {
    "id": "extra-341",
    "pattern": "M06",
    "genre": "travel",
    "en": "We're staying in Kyoto for three nights.",
    "jp": "京都に3泊する予定だ。"
  },
  {
    "id": "extra-342",
    "pattern": "M07",
    "genre": "work",
    "en": "I pulled over to answer the phone.",
    "jp": "電話に出るために路肩に停車した。"
  },
  {
    "id": "extra-343",
    "pattern": "M08",
    "genre": "it",
    "en": "I restarted the computer because it was slow.",
    "jp": "パソコンが遅かったので再起動した。"
  },
  {
    "id": "extra-344",
    "pattern": "M09",
    "genre": "security",
    "en": "Contact us if you notice suspicious activity.",
    "jp": "不審な動きに気づいたら連絡してください。"
  },
  {
    "id": "extra-345",
    "pattern": "M10",
    "genre": "family",
    "en": "I was cooking when my son came home.",
    "jp": "息子が帰宅したとき料理をしていた。"
  },
  {
    "id": "extra-346",
    "pattern": "M11",
    "genre": "work",
    "en": "Check the load before you leave.",
    "jp": "出発前に積み荷を確認してください。"
  },
  {
    "id": "extra-347",
    "pattern": "M12",
    "genre": "daily",
    "en": "I listened to a podcast while I washed the dishes.",
    "jp": "皿を洗いながらポッドキャストを聞いた。"
  },
  {
    "id": "extra-348",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I postponed cleaning the garage.",
    "jp": "ガレージの掃除を延期した。"
  },
  {
    "id": "extra-349",
    "pattern": "VC01",
    "genre": "family",
    "en": "She enjoys playing with her children.",
    "jp": "彼女は子どもたちと遊ぶのが好きだ。"
  },
  {
    "id": "extra-350",
    "pattern": "VC01",
    "genre": "work",
    "en": "We finished checking the inventory.",
    "jp": "在庫の確認が終わった。"
  },
  {
    "id": "extra-351",
    "pattern": "VC01",
    "genre": "it",
    "en": "I keep forgetting my password.",
    "jp": "何度もパスワードを忘れてしまう。"
  },
  {
    "id": "extra-352",
    "pattern": "VC02",
    "genre": "feelings",
    "en": "I chose to stay calm.",
    "jp": "落ち着いていようと決めた。"
  },
  {
    "id": "extra-353",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I forgot to buy eggs.",
    "jp": "卵を買うのを忘れた。"
  },
  {
    "id": "extra-354",
    "pattern": "VC02",
    "genre": "security",
    "en": "We agreed to review the security policy.",
    "jp": "セキュリティ方針を見直すことに同意した。"
  },
  {
    "id": "extra-355",
    "pattern": "VC02",
    "genre": "work",
    "en": "I expect to finish before five.",
    "jp": "5時前に終わる見込みだ。"
  },
  {
    "id": "extra-356",
    "pattern": "VC03",
    "genre": "daily",
    "en": "I prefer walking to work.",
    "jp": "歩いて通勤するほうが好きだ。"
  },
  {
    "id": "extra-357",
    "pattern": "VC03",
    "genre": "it",
    "en": "The computer started to respond again.",
    "jp": "パソコンが再び反応し始めた。"
  },
  {
    "id": "extra-358",
    "pattern": "VC04",
    "genre": "it",
    "en": "I tried connecting with a different cable.",
    "jp": "試しに別のケーブルで接続してみた。"
  },
  {
    "id": "extra-359",
    "pattern": "VC04",
    "genre": "feelings",
    "en": "I regret not asking for help sooner.",
    "jp": "もっと早く助けを求めなかったことを後悔している。"
  },
  {
    "id": "extra-360",
    "pattern": "VC05",
    "genre": "work",
    "en": "Let me move the truck first.",
    "jp": "先にトラックを移動させてください。"
  },
  {
    "id": "extra-361",
    "pattern": "VC05",
    "genre": "daily",
    "en": "The smell made me feel sick.",
    "jp": "その匂いで気分が悪くなった。"
  },
  {
    "id": "extra-362",
    "pattern": "VC06",
    "genre": "family",
    "en": "I reminded my son to brush his teeth.",
    "jp": "息子に歯磨きを忘れないように言った。"
  },
  {
    "id": "extra-363",
    "pattern": "VC06",
    "genre": "it",
    "en": "The technician advised me to update the driver.",
    "jp": "技術者はドライバーを更新するよう勧めた。"
  },
  {
    "id": "extra-364",
    "pattern": "VC07",
    "genre": "family",
    "en": "I watched my daughter drawing a picture.",
    "jp": "娘が絵を描いているところを見ていた。"
  },
  {
    "id": "extra-365",
    "pattern": "VC07",
    "genre": "it",
    "en": "I noticed the screen flickering.",
    "jp": "画面がちらついていることに気づいた。"
  },
  {
    "id": "extra-366",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had my jacket altered.",
    "jp": "ジャケットのサイズを直してもらった。"
  },
  {
    "id": "extra-367",
    "pattern": "VC08",
    "genre": "work",
    "en": "We got the broken light replaced.",
    "jp": "壊れたライトを交換してもらった。"
  },
  {
    "id": "extra-368",
    "pattern": "VC09",
    "genre": "work",
    "en": "I don't know which route to take.",
    "jp": "どのルートを通ればいいか分からない。"
  },
  {
    "id": "extra-369",
    "pattern": "VC09",
    "genre": "family",
    "en": "She taught me how to cook rice.",
    "jp": "彼女はご飯の炊き方を教えてくれた。"
  },
  {
    "id": "extra-370",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I'm used to getting up early.",
    "jp": "早起きには慣れている。"
  },
  {
    "id": "extra-371",
    "pattern": "VC10",
    "genre": "security",
    "en": "We're responsible for protecting customer data.",
    "jp": "顧客データを守る責任がある。"
  },
  {
    "id": "extra-372",
    "pattern": "S01",
    "genre": "daily",
    "en": "Someone is knocking.",
    "jp": "誰かがノックしている。"
  },
  {
    "id": "extra-373",
    "pattern": "S01",
    "genre": "family",
    "en": "Everyone is ready.",
    "jp": "みんな準備できている。"
  },
  {
    "id": "extra-374",
    "pattern": "S01",
    "genre": "daily",
    "en": "Nothing has changed.",
    "jp": "何も変わっていない。"
  },
  {
    "id": "extra-375",
    "pattern": "S01",
    "genre": "work",
    "en": "Nobody answered.",
    "jp": "誰も返事をしなかった。"
  },
  {
    "id": "extra-376",
    "pattern": "S01",
    "genre": "feelings",
    "en": "Something feels wrong.",
    "jp": "何かおかしい気がする。"
  },
  {
    "id": "extra-377",
    "pattern": "S02",
    "genre": "daily",
    "en": "This chair is comfortable.",
    "jp": "この椅子は座り心地がいい。"
  },
  {
    "id": "extra-378",
    "pattern": "S02",
    "genre": "work",
    "en": "Your order is ready.",
    "jp": "ご注文の品は準備できています。"
  },
  {
    "id": "extra-379",
    "pattern": "S02",
    "genre": "family",
    "en": "Her father retired last year.",
    "jp": "彼女のお父さんは去年退職した。"
  },
  {
    "id": "extra-380",
    "pattern": "S02",
    "genre": "travel",
    "en": "Those seats are taken.",
    "jp": "あの席は埋まっている。"
  },
  {
    "id": "extra-381",
    "pattern": "S02",
    "genre": "it",
    "en": "These files contain personal information.",
    "jp": "これらのファイルには個人情報が入っている。"
  },
  {
    "id": "extra-382",
    "pattern": "S03",
    "genre": "daily",
    "en": "A warm bowl of soup sounds nice.",
    "jp": "温かいスープが一杯あるといいね。"
  },
  {
    "id": "extra-383",
    "pattern": "S03",
    "genre": "work",
    "en": "Several heavy boxes fell over.",
    "jp": "重い箱がいくつか倒れた。"
  },
  {
    "id": "extra-384",
    "pattern": "S03",
    "genre": "family",
    "en": "My younger sister lives alone.",
    "jp": "妹は一人暮らしをしている。"
  },
  {
    "id": "extra-385",
    "pattern": "S03",
    "genre": "it",
    "en": "A new security update is available.",
    "jp": "新しいセキュリティ更新が利用できる。"
  },
  {
    "id": "extra-386",
    "pattern": "S03",
    "genre": "travel",
    "en": "The first morning flight was canceled.",
    "jp": "朝一番の便が欠航した。"
  },
  {
    "id": "extra-387",
    "pattern": "S04",
    "genre": "daily",
    "en": "The food in the fridge smells bad.",
    "jp": "冷蔵庫の中の食べ物が嫌な匂いをしている。"
  },
  {
    "id": "extra-388",
    "pattern": "S04",
    "genre": "work",
    "en": "The truck behind us is empty.",
    "jp": "私たちの後ろのトラックは空だ。"
  },
  {
    "id": "extra-389",
    "pattern": "S04",
    "genre": "family",
    "en": "The boy with glasses is my nephew.",
    "jp": "眼鏡をかけた男の子は私のおいだ。"
  },
  {
    "id": "extra-390",
    "pattern": "S04",
    "genre": "travel",
    "en": "The road to the airport is closed.",
    "jp": "空港へ向かう道路は通行止めだ。"
  },
  {
    "id": "extra-391",
    "pattern": "S04",
    "genre": "it",
    "en": "The button at the bottom opens the menu.",
    "jp": "一番下のボタンでメニューが開く。"
  },
  {
    "id": "extra-392",
    "pattern": "S05",
    "genre": "daily",
    "en": "Coffee and toast are enough for me.",
    "jp": "コーヒーとトーストで十分だ。"
  },
  {
    "id": "extra-393",
    "pattern": "S05",
    "genre": "work",
    "en": "The driver and the warehouse manager agreed.",
    "jp": "運転手と倉庫の責任者は合意した。"
  },
  {
    "id": "extra-394",
    "pattern": "S05",
    "genre": "family",
    "en": "My mother and father are both retired.",
    "jp": "母も父も退職している。"
  },
  {
    "id": "extra-395",
    "pattern": "S05",
    "genre": "it",
    "en": "The monitor and speakers are connected.",
    "jp": "モニターとスピーカーは接続されている。"
  },
  {
    "id": "extra-396",
    "pattern": "S05",
    "genre": "travel",
    "en": "My friend and I missed the bus.",
    "jp": "友人と私はバスに乗り遅れた。"
  },
  {
    "id": "extra-397",
    "pattern": "S06",
    "genre": "daily",
    "en": "The shop that sells fresh bread opens early.",
    "jp": "焼きたてのパンを売る店は早く開く。"
  },
  {
    "id": "extra-398",
    "pattern": "S06",
    "genre": "family",
    "en": "The woman I met yesterday is my cousin.",
    "jp": "昨日会った女性はいとこだ。"
  },
  {
    "id": "extra-399",
    "pattern": "S06",
    "genre": "it",
    "en": "The program that runs in the background uses memory.",
    "jp": "裏で動いているプログラムはメモリを使う。"
  },
  {
    "id": "extra-400",
    "pattern": "S06",
    "genre": "travel",
    "en": "The place where we stayed was quiet.",
    "jp": "泊まった場所は静かだった。"
  },
  {
    "id": "extra-401",
    "pattern": "S07",
    "genre": "daily",
    "en": "Walking every morning helps me relax.",
    "jp": "毎朝散歩すると気分が落ち着く。"
  },
  {
    "id": "extra-402",
    "pattern": "S07",
    "genre": "work",
    "en": "Checking the mirrors takes only a few seconds.",
    "jp": "ミラーの確認には数秒しかかからない。"
  },
  {
    "id": "extra-403",
    "pattern": "S07",
    "genre": "family",
    "en": "Spending time together is important.",
    "jp": "一緒に過ごす時間は大切だ。"
  },
  {
    "id": "extra-404",
    "pattern": "S07",
    "genre": "it",
    "en": "Writing clear code saves time.",
    "jp": "分かりやすいコードを書くと時間を節約できる。"
  },
  {
    "id": "extra-405",
    "pattern": "S07",
    "genre": "feelings",
    "en": "Making mistakes is part of learning.",
    "jp": "間違えることも学習の一部だ。"
  },
  {
    "id": "extra-406",
    "pattern": "S08",
    "genre": "daily",
    "en": "To eat well requires some planning.",
    "jp": "健康的な食事をするにはある程度計画が必要だ。"
  },
  {
    "id": "extra-407",
    "pattern": "S08",
    "genre": "work",
    "en": "To drive safely requires concentration.",
    "jp": "安全に運転するには集中力が必要だ。"
  },
  {
    "id": "extra-408",
    "pattern": "S08",
    "genre": "it",
    "en": "To solve this problem will take time.",
    "jp": "この問題を解決するには時間がかかるだろう。"
  },
  {
    "id": "extra-409",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To admit a mistake takes courage.",
    "jp": "間違いを認めるには勇気がいる。"
  },
  {
    "id": "extra-410",
    "pattern": "S08",
    "genre": "daily",
    "en": "To save money is not always easy.",
    "jp": "お金を貯めるのは必ずしも簡単ではない。"
  },
  {
    "id": "extra-411",
    "pattern": "S09",
    "genre": "daily",
    "en": "What you eat affects your health.",
    "jp": "食べるものは健康に影響する。"
  },
  {
    "id": "extra-412",
    "pattern": "S09",
    "genre": "work",
    "en": "Where we park depends on the situation.",
    "jp": "どこに駐車するかは状況による。"
  },
  {
    "id": "extra-413",
    "pattern": "S09",
    "genre": "feelings",
    "en": "How you feel matters to me.",
    "jp": "あなたがどう感じているかは私にとって大切だ。"
  },
  {
    "id": "extra-414",
    "pattern": "S09",
    "genre": "it",
    "en": "Why the app crashed remains a mystery.",
    "jp": "なぜアプリが落ちたのかはまだ謎だ。"
  },
  {
    "id": "extra-415",
    "pattern": "S10",
    "genre": "family",
    "en": "That everyone arrived safely was a relief.",
    "jp": "みんな無事に着いたことにほっとした。"
  },
  {
    "id": "extra-416",
    "pattern": "S10",
    "genre": "work",
    "en": "That the delivery was late caused problems.",
    "jp": "配送が遅れたことで問題が起きた。"
  },
  {
    "id": "extra-417",
    "pattern": "S10",
    "genre": "it",
    "en": "That the backup failed worried me.",
    "jp": "バックアップが失敗したことが心配だった。"
  },
  {
    "id": "extra-418",
    "pattern": "S10",
    "genre": "feelings",
    "en": "That he apologized made me feel better.",
    "jp": "彼が謝ってくれたので気が楽になった。"
  },
  {
    "id": "extra-419",
    "pattern": "S10",
    "genre": "daily",
    "en": "That the store was closed surprised us.",
    "jp": "店が閉まっていたことに驚いた。"
  },
  {
    "id": "extra-420",
    "pattern": "V01",
    "genre": "daily",
    "en": "I usually eat breakfast at home.",
    "jp": "普段は家で朝食を食べる。"
  },
  {
    "id": "extra-421",
    "pattern": "V01",
    "genre": "work",
    "en": "She checks the schedule every morning.",
    "jp": "彼女は毎朝予定を確認する。"
  },
  {
    "id": "extra-422",
    "pattern": "V01",
    "genre": "family",
    "en": "He helps his parents on weekends.",
    "jp": "彼は週末に両親を手伝う。"
  },
  {
    "id": "extra-423",
    "pattern": "V01",
    "genre": "it",
    "en": "This app stores data locally.",
    "jp": "このアプリはデータを端末内に保存する。"
  },
  {
    "id": "extra-424",
    "pattern": "V01",
    "genre": "daily",
    "en": "I drink water throughout the day.",
    "jp": "一日を通して水を飲む。"
  },
  {
    "id": "extra-425",
    "pattern": "V02",
    "genre": "daily",
    "en": "I bought groceries on my way home.",
    "jp": "帰り道に食料品を買った。"
  },
  {
    "id": "extra-426",
    "pattern": "V02",
    "genre": "work",
    "en": "We unloaded the truck at noon.",
    "jp": "正午にトラックの荷降ろしをした。"
  },
  {
    "id": "extra-427",
    "pattern": "V02",
    "genre": "family",
    "en": "My son lost his school bag.",
    "jp": "息子が通学かばんをなくした。"
  },
  {
    "id": "extra-428",
    "pattern": "V02",
    "genre": "it",
    "en": "I found a bug in the program.",
    "jp": "プログラムに不具合を見つけた。"
  },
  {
    "id": "extra-429",
    "pattern": "V02",
    "genre": "travel",
    "en": "We took the wrong train.",
    "jp": "間違った電車に乗った。"
  },
  {
    "id": "extra-430",
    "pattern": "V03",
    "genre": "daily",
    "en": "I'm getting ready for bed.",
    "jp": "寝る準備をしている。"
  },
  {
    "id": "extra-431",
    "pattern": "V03",
    "genre": "work",
    "en": "They're loading the next shipment.",
    "jp": "次の荷物を積み込んでいる。"
  },
  {
    "id": "extra-432",
    "pattern": "V03",
    "genre": "family",
    "en": "She's talking to her teacher.",
    "jp": "彼女は先生と話している。"
  },
  {
    "id": "extra-433",
    "pattern": "V03",
    "genre": "it",
    "en": "The system is running a test.",
    "jp": "システムがテストを実行している。"
  },
  {
    "id": "extra-434",
    "pattern": "V03",
    "genre": "travel",
    "en": "We're looking for a place to eat.",
    "jp": "食事する場所を探している。"
  },
  {
    "id": "extra-435",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've already paid the bill.",
    "jp": "もう代金を支払った。"
  },
  {
    "id": "extra-436",
    "pattern": "V04",
    "genre": "work",
    "en": "We've delivered all the packages.",
    "jp": "すべての荷物を届け終えた。"
  },
  {
    "id": "extra-437",
    "pattern": "V04",
    "genre": "family",
    "en": "She's never been abroad.",
    "jp": "彼女は海外に行ったことがない。"
  },
  {
    "id": "extra-438",
    "pattern": "V04",
    "genre": "it",
    "en": "I've installed the latest update.",
    "jp": "最新の更新をインストールした。"
  },
  {
    "id": "extra-439",
    "pattern": "V04",
    "genre": "feelings",
    "en": "I've been worried about you.",
    "jp": "ずっとあなたのことを心配していた。"
  },
  {
    "id": "extra-440",
    "pattern": "V05",
    "genre": "daily",
    "en": "I'll wash the dishes tonight.",
    "jp": "今夜は皿を洗うよ。"
  },
  {
    "id": "extra-441",
    "pattern": "V05",
    "genre": "work",
    "en": "I'll send you the delivery details.",
    "jp": "配送の詳細を送ります。"
  },
  {
    "id": "extra-442",
    "pattern": "V05",
    "genre": "family",
    "en": "We'll visit you next month.",
    "jp": "来月会いに行くよ。"
  },
  {
    "id": "extra-443",
    "pattern": "V05",
    "genre": "it",
    "en": "I'll check the settings later.",
    "jp": "後で設定を確認するよ。"
  },
  {
    "id": "extra-444",
    "pattern": "V05",
    "genre": "travel",
    "en": "It'll take about an hour.",
    "jp": "1時間くらいかかるよ。"
  },
  {
    "id": "extra-445",
    "pattern": "V06",
    "genre": "daily",
    "en": "I can carry this myself.",
    "jp": "これは自分で運べる。"
  },
  {
    "id": "extra-446",
    "pattern": "V06",
    "genre": "work",
    "en": "Can you sign here?",
    "jp": "ここに署名してもらえますか？"
  },
  {
    "id": "extra-447",
    "pattern": "V06",
    "genre": "family",
    "en": "My daughter can swim now.",
    "jp": "娘はもう泳げる。"
  },
  {
    "id": "extra-448",
    "pattern": "V06",
    "genre": "it",
    "en": "We can't open this file.",
    "jp": "このファイルを開けない。"
  },
  {
    "id": "extra-449",
    "pattern": "V06",
    "genre": "travel",
    "en": "Can I sit here?",
    "jp": "ここに座ってもいいですか？"
  },
  {
    "id": "extra-450",
    "pattern": "V07",
    "genre": "daily",
    "en": "I have to pay the rent tomorrow.",
    "jp": "明日家賃を払わなければならない。"
  },
  {
    "id": "extra-451",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to wait for permission.",
    "jp": "許可を待たなければならない。"
  },
  {
    "id": "extra-452",
    "pattern": "V07",
    "genre": "family",
    "en": "You don't have to apologize.",
    "jp": "謝らなくていいよ。"
  },
  {
    "id": "extra-453",
    "pattern": "V07",
    "genre": "it",
    "en": "I have to restart the router.",
    "jp": "ルーターを再起動しなければならない。"
  },
  {
    "id": "extra-454",
    "pattern": "V07",
    "genre": "travel",
    "en": "Do I have to show my passport?",
    "jp": "パスポートを見せる必要がありますか？"
  },
  {
    "id": "extra-455",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should drink more water.",
    "jp": "もっと水を飲んだほうがいいよ。"
  },
  {
    "id": "extra-456",
    "pattern": "V08",
    "genre": "work",
    "en": "We should check the address again.",
    "jp": "もう一度住所を確認したほうがいい。"
  },
  {
    "id": "extra-457",
    "pattern": "V08",
    "genre": "family",
    "en": "You should get some sleep.",
    "jp": "少し寝たほうがいいよ。"
  },
  {
    "id": "extra-458",
    "pattern": "V08",
    "genre": "security",
    "en": "You shouldn't share your password.",
    "jp": "パスワードを他人に教えないほうがいい。"
  },
  {
    "id": "extra-459",
    "pattern": "V08",
    "genre": "travel",
    "en": "We should leave before rush hour.",
    "jp": "混雑する前に出発したほうがいい。"
  },
  {
    "id": "extra-460",
    "pattern": "V09",
    "genre": "daily",
    "en": "I'm going to clean the kitchen.",
    "jp": "台所を掃除する予定だ。"
  },
  {
    "id": "extra-461",
    "pattern": "V09",
    "genre": "work",
    "en": "We're going to load the truck first.",
    "jp": "まずトラックに積み込む予定だ。"
  },
  {
    "id": "extra-462",
    "pattern": "V09",
    "genre": "family",
    "en": "She's going to start school in April.",
    "jp": "彼女は4月から学校に通う予定だ。"
  },
  {
    "id": "extra-463",
    "pattern": "V09",
    "genre": "it",
    "en": "I'm going to build a simple website.",
    "jp": "簡単なウェブサイトを作るつもりだ。"
  },
  {
    "id": "extra-464",
    "pattern": "V09",
    "genre": "travel",
    "en": "They're going to stay for a week.",
    "jp": "彼らは1週間滞在する予定だ。"
  },
  {
    "id": "extra-465",
    "pattern": "V10",
    "genre": "daily",
    "en": "The door was left open.",
    "jp": "ドアが開けっぱなしにされていた。"
  },
  {
    "id": "extra-466",
    "pattern": "V10",
    "genre": "work",
    "en": "The shipment was delayed by bad weather.",
    "jp": "悪天候で配送が遅れた。"
  },
  {
    "id": "extra-467",
    "pattern": "V10",
    "genre": "family",
    "en": "The photos were taken last summer.",
    "jp": "写真は去年の夏に撮られた。"
  },
  {
    "id": "extra-468",
    "pattern": "V10",
    "genre": "it",
    "en": "The settings were changed automatically.",
    "jp": "設定が自動的に変更された。"
  },
  {
    "id": "extra-469",
    "pattern": "V10",
    "genre": "travel",
    "en": "Our reservation was confirmed.",
    "jp": "予約が確定した。"
  },
  {
    "id": "extra-470",
    "pattern": "V11",
    "genre": "daily",
    "en": "I put away the clean clothes.",
    "jp": "洗濯済みの服を片付けた。"
  },
  {
    "id": "extra-471",
    "pattern": "V11",
    "genre": "work",
    "en": "The truck broke down on the highway.",
    "jp": "高速道路でトラックが故障した。"
  },
  {
    "id": "extra-472",
    "pattern": "V11",
    "genre": "it",
    "en": "I logged out of my account.",
    "jp": "アカウントからログアウトした。"
  },
  {
    "id": "extra-473",
    "pattern": "V11",
    "genre": "travel",
    "en": "We checked in at the hotel.",
    "jp": "ホテルでチェックインした。"
  },
  {
    "id": "extra-474",
    "pattern": "V12",
    "genre": "daily",
    "en": "I made coffee and read the newspaper.",
    "jp": "コーヒーを入れて新聞を読んだ。"
  },
  {
    "id": "extra-475",
    "pattern": "V12",
    "genre": "work",
    "en": "I checked the load and closed the doors.",
    "jp": "積み荷を確認して扉を閉めた。"
  },
  {
    "id": "extra-476",
    "pattern": "V12",
    "genre": "family",
    "en": "We talked and laughed all evening.",
    "jp": "夕方からずっと話して笑っていた。"
  },
  {
    "id": "extra-477",
    "pattern": "V12",
    "genre": "it",
    "en": "I downloaded the file and opened it.",
    "jp": "ファイルをダウンロードして開いた。"
  },
  {
    "id": "extra-478",
    "pattern": "V12",
    "genre": "travel",
    "en": "We packed our bags and left the hotel.",
    "jp": "荷物をまとめてホテルを出た。"
  },
  {
    "id": "extra-479",
    "pattern": "O01",
    "genre": "daily",
    "en": "I bought it yesterday.",
    "jp": "昨日それを買った。"
  },
  {
    "id": "extra-480",
    "pattern": "O01",
    "genre": "family",
    "en": "She called me last night.",
    "jp": "昨夜彼女から電話があった。"
  },
  {
    "id": "extra-481",
    "pattern": "O01",
    "genre": "work",
    "en": "Please help us.",
    "jp": "私たちを手伝ってください。"
  },
  {
    "id": "extra-482",
    "pattern": "O01",
    "genre": "feelings",
    "en": "I believe you.",
    "jp": "あなたを信じている。"
  },
  {
    "id": "extra-483",
    "pattern": "O01",
    "genre": "daily",
    "en": "I forgot everything.",
    "jp": "全部忘れてしまった。"
  },
  {
    "id": "extra-484",
    "pattern": "O02",
    "genre": "daily",
    "en": "I need this ticket.",
    "jp": "この切符が必要だ。"
  },
  {
    "id": "extra-485",
    "pattern": "O02",
    "genre": "work",
    "en": "Please check the invoice.",
    "jp": "請求書を確認してください。"
  },
  {
    "id": "extra-486",
    "pattern": "O02",
    "genre": "family",
    "en": "He borrowed his father's car.",
    "jp": "彼は父親の車を借りた。"
  },
  {
    "id": "extra-487",
    "pattern": "O02",
    "genre": "it",
    "en": "I changed my password.",
    "jp": "パスワードを変更した。"
  },
  {
    "id": "extra-488",
    "pattern": "O02",
    "genre": "travel",
    "en": "We missed our flight.",
    "jp": "私たちは乗るはずの飛行機に乗り遅れた。"
  },
  {
    "id": "extra-489",
    "pattern": "O03",
    "genre": "daily",
    "en": "I bought a cheap digital watch.",
    "jp": "安いデジタル腕時計を買った。"
  },
  {
    "id": "extra-490",
    "pattern": "O03",
    "genre": "work",
    "en": "We need two large cardboard boxes.",
    "jp": "大きな段ボール箱が2つ必要だ。"
  },
  {
    "id": "extra-491",
    "pattern": "O03",
    "genre": "family",
    "en": "She made a delicious birthday cake.",
    "jp": "彼女はおいしい誕生日ケーキを作った。"
  },
  {
    "id": "extra-492",
    "pattern": "O03",
    "genre": "it",
    "en": "I found a useful free tool.",
    "jp": "役立つ無料ツールを見つけた。"
  },
  {
    "id": "extra-493",
    "pattern": "O03",
    "genre": "travel",
    "en": "We booked a small seaside hotel.",
    "jp": "海辺の小さなホテルを予約した。"
  },
  {
    "id": "extra-494",
    "pattern": "O04",
    "genre": "daily",
    "en": "I washed the dishes in the sink.",
    "jp": "流しにあった皿を洗った。"
  },
  {
    "id": "extra-495",
    "pattern": "O04",
    "genre": "work",
    "en": "We moved the boxes near the door.",
    "jp": "ドアのそばにあった箱を移動させた。"
  },
  {
    "id": "extra-496",
    "pattern": "O04",
    "genre": "family",
    "en": "I recognized the boy with the red hat.",
    "jp": "赤い帽子の男の子が誰か分かった。"
  },
  {
    "id": "extra-497",
    "pattern": "O04",
    "genre": "it",
    "en": "Open the file on your desktop.",
    "jp": "デスクトップにあるファイルを開いて。"
  },
  {
    "id": "extra-498",
    "pattern": "O04",
    "genre": "travel",
    "en": "I photographed the bridge over the river.",
    "jp": "川に架かる橋の写真を撮った。"
  },
  {
    "id": "extra-499",
    "pattern": "O05",
    "genre": "daily",
    "en": "I bought eggs and bread.",
    "jp": "卵とパンを買った。"
  },
  {
    "id": "extra-500",
    "pattern": "O05",
    "genre": "work",
    "en": "We checked the tires and brakes.",
    "jp": "タイヤとブレーキを確認した。"
  },
  {
    "id": "extra-501",
    "pattern": "O05",
    "genre": "family",
    "en": "I invited my parents and my brother.",
    "jp": "両親と兄を招待した。"
  },
  {
    "id": "extra-502",
    "pattern": "O05",
    "genre": "it",
    "en": "I use a laptop and a tablet.",
    "jp": "ノートパソコンとタブレットを使っている。"
  },
  {
    "id": "extra-503",
    "pattern": "O05",
    "genre": "travel",
    "en": "We visited Kyoto and Osaka.",
    "jp": "京都と大阪を訪れた。"
  },
  {
    "id": "extra-504",
    "pattern": "O06",
    "genre": "daily",
    "en": "I ate the sandwich she made.",
    "jp": "彼女が作ったサンドイッチを食べた。"
  },
  {
    "id": "extra-505",
    "pattern": "O06",
    "genre": "work",
    "en": "I called the customer who placed the order.",
    "jp": "注文した顧客に電話した。"
  },
  {
    "id": "extra-506",
    "pattern": "O06",
    "genre": "family",
    "en": "I met the teacher who helped my son.",
    "jp": "息子を助けてくれた先生に会った。"
  },
  {
    "id": "extra-507",
    "pattern": "O06",
    "genre": "it",
    "en": "I deleted the files that I no longer needed.",
    "jp": "もう必要ないファイルを削除した。"
  },
  {
    "id": "extra-508",
    "pattern": "O06",
    "genre": "travel",
    "en": "We visited the town where my father grew up.",
    "jp": "父が育った町を訪れた。"
  },
  {
    "id": "extra-509",
    "pattern": "O07",
    "genre": "daily",
    "en": "I enjoy reading before bed.",
    "jp": "寝る前に読書するのが好きだ。"
  },
  {
    "id": "extra-510",
    "pattern": "O07",
    "genre": "work",
    "en": "I finished checking the documents.",
    "jp": "書類の確認が終わった。"
  },
  {
    "id": "extra-511",
    "pattern": "O07",
    "genre": "family",
    "en": "She loves playing with her dog.",
    "jp": "彼女は犬と遊ぶのが大好きだ。"
  },
  {
    "id": "extra-512",
    "pattern": "O07",
    "genre": "it",
    "en": "I avoid installing unknown apps.",
    "jp": "知らないアプリをインストールするのは避けている。"
  },
  {
    "id": "extra-513",
    "pattern": "O07",
    "genre": "feelings",
    "en": "I miss spending time with my friends.",
    "jp": "友人たちと過ごせなくて寂しい。"
  },
  {
    "id": "extra-514",
    "pattern": "O08",
    "genre": "daily",
    "en": "I decided to cook at home.",
    "jp": "家で料理することに決めた。"
  },
  {
    "id": "extra-515",
    "pattern": "O08",
    "genre": "work",
    "en": "I promised to deliver it tomorrow.",
    "jp": "明日届けると約束した。"
  },
  {
    "id": "extra-516",
    "pattern": "O08",
    "genre": "family",
    "en": "We hope to see you soon.",
    "jp": "近いうちにお会いできるといいですね。"
  },
  {
    "id": "extra-517",
    "pattern": "O08",
    "genre": "it",
    "en": "I managed to recover the file.",
    "jp": "何とかファイルを復元できた。"
  },
  {
    "id": "extra-518",
    "pattern": "O08",
    "genre": "travel",
    "en": "We chose to walk to the station.",
    "jp": "駅まで歩くことにした。"
  },
  {
    "id": "extra-519",
    "pattern": "O09",
    "genre": "daily",
    "en": "I don't know what she wants.",
    "jp": "彼女が何を欲しがっているか分からない。"
  },
  {
    "id": "extra-520",
    "pattern": "O09",
    "genre": "work",
    "en": "I know when the warehouse opens.",
    "jp": "倉庫がいつ開くか知っている。"
  },
  {
    "id": "extra-521",
    "pattern": "O09",
    "genre": "it",
    "en": "I understand how this program works.",
    "jp": "このプログラムの仕組みが分かる。"
  },
  {
    "id": "extra-522",
    "pattern": "O10",
    "genre": "daily",
    "en": "I forgot that today was a holiday.",
    "jp": "今日が祝日だったことを忘れていた。"
  },
  {
    "id": "extra-523",
    "pattern": "O10",
    "genre": "work",
    "en": "I heard that the delivery was postponed.",
    "jp": "配送が延期されたと聞いた。"
  },
  {
    "id": "extra-524",
    "pattern": "O10",
    "genre": "feelings",
    "en": "I believe that things will get better.",
    "jp": "状況は良くなると信じている。"
  },
  {
    "id": "extra-525",
    "pattern": "O10",
    "genre": "it",
    "en": "I noticed that the screen was frozen.",
    "jp": "画面が固まっていることに気づいた。"
  },
  {
    "id": "extra-526",
    "pattern": "C01",
    "genre": "daily",
    "en": "The bread smells wonderful.",
    "jp": "パンがとてもいい匂いをしている。"
  },
  {
    "id": "extra-527",
    "pattern": "C01",
    "genre": "work",
    "en": "The road looks dangerous.",
    "jp": "道路が危険そうに見える。"
  },
  {
    "id": "extra-528",
    "pattern": "C01",
    "genre": "family",
    "en": "My son seems happy.",
    "jp": "息子は嬉しそうだ。"
  },
  {
    "id": "extra-529",
    "pattern": "C01",
    "genre": "it",
    "en": "The screen went black.",
    "jp": "画面が真っ暗になった。"
  },
  {
    "id": "extra-530",
    "pattern": "C01",
    "genre": "feelings",
    "en": "I feel nervous.",
    "jp": "緊張している。"
  },
  {
    "id": "extra-531",
    "pattern": "C02",
    "genre": "daily",
    "en": "The water is quite cold.",
    "jp": "水はかなり冷たい。"
  },
  {
    "id": "extra-532",
    "pattern": "C02",
    "genre": "work",
    "en": "I'm a little sleepy.",
    "jp": "少し眠い。"
  },
  {
    "id": "extra-533",
    "pattern": "C02",
    "genre": "family",
    "en": "She's really excited.",
    "jp": "彼女は本当に楽しみにしている。"
  },
  {
    "id": "extra-534",
    "pattern": "C02",
    "genre": "it",
    "en": "The connection is extremely slow.",
    "jp": "接続がものすごく遅い。"
  },
  {
    "id": "extra-535",
    "pattern": "C02",
    "genre": "travel",
    "en": "The room is not warm enough.",
    "jp": "部屋は十分に暖かくない。"
  },
  {
    "id": "extra-536",
    "pattern": "C03",
    "genre": "daily",
    "en": "That's my umbrella.",
    "jp": "それは私の傘です。"
  },
  {
    "id": "extra-537",
    "pattern": "C03",
    "genre": "work",
    "en": "He became a manager last spring.",
    "jp": "彼は去年の春に管理職になった。"
  },
  {
    "id": "extra-538",
    "pattern": "C03",
    "genre": "family",
    "en": "She's my cousin.",
    "jp": "彼女はいとこです。"
  },
  {
    "id": "extra-539",
    "pattern": "C03",
    "genre": "it",
    "en": "This is a backup file.",
    "jp": "これはバックアップファイルです。"
  },
  {
    "id": "extra-540",
    "pattern": "C03",
    "genre": "travel",
    "en": "That's our hotel.",
    "jp": "あれが私たちのホテルだ。"
  },
  {
    "id": "extra-541",
    "pattern": "C04",
    "genre": "daily",
    "en": "This is a useful kitchen tool.",
    "jp": "これは便利な調理器具だ。"
  },
  {
    "id": "extra-542",
    "pattern": "C04",
    "genre": "work",
    "en": "He's a reliable delivery driver.",
    "jp": "彼は信頼できる配送ドライバーだ。"
  },
  {
    "id": "extra-543",
    "pattern": "C04",
    "genre": "family",
    "en": "She's a very caring mother.",
    "jp": "彼女はとても思いやりのある母親だ。"
  },
  {
    "id": "extra-544",
    "pattern": "C04",
    "genre": "it",
    "en": "It's a simple password manager.",
    "jp": "これはシンプルなパスワード管理ソフトだ。"
  },
  {
    "id": "extra-545",
    "pattern": "C04",
    "genre": "travel",
    "en": "It's a popular tourist destination.",
    "jp": "ここは人気の観光地だ。"
  },
  {
    "id": "extra-546",
    "pattern": "C05",
    "genre": "daily",
    "en": "The soup is hot and spicy.",
    "jp": "スープは熱くて辛い。"
  },
  {
    "id": "extra-547",
    "pattern": "C05",
    "genre": "work",
    "en": "The warehouse is large and well organized.",
    "jp": "倉庫は広く整理されている。"
  },
  {
    "id": "extra-548",
    "pattern": "C05",
    "genre": "family",
    "en": "My daughter is cheerful and curious.",
    "jp": "娘は明るく好奇心旺盛だ。"
  },
  {
    "id": "extra-549",
    "pattern": "C05",
    "genre": "it",
    "en": "The app is fast and easy to use.",
    "jp": "アプリは速くて使いやすい。"
  },
  {
    "id": "extra-550",
    "pattern": "C05",
    "genre": "travel",
    "en": "The beach is quiet and beautiful.",
    "jp": "海岸は静かで美しい。"
  },
  {
    "id": "extra-551",
    "pattern": "C06",
    "genre": "daily",
    "en": "I'm satisfied with my purchase.",
    "jp": "買ったものに満足している。"
  },
  {
    "id": "extra-552",
    "pattern": "C06",
    "genre": "work",
    "en": "I'm responsible for the delivery.",
    "jp": "私はその配送を担当している。"
  },
  {
    "id": "extra-553",
    "pattern": "C06",
    "genre": "family",
    "en": "She's worried about her son.",
    "jp": "彼女は息子を心配している。"
  },
  {
    "id": "extra-554",
    "pattern": "C06",
    "genre": "it",
    "en": "I'm familiar with this software.",
    "jp": "このソフトには慣れている。"
  },
  {
    "id": "extra-555",
    "pattern": "C06",
    "genre": "feelings",
    "en": "I'm grateful for your support.",
    "jp": "あなたの支えに感謝している。"
  },
  {
    "id": "extra-556",
    "pattern": "C07",
    "genre": "daily",
    "en": "My favorite pastime is gardening.",
    "jp": "一番好きな趣味は園芸だ。"
  },
  {
    "id": "extra-557",
    "pattern": "C07",
    "genre": "work",
    "en": "The first step is checking the address.",
    "jp": "最初にすることは住所の確認だ。"
  },
  {
    "id": "extra-558",
    "pattern": "C07",
    "genre": "family",
    "en": "His favorite activity is playing with his dog.",
    "jp": "彼が一番好きなのは犬と遊ぶことだ。"
  },
  {
    "id": "extra-559",
    "pattern": "C07",
    "genre": "it",
    "en": "The main task is testing the software.",
    "jp": "主な作業はソフトのテストだ。"
  },
  {
    "id": "extra-560",
    "pattern": "C07",
    "genre": "feelings",
    "en": "The best part is meeting new people.",
    "jp": "一番楽しいのは新しい人に会うことだ。"
  },
  {
    "id": "extra-561",
    "pattern": "C08",
    "genre": "daily",
    "en": "My plan is to save more money.",
    "jp": "もっと貯金するつもりだ。"
  },
  {
    "id": "extra-562",
    "pattern": "C08",
    "genre": "work",
    "en": "The next step is to check the goods.",
    "jp": "次の手順は商品の確認だ。"
  },
  {
    "id": "extra-563",
    "pattern": "C08",
    "genre": "family",
    "en": "Our hope is to spend more time together.",
    "jp": "もっと一緒に過ごせたらと思っている。"
  },
  {
    "id": "extra-564",
    "pattern": "C08",
    "genre": "it",
    "en": "The easiest way is to restart the app.",
    "jp": "一番簡単な方法はアプリの再起動だ。"
  },
  {
    "id": "extra-565",
    "pattern": "C08",
    "genre": "travel",
    "en": "Our plan is to visit three cities.",
    "jp": "3つの都市を訪れる予定だ。"
  },
  {
    "id": "extra-566",
    "pattern": "C09",
    "genre": "daily",
    "en": "This is where I usually shop.",
    "jp": "普段はここで買い物をする。"
  },
  {
    "id": "extra-567",
    "pattern": "C09",
    "genre": "work",
    "en": "That's what the customer ordered.",
    "jp": "それが顧客の注文したものだ。"
  },
  {
    "id": "extra-568",
    "pattern": "C09",
    "genre": "family",
    "en": "That's how my mother makes soup.",
    "jp": "母はそうやってスープを作る。"
  },
  {
    "id": "extra-569",
    "pattern": "C09",
    "genre": "it",
    "en": "This is how the system works.",
    "jp": "これがシステムの動く仕組みだ。"
  },
  {
    "id": "extra-570",
    "pattern": "C09",
    "genre": "feelings",
    "en": "That's why I didn't call.",
    "jp": "だから電話しなかったんだ。"
  },
  {
    "id": "extra-571",
    "pattern": "C10",
    "genre": "daily",
    "en": "The trouble is that I lost my keys.",
    "jp": "困ったことに鍵をなくした。"
  },
  {
    "id": "extra-572",
    "pattern": "C10",
    "genre": "work",
    "en": "The good news is that we're ahead of schedule.",
    "jp": "幸い予定より早く進んでいる。"
  },
  {
    "id": "extra-573",
    "pattern": "C10",
    "genre": "family",
    "en": "My concern is that he's not getting enough sleep.",
    "jp": "心配なのは彼が十分に寝ていないことだ。"
  },
  {
    "id": "extra-574",
    "pattern": "C10",
    "genre": "it",
    "en": "The problem is that we can't connect to the server.",
    "jp": "問題はサーバーに接続できないことだ。"
  },
  {
    "id": "extra-575",
    "pattern": "C10",
    "genre": "feelings",
    "en": "The truth is that I'm scared.",
    "jp": "実は怖いんだ。"
  },
  {
    "id": "extra-576",
    "pattern": "M01",
    "genre": "daily",
    "en": "I bought this last week.",
    "jp": "先週これを買った。"
  },
  {
    "id": "extra-577",
    "pattern": "M01",
    "genre": "work",
    "en": "The truck arrived at midnight.",
    "jp": "トラックは真夜中に着いた。"
  },
  {
    "id": "extra-578",
    "pattern": "M01",
    "genre": "family",
    "en": "We'll meet on Sunday.",
    "jp": "日曜日に会う予定だ。"
  },
  {
    "id": "extra-579",
    "pattern": "M01",
    "genre": "it",
    "en": "The system crashed this afternoon.",
    "jp": "今日の午後システムが落ちた。"
  },
  {
    "id": "extra-580",
    "pattern": "M01",
    "genre": "travel",
    "en": "Our flight leaves at eight.",
    "jp": "飛行機は8時に出発する。"
  },
  {
    "id": "extra-581",
    "pattern": "M02",
    "genre": "daily",
    "en": "I left my phone on the table.",
    "jp": "テーブルの上にスマホを置いてきた。"
  },
  {
    "id": "extra-582",
    "pattern": "M02",
    "genre": "work",
    "en": "Please wait outside the gate.",
    "jp": "門の外で待ってください。"
  },
  {
    "id": "extra-583",
    "pattern": "M02",
    "genre": "family",
    "en": "My parents live in Fukuoka.",
    "jp": "両親は福岡に住んでいる。"
  },
  {
    "id": "extra-584",
    "pattern": "M02",
    "genre": "it",
    "en": "The files are stored on this computer.",
    "jp": "ファイルはこのパソコンに保存されている。"
  },
  {
    "id": "extra-585",
    "pattern": "M02",
    "genre": "travel",
    "en": "We met in front of the museum.",
    "jp": "博物館の前で会った。"
  },
  {
    "id": "extra-586",
    "pattern": "M03",
    "genre": "daily",
    "en": "I usually cook dinner at home.",
    "jp": "普段は家で夕食を作る。"
  },
  {
    "id": "extra-587",
    "pattern": "M03",
    "genre": "work",
    "en": "I check the oil every week.",
    "jp": "毎週オイルを確認する。"
  },
  {
    "id": "extra-588",
    "pattern": "M03",
    "genre": "family",
    "en": "We visit our grandparents once a month.",
    "jp": "月に1回祖父母を訪ねる。"
  },
  {
    "id": "extra-589",
    "pattern": "M03",
    "genre": "it",
    "en": "The app checks for updates daily.",
    "jp": "アプリは毎日更新を確認する。"
  },
  {
    "id": "extra-590",
    "pattern": "M03",
    "genre": "travel",
    "en": "I hardly ever travel by plane.",
    "jp": "飛行機で旅行することはほとんどない。"
  },
  {
    "id": "extra-591",
    "pattern": "M04",
    "genre": "daily",
    "en": "I cut the paper with scissors.",
    "jp": "はさみで紙を切った。"
  },
  {
    "id": "extra-592",
    "pattern": "M04",
    "genre": "work",
    "en": "We moved the goods using a forklift.",
    "jp": "フォークリフトを使って商品を運んだ。"
  },
  {
    "id": "extra-593",
    "pattern": "M04",
    "genre": "family",
    "en": "We kept in touch by phone.",
    "jp": "電話で連絡を取り合った。"
  },
  {
    "id": "extra-594",
    "pattern": "M04",
    "genre": "it",
    "en": "I transferred the files using a USB cable.",
    "jp": "USBケーブルでファイルを転送した。"
  },
  {
    "id": "extra-595",
    "pattern": "M04",
    "genre": "travel",
    "en": "We explored the town on foot.",
    "jp": "歩いて町を見て回った。"
  },
  {
    "id": "extra-596",
    "pattern": "M05",
    "genre": "daily",
    "en": "Please turn the volume down a little.",
    "jp": "音量を少し下げてください。"
  },
  {
    "id": "extra-597",
    "pattern": "M05",
    "genre": "work",
    "en": "Drive very carefully on this road.",
    "jp": "この道路では十分注意して運転してください。"
  },
  {
    "id": "extra-598",
    "pattern": "M05",
    "genre": "family",
    "en": "I miss you so much.",
    "jp": "あなたにすごく会いたい。"
  },
  {
    "id": "extra-599",
    "pattern": "M05",
    "genre": "it",
    "en": "The update finished surprisingly quickly.",
    "jp": "更新は驚くほど早く終わった。"
  },
  {
    "id": "extra-600",
    "pattern": "M05",
    "genre": "feelings",
    "en": "I completely agree with you.",
    "jp": "あなたに全面的に賛成だ。"
  },
  {
    "id": "extra-601",
    "pattern": "M06",
    "genre": "daily",
    "en": "I slept for eight hours.",
    "jp": "8時間寝た。"
  },
  {
    "id": "extra-602",
    "pattern": "M06",
    "genre": "work",
    "en": "We waited there for thirty minutes.",
    "jp": "そこで30分待った。"
  },
  {
    "id": "extra-603",
    "pattern": "M06",
    "genre": "family",
    "en": "They've been married for twenty years.",
    "jp": "結婚して20年になる。"
  },
  {
    "id": "extra-604",
    "pattern": "M06",
    "genre": "it",
    "en": "The test ran for five minutes.",
    "jp": "テストは5分間実行された。"
  },
  {
    "id": "extra-605",
    "pattern": "M06",
    "genre": "travel",
    "en": "We stayed there for a week.",
    "jp": "そこに1週間滞在した。"
  },
  {
    "id": "extra-606",
    "pattern": "M07",
    "genre": "daily",
    "en": "I went to the store to buy milk.",
    "jp": "牛乳を買いに店へ行った。"
  },
  {
    "id": "extra-607",
    "pattern": "M07",
    "genre": "work",
    "en": "I called the office to confirm the schedule.",
    "jp": "予定を確認するため事務所に電話した。"
  },
  {
    "id": "extra-608",
    "pattern": "M07",
    "genre": "family",
    "en": "I saved money to buy my son a gift.",
    "jp": "息子にプレゼントを買うため貯金した。"
  },
  {
    "id": "extra-609",
    "pattern": "M07",
    "genre": "it",
    "en": "I wrote a script to automate the task.",
    "jp": "作業を自動化するためスクリプトを書いた。"
  },
  {
    "id": "extra-610",
    "pattern": "M07",
    "genre": "travel",
    "en": "We arrived early to avoid the crowds.",
    "jp": "混雑を避けるため早く着いた。"
  },
  {
    "id": "extra-611",
    "pattern": "M08",
    "genre": "daily",
    "en": "I opened the window because it was hot.",
    "jp": "暑かったので窓を開けた。"
  },
  {
    "id": "extra-612",
    "pattern": "M08",
    "genre": "work",
    "en": "We stopped because the engine overheated.",
    "jp": "エンジンが過熱したので停車した。"
  },
  {
    "id": "extra-613",
    "pattern": "M08",
    "genre": "family",
    "en": "She cried because she missed her mother.",
    "jp": "母親に会いたくて彼女は泣いた。"
  },
  {
    "id": "extra-614",
    "pattern": "M08",
    "genre": "it",
    "en": "I changed the cable because it was damaged.",
    "jp": "ケーブルが壊れていたので交換した。"
  },
  {
    "id": "extra-615",
    "pattern": "M08",
    "genre": "travel",
    "en": "We took a taxi because it was raining.",
    "jp": "雨だったのでタクシーに乗った。"
  },
  {
    "id": "extra-616",
    "pattern": "M09",
    "genre": "daily",
    "en": "I'll cook dinner if you're hungry.",
    "jp": "お腹が空いているなら夕食を作るよ。"
  },
  {
    "id": "extra-617",
    "pattern": "M09",
    "genre": "work",
    "en": "Let me know if the schedule changes.",
    "jp": "予定が変わったら知らせて。"
  },
  {
    "id": "extra-618",
    "pattern": "M09",
    "genre": "family",
    "en": "You can stay here if you want.",
    "jp": "よければここに泊まっていいよ。"
  },
  {
    "id": "extra-619",
    "pattern": "M09",
    "genre": "it",
    "en": "Try another port if this one doesn't work.",
    "jp": "ここが使えなければ別のポートを試して。"
  },
  {
    "id": "extra-620",
    "pattern": "M09",
    "genre": "travel",
    "en": "We'll go tomorrow if the weather is good.",
    "jp": "天気が良ければ明日行く。"
  },
  {
    "id": "extra-621",
    "pattern": "M10",
    "genre": "daily",
    "en": "I drink coffee when I wake up.",
    "jp": "起きたらコーヒーを飲む。"
  },
  {
    "id": "extra-622",
    "pattern": "M10",
    "genre": "work",
    "en": "The alarm went off when I opened the door.",
    "jp": "ドアを開けたとき警報が鳴った。"
  },
  {
    "id": "extra-623",
    "pattern": "M10",
    "genre": "family",
    "en": "She smiled when she saw me.",
    "jp": "私を見たとき彼女は笑顔になった。"
  },
  {
    "id": "extra-624",
    "pattern": "M10",
    "genre": "it",
    "en": "The error appears when I start the app.",
    "jp": "アプリを起動するとエラーが出る。"
  },
  {
    "id": "extra-625",
    "pattern": "M10",
    "genre": "travel",
    "en": "We'll eat when we arrive.",
    "jp": "着いたら食事をしよう。"
  },
  {
    "id": "extra-626",
    "pattern": "M11",
    "genre": "daily",
    "en": "I wash my face before going to bed.",
    "jp": "寝る前に顔を洗う。"
  },
  {
    "id": "extra-627",
    "pattern": "M11",
    "genre": "work",
    "en": "I took a break after unloading the truck.",
    "jp": "荷降ろしの後に休憩した。"
  },
  {
    "id": "extra-628",
    "pattern": "M11",
    "genre": "family",
    "en": "We talked after the children went to bed.",
    "jp": "子どもたちが寝た後に話した。"
  },
  {
    "id": "extra-629",
    "pattern": "M11",
    "genre": "it",
    "en": "Back up your data before updating the system.",
    "jp": "システム更新前にデータをバックアップして。"
  },
  {
    "id": "extra-630",
    "pattern": "M11",
    "genre": "travel",
    "en": "We bought tickets before boarding the train.",
    "jp": "電車に乗る前に切符を買った。"
  },
  {
    "id": "extra-631",
    "pattern": "M12",
    "genre": "daily",
    "en": "I listened to the radio while I cleaned.",
    "jp": "掃除をしながらラジオを聞いた。"
  },
  {
    "id": "extra-632",
    "pattern": "M12",
    "genre": "work",
    "en": "I checked the paperwork while I waited.",
    "jp": "待っている間に書類を確認した。"
  },
  {
    "id": "extra-633",
    "pattern": "M12",
    "genre": "family",
    "en": "He watched the children while she went shopping.",
    "jp": "彼女が買い物に行っている間、彼は子どもたちの面倒を見た。"
  },
  {
    "id": "extra-634",
    "pattern": "M12",
    "genre": "it",
    "en": "Don't turn off the computer while it's updating.",
    "jp": "更新中はパソコンの電源を切らないで。"
  },
  {
    "id": "extra-635",
    "pattern": "M12",
    "genre": "travel",
    "en": "We took photos while we walked around the town.",
    "jp": "町を歩きながら写真を撮った。"
  },
  {
    "id": "extra-636",
    "pattern": "S01",
    "genre": "daily",
    "en": "Everybody laughed.",
    "jp": "みんなが笑った。"
  },
  {
    "id": "extra-637",
    "pattern": "S01",
    "genre": "work",
    "en": "We are ready to leave.",
    "jp": "私たちは出発する準備ができている。"
  },
  {
    "id": "extra-638",
    "pattern": "S01",
    "genre": "feelings",
    "en": "Nothing seems easy today.",
    "jp": "今日は何をするにも難しく感じる。"
  },
  {
    "id": "extra-639",
    "pattern": "S02",
    "genre": "daily",
    "en": "That clock is five minutes fast.",
    "jp": "あの時計は5分進んでいる。"
  },
  {
    "id": "extra-640",
    "pattern": "S02",
    "genre": "work",
    "en": "Their shipment arrived safely.",
    "jp": "彼らの荷物は無事に届いた。"
  },
  {
    "id": "extra-641",
    "pattern": "S02",
    "genre": "it",
    "en": "This update fixes several bugs.",
    "jp": "この更新でいくつかの不具合が修正される。"
  },
  {
    "id": "extra-642",
    "pattern": "S03",
    "genre": "daily",
    "en": "A freshly baked loaf smells wonderful.",
    "jp": "焼きたてのパンはとてもいい匂いがする。"
  },
  {
    "id": "extra-643",
    "pattern": "S03",
    "genre": "work",
    "en": "Two experienced drivers joined our team.",
    "jp": "経験豊富な運転手が2人、チームに加わった。"
  },
  {
    "id": "extra-644",
    "pattern": "S03",
    "genre": "it",
    "en": "My old wireless keyboard stopped working.",
    "jp": "古い無線キーボードが動かなくなった。"
  },
  {
    "id": "extra-645",
    "pattern": "S04",
    "genre": "daily",
    "en": "The milk in this bottle is still fresh.",
    "jp": "この瓶の牛乳はまだ新鮮だ。"
  },
  {
    "id": "extra-646",
    "pattern": "S04",
    "genre": "work",
    "en": "The pallets near the loading dock are damaged.",
    "jp": "積み込み場の近くのパレットは壊れている。"
  },
  {
    "id": "extra-647",
    "pattern": "S04",
    "genre": "travel",
    "en": "The train from Osaka has arrived.",
    "jp": "大阪からの電車が到着した。"
  },
  {
    "id": "extra-648",
    "pattern": "S05",
    "genre": "daily",
    "en": "Rice and vegetables are on the menu.",
    "jp": "ご飯と野菜がメニューにある。"
  },
  {
    "id": "extra-649",
    "pattern": "S05",
    "genre": "family",
    "en": "My aunt and uncle live overseas.",
    "jp": "おばとおじは海外に住んでいる。"
  },
  {
    "id": "extra-650",
    "pattern": "S05",
    "genre": "it",
    "en": "The camera and microphone work fine.",
    "jp": "カメラとマイクは正常に動く。"
  },
  {
    "id": "extra-651",
    "pattern": "S06",
    "genre": "daily",
    "en": "The jacket I ordered finally arrived.",
    "jp": "注文したジャケットがようやく届いた。"
  },
  {
    "id": "extra-652",
    "pattern": "S06",
    "genre": "work",
    "en": "The customer who called earlier needs help.",
    "jp": "先ほど電話をくださったお客様がお困りです。"
  },
  {
    "id": "extra-653",
    "pattern": "S06",
    "genre": "it",
    "en": "The file that contains the settings is missing.",
    "jp": "設定が入っているファイルが見当たらない。"
  },
  {
    "id": "extra-654",
    "pattern": "S07",
    "genre": "daily",
    "en": "Cooking at home saves money.",
    "jp": "自炊するとお金を節約できる。"
  },
  {
    "id": "extra-655",
    "pattern": "S07",
    "genre": "work",
    "en": "Driving in heavy rain requires extra care.",
    "jp": "大雨の中で運転するにはいつも以上の注意が必要だ。"
  },
  {
    "id": "extra-656",
    "pattern": "S07",
    "genre": "it",
    "en": "Learning to code takes practice.",
    "jp": "プログラミングを学ぶには練習が必要だ。"
  },
  {
    "id": "extra-657",
    "pattern": "S08",
    "genre": "daily",
    "en": "To live alone can be challenging.",
    "jp": "一人暮らしは大変なこともある。"
  },
  {
    "id": "extra-658",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To forgive someone takes strength.",
    "jp": "誰かを許すには強さが必要だ。"
  },
  {
    "id": "extra-659",
    "pattern": "S08",
    "genre": "it",
    "en": "To maintain this system requires experience.",
    "jp": "このシステムを維持するには経験が必要だ。"
  },
  {
    "id": "extra-660",
    "pattern": "S09",
    "genre": "daily",
    "en": "What you do next is up to you.",
    "jp": "次に何をするかはあなた次第だ。"
  },
  {
    "id": "extra-661",
    "pattern": "S09",
    "genre": "work",
    "en": "When the goods arrive depends on traffic.",
    "jp": "荷物がいつ届くかは交通状況による。"
  },
  {
    "id": "extra-662",
    "pattern": "S09",
    "genre": "it",
    "en": "How the software handles errors is important.",
    "jp": "ソフトがエラーをどう処理するかは重要だ。"
  },
  {
    "id": "extra-663",
    "pattern": "S10",
    "genre": "daily",
    "en": "That the shop accepted cash only was inconvenient.",
    "jp": "その店が現金しか受け付けなかったのは不便だった。"
  },
  {
    "id": "extra-664",
    "pattern": "S10",
    "genre": "work",
    "en": "That no goods were damaged was good news.",
    "jp": "商品が一つも破損していなかったのは良い知らせだった。"
  },
  {
    "id": "extra-665",
    "pattern": "S10",
    "genre": "feelings",
    "en": "That you came all this way means a lot to me.",
    "jp": "わざわざここまで来てくれたことが本当に嬉しい。"
  },
  {
    "id": "extra-666",
    "pattern": "V01",
    "genre": "daily",
    "en": "I take the stairs whenever possible.",
    "jp": "できるだけ階段を使う。"
  },
  {
    "id": "extra-667",
    "pattern": "V01",
    "genre": "work",
    "en": "He handles customer complaints.",
    "jp": "彼は顧客からの苦情に対応する。"
  },
  {
    "id": "extra-668",
    "pattern": "V01",
    "genre": "it",
    "en": "The system sends a notification every hour.",
    "jp": "システムは1時間ごとに通知を送る。"
  },
  {
    "id": "extra-669",
    "pattern": "V02",
    "genre": "daily",
    "en": "I spilled coffee on my shirt.",
    "jp": "シャツにコーヒーをこぼした。"
  },
  {
    "id": "extra-670",
    "pattern": "V02",
    "genre": "work",
    "en": "We received the wrong shipment.",
    "jp": "間違った荷物を受け取った。"
  },
  {
    "id": "extra-671",
    "pattern": "V02",
    "genre": "it",
    "en": "I changed the default settings.",
    "jp": "初期設定を変更した。"
  },
  {
    "id": "extra-672",
    "pattern": "V03",
    "genre": "daily",
    "en": "I'm looking for my glasses.",
    "jp": "眼鏡を探している。"
  },
  {
    "id": "extra-673",
    "pattern": "V03",
    "genre": "work",
    "en": "We're checking the delivery documents.",
    "jp": "配送書類を確認している。"
  },
  {
    "id": "extra-674",
    "pattern": "V03",
    "genre": "it",
    "en": "The app is using too much memory.",
    "jp": "アプリがメモリを使いすぎている。"
  },
  {
    "id": "extra-675",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've seen that movie twice.",
    "jp": "その映画は2回見たことがある。"
  },
  {
    "id": "extra-676",
    "pattern": "V04",
    "genre": "work",
    "en": "The customer hasn't arrived yet.",
    "jp": "顧客はまだ到着していない。"
  },
  {
    "id": "extra-677",
    "pattern": "V04",
    "genre": "it",
    "en": "We've tested the new feature.",
    "jp": "新機能のテストを済ませた。"
  },
  {
    "id": "extra-678",
    "pattern": "V05",
    "genre": "daily",
    "en": "I'll make some tea.",
    "jp": "お茶を入れるよ。"
  },
  {
    "id": "extra-679",
    "pattern": "V05",
    "genre": "work",
    "en": "We'll contact you as soon as possible.",
    "jp": "できるだけ早くご連絡します。"
  },
  {
    "id": "extra-680",
    "pattern": "V05",
    "genre": "it",
    "en": "I'll save a copy of the file.",
    "jp": "ファイルのコピーを保存するよ。"
  },
  {
    "id": "extra-681",
    "pattern": "V06",
    "genre": "daily",
    "en": "I can't find my glasses.",
    "jp": "眼鏡が見つからない。"
  },
  {
    "id": "extra-682",
    "pattern": "V06",
    "genre": "work",
    "en": "We can deliver it tomorrow.",
    "jp": "明日届けることができます。"
  },
  {
    "id": "extra-683",
    "pattern": "V06",
    "genre": "it",
    "en": "Can you show me the error message?",
    "jp": "エラーメッセージを見せてもらえますか？"
  },
  {
    "id": "extra-684",
    "pattern": "V07",
    "genre": "daily",
    "en": "I have to take the garbage out.",
    "jp": "ゴミを出さないといけない。"
  },
  {
    "id": "extra-685",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to follow the safety rules.",
    "jp": "安全規則に従わなければならない。"
  },
  {
    "id": "extra-686",
    "pattern": "V07",
    "genre": "it",
    "en": "You don't have to install anything.",
    "jp": "何もインストールする必要はない。"
  },
  {
    "id": "extra-687",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should check the expiration date.",
    "jp": "有効期限を確認したほうがいい。"
  },
  {
    "id": "extra-688",
    "pattern": "V08",
    "genre": "work",
    "en": "You should report the damage.",
    "jp": "破損を報告したほうがいい。"
  },
  {
    "id": "extra-689",
    "pattern": "V08",
    "genre": "it",
    "en": "You should keep a backup.",
    "jp": "バックアップを取っておいたほうがいい。"
  },
  {
    "id": "extra-690",
    "pattern": "V09",
    "genre": "daily",
    "en": "I'm going to buy some vegetables.",
    "jp": "野菜を買うつもりだ。"
  },
  {
    "id": "extra-691",
    "pattern": "V09",
    "genre": "work",
    "en": "We're going to change the route.",
    "jp": "ルートを変更する予定だ。"
  },
  {
    "id": "extra-692",
    "pattern": "V09",
    "genre": "it",
    "en": "I'm going to upgrade my computer.",
    "jp": "パソコンをアップグレードする予定だ。"
  },
  {
    "id": "extra-693",
    "pattern": "V10",
    "genre": "daily",
    "en": "My bike was stolen last night.",
    "jp": "昨夜自転車が盗まれた。"
  },
  {
    "id": "extra-694",
    "pattern": "V10",
    "genre": "work",
    "en": "The invoice was sent this morning.",
    "jp": "請求書は今朝送られた。"
  },
  {
    "id": "extra-695",
    "pattern": "V10",
    "genre": "security",
    "en": "The suspicious email was blocked.",
    "jp": "不審なメールは遮断された。"
  },
  {
    "id": "extra-696",
    "pattern": "V11",
    "genre": "daily",
    "en": "I threw away the empty bottles.",
    "jp": "空き瓶を捨てた。"
  },
  {
    "id": "extra-697",
    "pattern": "V11",
    "genre": "work",
    "en": "The driver dropped off the packages.",
    "jp": "運転手は荷物を届けた。"
  },
  {
    "id": "extra-698",
    "pattern": "V11",
    "genre": "it",
    "en": "I looked up the error code.",
    "jp": "エラーコードを調べた。"
  },
  {
    "id": "extra-699",
    "pattern": "V12",
    "genre": "daily",
    "en": "I showered and got dressed.",
    "jp": "シャワーを浴びて服を着た。"
  },
  {
    "id": "extra-700",
    "pattern": "V12",
    "genre": "work",
    "en": "We unloaded the goods and checked the quantity.",
    "jp": "荷降ろしをして数量を確認した。"
  },
  {
    "id": "extra-701",
    "pattern": "V12",
    "genre": "it",
    "en": "I opened the terminal and ran the command.",
    "jp": "ターミナルを開いてコマンドを実行した。"
  },
  {
    "id": "extra-702",
    "pattern": "O01",
    "genre": "daily",
    "en": "I found it.",
    "jp": "それを見つけた。"
  },
  {
    "id": "extra-703",
    "pattern": "O01",
    "genre": "family",
    "en": "She hugged him.",
    "jp": "彼女は彼を抱きしめた。"
  },
  {
    "id": "extra-704",
    "pattern": "O01",
    "genre": "feelings",
    "en": "I need you.",
    "jp": "あなたが必要だ。"
  },
  {
    "id": "extra-705",
    "pattern": "O02",
    "genre": "daily",
    "en": "I locked the front door.",
    "jp": "玄関のドアに鍵をかけた。"
  },
  {
    "id": "extra-706",
    "pattern": "O02",
    "genre": "work",
    "en": "I checked our schedule.",
    "jp": "私たちの予定を確認した。"
  },
  {
    "id": "extra-707",
    "pattern": "O02",
    "genre": "it",
    "en": "Please enter your email address.",
    "jp": "メールアドレスを入力してください。"
  },
  {
    "id": "extra-708",
    "pattern": "O03",
    "genre": "daily",
    "en": "I bought a reusable shopping bag.",
    "jp": "繰り返し使える買い物袋を買った。"
  },
  {
    "id": "extra-709",
    "pattern": "O03",
    "genre": "work",
    "en": "We need a stronger loading ramp.",
    "jp": "もっと丈夫な積み込み用スロープが必要だ。"
  },
  {
    "id": "extra-710-r2",
    "pattern": "O03",
    "genre": "it",
    "en": "I need an affordable laptop for school.",
    "jp": "学校で使う手頃な価格のノートパソコンが必要だ。"
  },
  {
    "id": "extra-711",
    "pattern": "O04",
    "genre": "daily",
    "en": "I opened the window in the kitchen.",
    "jp": "台所の窓を開けた。"
  },
  {
    "id": "extra-712",
    "pattern": "O04",
    "genre": "work",
    "en": "I inspected the tires on the trailer.",
    "jp": "トレーラーのタイヤを点検した。"
  },
  {
    "id": "extra-713",
    "pattern": "O04",
    "genre": "it",
    "en": "I copied the folder on the external drive.",
    "jp": "外付けドライブにあるフォルダーをコピーした。"
  },
  {
    "id": "extra-714",
    "pattern": "O05",
    "genre": "daily",
    "en": "I bought soap and shampoo.",
    "jp": "石けんとシャンプーを買った。"
  },
  {
    "id": "extra-715",
    "pattern": "O05",
    "genre": "work",
    "en": "We need gloves and safety shoes.",
    "jp": "手袋と安全靴が必要だ。"
  },
  {
    "id": "extra-716",
    "pattern": "O05",
    "genre": "it",
    "en": "I checked the username and password.",
    "jp": "ユーザー名とパスワードを確認した。"
  },
  {
    "id": "extra-717",
    "pattern": "O06",
    "genre": "daily",
    "en": "I wore the shirt you gave me.",
    "jp": "あなたがくれたシャツを着た。"
  },
  {
    "id": "extra-718",
    "pattern": "O06",
    "genre": "work",
    "en": "I followed the instructions the manager gave me.",
    "jp": "責任者から受けた指示に従った。"
  },
  {
    "id": "extra-719",
    "pattern": "O06",
    "genre": "it",
    "en": "I restored the file that was accidentally deleted.",
    "jp": "誤って削除されたファイルを復元した。"
  },
  {
    "id": "extra-720",
    "pattern": "O07",
    "genre": "daily",
    "en": "I hate washing dishes.",
    "jp": "皿洗いが嫌いだ。"
  },
  {
    "id": "extra-721",
    "pattern": "O07",
    "genre": "work",
    "en": "I finished preparing the shipment.",
    "jp": "出荷準備が終わった。"
  },
  {
    "id": "extra-722",
    "pattern": "O07",
    "genre": "it",
    "en": "I enjoy building small applications.",
    "jp": "小さなアプリを作るのが楽しい。"
  },
  {
    "id": "extra-723",
    "pattern": "O08",
    "genre": "daily",
    "en": "I decided to eat less sugar.",
    "jp": "砂糖を控えることに決めた。"
  },
  {
    "id": "extra-724",
    "pattern": "O08",
    "genre": "work",
    "en": "We agreed to change the delivery time.",
    "jp": "配送時間を変更することに同意した。"
  },
  {
    "id": "extra-725",
    "pattern": "O08",
    "genre": "it",
    "en": "I hope to improve the software.",
    "jp": "ソフトを改善したいと思っている。"
  },
  {
    "id": "extra-726",
    "pattern": "O09",
    "genre": "daily",
    "en": "I forgot where I put my keys.",
    "jp": "鍵をどこに置いたか忘れた。"
  },
  {
    "id": "extra-727",
    "pattern": "O09",
    "genre": "work",
    "en": "Please tell me how much the goods weigh.",
    "jp": "商品の重さを教えてください。"
  },
  {
    "id": "extra-728",
    "pattern": "O09",
    "genre": "it",
    "en": "I want to know why the connection failed.",
    "jp": "なぜ接続に失敗したのか知りたい。"
  },
  {
    "id": "extra-729",
    "pattern": "O10",
    "genre": "daily",
    "en": "I realized that I was wrong.",
    "jp": "自分が間違っていたと気づいた。"
  },
  {
    "id": "extra-730",
    "pattern": "O10",
    "genre": "work",
    "en": "We confirmed that the goods had arrived.",
    "jp": "商品が届いていることを確認した。"
  },
  {
    "id": "extra-731",
    "pattern": "O10",
    "genre": "it",
    "en": "I discovered that the backup was incomplete.",
    "jp": "バックアップが不完全だったと分かった。"
  },
  {
    "id": "extra-732",
    "pattern": "C01",
    "genre": "daily",
    "en": "The leaves turned yellow.",
    "jp": "葉が黄色くなった。"
  },
  {
    "id": "extra-733",
    "pattern": "C01",
    "genre": "work",
    "en": "The engine sounds normal.",
    "jp": "エンジンの音は正常に聞こえる。"
  },
  {
    "id": "extra-734",
    "pattern": "C01",
    "genre": "feelings",
    "en": "I feel relieved.",
    "jp": "ほっとしている。"
  },
  {
    "id": "extra-735",
    "pattern": "C02",
    "genre": "daily",
    "en": "The bag is too heavy.",
    "jp": "かばんが重すぎる。"
  },
  {
    "id": "extra-736",
    "pattern": "C02",
    "genre": "work",
    "en": "The road is quite narrow.",
    "jp": "道路はかなり狭い。"
  },
  {
    "id": "extra-737",
    "pattern": "C02",
    "genre": "it",
    "en": "The instructions are easy enough to follow.",
    "jp": "手順は分かりやすくて、そのとおりに進められる。"
  },
  {
    "id": "extra-738",
    "pattern": "C03",
    "genre": "daily",
    "en": "This is my receipt.",
    "jp": "これが私のレシートです。"
  },
  {
    "id": "extra-739",
    "pattern": "C03",
    "genre": "work",
    "en": "That man is our customer.",
    "jp": "あの男性はうちの顧客です。"
  },
  {
    "id": "extra-740",
    "pattern": "C03",
    "genre": "it",
    "en": "This is a temporary folder.",
    "jp": "これは一時フォルダーです。"
  },
  {
    "id": "extra-741",
    "pattern": "C04",
    "genre": "daily",
    "en": "It's a practical everyday bag.",
    "jp": "これは実用的な普段使いのかばんだ。"
  },
  {
    "id": "extra-742",
    "pattern": "C04",
    "genre": "work",
    "en": "She's an experienced warehouse supervisor.",
    "jp": "彼女は経験豊富な倉庫責任者だ。"
  },
  {
    "id": "extra-743",
    "pattern": "C04",
    "genre": "it",
    "en": "It's a lightweight open-source tool.",
    "jp": "これは軽量なオープンソースツールだ。"
  },
  {
    "id": "extra-744",
    "pattern": "C05",
    "genre": "daily",
    "en": "The towel is soft and dry.",
    "jp": "タオルは柔らかく乾いている。"
  },
  {
    "id": "extra-745",
    "pattern": "C05",
    "genre": "work",
    "en": "The load is secure and stable.",
    "jp": "積み荷は固定され安定している。"
  },
  {
    "id": "extra-746",
    "pattern": "C05",
    "genre": "it",
    "en": "The interface is simple and intuitive.",
    "jp": "操作画面はシンプルで直感的だ。"
  },
  {
    "id": "extra-747",
    "pattern": "C06",
    "genre": "daily",
    "en": "I'm pleased with the service.",
    "jp": "サービスに満足している。"
  },
  {
    "id": "extra-748",
    "pattern": "C06",
    "genre": "work",
    "en": "We're ready for the next delivery.",
    "jp": "次の配送の準備ができている。"
  },
  {
    "id": "extra-749",
    "pattern": "C06",
    "genre": "it",
    "en": "I'm confused about the settings.",
    "jp": "設定がよく分からず混乱している。"
  },
  {
    "id": "extra-750",
    "pattern": "C07",
    "genre": "daily",
    "en": "My least favorite chore is ironing clothes.",
    "jp": "一番嫌いな家事はアイロンがけだ。"
  },
  {
    "id": "extra-751",
    "pattern": "C07",
    "genre": "work",
    "en": "The priority is checking the goods for damage.",
    "jp": "優先事項は商品の破損を確認することだ。"
  },
  {
    "id": "extra-752",
    "pattern": "C07",
    "genre": "it",
    "en": "The next challenge is improving performance.",
    "jp": "次の課題は性能を改善することだ。"
  },
  {
    "id": "extra-753",
    "pattern": "C08",
    "genre": "daily",
    "en": "My aim is to exercise more often.",
    "jp": "目標はもっと頻繁に運動することだ。"
  },
  {
    "id": "extra-754",
    "pattern": "C08",
    "genre": "work",
    "en": "Our mission is to deliver the goods safely.",
    "jp": "私たちの使命は商品を安全に届けることだ。"
  },
  {
    "id": "extra-755",
    "pattern": "C08",
    "genre": "it",
    "en": "The purpose is to reduce memory usage.",
    "jp": "目的はメモリ使用量を減らすことだ。"
  },
  {
    "id": "extra-756",
    "pattern": "C09",
    "genre": "daily",
    "en": "That's what I bought yesterday.",
    "jp": "それが昨日買ったものだ。"
  },
  {
    "id": "extra-757",
    "pattern": "C09",
    "genre": "work",
    "en": "This is where we unload the truck.",
    "jp": "ここがトラックの荷降ろし場所だ。"
  },
  {
    "id": "extra-758",
    "pattern": "C09",
    "genre": "it",
    "en": "That's why the program failed.",
    "jp": "だからプログラムが失敗したんだ。"
  },
  {
    "id": "extra-759",
    "pattern": "C10",
    "genre": "daily",
    "en": "The problem is that we're out of milk.",
    "jp": "問題は牛乳を切らしていることだ。"
  },
  {
    "id": "extra-760",
    "pattern": "C10",
    "genre": "work",
    "en": "The issue is that the road is blocked.",
    "jp": "問題は道路がふさがっていることだ。"
  },
  {
    "id": "extra-761",
    "pattern": "C10",
    "genre": "it",
    "en": "The good news is that our data is safe.",
    "jp": "幸いデータは無事だ。"
  },
  {
    "id": "extra-762",
    "pattern": "M01",
    "genre": "daily",
    "en": "I received a letter this morning.",
    "jp": "今朝手紙を受け取った。"
  },
  {
    "id": "extra-763",
    "pattern": "M01",
    "genre": "work",
    "en": "The warehouse closes at six.",
    "jp": "倉庫は6時に閉まる。"
  },
  {
    "id": "extra-764",
    "pattern": "M01",
    "genre": "it",
    "en": "The update completed yesterday evening.",
    "jp": "昨夕更新が完了した。"
  },
  {
    "id": "extra-765",
    "pattern": "M02",
    "genre": "daily",
    "en": "I keep my keys in a drawer.",
    "jp": "鍵は引き出しに入れている。"
  },
  {
    "id": "extra-766",
    "pattern": "M02",
    "genre": "work",
    "en": "We parked beside the loading dock.",
    "jp": "積み込み場の横に駐車した。"
  },
  {
    "id": "extra-767",
    "pattern": "M02",
    "genre": "it",
    "en": "I saved the report in the shared folder.",
    "jp": "共有フォルダーに報告書を保存した。"
  },
  {
    "id": "extra-768",
    "pattern": "M03",
    "genre": "daily",
    "en": "I floss my teeth every night.",
    "jp": "毎晩デンタルフロスを使う。"
  },
  {
    "id": "extra-769",
    "pattern": "M03",
    "genre": "work",
    "en": "We inspect the vehicle once a day.",
    "jp": "1日1回車両を点検する。"
  },
  {
    "id": "extra-770",
    "pattern": "M03",
    "genre": "it",
    "en": "I regularly check for software updates.",
    "jp": "定期的にソフトの更新を確認する。"
  },
  {
    "id": "extra-771",
    "pattern": "M04",
    "genre": "daily",
    "en": "I opened the box with a knife.",
    "jp": "ナイフで箱を開けた。"
  },
  {
    "id": "extra-772",
    "pattern": "M04",
    "genre": "work",
    "en": "We confirmed the order by telephone.",
    "jp": "電話で注文を確認した。"
  },
  {
    "id": "extra-773",
    "pattern": "M04",
    "genre": "it",
    "en": "I connected the devices via Bluetooth.",
    "jp": "Bluetoothで機器を接続した。"
  },
  {
    "id": "extra-774",
    "pattern": "M05",
    "genre": "daily",
    "en": "I slept very well last night.",
    "jp": "昨夜はよく眠れた。"
  },
  {
    "id": "extra-775",
    "pattern": "M05",
    "genre": "work",
    "en": "Please move the truck slightly forward.",
    "jp": "トラックを少し前に移動してください。"
  },
  {
    "id": "extra-776",
    "pattern": "M05",
    "genre": "it",
    "en": "The system responds much faster now.",
    "jp": "今はシステムの反応がずっと速い。"
  },
  {
    "id": "extra-777",
    "pattern": "M06",
    "genre": "daily",
    "en": "I read for half an hour.",
    "jp": "30分読書した。"
  },
  {
    "id": "extra-778",
    "pattern": "M06",
    "genre": "work",
    "en": "The engine ran for ten minutes.",
    "jp": "エンジンは10分間動いていた。"
  },
  {
    "id": "extra-779",
    "pattern": "M06",
    "genre": "it",
    "en": "The server was offline for an hour.",
    "jp": "サーバーは1時間停止していた。"
  },
  {
    "id": "extra-780",
    "pattern": "M07",
    "genre": "daily",
    "en": "I put on a jacket to stay warm.",
    "jp": "暖かくするため上着を着た。"
  },
  {
    "id": "extra-781",
    "pattern": "M07",
    "genre": "work",
    "en": "We stopped to inspect the load.",
    "jp": "積み荷を点検するため停車した。"
  },
  {
    "id": "extra-782",
    "pattern": "M07",
    "genre": "it",
    "en": "I added a comment to explain the code.",
    "jp": "コードを説明するためコメントを加えた。"
  },
  {
    "id": "extra-783",
    "pattern": "M08",
    "genre": "daily",
    "en": "I wore boots because the ground was wet.",
    "jp": "地面がぬれていたのでブーツを履いた。"
  },
  {
    "id": "extra-784",
    "pattern": "M08",
    "genre": "work",
    "en": "We arrived late because traffic was heavy.",
    "jp": "渋滞していたので到着が遅れた。"
  },
  {
    "id": "extra-785",
    "pattern": "M08",
    "genre": "it",
    "en": "I disabled the feature because it caused errors.",
    "jp": "エラーが起きるのでその機能を無効にした。"
  },
  {
    "id": "extra-786",
    "pattern": "M09",
    "genre": "daily",
    "en": "Take an umbrella if it looks like rain.",
    "jp": "雨が降りそうなら傘を持っていって。"
  },
  {
    "id": "extra-787",
    "pattern": "M09",
    "genre": "work",
    "en": "Call the office if you have any problems.",
    "jp": "何か問題があれば事務所に電話して。"
  },
  {
    "id": "extra-788",
    "pattern": "M09",
    "genre": "it",
    "en": "Save a copy if you change the file.",
    "jp": "ファイルを変更するならコピーを保存して。"
  },
  {
    "id": "extra-789",
    "pattern": "M10",
    "genre": "daily",
    "en": "I was taking a shower when the phone rang.",
    "jp": "電話が鳴ったときシャワーを浴びていた。"
  },
  {
    "id": "extra-790",
    "pattern": "M10",
    "genre": "work",
    "en": "Check the quantity when the goods arrive.",
    "jp": "商品が届いたら数量を確認して。"
  },
  {
    "id": "extra-791",
    "pattern": "M10",
    "genre": "it",
    "en": "The screen goes dark when the battery is low.",
    "jp": "バッテリー残量が少なくなると画面が暗くなる。"
  },
  {
    "id": "extra-792",
    "pattern": "M11",
    "genre": "daily",
    "en": "I stretch before I go for a run.",
    "jp": "走りに行く前にストレッチする。"
  },
  {
    "id": "extra-793",
    "pattern": "M11",
    "genre": "work",
    "en": "We cleaned the truck after making the delivery.",
    "jp": "配送を終えた後トラックを掃除した。"
  },
  {
    "id": "extra-794",
    "pattern": "M11",
    "genre": "it",
    "en": "Read the instructions before installing the software.",
    "jp": "ソフトをインストールする前に説明を読んで。"
  },
  {
    "id": "extra-795",
    "pattern": "M12",
    "genre": "daily",
    "en": "I made breakfast while the coffee was brewing.",
    "jp": "コーヒーを入れている間に朝食を作った。"
  },
  {
    "id": "extra-796",
    "pattern": "M12",
    "genre": "work",
    "en": "We checked the schedule while the truck was being loaded.",
    "jp": "トラックに積み込んでいる間に予定を確認した。"
  },
  {
    "id": "extra-797",
    "pattern": "M12",
    "genre": "it",
    "en": "I read the documentation while the test was running.",
    "jp": "テストの実行中に説明書を読んだ。"
  },
  {
    "id": "extra-798",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I can't stand waiting in the cold.",
    "jp": "寒い中で待つのは耐えられない。"
  },
  {
    "id": "extra-799",
    "pattern": "VC01",
    "genre": "work",
    "en": "We discussed changing the route.",
    "jp": "ルートを変更することについて話し合った。"
  },
  {
    "id": "extra-800",
    "pattern": "VC01",
    "genre": "it",
    "en": "I recommend saving a copy first.",
    "jp": "最初にコピーを保存することを勧める。"
  },
  {
    "id": "extra-801",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I decided to take a day off.",
    "jp": "1日休むことに決めた。"
  },
  {
    "id": "extra-802",
    "pattern": "VC02",
    "genre": "work",
    "en": "The customer agreed to accept the delivery tomorrow.",
    "jp": "お客様は明日の配達で了承してくれた。"
  },
  {
    "id": "extra-803",
    "pattern": "VC02",
    "genre": "it",
    "en": "I managed to restore the settings.",
    "jp": "何とか設定を復元できた。"
  },
  {
    "id": "extra-804",
    "pattern": "VC03",
    "genre": "daily",
    "en": "I love to cook for my friends.",
    "jp": "友人のために料理するのが大好きだ。"
  },
  {
    "id": "extra-805",
    "pattern": "VC03",
    "genre": "work",
    "en": "We began checking the goods.",
    "jp": "商品の確認を始めた。"
  },
  {
    "id": "extra-806",
    "pattern": "VC03",
    "genre": "it",
    "en": "The system continued to run overnight.",
    "jp": "システムは一晩中動き続けた。"
  },
  {
    "id": "extra-807",
    "pattern": "VC04",
    "genre": "daily",
    "en": "I remembered to take my umbrella.",
    "jp": "忘れずに傘を持っていった。"
  },
  {
    "id": "extra-808",
    "pattern": "VC04",
    "genre": "work",
    "en": "I remember delivering goods to this address.",
    "jp": "この住所に荷物を届けたことを覚えている。"
  },
  {
    "id": "extra-809",
    "pattern": "VC04",
    "genre": "it",
    "en": "Try clearing the browser cache.",
    "jp": "試しにブラウザのキャッシュを消してみて。"
  },
  {
    "id": "extra-810",
    "pattern": "VC05",
    "genre": "daily",
    "en": "Let me carry that for you.",
    "jp": "それ、私が持ちますよ。"
  },
  {
    "id": "extra-811",
    "pattern": "VC05",
    "genre": "work",
    "en": "The supervisor had me check the paperwork.",
    "jp": "責任者に書類を確認するよう言われた。"
  },
  {
    "id": "extra-812",
    "pattern": "VC05",
    "genre": "it",
    "en": "The error made the app stop.",
    "jp": "そのエラーでアプリが停止した。"
  },
  {
    "id": "extra-813",
    "pattern": "VC06",
    "genre": "daily",
    "en": "I asked her to speak more slowly.",
    "jp": "彼女にもっとゆっくり話すよう頼んだ。"
  },
  {
    "id": "extra-814",
    "pattern": "VC06",
    "genre": "work",
    "en": "We need the customer to sign here.",
    "jp": "顧客にここに署名してもらう必要がある。"
  },
  {
    "id": "extra-815",
    "pattern": "VC06",
    "genre": "it",
    "en": "The instructions tell us to restart the computer.",
    "jp": "説明書にはパソコンを再起動するよう書いてある。"
  },
  {
    "id": "extra-816",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I saw the water boiling.",
    "jp": "お湯が沸いているのが見えた。"
  },
  {
    "id": "extra-817",
    "pattern": "VC07",
    "genre": "work",
    "en": "I noticed a tire losing air.",
    "jp": "タイヤの空気が抜けていることに気づいた。"
  },
  {
    "id": "extra-818",
    "pattern": "VC07",
    "genre": "it",
    "en": "I found the program running in the background.",
    "jp": "プログラムが裏で動いていることに気づいた。"
  },
  {
    "id": "extra-819",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I got my watch fixed at a local shop.",
    "jp": "近所の店で腕時計を直してもらった。"
  },
  {
    "id": "extra-820",
    "pattern": "VC08",
    "genre": "work",
    "en": "We had the cargo weighed.",
    "jp": "積み荷の重さを量ってもらった。"
  },
  {
    "id": "extra-821",
    "pattern": "VC08",
    "genre": "it",
    "en": "I got the damaged screen replaced.",
    "jp": "壊れた画面を交換してもらった。"
  },
  {
    "id": "extra-822",
    "pattern": "VC09",
    "genre": "daily",
    "en": "I can't remember where to get off.",
    "jp": "どこで降りればいいか思い出せない。"
  },
  {
    "id": "extra-823",
    "pattern": "VC09",
    "genre": "work",
    "en": "Please tell me where to unload the goods.",
    "jp": "どこで荷降ろしすればいいか教えてください。"
  },
  {
    "id": "extra-824",
    "pattern": "VC09",
    "genre": "it",
    "en": "I learned how to read the error logs.",
    "jp": "エラーログの読み方を学んだ。"
  },
  {
    "id": "extra-825",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I'm thinking about taking a cooking class.",
    "jp": "料理教室に通おうか考えている。"
  },
  {
    "id": "extra-826",
    "pattern": "VC10",
    "genre": "it",
    "en": "Thanks for explaining the problem.",
    "jp": "問題を説明してくれてありがとう。"
  },
  {
    "id": "extra-827",
    "pattern": "VC10",
    "genre": "work",
    "en": "We talked about improving the loading process.",
    "jp": "積み込み作業の改善について話した。"
  },
  {
    "id": "extra-828",
    "pattern": "S01",
    "genre": "daily",
    "en": "Somebody left the door open.",
    "jp": "誰かがドアを開けっぱなしにした。"
  },
  {
    "id": "extra-829",
    "pattern": "S01",
    "genre": "feelings",
    "en": "Everything seems fine.",
    "jp": "すべて順調そうだ。"
  },
  {
    "id": "extra-830",
    "pattern": "S02",
    "genre": "work",
    "en": "My next delivery is in Kobe.",
    "jp": "次の配送先は神戸だ。"
  },
  {
    "id": "extra-831",
    "pattern": "S02",
    "genre": "daily",
    "en": "That restaurant closes early.",
    "jp": "あのレストランは早く閉まる。"
  },
  {
    "id": "extra-832",
    "pattern": "S03",
    "genre": "work",
    "en": "Three empty wooden pallets are outside.",
    "jp": "空の木製パレットが3枚外にある。"
  },
  {
    "id": "extra-833",
    "pattern": "S03",
    "genre": "daily",
    "en": "A friendly young woman greeted us.",
    "jp": "親しみやすい若い女性が私たちに挨拶した。"
  },
  {
    "id": "extra-834",
    "pattern": "S04",
    "genre": "work",
    "en": "The driver beside the gate is waiting.",
    "jp": "門のそばの運転手が待っている。"
  },
  {
    "id": "extra-835",
    "pattern": "S04",
    "genre": "daily",
    "en": "The picture above the sofa is beautiful.",
    "jp": "ソファの上の絵は美しい。"
  },
  {
    "id": "extra-836",
    "pattern": "S05",
    "genre": "daily",
    "en": "Tea and coffee are free.",
    "jp": "紅茶とコーヒーは無料だ。"
  },
  {
    "id": "extra-837",
    "pattern": "S05",
    "genre": "family",
    "en": "My son and his friend are playing outside.",
    "jp": "息子とその友達が外で遊んでいる。"
  },
  {
    "id": "extra-838",
    "pattern": "S06",
    "genre": "work",
    "en": "The person who signed the receipt has left.",
    "jp": "受領書に署名した人はもう帰った。"
  },
  {
    "id": "extra-839",
    "pattern": "S06",
    "genre": "daily",
    "en": "The watch I found belongs to my brother.",
    "jp": "見つけた腕時計は兄のものだ。"
  },
  {
    "id": "extra-840",
    "pattern": "S07",
    "genre": "daily",
    "en": "Reading before bed helps me sleep.",
    "jp": "寝る前に読書するとよく眠れる。"
  },
  {
    "id": "extra-841",
    "pattern": "S07",
    "genre": "it",
    "en": "Keeping software updated reduces risks.",
    "jp": "ソフトを最新の状態に保つとリスクが減る。"
  },
  {
    "id": "extra-842",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To ask for help is not a sign of weakness.",
    "jp": "助けを求めることは弱さの表れではない。"
  },
  {
    "id": "extra-843",
    "pattern": "S08",
    "genre": "it",
    "en": "To recover these files may be difficult.",
    "jp": "これらのファイルを復元するのは難しいかもしれない。"
  },
  {
    "id": "extra-844",
    "pattern": "S09",
    "genre": "work",
    "en": "Who will make the next delivery is still undecided.",
    "jp": "誰が次の配送をするかはまだ決まっていない。"
  },
  {
    "id": "extra-845",
    "pattern": "S09",
    "genre": "daily",
    "en": "What she cooked smells delicious.",
    "jp": "彼女が作った料理はおいしそうな匂いがする。"
  },
  {
    "id": "extra-846",
    "pattern": "S10",
    "genre": "feelings",
    "en": "That you remembered my birthday made me happy.",
    "jp": "誕生日を覚えていてくれたことが嬉しかった。"
  },
  {
    "id": "extra-847",
    "pattern": "S10",
    "genre": "work",
    "en": "That the order was canceled was disappointing.",
    "jp": "注文がキャンセルされたことは残念だった。"
  },
  {
    "id": "extra-848",
    "pattern": "V01",
    "genre": "daily",
    "en": "He reads the newspaper every morning.",
    "jp": "彼は毎朝新聞を読む。"
  },
  {
    "id": "extra-849",
    "pattern": "V01",
    "genre": "work",
    "en": "I usually start work at six.",
    "jp": "普段は6時に仕事を始める。"
  },
  {
    "id": "extra-850",
    "pattern": "V02",
    "genre": "daily",
    "en": "I dropped my phone on the floor.",
    "jp": "スマホを床に落とした。"
  },
  {
    "id": "extra-851",
    "pattern": "V02",
    "genre": "work",
    "en": "She sent the invoice yesterday.",
    "jp": "彼女は昨日請求書を送った。"
  },
  {
    "id": "extra-852",
    "pattern": "V03",
    "genre": "daily",
    "en": "I'm boiling some water.",
    "jp": "お湯を沸かしている。"
  },
  {
    "id": "extra-853",
    "pattern": "V03",
    "genre": "work",
    "en": "We're waiting for an empty loading dock.",
    "jp": "積み込み場が空くのを待っている。"
  },
  {
    "id": "extra-854",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've never tried this dish.",
    "jp": "この料理は食べたことがない。"
  },
  {
    "id": "extra-855",
    "pattern": "V04",
    "genre": "it",
    "en": "I haven't received the confirmation email yet.",
    "jp": "確認メールがまだ届いていない。"
  },
  {
    "id": "extra-856",
    "pattern": "V05",
    "genre": "daily",
    "en": "I'll lend you my umbrella.",
    "jp": "傘を貸してあげるよ。"
  },
  {
    "id": "extra-857",
    "pattern": "V05",
    "genre": "work",
    "en": "I'll let you know when I arrive.",
    "jp": "着いたら知らせるよ。"
  },
  {
    "id": "extra-858",
    "pattern": "V06",
    "genre": "daily",
    "en": "I can't lift this box alone.",
    "jp": "この箱は一人では持ち上げられない。"
  },
  {
    "id": "extra-859",
    "pattern": "V06",
    "genre": "it",
    "en": "Can you connect to the wireless network?",
    "jp": "無線ネットワークに接続できますか？"
  },
  {
    "id": "extra-860",
    "pattern": "V07",
    "genre": "daily",
    "en": "I have to renew my driver's license.",
    "jp": "運転免許を更新しなければならない。"
  },
  {
    "id": "extra-861",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to finish before the store closes.",
    "jp": "店が閉まる前に終えなければならない。"
  },
  {
    "id": "extra-862",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should wear a warmer jacket.",
    "jp": "もっと暖かい上着を着たほうがいい。"
  },
  {
    "id": "extra-863",
    "pattern": "V08",
    "genre": "it",
    "en": "You should check the available storage space.",
    "jp": "空き容量を確認したほうがいい。"
  },
  {
    "id": "extra-864",
    "pattern": "V09",
    "genre": "daily",
    "en": "We're going to have a barbecue this weekend.",
    "jp": "今週末はバーベキューをする予定だ。"
  },
  {
    "id": "extra-865",
    "pattern": "V09",
    "genre": "work",
    "en": "I'm going to inspect the trailer before departure.",
    "jp": "出発前にトレーラーを点検する予定だ。"
  },
  {
    "id": "extra-866",
    "pattern": "V10",
    "genre": "daily",
    "en": "The washing machine was fixed yesterday.",
    "jp": "洗濯機は昨日修理された。"
  },
  {
    "id": "extra-867",
    "pattern": "V10",
    "genre": "security",
    "en": "The compromised account was disabled.",
    "jp": "侵害されたアカウントは無効にされた。"
  },
  {
    "id": "extra-868",
    "pattern": "V11",
    "genre": "daily",
    "en": "I turned down the volume.",
    "jp": "音量を下げた。"
  },
  {
    "id": "extra-869",
    "pattern": "V11",
    "genre": "work",
    "en": "We set off before sunrise.",
    "jp": "日の出前に出発した。"
  },
  {
    "id": "extra-870",
    "pattern": "V12",
    "genre": "daily",
    "en": "I peeled the potatoes and boiled them.",
    "jp": "ジャガイモの皮をむいてゆでた。"
  },
  {
    "id": "extra-871",
    "pattern": "V12",
    "genre": "it",
    "en": "I saved the document and shut down the computer.",
    "jp": "文書を保存してパソコンの電源を切った。"
  },
  {
    "id": "extra-872",
    "pattern": "O01",
    "genre": "daily",
    "en": "I found something in the drawer.",
    "jp": "引き出しの中に何か見つけた。"
  },
  {
    "id": "extra-873",
    "pattern": "O01",
    "genre": "feelings",
    "en": "I forgive you.",
    "jp": "あなたを許すよ。"
  },
  {
    "id": "extra-874",
    "pattern": "O02",
    "genre": "daily",
    "en": "I left my glasses at home.",
    "jp": "家に眼鏡を忘れてきた。"
  },
  {
    "id": "extra-875",
    "pattern": "O02",
    "genre": "work",
    "en": "Please return this document.",
    "jp": "この書類を返してください。"
  },
  {
    "id": "extra-876",
    "pattern": "O03",
    "genre": "daily",
    "en": "I bought a small electric heater.",
    "jp": "小型の電気ヒーターを買った。"
  },
  {
    "id": "extra-877",
    "pattern": "O03",
    "genre": "it",
    "en": "We need a secure cloud storage service.",
    "jp": "安全なクラウド保存サービスが必要だ。"
  },
  {
    "id": "extra-878",
    "pattern": "O04",
    "genre": "daily",
    "en": "I watered the plants on the balcony.",
    "jp": "ベランダの植物に水をやった。"
  },
  {
    "id": "extra-879-r2",
    "pattern": "O04",
    "genre": "work",
    "en": "Please move the pallet with the blue label.",
    "jp": "青いラベルの付いたパレットを移動してください。"
  },
  {
    "id": "extra-880",
    "pattern": "O05",
    "genre": "daily",
    "en": "I packed a towel and a toothbrush.",
    "jp": "タオルと歯ブラシを荷物に入れた。"
  },
  {
    "id": "extra-881",
    "pattern": "O05",
    "genre": "work",
    "en": "I checked the weight and dimensions.",
    "jp": "重量と寸法を確認した。"
  },
  {
    "id": "extra-882",
    "pattern": "O06",
    "genre": "daily",
    "en": "I found the ring that she lost.",
    "jp": "彼女がなくした指輪を見つけた。"
  },
  {
    "id": "extra-883",
    "pattern": "O06",
    "genre": "it",
    "en": "I installed the update that fixed the issue.",
    "jp": "不具合を解消するための更新プログラムをインストールした。"
  },
  {
    "id": "extra-884",
    "pattern": "O07",
    "genre": "daily",
    "en": "I enjoy taking pictures of nature.",
    "jp": "自然の写真を撮るのが楽しい。"
  },
  {
    "id": "extra-885",
    "pattern": "O07",
    "genre": "work",
    "en": "We discussed hiring another driver.",
    "jp": "もう一人運転手を雇うことについて話し合った。"
  },
  {
    "id": "extra-886",
    "pattern": "O08",
    "genre": "daily",
    "en": "I decided to cancel my subscription.",
    "jp": "定期契約を解約することに決めた。"
  },
  {
    "id": "extra-887",
    "pattern": "O08",
    "genre": "it",
    "en": "I want to understand this error.",
    "jp": "このエラーを理解したい。"
  },
  {
    "id": "extra-888",
    "pattern": "O09",
    "genre": "daily",
    "en": "Do you remember where we met?",
    "jp": "どこで会ったか覚えている？"
  },
  {
    "id": "extra-889",
    "pattern": "O09",
    "genre": "security",
    "en": "We need to determine how the attacker gained access.",
    "jp": "攻撃者がどのようにアクセスしたかを特定する必要がある。"
  },
  {
    "id": "extra-890",
    "pattern": "O10",
    "genre": "daily",
    "en": "I assumed that the shop was open.",
    "jp": "店は開いていると思い込んでいた。"
  },
  {
    "id": "extra-891",
    "pattern": "O10",
    "genre": "work",
    "en": "He explained that the delivery would be late.",
    "jp": "配送が遅れると彼は説明した。"
  },
  {
    "id": "extra-892",
    "pattern": "C01",
    "genre": "daily",
    "en": "The coffee tastes bitter.",
    "jp": "コーヒーは苦い。"
  },
  {
    "id": "extra-893",
    "pattern": "C01",
    "genre": "it",
    "en": "The computer became unresponsive.",
    "jp": "パソコンが反応しなくなった。"
  },
  {
    "id": "extra-894",
    "pattern": "C02",
    "genre": "daily",
    "en": "The soup is slightly salty.",
    "jp": "スープは少し塩辛い。"
  },
  {
    "id": "extra-895",
    "pattern": "C02",
    "genre": "work",
    "en": "The parking space is too small.",
    "jp": "駐車スペースが小さすぎる。"
  },
  {
    "id": "extra-896",
    "pattern": "C03",
    "genre": "daily",
    "en": "That's a good question.",
    "jp": "それは良い質問だ。"
  },
  {
    "id": "extra-897",
    "pattern": "C03",
    "genre": "work",
    "en": "This is the loading area.",
    "jp": "ここが積み込み場所だ。"
  },
  {
    "id": "extra-898",
    "pattern": "C04",
    "genre": "daily",
    "en": "She's a talented young artist.",
    "jp": "彼女は才能のある若い芸術家だ。"
  },
  {
    "id": "extra-899",
    "pattern": "C04",
    "genre": "it",
    "en": "It's a useful diagnostic tool.",
    "jp": "これは便利な診断ツールだ。"
  },
  {
    "id": "extra-900",
    "pattern": "C05",
    "genre": "daily",
    "en": "The fruit is sweet and juicy.",
    "jp": "その果物は甘くてみずみずしい。"
  },
  {
    "id": "extra-901",
    "pattern": "C05",
    "genre": "work",
    "en": "The paperwork is complete and accurate.",
    "jp": "書類はすべてそろっていて正確だ。"
  },
  {
    "id": "extra-902",
    "pattern": "C06",
    "genre": "feelings",
    "en": "I'm nervous about the interview.",
    "jp": "面接が不安だ。"
  },
  {
    "id": "extra-903",
    "pattern": "C06",
    "genre": "work",
    "en": "We're short of time.",
    "jp": "時間が足りない。"
  },
  {
    "id": "extra-904",
    "pattern": "C07",
    "genre": "daily",
    "en": "My favorite thing is exploring new places.",
    "jp": "一番好きなのは新しい場所を探索することだ。"
  },
  {
    "id": "extra-905",
    "pattern": "C07",
    "genre": "security",
    "en": "Our main concern is protecting sensitive information.",
    "jp": "主な関心事は機密情報を守ることだ。"
  },
  {
    "id": "extra-906",
    "pattern": "C08",
    "genre": "daily",
    "en": "My goal this year is to learn something new.",
    "jp": "今年の目標は何か新しいことを学ぶことだ。"
  },
  {
    "id": "extra-907",
    "pattern": "C08",
    "genre": "work",
    "en": "The safest option is to wait here.",
    "jp": "一番安全な選択はここで待つことだ。"
  },
  {
    "id": "extra-908",
    "pattern": "C09",
    "genre": "daily",
    "en": "That's when I usually go shopping.",
    "jp": "普段はその時間に買い物へ行く。"
  },
  {
    "id": "extra-909",
    "pattern": "C09",
    "genre": "work",
    "en": "That's what we need to check.",
    "jp": "それが確認しなければならないことだ。"
  },
  {
    "id": "extra-910",
    "pattern": "C10",
    "genre": "daily",
    "en": "The strange thing is that nobody called.",
    "jp": "不思議なのは誰も電話してこなかったことだ。"
  },
  {
    "id": "extra-911",
    "pattern": "C10",
    "genre": "security",
    "en": "The concern is that the password may have leaked.",
    "jp": "心配なのはパスワードが流出した可能性があることだ。"
  },
  {
    "id": "extra-912",
    "pattern": "M01",
    "genre": "daily",
    "en": "I'll return it next Monday.",
    "jp": "来週月曜日に返すよ。"
  },
  {
    "id": "extra-913",
    "pattern": "M01",
    "genre": "work",
    "en": "The truck departed at dawn.",
    "jp": "トラックは夜明けに出発した。"
  },
  {
    "id": "extra-914",
    "pattern": "M02",
    "genre": "daily",
    "en": "I found my wallet inside my bag.",
    "jp": "かばんの中に財布を見つけた。"
  },
  {
    "id": "extra-915",
    "pattern": "M02",
    "genre": "work",
    "en": "Please park in the designated area.",
    "jp": "指定された場所に駐車してください。"
  },
  {
    "id": "extra-916",
    "pattern": "M03",
    "genre": "daily",
    "en": "I seldom watch television.",
    "jp": "テレビはめったに見ない。"
  },
  {
    "id": "extra-917",
    "pattern": "M03",
    "genre": "work",
    "en": "We review the schedule twice a day.",
    "jp": "1日に2回予定を確認する。"
  },
  {
    "id": "extra-918",
    "pattern": "M04",
    "genre": "daily",
    "en": "I paid in cash.",
    "jp": "現金で支払った。"
  },
  {
    "id": "extra-919",
    "pattern": "M04",
    "genre": "it",
    "en": "We communicated through an online chat.",
    "jp": "オンラインチャットで連絡を取った。"
  },
  {
    "id": "extra-920",
    "pattern": "M05",
    "genre": "daily",
    "en": "I barely slept last night.",
    "jp": "昨夜はほとんど眠れなかった。"
  },
  {
    "id": "extra-921-r2",
    "pattern": "M05",
    "genre": "work",
    "en": "Please lower the pallet a little more slowly.",
    "jp": "もう少しゆっくりパレットを下ろしてください。"
  },
  {
    "id": "extra-922",
    "pattern": "M06",
    "genre": "daily",
    "en": "I studied English for twenty minutes.",
    "jp": "20分間英語を勉強した。"
  },
  {
    "id": "extra-923",
    "pattern": "M06",
    "genre": "work",
    "en": "The truck was parked there for an hour.",
    "jp": "トラックはそこに1時間停まっていた。"
  },
  {
    "id": "extra-924",
    "pattern": "M07",
    "genre": "daily",
    "en": "I opened the curtains to let in some light.",
    "jp": "光を入れるためカーテンを開けた。"
  },
  {
    "id": "extra-925",
    "pattern": "M07",
    "genre": "security",
    "en": "We reviewed the permissions to reduce security risks.",
    "jp": "セキュリティリスクを減らすため権限を見直した。"
  },
  {
    "id": "extra-926",
    "pattern": "M08",
    "genre": "daily",
    "en": "I stayed indoors because it was freezing outside.",
    "jp": "外が凍えるほど寒かったので家の中にいた。"
  },
  {
    "id": "extra-927",
    "pattern": "M08",
    "genre": "work",
    "en": "We used another route because the bridge was closed.",
    "jp": "橋が通行止めだったので別のルートを使った。"
  },
  {
    "id": "extra-928",
    "pattern": "M09",
    "genre": "daily",
    "en": "You can borrow mine if yours is broken.",
    "jp": "あなたのが壊れているなら私のを借りていいよ。"
  },
  {
    "id": "extra-929",
    "pattern": "M09",
    "genre": "it",
    "en": "Check the cable if the monitor goes blank.",
    "jp": "モニターが真っ暗になったらケーブルを確認して。"
  },
  {
    "id": "extra-930",
    "pattern": "M10",
    "genre": "daily",
    "en": "I was surprised when I opened the box.",
    "jp": "箱を開けたとき驚いた。"
  },
  {
    "id": "extra-931",
    "pattern": "M10",
    "genre": "work",
    "en": "I'll send the report when I finish the inspection.",
    "jp": "点検が終わったら報告書を送るよ。"
  },
  {
    "id": "extra-932",
    "pattern": "M11",
    "genre": "daily",
    "en": "I drank some water after exercising.",
    "jp": "運動した後に水を飲んだ。"
  },
  {
    "id": "extra-933",
    "pattern": "M11",
    "genre": "work",
    "en": "Make sure the doors are locked before you drive away.",
    "jp": "出発前に扉に鍵がかかっていることを確認して。"
  },
  {
    "id": "extra-934",
    "pattern": "M12",
    "genre": "daily",
    "en": "I read a magazine while waiting for the bus.",
    "jp": "バスを待つ間に雑誌を読んだ。"
  },
  {
    "id": "extra-935",
    "pattern": "M12",
    "genre": "work",
    "en": "I called the customer while I was parked.",
    "jp": "車を止めている間にお客様に電話した。"
  },
  {
    "id": "extra-936",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I quit drinking sugary drinks.",
    "jp": "甘い飲み物を飲むのをやめた。"
  },
  {
    "id": "extra-937",
    "pattern": "VC01",
    "genre": "work",
    "en": "We considered renting a larger truck.",
    "jp": "もっと大きなトラックを借りることを検討した。"
  },
  {
    "id": "extra-938",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I offered to wash the dishes.",
    "jp": "皿洗いをしようかと申し出た。"
  },
  {
    "id": "extra-939",
    "pattern": "VC02",
    "genre": "it",
    "en": "I intend to learn a new programming language.",
    "jp": "新しいプログラミング言語を学ぶつもりだ。"
  },
  {
    "id": "extra-940",
    "pattern": "VC03",
    "genre": "daily",
    "en": "She likes reading before going to sleep.",
    "jp": "彼女は寝る前に読書するのが好きだ。"
  },
  {
    "id": "extra-941",
    "pattern": "VC03",
    "genre": "work",
    "en": "We started to unload the shipment.",
    "jp": "荷降ろしを始めた。"
  },
  {
    "id": "extra-942",
    "pattern": "VC04",
    "genre": "daily",
    "en": "I forgot to feed the cat.",
    "jp": "猫に餌をやるのを忘れた。"
  },
  {
    "id": "extra-943",
    "pattern": "VC04",
    "genre": "it",
    "en": "I tried to recover the deleted document.",
    "jp": "削除された書類を復元しようとした。"
  },
  {
    "id": "extra-944",
    "pattern": "VC05",
    "genre": "daily",
    "en": "Let me explain what happened.",
    "jp": "何が起きたか説明させて。"
  },
  {
    "id": "extra-945",
    "pattern": "VC05",
    "genre": "work",
    "en": "I heard the driver honk the horn.",
    "jp": "運転手がクラクションを鳴らすのを聞いた。"
  },
  {
    "id": "extra-946",
    "pattern": "VC06",
    "genre": "daily",
    "en": "I asked my friend to lend me a pen.",
    "jp": "友人にペンを貸してくれるよう頼んだ。"
  },
  {
    "id": "extra-947",
    "pattern": "VC06",
    "genre": "it",
    "en": "The app prompts users to create a password.",
    "jp": "アプリは利用者にパスワードを作るよう促す。"
  },
  {
    "id": "extra-948",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I watched the sun rising.",
    "jp": "太陽が昇っていくのを眺めた。"
  },
  {
    "id": "extra-949",
    "pattern": "VC07",
    "genre": "work",
    "en": "I saw the forklift moving toward the truck.",
    "jp": "フォークリフトがトラックに向かって動いているのを見た。"
  },
  {
    "id": "extra-950",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had the curtains shortened.",
    "jp": "カーテンを短くしてもらった。"
  },
  {
    "id": "extra-951",
    "pattern": "VC08",
    "genre": "work",
    "en": "We had the delivery address corrected.",
    "jp": "配送先の住所を訂正してもらった。"
  },
  {
    "id": "extra-952",
    "pattern": "VC09",
    "genre": "daily",
    "en": "I can't figure out which bus to take.",
    "jp": "どのバスに乗ればいいか分からない。"
  },
  {
    "id": "extra-953",
    "pattern": "VC09",
    "genre": "work",
    "en": "He showed me how to secure the load.",
    "jp": "彼は積み荷を固定する方法を教えてくれた。"
  },
  {
    "id": "extra-954",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I'm good at remembering faces.",
    "jp": "人の顔を覚えるのが得意だ。"
  },
  {
    "id": "extra-955",
    "pattern": "VC10",
    "genre": "security",
    "en": "We focused on improving account security.",
    "jp": "アカウントの安全性を高めることに集中した。"
  },
  {
    "id": "extra-956",
    "pattern": "S01",
    "genre": "daily",
    "en": "Nobody knows the answer.",
    "jp": "誰も答えを知らない。"
  },
  {
    "id": "extra-957",
    "pattern": "S02",
    "genre": "work",
    "en": "Our warehouse opens at seven.",
    "jp": "うちの倉庫は7時に開く。"
  },
  {
    "id": "extra-958",
    "pattern": "S03",
    "genre": "daily",
    "en": "A thick wool blanket keeps me warm.",
    "jp": "厚いウールの毛布で暖かく過ごせる。"
  },
  {
    "id": "extra-959",
    "pattern": "S04",
    "genre": "travel",
    "en": "The seats near the window are available.",
    "jp": "窓の近くの席が空いている。"
  },
  {
    "id": "extra-960",
    "pattern": "S05",
    "genre": "family",
    "en": "My daughter and her cousin are studying together.",
    "jp": "娘といとこが一緒に勉強している。"
  },
  {
    "id": "extra-961",
    "pattern": "S06",
    "genre": "daily",
    "en": "The bread you baked smells amazing.",
    "jp": "あなたが焼いたパンはすごくいい匂いだ。"
  },
  {
    "id": "extra-962",
    "pattern": "S07",
    "genre": "work",
    "en": "Taking regular breaks helps prevent fatigue.",
    "jp": "定期的に休憩すると疲労を防ぐのに役立つ。"
  },
  {
    "id": "extra-963",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To speak honestly can be difficult.",
    "jp": "正直に話すのは難しいこともある。"
  },
  {
    "id": "extra-964",
    "pattern": "S09",
    "genre": "it",
    "en": "What the message says is important.",
    "jp": "メッセージに何と書かれているかが重要だ。"
  },
  {
    "id": "extra-965",
    "pattern": "S10",
    "genre": "daily",
    "en": "That we found a parking space was a relief.",
    "jp": "駐車場所が見つかってほっとした。"
  },
  {
    "id": "extra-966",
    "pattern": "V01",
    "genre": "daily",
    "en": "I hang my clothes outside to dry.",
    "jp": "服を外に干す。"
  },
  {
    "id": "extra-967",
    "pattern": "V02",
    "genre": "work",
    "en": "I signed the delivery receipt.",
    "jp": "荷物の受領書に署名した。"
  },
  {
    "id": "extra-968",
    "pattern": "V03",
    "genre": "family",
    "en": "My daughter is looking for her shoes.",
    "jp": "娘が靴を探している。"
  },
  {
    "id": "extra-969",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've already booked an appointment.",
    "jp": "もう予約を取った。"
  },
  {
    "id": "extra-970",
    "pattern": "V05",
    "genre": "it",
    "en": "I'll send you the screenshot.",
    "jp": "スクリーンショットを送るよ。"
  },
  {
    "id": "extra-971",
    "pattern": "V06",
    "genre": "daily",
    "en": "Can you open this jar?",
    "jp": "この瓶を開けてもらえる？"
  },
  {
    "id": "extra-972",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to report any damage.",
    "jp": "破損があれば報告しなければならない。"
  },
  {
    "id": "extra-973",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should let the soup cool down.",
    "jp": "スープを少し冷ましたほうがいい。"
  },
  {
    "id": "extra-974",
    "pattern": "V09",
    "genre": "travel",
    "en": "We're going to catch the first train.",
    "jp": "始発電車に乗る予定だ。"
  },
  {
    "id": "extra-975",
    "pattern": "V10",
    "genre": "work",
    "en": "The damaged box was sent back to the warehouse.",
    "jp": "破損した箱は倉庫に送り返された。"
  },
  {
    "id": "extra-976",
    "pattern": "V11",
    "genre": "daily",
    "en": "I put on my coat.",
    "jp": "コートを着た。"
  },
  {
    "id": "extra-977",
    "pattern": "V12",
    "genre": "daily",
    "en": "I swept the floor and emptied the bin.",
    "jp": "床を掃いてゴミ箱を空にした。"
  },
  {
    "id": "extra-978",
    "pattern": "O01",
    "genre": "family",
    "en": "She invited us over for dinner.",
    "jp": "彼女は私たちを自宅での夕食に招いてくれた。"
  },
  {
    "id": "extra-979",
    "pattern": "O02",
    "genre": "daily",
    "en": "I found my spare key.",
    "jp": "予備の鍵を見つけた。"
  },
  {
    "id": "extra-980",
    "pattern": "O03",
    "genre": "work",
    "en": "We ordered a new hydraulic jack.",
    "jp": "新しい油圧ジャッキを注文した。"
  },
  {
    "id": "extra-981",
    "pattern": "O04",
    "genre": "daily",
    "en": "I turned off the light above the sink.",
    "jp": "流し台の上の照明を消した。"
  },
  {
    "id": "extra-982",
    "pattern": "O05",
    "genre": "it",
    "en": "I replaced the keyboard and the mouse.",
    "jp": "キーボードとマウスを交換した。"
  },
  {
    "id": "extra-983",
    "pattern": "O06",
    "genre": "work",
    "en": "I checked the goods that arrived this morning.",
    "jp": "今朝届いた商品を確認した。"
  },
  {
    "id": "extra-984",
    "pattern": "O07",
    "genre": "daily",
    "en": "I dislike getting caught in the rain.",
    "jp": "雨に降られるのは嫌いだ。"
  },
  {
    "id": "extra-985",
    "pattern": "O08",
    "genre": "family",
    "en": "She hopes to become a doctor.",
    "jp": "彼女は医師になりたいと思っている。"
  },
  {
    "id": "extra-986",
    "pattern": "O09",
    "genre": "work",
    "en": "I asked when the next shipment would arrive.",
    "jp": "次の荷物がいつ届くのか尋ねた。"
  },
  {
    "id": "extra-987",
    "pattern": "O10",
    "genre": "it",
    "en": "I found out that the cable was loose.",
    "jp": "ケーブルが緩んでいたことが分かった。"
  },
  {
    "id": "extra-988",
    "pattern": "C01",
    "genre": "daily",
    "en": "The floor feels sticky.",
    "jp": "床がべたつく。"
  },
  {
    "id": "extra-989",
    "pattern": "C02",
    "genre": "feelings",
    "en": "I'm rather disappointed.",
    "jp": "かなりがっかりしている。"
  },
  {
    "id": "extra-990",
    "pattern": "C03",
    "genre": "work",
    "en": "That is our loading dock.",
    "jp": "あれがうちの積み込み場だ。"
  },
  {
    "id": "extra-991",
    "pattern": "C04",
    "genre": "it",
    "en": "It's a convenient wireless device.",
    "jp": "これは便利な無線機器だ。"
  },
  {
    "id": "extra-992",
    "pattern": "C05",
    "genre": "daily",
    "en": "The bread is fresh and crispy.",
    "jp": "パンは新鮮で表面がパリッとしている。"
  },
  {
    "id": "extra-993",
    "pattern": "C06",
    "genre": "family",
    "en": "I'm happy with his progress.",
    "jp": "彼の成長に満足している。"
  },
  {
    "id": "extra-994",
    "pattern": "C07",
    "genre": "daily",
    "en": "My favorite weekend activity is hiking.",
    "jp": "週末に一番好きなのはハイキングだ。"
  },
  {
    "id": "extra-995",
    "pattern": "C08",
    "genre": "work",
    "en": "Our immediate goal is to finish this delivery.",
    "jp": "当面の目標はこの配送を終えることだ。"
  },
  {
    "id": "extra-996",
    "pattern": "C09",
    "genre": "feelings",
    "en": "That's what bothers me.",
    "jp": "それが気にかかっていることだ。"
  },
  {
    "id": "extra-997",
    "pattern": "C10",
    "genre": "daily",
    "en": "The difficulty is that the store is far away.",
    "jp": "困るのは店が遠いことだ。"
  },
  {
    "id": "extra-998",
    "pattern": "M01",
    "genre": "work",
    "en": "The shipment arrived two days ago.",
    "jp": "荷物は2日前に届いた。"
  },
  {
    "id": "extra-999",
    "pattern": "M02",
    "genre": "daily",
    "en": "I left the umbrella by the door.",
    "jp": "傘をドアのそばに置いてきた。"
  },
  {
    "id": "extra-1000",
    "pattern": "M03",
    "genre": "daily",
    "en": "I change my bedsheets every Sunday.",
    "jp": "毎週日曜日にシーツを替える。"
  },
  {
    "id": "extra-1001",
    "pattern": "M04",
    "genre": "it",
    "en": "I signed in using my fingerprint.",
    "jp": "指紋を使ってログインした。"
  },
  {
    "id": "extra-1002-r2",
    "pattern": "M05",
    "genre": "daily",
    "en": "Please stir the soup very gently.",
    "jp": "スープをそっと優しくかき混ぜてください。"
  },
  {
    "id": "extra-1003-r2",
    "pattern": "M06",
    "genre": "work",
    "en": "We spent an hour loading the truck.",
    "jp": "トラックへの積み込みに1時間かけた。"
  },
  {
    "id": "extra-1004",
    "pattern": "M07",
    "genre": "daily",
    "en": "I went upstairs to get my glasses.",
    "jp": "眼鏡を取りに2階へ行った。"
  },
  {
    "id": "extra-1005",
    "pattern": "M08",
    "genre": "work",
    "en": "I wore gloves because the boxes were rough.",
    "jp": "箱の表面がざらざらしていたので手袋をした。"
  },
  {
    "id": "extra-1006",
    "pattern": "M09",
    "genre": "daily",
    "en": "Let me know if you change your mind.",
    "jp": "気が変わったら知らせて。"
  },
  {
    "id": "extra-1007",
    "pattern": "M10",
    "genre": "it",
    "en": "The device vibrates when a message arrives.",
    "jp": "メッセージが届くと機器が振動する。"
  },
  {
    "id": "extra-1008",
    "pattern": "M11",
    "genre": "daily",
    "en": "I check the weather before leaving home.",
    "jp": "家を出る前に天気を確認する。"
  },
  {
    "id": "extra-1009",
    "pattern": "M12",
    "genre": "family",
    "en": "I prepared lunch while the children played.",
    "jp": "子どもたちが遊んでいる間に昼食を準備した。"
  },
  {
    "id": "extra-1010",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I avoid eating too late at night.",
    "jp": "夜遅くに食べるのは避けている。"
  },
  {
    "id": "extra-1011",
    "pattern": "VC02",
    "genre": "work",
    "en": "We plan to deliver the remaining boxes tomorrow.",
    "jp": "残りの箱は明日届ける予定だ。"
  },
  {
    "id": "extra-1012",
    "pattern": "VC03",
    "genre": "daily",
    "en": "I began to notice a difference.",
    "jp": "違いに気づき始めた。"
  },
  {
    "id": "extra-1013",
    "pattern": "VC04",
    "genre": "it",
    "en": "Remember to save your changes.",
    "jp": "忘れずに変更内容を保存して。"
  },
  {
    "id": "extra-1014",
    "pattern": "VC05",
    "genre": "daily",
    "en": "Let me open the window.",
    "jp": "窓を開けさせて。"
  },
  {
    "id": "extra-1015",
    "pattern": "VC06",
    "genre": "work",
    "en": "I asked the customer to confirm the address.",
    "jp": "顧客に住所を確認するよう頼んだ。"
  },
  {
    "id": "extra-1016",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I heard the kettle whistling.",
    "jp": "やかんが鳴っている音が聞こえた。"
  },
  {
    "id": "extra-1017",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had my shoes repaired before the trip.",
    "jp": "旅行の前に靴を修理してもらった。"
  },
  {
    "id": "extra-1018",
    "pattern": "VC09",
    "genre": "it",
    "en": "I learned how to recover deleted files.",
    "jp": "削除されたファイルの復元方法を学んだ。"
  },
  {
    "id": "extra-1019",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I'm looking forward to spending time outdoors.",
    "jp": "屋外で過ごすのを楽しみにしている。"
  },
  {
    "id": "extra-1020",
    "pattern": "S01",
    "genre": "daily",
    "en": "Nobody is perfect.",
    "jp": "完璧な人はいない。"
  },
  {
    "id": "extra-1021",
    "pattern": "S02",
    "genre": "work",
    "en": "The shipment has arrived.",
    "jp": "荷物が到着した。"
  },
  {
    "id": "extra-1022",
    "pattern": "S03",
    "genre": "daily",
    "en": "A bright red umbrella caught my eye.",
    "jp": "鮮やかな赤い傘が目に留まった。"
  },
  {
    "id": "extra-1023",
    "pattern": "S04",
    "genre": "daily",
    "en": "The clock on the wall is slow.",
    "jp": "壁の時計は遅れている。"
  },
  {
    "id": "extra-1024",
    "pattern": "S05",
    "genre": "family",
    "en": "My sister and I share a room.",
    "jp": "妹と私は同じ部屋を使っている。"
  },
  {
    "id": "extra-1025",
    "pattern": "S06",
    "genre": "daily",
    "en": "The person who found my wallet called me.",
    "jp": "財布を見つけた人が電話してくれた。"
  },
  {
    "id": "extra-1026",
    "pattern": "S07",
    "genre": "daily",
    "en": "Eating slowly helps you enjoy your food.",
    "jp": "ゆっくり食べると食事を楽しめる。"
  },
  {
    "id": "extra-1027",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To make a fresh start takes courage.",
    "jp": "新たな一歩を踏み出すには勇気がいる。"
  },
  {
    "id": "extra-1028",
    "pattern": "S09",
    "genre": "work",
    "en": "Who answers the phone depends on the shift.",
    "jp": "誰が電話に出るかは勤務シフトによる。"
  },
  {
    "id": "extra-1029",
    "pattern": "S10",
    "genre": "it",
    "en": "That the files were still intact was reassuring.",
    "jp": "ファイルが無事だったので安心した。"
  },
  {
    "id": "extra-1030",
    "pattern": "V01",
    "genre": "daily",
    "en": "I water the plants every morning.",
    "jp": "毎朝植物に水をやる。"
  },
  {
    "id": "extra-1031",
    "pattern": "V02",
    "genre": "daily",
    "en": "I burned my toast this morning.",
    "jp": "今朝トーストを焦がした。"
  },
  {
    "id": "extra-1032",
    "pattern": "V03",
    "genre": "work",
    "en": "The staff are checking the shipment.",
    "jp": "スタッフが荷物を確認している。"
  },
  {
    "id": "extra-1033",
    "pattern": "V04",
    "genre": "it",
    "en": "I've backed up all my documents.",
    "jp": "すべての書類をバックアップした。"
  },
  {
    "id": "extra-1034",
    "pattern": "V05",
    "genre": "daily",
    "en": "I'll put the kettle on.",
    "jp": "お湯を沸かすね。"
  },
  {
    "id": "extra-1035",
    "pattern": "V06",
    "genre": "work",
    "en": "Can I unload here?",
    "jp": "ここで荷降ろししてもいいですか？"
  },
  {
    "id": "extra-1036",
    "pattern": "V07",
    "genre": "daily",
    "en": "I have to refill the soap dispenser.",
    "jp": "せっけんの容器に補充しなければならない。"
  },
  {
    "id": "extra-1037",
    "pattern": "V08",
    "genre": "feelings",
    "en": "You should give yourself some time.",
    "jp": "もう少し時間をかけてもいいと思うよ。"
  },
  {
    "id": "extra-1038",
    "pattern": "V09",
    "genre": "family",
    "en": "We're going to celebrate her birthday.",
    "jp": "彼女の誕生日を祝う予定だ。"
  },
  {
    "id": "extra-1039",
    "pattern": "V10",
    "genre": "it",
    "en": "The data was encrypted automatically.",
    "jp": "データは自動的に暗号化された。"
  },
  {
    "id": "extra-1040",
    "pattern": "V11",
    "genre": "daily",
    "en": "I turned up the heating.",
    "jp": "暖房を強めた。"
  },
  {
    "id": "extra-1041",
    "pattern": "V12",
    "genre": "work",
    "en": "I parked the truck and checked the paperwork.",
    "jp": "トラックを駐車して書類を確認した。"
  },
  {
    "id": "extra-1042",
    "pattern": "O01",
    "genre": "daily",
    "en": "I chose this.",
    "jp": "これを選んだ。"
  },
  {
    "id": "extra-1043",
    "pattern": "O02",
    "genre": "daily",
    "en": "I washed those cups.",
    "jp": "あのカップを洗った。"
  },
  {
    "id": "extra-1044",
    "pattern": "O03",
    "genre": "daily",
    "en": "I bought a sturdy folding chair.",
    "jp": "丈夫な折りたたみ椅子を買った。"
  },
  {
    "id": "extra-1045",
    "pattern": "O04",
    "genre": "work",
    "en": "I inspected the ramp behind the building.",
    "jp": "建物の裏のスロープを点検した。"
  },
  {
    "id": "extra-1046-r2",
    "pattern": "O05",
    "genre": "daily",
    "en": "I weighed the flour and butter.",
    "jp": "小麦粉とバターの分量を量った。"
  },
  {
    "id": "extra-1047",
    "pattern": "O06",
    "genre": "family",
    "en": "I thanked the neighbor who helped my mother.",
    "jp": "母を助けてくれた近所の人にお礼を言った。"
  },
  {
    "id": "extra-1048",
    "pattern": "O07",
    "genre": "daily",
    "en": "I prefer shopping in the morning.",
    "jp": "朝に買い物するほうが好きだ。"
  },
  {
    "id": "extra-1049",
    "pattern": "O08",
    "genre": "daily",
    "en": "I chose to stay home today.",
    "jp": "今日は家にいることにした。"
  },
  {
    "id": "extra-1050",
    "pattern": "O09",
    "genre": "it",
    "en": "I wonder which setting controls the sound.",
    "jp": "どの設定で音を調整するのだろう。"
  },
  {
    "id": "extra-1051",
    "pattern": "O10",
    "genre": "work",
    "en": "I confirmed that the gate was unlocked.",
    "jp": "門の鍵が開いていることを確認した。"
  },
  {
    "id": "extra-1052",
    "pattern": "C01",
    "genre": "daily",
    "en": "The blanket feels soft.",
    "jp": "毛布は肌触りが柔らかい。"
  },
  {
    "id": "extra-1053",
    "pattern": "C02",
    "genre": "daily",
    "en": "The water is unusually warm.",
    "jp": "水がいつもより暖かい。"
  },
  {
    "id": "extra-1054",
    "pattern": "C03",
    "genre": "family",
    "en": "That woman is my aunt.",
    "jp": "あの女性は私のおばです。"
  },
  {
    "id": "extra-1055",
    "pattern": "C04",
    "genre": "work",
    "en": "He's a highly experienced forklift operator.",
    "jp": "彼は非常に経験豊富なフォークリフト作業員だ。"
  },
  {
    "id": "extra-1056",
    "pattern": "C05",
    "genre": "daily",
    "en": "The room is warm and cozy.",
    "jp": "部屋は暖かく居心地がいい。"
  },
  {
    "id": "extra-1057",
    "pattern": "C06",
    "genre": "it",
    "en": "I'm familiar with the command line.",
    "jp": "コマンドラインには慣れている。"
  },
  {
    "id": "extra-1058",
    "pattern": "C07",
    "genre": "daily",
    "en": "My favorite way to relax is listening to music.",
    "jp": "一番好きな気分転換は音楽を聞くことだ。"
  },
  {
    "id": "extra-1059",
    "pattern": "C08",
    "genre": "it",
    "en": "Our next step is to run the tests.",
    "jp": "次の手順はテストを実行することだ。"
  },
  {
    "id": "extra-1060",
    "pattern": "C09",
    "genre": "feelings",
    "en": "That's how I see it.",
    "jp": "私はそう考えている。"
  },
  {
    "id": "extra-1061",
    "pattern": "C10",
    "genre": "work",
    "en": "The advantage is that we can finish early.",
    "jp": "利点は早く終えられることだ。"
  },
  {
    "id": "extra-1062",
    "pattern": "M01",
    "genre": "daily",
    "en": "I bought it the day before yesterday.",
    "jp": "おとといそれを買った。"
  },
  {
    "id": "extra-1063",
    "pattern": "M02",
    "genre": "work",
    "en": "The driver waited beside the entrance.",
    "jp": "運転手は入り口の横で待っていた。"
  },
  {
    "id": "extra-1064",
    "pattern": "M03",
    "genre": "daily",
    "en": "I rarely buy bottled water.",
    "jp": "ペットボトルの水はめったに買わない。"
  },
  {
    "id": "extra-1065",
    "pattern": "M04",
    "genre": "daily",
    "en": "I mixed the ingredients with a whisk.",
    "jp": "泡立て器で材料を混ぜた。"
  },
  {
    "id": "extra-1066",
    "pattern": "M05",
    "genre": "it",
    "en": "The program runs remarkably smoothly.",
    "jp": "プログラムは驚くほどスムーズに動く。"
  },
  {
    "id": "extra-1067",
    "pattern": "M06",
    "genre": "daily",
    "en": "We talked for nearly an hour.",
    "jp": "1時間近く話した。"
  },
  {
    "id": "extra-1068",
    "pattern": "M07",
    "genre": "family",
    "en": "I went home early to spend time with my family.",
    "jp": "家族と過ごすため早めに帰宅した。"
  },
  {
    "id": "extra-1069",
    "pattern": "M08",
    "genre": "daily",
    "en": "I took the stairs because the elevator was broken.",
    "jp": "エレベーターが故障していたので階段を使った。"
  },
  {
    "id": "extra-1070",
    "pattern": "M09",
    "genre": "work",
    "en": "Use the side entrance if the main gate is closed.",
    "jp": "正門が閉まっていたら横の入り口を使ってください。"
  },
  {
    "id": "extra-1071",
    "pattern": "M10",
    "genre": "daily",
    "en": "I turn off the lights when I leave the room.",
    "jp": "部屋を出るとき照明を消す。"
  },
  {
    "id": "extra-1072",
    "pattern": "M11",
    "genre": "it",
    "en": "I tested the connection after replacing the cable.",
    "jp": "ケーブル交換後に接続をテストした。"
  },
  {
    "id": "extra-1073",
    "pattern": "M12",
    "genre": "daily",
    "en": "I made tea while the bread was toasting.",
    "jp": "パンを焼いている間にお茶を入れた。"
  },
  {
    "id": "extra-1074",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I keep losing my keys.",
    "jp": "何度も鍵をなくしてしまう。"
  },
  {
    "id": "extra-1075",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I promised to return the book tomorrow.",
    "jp": "明日本を返すと約束した。"
  },
  {
    "id": "extra-1076",
    "pattern": "VC03",
    "genre": "daily",
    "en": "She began to laugh.",
    "jp": "彼女は笑い始めた。"
  },
  {
    "id": "extra-1077",
    "pattern": "VC04",
    "genre": "daily",
    "en": "I stopped to tie my shoelaces.",
    "jp": "靴ひもを結ぶため立ち止まった。"
  },
  {
    "id": "extra-1078",
    "pattern": "VC05",
    "genre": "daily",
    "en": "Let me show you around.",
    "jp": "案内させて。"
  },
  {
    "id": "extra-1079",
    "pattern": "VC06",
    "genre": "work",
    "en": "I told the driver to use the other entrance.",
    "jp": "運転手に別の入り口を使うよう伝えた。"
  },
  {
    "id": "extra-1080",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I saw a bird flying over the river.",
    "jp": "鳥が川の上を飛んでいるのを見た。"
  },
  {
    "id": "extra-1081",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I got my glasses adjusted.",
    "jp": "眼鏡を調整してもらった。"
  },
  {
    "id": "extra-1082",
    "pattern": "VC09",
    "genre": "daily",
    "en": "I can't decide what to cook tonight.",
    "jp": "今夜何を作るか決められない。"
  },
  {
    "id": "extra-1083",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I'm afraid of flying.",
    "jp": "飛行機に乗るのが怖い。"
  },
  {
    "id": "extra-1084",
    "pattern": "S01",
    "genre": "daily",
    "en": "She lives alone.",
    "jp": "彼女は一人暮らしをしている。"
  },
  {
    "id": "extra-1085",
    "pattern": "S01",
    "genre": "daily",
    "en": "It feels cold in here.",
    "jp": "ここは寒く感じる。"
  },
  {
    "id": "extra-1086",
    "pattern": "S01",
    "genre": "work",
    "en": "We arrived early.",
    "jp": "私たちは早く着いた。"
  },
  {
    "id": "extra-1087",
    "pattern": "S02",
    "genre": "daily",
    "en": "My watch needs a new battery.",
    "jp": "私の腕時計は電池交換が必要だ。"
  },
  {
    "id": "extra-1088",
    "pattern": "S02",
    "genre": "family",
    "en": "Your brother looks well.",
    "jp": "あなたの兄は元気そうだ。"
  },
  {
    "id": "extra-1089",
    "pattern": "S02",
    "genre": "it",
    "en": "This device uses very little power.",
    "jp": "この機器は消費電力がとても少ない。"
  },
  {
    "id": "extra-1090",
    "pattern": "S03",
    "genre": "daily",
    "en": "A large black dog ran past me.",
    "jp": "大きな黒い犬が私のそばを走り抜けた。"
  },
  {
    "id": "extra-1091",
    "pattern": "S03",
    "genre": "work",
    "en": "Our newest delivery vehicle has arrived.",
    "jp": "うちの最新の配送車両が届いた。"
  },
  {
    "id": "extra-1092",
    "pattern": "S03",
    "genre": "family",
    "en": "Her three young children attend the same school.",
    "jp": "彼女の幼い子ども3人は同じ学校に通っている。"
  },
  {
    "id": "extra-1093",
    "pattern": "S04",
    "genre": "daily",
    "en": "The shoes under the bed are mine.",
    "jp": "ベッドの下にある靴は私のものだ。"
  },
  {
    "id": "extra-1094",
    "pattern": "S04",
    "genre": "work",
    "en": "The warehouse across the street opens tomorrow.",
    "jp": "通りの向こうの倉庫は明日開く。"
  },
  {
    "id": "extra-1095",
    "pattern": "S04",
    "genre": "it",
    "en": "The switch on the back controls the power.",
    "jp": "背面のスイッチで電源を操作する。"
  },
  {
    "id": "extra-1096",
    "pattern": "S05",
    "genre": "daily",
    "en": "The fridge and freezer need cleaning.",
    "jp": "冷蔵庫と冷凍庫は掃除が必要だ。"
  },
  {
    "id": "extra-1097",
    "pattern": "S05",
    "genre": "family",
    "en": "My wife and I enjoy cooking together.",
    "jp": "妻と私は一緒に料理するのが好きだ。"
  },
  {
    "id": "extra-1098",
    "pattern": "S05",
    "genre": "work",
    "en": "The road and the parking lot are covered with snow.",
    "jp": "道路と駐車場は雪で覆われている。"
  },
  {
    "id": "extra-1099",
    "pattern": "S06",
    "genre": "daily",
    "en": "The woman who lives upstairs is a nurse.",
    "jp": "上の階に住んでいる女性は看護師だ。"
  },
  {
    "id": "extra-1100",
    "pattern": "S06",
    "genre": "work",
    "en": "The boxes we delivered yesterday were heavy.",
    "jp": "昨日届けた箱は重かった。"
  },
  {
    "id": "extra-1101",
    "pattern": "S06",
    "genre": "it",
    "en": "The tool that checks disk usage is free.",
    "jp": "ディスク使用量を確認するツールは無料だ。"
  },
  {
    "id": "extra-1102",
    "pattern": "S07",
    "genre": "daily",
    "en": "Drinking enough water is essential.",
    "jp": "十分に水を飲むことは欠かせない。"
  },
  {
    "id": "extra-1103",
    "pattern": "S07",
    "genre": "family",
    "en": "Helping others makes me happy.",
    "jp": "人を助けると嬉しくなる。"
  },
  {
    "id": "extra-1104",
    "pattern": "S07",
    "genre": "it",
    "en": "Testing changes before release reduces mistakes.",
    "jp": "公開前に変更をテストするとミスが減る。"
  },
  {
    "id": "extra-1105",
    "pattern": "S08",
    "genre": "daily",
    "en": "To find affordable housing is becoming harder.",
    "jp": "手頃な住居を見つけるのが難しくなっている。"
  },
  {
    "id": "extra-1106",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To trust someone again may take time.",
    "jp": "再び誰かを信頼するには時間がかかるかもしれない。"
  },
  {
    "id": "extra-1107",
    "pattern": "S08",
    "genre": "it",
    "en": "To keep all these systems running requires effort.",
    "jp": "これらすべてのシステムを動かし続けるには努力が必要だ。"
  },
  {
    "id": "extra-1108",
    "pattern": "S09",
    "genre": "daily",
    "en": "Which color you choose doesn't matter.",
    "jp": "どの色を選ぶかは問題ではない。"
  },
  {
    "id": "extra-1109",
    "pattern": "S09",
    "genre": "work",
    "en": "Where the driver went is still unknown.",
    "jp": "運転手がどこへ行ったのかはまだ分からない。"
  },
  {
    "id": "extra-1110",
    "pattern": "S09",
    "genre": "it",
    "en": "What the user needs should guide the design.",
    "jp": "利用者が必要とするものを設計の指針にすべきだ。"
  },
  {
    "id": "extra-1111",
    "pattern": "S10",
    "genre": "daily",
    "en": "That nobody was injured was a relief.",
    "jp": "誰もけがをしなかったことにほっとした。"
  },
  {
    "id": "extra-1112",
    "pattern": "S10",
    "genre": "family",
    "en": "That she trusted me meant a lot.",
    "jp": "彼女が私を信頼してくれたことは大きな意味があった。"
  },
  {
    "id": "extra-1113",
    "pattern": "S10",
    "genre": "it",
    "en": "That the test passed was encouraging.",
    "jp": "テストが成功したことは励みになった。"
  },
  {
    "id": "extra-1114",
    "pattern": "V01",
    "genre": "daily",
    "en": "I fold my clothes after washing them.",
    "jp": "洗濯した後に服をたたむ。"
  },
  {
    "id": "extra-1115",
    "pattern": "V01",
    "genre": "work",
    "en": "He delivers newspapers every morning.",
    "jp": "彼は毎朝新聞を配達する。"
  },
  {
    "id": "extra-1116",
    "pattern": "V01",
    "genre": "it",
    "en": "The sensor measures the temperature.",
    "jp": "センサーは温度を測る。"
  },
  {
    "id": "extra-1117",
    "pattern": "V02",
    "genre": "daily",
    "en": "I caught a cold last week.",
    "jp": "先週風邪をひいた。"
  },
  {
    "id": "extra-1118",
    "pattern": "V02",
    "genre": "work",
    "en": "We left the depot at four.",
    "jp": "4時に営業所を出発した。"
  },
  {
    "id": "extra-1119",
    "pattern": "V02",
    "genre": "it",
    "en": "I accidentally closed the browser.",
    "jp": "誤ってブラウザを閉じた。"
  },
  {
    "id": "extra-1120",
    "pattern": "V03",
    "genre": "daily",
    "en": "I'm peeling an orange.",
    "jp": "オレンジの皮をむいている。"
  },
  {
    "id": "extra-1121",
    "pattern": "V03",
    "genre": "work",
    "en": "They're preparing the loading area.",
    "jp": "積み込み場所を準備している。"
  },
  {
    "id": "extra-1122",
    "pattern": "V03",
    "genre": "family",
    "en": "My mother is watering the flowers.",
    "jp": "母が花に水をやっている。"
  },
  {
    "id": "extra-1123",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've already washed the towels.",
    "jp": "もうタオルを洗った。"
  },
  {
    "id": "extra-1124",
    "pattern": "V04",
    "genre": "work",
    "en": "We've received the new instructions.",
    "jp": "新しい指示を受け取った。"
  },
  {
    "id": "extra-1125",
    "pattern": "V04",
    "genre": "it",
    "en": "I've used this software for years.",
    "jp": "このソフトを何年も使っている。"
  },
  {
    "id": "extra-1126",
    "pattern": "V05",
    "genre": "daily",
    "en": "I'll leave the light on for you.",
    "jp": "あなたのために照明をつけておくね。"
  },
  {
    "id": "extra-1127",
    "pattern": "V05",
    "genre": "work",
    "en": "I'll return the empty containers tomorrow.",
    "jp": "空の容器は明日返却します。"
  },
  {
    "id": "extra-1128",
    "pattern": "V05",
    "genre": "family",
    "en": "We'll meet you at the entrance.",
    "jp": "入り口で会おう。"
  },
  {
    "id": "extra-1129",
    "pattern": "V06",
    "genre": "daily",
    "en": "Can you reach the top shelf?",
    "jp": "一番上の棚に手が届く？"
  },
  {
    "id": "extra-1130",
    "pattern": "V06",
    "genre": "work",
    "en": "I can finish the delivery by noon.",
    "jp": "正午までに配送を終えられる。"
  },
  {
    "id": "extra-1131",
    "pattern": "V06",
    "genre": "it",
    "en": "You can restore the original settings.",
    "jp": "元の設定に戻せます。"
  },
  {
    "id": "extra-1132",
    "pattern": "V07",
    "genre": "daily",
    "en": "I have to pick up my prescription.",
    "jp": "処方薬を受け取りに行かないといけない。"
  },
  {
    "id": "extra-1133",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to keep the emergency exit clear.",
    "jp": "非常口をふさがないようにしなければならない。"
  },
  {
    "id": "extra-1134",
    "pattern": "V07",
    "genre": "it",
    "en": "You have to enter a verification code.",
    "jp": "確認コードを入力する必要がある。"
  },
  {
    "id": "extra-1135",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should try the soup.",
    "jp": "そのスープを食べてみるといいよ。"
  },
  {
    "id": "extra-1136",
    "pattern": "V08",
    "genre": "work",
    "en": "We should allow extra time for traffic.",
    "jp": "渋滞に備えて時間に余裕を持たせたほうがいい。"
  },
  {
    "id": "extra-1137",
    "pattern": "V08",
    "genre": "it",
    "en": "You should check the microphone settings.",
    "jp": "マイクの設定を確認したほうがいい。"
  },
  {
    "id": "extra-1138",
    "pattern": "V09",
    "genre": "daily",
    "en": "I'm going to take a nap.",
    "jp": "昼寝するつもりだ。"
  },
  {
    "id": "extra-1139",
    "pattern": "V09",
    "genre": "work",
    "en": "We're going to replace the worn tires.",
    "jp": "すり減ったタイヤを交換する予定だ。"
  },
  {
    "id": "extra-1140",
    "pattern": "V09",
    "genre": "family",
    "en": "She's going to invite her friends.",
    "jp": "彼女は友達を招待する予定だ。"
  },
  {
    "id": "extra-1141",
    "pattern": "V10",
    "genre": "daily",
    "en": "The cake was made this morning.",
    "jp": "ケーキは今朝作られた。"
  },
  {
    "id": "extra-1142",
    "pattern": "V10",
    "genre": "work",
    "en": "The containers were sealed before shipment.",
    "jp": "容器は出荷前に密封された。"
  },
  {
    "id": "extra-1143",
    "pattern": "V10",
    "genre": "it",
    "en": "The report was generated automatically.",
    "jp": "報告書は自動で作成された。"
  },
  {
    "id": "extra-1144",
    "pattern": "V11",
    "genre": "daily",
    "en": "I cleaned up the kitchen.",
    "jp": "台所を片付けた。"
  },
  {
    "id": "extra-1145",
    "pattern": "V11",
    "genre": "work",
    "en": "Please hand in your delivery report.",
    "jp": "配送報告書を提出してください。"
  },
  {
    "id": "extra-1146",
    "pattern": "V11",
    "genre": "it",
    "en": "I plugged in the charger.",
    "jp": "充電器を接続した。"
  },
  {
    "id": "extra-1147",
    "pattern": "V12",
    "genre": "daily",
    "en": "I toasted the bread and spread butter on it.",
    "jp": "パンを焼いてバターを塗った。"
  },
  {
    "id": "extra-1148",
    "pattern": "V12",
    "genre": "work",
    "en": "We counted the boxes and recorded the total.",
    "jp": "箱を数えて合計を記録した。"
  },
  {
    "id": "extra-1149",
    "pattern": "V12",
    "genre": "family",
    "en": "She hugged her son and smiled.",
    "jp": "彼女は息子を抱きしめて笑った。"
  },
  {
    "id": "extra-1150",
    "pattern": "O01",
    "genre": "daily",
    "en": "I noticed something.",
    "jp": "何かに気づいた。"
  },
  {
    "id": "extra-1151",
    "pattern": "O01",
    "genre": "family",
    "en": "Please invite him.",
    "jp": "彼を招待してください。"
  },
  {
    "id": "extra-1152",
    "pattern": "O01",
    "genre": "feelings",
    "en": "I respect her.",
    "jp": "彼女を尊敬している。"
  },
  {
    "id": "extra-1153",
    "pattern": "O02",
    "genre": "daily",
    "en": "I opened my locker.",
    "jp": "自分のロッカーを開けた。"
  },
  {
    "id": "extra-1154",
    "pattern": "O02",
    "genre": "work",
    "en": "We received their payment.",
    "jp": "先方の支払いを受け取った。"
  },
  {
    "id": "extra-1155",
    "pattern": "O02",
    "genre": "it",
    "en": "I checked these messages.",
    "jp": "これらのメッセージを確認した。"
  },
  {
    "id": "extra-1156",
    "pattern": "O03",
    "genre": "daily",
    "en": "I bought a large stainless steel pot.",
    "jp": "大きなステンレス鍋を買った。"
  },
  {
    "id": "extra-1157",
    "pattern": "O03",
    "genre": "work",
    "en": "We ordered several lightweight plastic containers.",
    "jp": "軽いプラスチック容器をいくつか注文した。"
  },
  {
    "id": "extra-1158",
    "pattern": "O03",
    "genre": "it",
    "en": "I installed a free photo editing app.",
    "jp": "無料の写真編集アプリをインストールした。"
  },
  {
    "id": "extra-1159-r2",
    "pattern": "O04",
    "genre": "daily",
    "en": "I washed the blanket with the striped border.",
    "jp": "縁がしま模様の毛布を洗った。"
  },
  {
    "id": "extra-1160",
    "pattern": "O04",
    "genre": "work",
    "en": "We inspected the fence around the depot.",
    "jp": "営業所を囲むフェンスを点検した。"
  },
  {
    "id": "extra-1161",
    "pattern": "O04",
    "genre": "it",
    "en": "I selected the option at the top of the menu.",
    "jp": "メニューの一番上にある選択肢を選んだ。"
  },
  {
    "id": "extra-1162",
    "pattern": "O05",
    "genre": "daily",
    "en": "I need salt and pepper.",
    "jp": "塩とこしょうが必要だ。"
  },
  {
    "id": "extra-1163",
    "pattern": "O05",
    "genre": "work",
    "en": "I packed the tools and spare parts.",
    "jp": "工具と予備部品を荷物にまとめた。"
  },
  {
    "id": "extra-1164",
    "pattern": "O05",
    "genre": "family",
    "en": "She invited her classmates and neighbors.",
    "jp": "彼女はクラスメートと近所の人を招待した。"
  },
  {
    "id": "extra-1165",
    "pattern": "O06",
    "genre": "daily",
    "en": "I found the recipe that my mother used.",
    "jp": "母が使っていたレシピを見つけた。"
  },
  {
    "id": "extra-1166",
    "pattern": "O06",
    "genre": "work",
    "en": "I thanked the driver who brought the containers.",
    "jp": "容器を運んできた運転手にお礼を言った。"
  },
  {
    "id": "extra-1167",
    "pattern": "O06",
    "genre": "it",
    "en": "I copied the code that you sent me.",
    "jp": "あなたが送ってくれたコードをコピーした。"
  },
  {
    "id": "extra-1168",
    "pattern": "O07",
    "genre": "daily",
    "en": "I enjoy walking through the park.",
    "jp": "公園を散歩するのが好きだ。"
  },
  {
    "id": "extra-1169",
    "pattern": "O07",
    "genre": "work",
    "en": "We finished organizing the storage room.",
    "jp": "保管室の整理が終わった。"
  },
  {
    "id": "extra-1170",
    "pattern": "O07",
    "genre": "family",
    "en": "He likes building models with his children.",
    "jp": "彼は子どもたちと模型を作るのが好きだ。"
  },
  {
    "id": "extra-1171",
    "pattern": "O08",
    "genre": "daily",
    "en": "I promised to clean the bathroom.",
    "jp": "浴室を掃除すると約束した。"
  },
  {
    "id": "extra-1172",
    "pattern": "O08",
    "genre": "work",
    "en": "We arranged to meet the supplier.",
    "jp": "仕入先と会う手配をした。"
  },
  {
    "id": "extra-1173",
    "pattern": "O08",
    "genre": "it",
    "en": "I intend to rewrite the program.",
    "jp": "プログラムを書き直すつもりだ。"
  },
  {
    "id": "extra-1174",
    "pattern": "O09",
    "genre": "daily",
    "en": "I wonder what she bought.",
    "jp": "彼女は何を買ったんだろう。"
  },
  {
    "id": "extra-1175",
    "pattern": "O09",
    "genre": "work",
    "en": "I asked where the loading area was.",
    "jp": "積み込み場所がどこか尋ねた。"
  },
  {
    "id": "extra-1176",
    "pattern": "O09",
    "genre": "it",
    "en": "I understand why the test failed.",
    "jp": "テストが失敗した理由は分かる。"
  },
  {
    "id": "extra-1177",
    "pattern": "O10",
    "genre": "daily",
    "en": "I noticed that the milk had expired.",
    "jp": "牛乳の期限が切れていることに気づいた。"
  },
  {
    "id": "extra-1178",
    "pattern": "O10",
    "genre": "work",
    "en": "We believe that the new route will save time.",
    "jp": "新しいルートで時間を短縮できると考えている。"
  },
  {
    "id": "extra-1179",
    "pattern": "O10",
    "genre": "family",
    "en": "She told me that her son was sick.",
    "jp": "息子が病気だと彼女は私に話した。"
  },
  {
    "id": "extra-1180",
    "pattern": "C01",
    "genre": "daily",
    "en": "The floor is wet.",
    "jp": "床がぬれている。"
  },
  {
    "id": "extra-1181",
    "pattern": "C01",
    "genre": "work",
    "en": "The engine seems fine.",
    "jp": "エンジンは正常そうだ。"
  },
  {
    "id": "extra-1182",
    "pattern": "C01",
    "genre": "feelings",
    "en": "I became anxious.",
    "jp": "不安になった。"
  },
  {
    "id": "extra-1183",
    "pattern": "C02",
    "genre": "daily",
    "en": "The tea is still too hot.",
    "jp": "お茶はまだ熱すぎる。"
  },
  {
    "id": "extra-1184",
    "pattern": "C02",
    "genre": "work",
    "en": "The container is almost empty.",
    "jp": "容器はほとんど空だ。"
  },
  {
    "id": "extra-1185",
    "pattern": "C02",
    "genre": "it",
    "en": "The device is surprisingly quiet.",
    "jp": "その機器は驚くほど静かだ。"
  },
  {
    "id": "extra-1186",
    "pattern": "C03",
    "genre": "daily",
    "en": "This is your change.",
    "jp": "こちらがお釣りです。"
  },
  {
    "id": "extra-1187",
    "pattern": "C03",
    "genre": "family",
    "en": "He is my grandfather.",
    "jp": "彼は私の祖父です。"
  },
  {
    "id": "extra-1188",
    "pattern": "C03",
    "genre": "work",
    "en": "That is the main entrance.",
    "jp": "あれが正面入り口だ。"
  },
  {
    "id": "extra-1189",
    "pattern": "C04",
    "genre": "daily",
    "en": "It's a comfortable pair of walking shoes.",
    "jp": "これは履き心地のいいウォーキングシューズだ。"
  },
  {
    "id": "extra-1190",
    "pattern": "C04",
    "genre": "work",
    "en": "She's a skilled logistics coordinator.",
    "jp": "彼女は腕のいい物流調整担当者だ。"
  },
  {
    "id": "extra-1191",
    "pattern": "C04",
    "genre": "it",
    "en": "It's a flexible data analysis tool.",
    "jp": "これは柔軟に使えるデータ分析ツールだ。"
  },
  {
    "id": "extra-1192",
    "pattern": "C05",
    "genre": "daily",
    "en": "The vegetables are fresh and crunchy.",
    "jp": "野菜は新鮮で歯ごたえがある。"
  },
  {
    "id": "extra-1193",
    "pattern": "C05",
    "genre": "work",
    "en": "The warehouse is clean and well lit.",
    "jp": "倉庫は清潔で照明も明るい。"
  },
  {
    "id": "extra-1194",
    "pattern": "C05",
    "genre": "feelings",
    "en": "I'm tired but satisfied.",
    "jp": "疲れているが満足している。"
  },
  {
    "id": "extra-1195",
    "pattern": "C06",
    "genre": "daily",
    "en": "I'm fed up with the noise.",
    "jp": "その騒音にはうんざりしている。"
  },
  {
    "id": "extra-1196",
    "pattern": "C06",
    "genre": "family",
    "en": "She's excited about the school trip.",
    "jp": "彼女は修学旅行を楽しみにしている。"
  },
  {
    "id": "extra-1197",
    "pattern": "C06",
    "genre": "it",
    "en": "I'm concerned about the battery life.",
    "jp": "バッテリーの持ちが気になっている。"
  },
  {
    "id": "extra-1198",
    "pattern": "C07",
    "genre": "daily",
    "en": "My favorite exercise is swimming.",
    "jp": "一番好きな運動は水泳だ。"
  },
  {
    "id": "extra-1199",
    "pattern": "C07",
    "genre": "work",
    "en": "The final step is signing the receipt.",
    "jp": "最後の手順は受領書への署名だ。"
  },
  {
    "id": "extra-1200",
    "pattern": "C07",
    "genre": "it",
    "en": "The difficult part is identifying the cause.",
    "jp": "難しいのは原因を特定することだ。"
  },
  {
    "id": "extra-1201",
    "pattern": "C08",
    "genre": "daily",
    "en": "My resolution is to spend less money.",
    "jp": "出費を減らそうと決めている。"
  },
  {
    "id": "extra-1202",
    "pattern": "C08",
    "genre": "work",
    "en": "Our priority is to avoid unnecessary delays.",
    "jp": "優先事項は不要な遅延を避けることだ。"
  },
  {
    "id": "extra-1203",
    "pattern": "C08",
    "genre": "it",
    "en": "The aim is to make the app easier to use.",
    "jp": "目標はアプリを使いやすくすることだ。"
  },
  {
    "id": "extra-1204",
    "pattern": "C09",
    "genre": "daily",
    "en": "This is what I ordered.",
    "jp": "これが注文したものだ。"
  },
  {
    "id": "extra-1205",
    "pattern": "C09",
    "genre": "work",
    "en": "That's where the spare parts are kept.",
    "jp": "そこに予備部品が保管されている。"
  },
  {
    "id": "extra-1206",
    "pattern": "C09",
    "genre": "feelings",
    "en": "That's why I feel relieved.",
    "jp": "だから安心しているんだ。"
  },
  {
    "id": "extra-1207",
    "pattern": "C10",
    "genre": "daily",
    "en": "The good thing is that we still have time.",
    "jp": "幸い、まだ時間はある。"
  },
  {
    "id": "extra-1208",
    "pattern": "C10",
    "genre": "work",
    "en": "The fact is that we need another vehicle.",
    "jp": "実際にはもう1台車両が必要だ。"
  },
  {
    "id": "extra-1209",
    "pattern": "C10",
    "genre": "it",
    "en": "The problem is that the file is too large.",
    "jp": "問題はファイルが大きすぎることだ。"
  },
  {
    "id": "extra-1210",
    "pattern": "M01",
    "genre": "daily",
    "en": "I cleaned the bathroom on Saturday.",
    "jp": "土曜日に浴室を掃除した。"
  },
  {
    "id": "extra-1211",
    "pattern": "M01",
    "genre": "work",
    "en": "We finished the delivery before sunset.",
    "jp": "日没前に配送を終えた。"
  },
  {
    "id": "extra-1212",
    "pattern": "M01",
    "genre": "family",
    "en": "My daughter was born in July.",
    "jp": "娘は7月に生まれた。"
  },
  {
    "id": "extra-1213",
    "pattern": "M02",
    "genre": "daily",
    "en": "The keys are in my coat pocket.",
    "jp": "鍵はコートのポケットに入っている。"
  },
  {
    "id": "extra-1214",
    "pattern": "M02",
    "genre": "work",
    "en": "Please wait at the reception desk.",
    "jp": "受付で待ってください。"
  },
  {
    "id": "extra-1215",
    "pattern": "M02",
    "genre": "travel",
    "en": "We had lunch beside the lake.",
    "jp": "湖のそばで昼食を食べた。"
  },
  {
    "id": "extra-1216",
    "pattern": "M03",
    "genre": "daily",
    "en": "I water these flowers twice a week.",
    "jp": "この花には週2回水をやる。"
  },
  {
    "id": "extra-1217",
    "pattern": "M03",
    "genre": "work",
    "en": "We clean the loading area every evening.",
    "jp": "毎夕積み込み場所を掃除する。"
  },
  {
    "id": "extra-1218",
    "pattern": "M03",
    "genre": "it",
    "en": "I occasionally restart my computer.",
    "jp": "ときどきパソコンを再起動する。"
  },
  {
    "id": "extra-1219",
    "pattern": "M04",
    "genre": "daily",
    "en": "I dried my hair with a towel.",
    "jp": "タオルで髪を乾かした。"
  },
  {
    "id": "extra-1220",
    "pattern": "M04",
    "genre": "work",
    "en": "We tracked the shipment using its reference number.",
    "jp": "照会番号を使って荷物を追跡した。"
  },
  {
    "id": "extra-1221",
    "pattern": "M04",
    "genre": "it",
    "en": "I reduced the file size by compressing it.",
    "jp": "圧縮してファイルのサイズを小さくした。"
  },
  {
    "id": "extra-1222-r2",
    "pattern": "M05",
    "genre": "daily",
    "en": "Please close the door as quietly as possible.",
    "jp": "できるだけ静かにドアを閉めてください。"
  },
  {
    "id": "extra-1223-r2",
    "pattern": "M05",
    "genre": "work",
    "en": "The truck moved forward just a little.",
    "jp": "トラックはほんの少し前に進んだ。"
  },
  {
    "id": "extra-1224",
    "pattern": "M05",
    "genre": "feelings",
    "en": "I deeply regret my decision.",
    "jp": "自分の判断を深く後悔している。"
  },
  {
    "id": "extra-1225",
    "pattern": "M06",
    "genre": "daily",
    "en": "I soaked the beans for six hours.",
    "jp": "豆を6時間水に浸した。"
  },
  {
    "id": "extra-1226",
    "pattern": "M06",
    "genre": "work",
    "en": "We waited at the gate for fifteen minutes.",
    "jp": "門のところで15分待った。"
  },
  {
    "id": "extra-1227",
    "pattern": "M06",
    "genre": "it",
    "en": "The download continued for two hours.",
    "jp": "ダウンロードは2時間続いた。"
  },
  {
    "id": "extra-1228",
    "pattern": "M07",
    "genre": "daily",
    "en": "I called the clinic to make an appointment.",
    "jp": "予約するため医院に電話した。"
  },
  {
    "id": "extra-1229",
    "pattern": "M07",
    "genre": "work",
    "en": "We used straps to secure the boxes.",
    "jp": "箱を固定するためベルトを使った。"
  },
  {
    "id": "extra-1230",
    "pattern": "M07",
    "genre": "it",
    "en": "I added a test to check the new function.",
    "jp": "新しい機能を確認するためテストを追加した。"
  },
  {
    "id": "extra-1231",
    "pattern": "M08",
    "genre": "daily",
    "en": "I turned on the heater because it was cold.",
    "jp": "寒かったので暖房をつけた。"
  },
  {
    "id": "extra-1232",
    "pattern": "M08",
    "genre": "work",
    "en": "We waited because the loading dock was occupied.",
    "jp": "積み込み場が使用中だったので待った。"
  },
  {
    "id": "extra-1233-r2",
    "pattern": "M08",
    "genre": "family",
    "en": "He took the day off because his child was ill.",
    "jp": "子どもの具合が悪かったので、彼は仕事を休んだ。"
  },
  {
    "id": "extra-1234",
    "pattern": "M09",
    "genre": "daily",
    "en": "Add more water if the soup is too salty.",
    "jp": "スープが塩辛すぎたら水を足して。"
  },
  {
    "id": "extra-1235",
    "pattern": "M09",
    "genre": "work",
    "en": "Stop the vehicle if you hear a strange noise.",
    "jp": "異音が聞こえたら車両を停止させてください。"
  },
  {
    "id": "extra-1236",
    "pattern": "M09",
    "genre": "it",
    "en": "Save your work if you need to restart.",
    "jp": "再起動が必要なら作業内容を保存して。"
  },
  {
    "id": "extra-1237",
    "pattern": "M10",
    "genre": "daily",
    "en": "I check my messages when I wake up.",
    "jp": "起きたらメッセージを確認する。"
  },
  {
    "id": "extra-1238",
    "pattern": "M10",
    "genre": "work",
    "en": "I'll confirm the quantity when the shipment arrives.",
    "jp": "荷物が届いたら数量を確認します。"
  },
  {
    "id": "extra-1239",
    "pattern": "M10",
    "genre": "family",
    "en": "My son gets excited when he sees a train.",
    "jp": "息子は電車を見ると喜ぶ。"
  },
  {
    "id": "extra-1240",
    "pattern": "M11",
    "genre": "daily",
    "en": "I rinse the cups before putting them away.",
    "jp": "カップを片付ける前にすすぐ。"
  },
  {
    "id": "extra-1241",
    "pattern": "M11",
    "genre": "work",
    "en": "I checked the mirrors after adjusting my seat.",
    "jp": "座席を調整した後でミラーを確認した。"
  },
  {
    "id": "extra-1242",
    "pattern": "M11",
    "genre": "it",
    "en": "I read the release notes before downloading the update.",
    "jp": "更新をダウンロードする前に変更点の説明を読んだ。"
  },
  {
    "id": "extra-1243",
    "pattern": "M12",
    "genre": "daily",
    "en": "I folded the laundry while watching television.",
    "jp": "テレビを見ながら洗濯物をたたんだ。"
  },
  {
    "id": "extra-1244",
    "pattern": "M12",
    "genre": "work",
    "en": "I completed the report while waiting for permission.",
    "jp": "許可を待つ間に報告書を完成させた。"
  },
  {
    "id": "extra-1245",
    "pattern": "M12",
    "genre": "family",
    "en": "We talked while preparing breakfast.",
    "jp": "朝食を準備しながら話した。"
  },
  {
    "id": "extra-1246",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I noticed my dog scratching the door.",
    "jp": "犬がドアを引っかいていることに気づいた。"
  },
  {
    "id": "extra-1247",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had the kitchen tap replaced.",
    "jp": "台所の蛇口を交換してもらった。"
  },
  {
    "id": "extra-1248",
    "pattern": "S01",
    "genre": "daily",
    "en": "Somebody called earlier.",
    "jp": "先ほど誰かから電話があった。"
  },
  {
    "id": "extra-1249",
    "pattern": "S02",
    "genre": "daily",
    "en": "This kettle needs replacing.",
    "jp": "このやかんは交換が必要だ。"
  },
  {
    "id": "extra-1250",
    "pattern": "S03",
    "genre": "work",
    "en": "A fully loaded truck weighs a lot.",
    "jp": "満載のトラックはかなり重い。"
  },
  {
    "id": "extra-1251",
    "pattern": "S04",
    "genre": "daily",
    "en": "The book beside the lamp is mine.",
    "jp": "ランプのそばの本は私のものだ。"
  },
  {
    "id": "extra-1252",
    "pattern": "S05",
    "genre": "it",
    "en": "The router and modem need restarting.",
    "jp": "ルーターとモデムは再起動が必要だ。"
  },
  {
    "id": "extra-1253",
    "pattern": "S06",
    "genre": "family",
    "en": "The friend who helped me moved away.",
    "jp": "私を助けてくれた友人は引っ越した。"
  },
  {
    "id": "extra-1254",
    "pattern": "S07",
    "genre": "daily",
    "en": "Taking a walk helps me clear my head.",
    "jp": "散歩すると頭がすっきりする。"
  },
  {
    "id": "extra-1255",
    "pattern": "S08",
    "genre": "feelings",
    "en": "To accept criticism takes maturity.",
    "jp": "批判を受け入れるには成熟した考え方が必要だ。"
  },
  {
    "id": "extra-1256",
    "pattern": "S09",
    "genre": "daily",
    "en": "What you wear depends on the weather.",
    "jp": "何を着るかは天気による。"
  },
  {
    "id": "extra-1257",
    "pattern": "S10",
    "genre": "work",
    "en": "That we finished on time was a relief.",
    "jp": "時間どおりに終わってほっとした。"
  },
  {
    "id": "extra-1258",
    "pattern": "V01",
    "genre": "daily",
    "en": "I peel apples before eating them.",
    "jp": "リンゴは食べる前に皮をむく。"
  },
  {
    "id": "extra-1259",
    "pattern": "V02",
    "genre": "family",
    "en": "My father taught me to swim.",
    "jp": "父が泳ぎ方を教えてくれた。"
  },
  {
    "id": "extra-1260",
    "pattern": "V03",
    "genre": "work",
    "en": "I'm checking the vehicle for damage.",
    "jp": "車両に破損がないか確認している。"
  },
  {
    "id": "extra-1261",
    "pattern": "V04",
    "genre": "daily",
    "en": "I've misplaced my wallet again.",
    "jp": "また財布をどこかに置き忘れた。"
  },
  {
    "id": "extra-1262",
    "pattern": "V05",
    "genre": "work",
    "en": "I'll notify you of any changes.",
    "jp": "変更があれば知らせます。"
  },
  {
    "id": "extra-1263",
    "pattern": "V06",
    "genre": "daily",
    "en": "Can you hold this for a moment?",
    "jp": "ちょっとこれを持ってくれる？"
  },
  {
    "id": "extra-1264",
    "pattern": "V07",
    "genre": "work",
    "en": "We have to secure the load properly.",
    "jp": "積み荷をきちんと固定しなければならない。"
  },
  {
    "id": "extra-1265",
    "pattern": "V08",
    "genre": "daily",
    "en": "You should keep the receipt.",
    "jp": "レシートを取っておいたほうがいい。"
  },
  {
    "id": "extra-1266",
    "pattern": "V09",
    "genre": "family",
    "en": "We're going to repaint the room.",
    "jp": "部屋を塗り直す予定だ。"
  },
  {
    "id": "extra-1267",
    "pattern": "V10",
    "genre": "work",
    "en": "The delivery date was changed.",
    "jp": "配送日が変更された。"
  },
  {
    "id": "extra-1268",
    "pattern": "V11",
    "genre": "daily",
    "en": "I took off my wet shoes.",
    "jp": "ぬれた靴を脱いだ。"
  },
  {
    "id": "extra-1269",
    "pattern": "V12",
    "genre": "it",
    "en": "I copied the files and verified the backup.",
    "jp": "ファイルをコピーしてバックアップを確認した。"
  },
  {
    "id": "extra-1270",
    "pattern": "O01",
    "genre": "daily",
    "en": "I recognized her immediately.",
    "jp": "すぐに彼女だと分かった。"
  },
  {
    "id": "extra-1271",
    "pattern": "O02",
    "genre": "work",
    "en": "I received your instructions.",
    "jp": "あなたからの指示を受け取った。"
  },
  {
    "id": "extra-1272",
    "pattern": "O03",
    "genre": "daily",
    "en": "I need a pair of waterproof gloves.",
    "jp": "防水手袋が必要だ。"
  },
  {
    "id": "extra-1273",
    "pattern": "O04",
    "genre": "daily",
    "en": "I dusted the shelf above the desk.",
    "jp": "机の上の棚のほこりを払った。"
  },
  {
    "id": "extra-1274",
    "pattern": "O05",
    "genre": "work",
    "en": "We checked the lights and mirrors.",
    "jp": "ライトとミラーを確認した。"
  },
  {
    "id": "extra-1275",
    "pattern": "O06",
    "genre": "daily",
    "en": "I returned the book I borrowed last week.",
    "jp": "先週借りた本を返した。"
  },
  {
    "id": "extra-1276",
    "pattern": "O07",
    "genre": "daily",
    "en": "I can't stand hearing that noise.",
    "jp": "その音を聞くのは耐えられない。"
  },
  {
    "id": "extra-1277",
    "pattern": "O08",
    "genre": "work",
    "en": "I offered to cover his shift.",
    "jp": "彼の勤務を代わろうかと申し出た。"
  },
  {
    "id": "extra-1278",
    "pattern": "O09",
    "genre": "it",
    "en": "I can't tell which file is missing.",
    "jp": "どのファイルがなくなったのか分からない。"
  },
  {
    "id": "extra-1279",
    "pattern": "O10",
    "genre": "daily",
    "en": "I forgot that you were coming today.",
    "jp": "今日あなたが来ることを忘れていた。"
  },
  {
    "id": "extra-1280",
    "pattern": "C01",
    "genre": "daily",
    "en": "The towel feels damp.",
    "jp": "タオルが湿っている。"
  },
  {
    "id": "extra-1281",
    "pattern": "C02",
    "genre": "daily",
    "en": "The coffee is a bit weak.",
    "jp": "コーヒーが少し薄い。"
  },
  {
    "id": "extra-1282",
    "pattern": "C03",
    "genre": "work",
    "en": "This is the delivery receipt.",
    "jp": "これが配送の受領書です。"
  },
  {
    "id": "extra-1283",
    "pattern": "C04",
    "genre": "daily",
    "en": "It's a handy little flashlight.",
    "jp": "これは便利な小型懐中電灯だ。"
  },
  {
    "id": "extra-1284",
    "pattern": "C05",
    "genre": "family",
    "en": "The children are safe and sound.",
    "jp": "子どもたちは無事だ。"
  },
  {
    "id": "extra-1285",
    "pattern": "C06",
    "genre": "feelings",
    "en": "I'm ashamed of my behavior.",
    "jp": "自分の行動を恥ずかしく思う。"
  },
  {
    "id": "extra-1286",
    "pattern": "C07",
    "genre": "work",
    "en": "My current task is sorting the packages.",
    "jp": "今の作業は荷物の仕分けだ。"
  },
  {
    "id": "extra-1287",
    "pattern": "C08",
    "genre": "it",
    "en": "The objective is to improve reliability.",
    "jp": "目的は信頼性を高めることだ。"
  },
  {
    "id": "extra-1288",
    "pattern": "C09",
    "genre": "daily",
    "en": "That's where I left my umbrella.",
    "jp": "そこに傘を置いてきたんだ。"
  },
  {
    "id": "extra-1289",
    "pattern": "C10",
    "genre": "it",
    "en": "The risk is that the device could overheat.",
    "jp": "心配なのは、機器が過熱するおそれがあることだ。"
  },
  {
    "id": "extra-1290",
    "pattern": "M01",
    "genre": "daily",
    "en": "I received your message just now.",
    "jp": "たった今メッセージを受け取った。"
  },
  {
    "id": "extra-1291",
    "pattern": "M02",
    "genre": "work",
    "en": "Please leave the paperwork at the office.",
    "jp": "書類は事務所に置いてください。"
  },
  {
    "id": "extra-1292",
    "pattern": "M03",
    "genre": "daily",
    "en": "I replace my toothbrush every few months.",
    "jp": "数か月ごとに歯ブラシを交換する。"
  },
  {
    "id": "extra-1293",
    "pattern": "M04",
    "genre": "it",
    "en": "I connected the monitor with an HDMI cable.",
    "jp": "HDMIケーブルでモニターを接続した。"
  },
  {
    "id": "extra-1294-r2",
    "pattern": "M05",
    "genre": "daily",
    "en": "Please press the button a bit harder.",
    "jp": "ボタンをもう少し強く押してください。"
  },
  {
    "id": "extra-1295",
    "pattern": "M06",
    "genre": "daily",
    "en": "I waited for about ten minutes.",
    "jp": "10分ほど待った。"
  },
  {
    "id": "extra-1296",
    "pattern": "M07",
    "genre": "work",
    "en": "I opened the doors to ventilate the trailer.",
    "jp": "トレーラー内を換気するため扉を開けた。"
  },
  {
    "id": "extra-1297",
    "pattern": "M08",
    "genre": "daily",
    "en": "I closed the curtains because the sun was too bright.",
    "jp": "日差しが強すぎたのでカーテンを閉めた。"
  },
  {
    "id": "extra-1298",
    "pattern": "M09",
    "genre": "it",
    "en": "Check the settings if the sound is too quiet.",
    "jp": "音が小さすぎたら設定を確認して。"
  },
  {
    "id": "extra-1299",
    "pattern": "M10",
    "genre": "work",
    "en": "I'll check the documents when I get to the office.",
    "jp": "事務所に着いたら書類を確認します。"
  },
  {
    "id": "extra-1300",
    "pattern": "M11",
    "genre": "daily",
    "en": "I washed my hands before preparing dinner.",
    "jp": "夕食を準備する前に手を洗った。"
  },
  {
    "id": "extra-1301",
    "pattern": "M12",
    "genre": "daily",
    "en": "I listened to the news while making coffee.",
    "jp": "コーヒーを入れながらニュースを聞いた。"
  },
  {
    "id": "extra-1302",
    "pattern": "VC01",
    "genre": "daily",
    "en": "I avoid buying things I don't need.",
    "jp": "必要のないものを買うのは避けている。"
  },
  {
    "id": "extra-1303",
    "pattern": "VC01",
    "genre": "work",
    "en": "We risked missing the delivery deadline.",
    "jp": "配送期限に間に合わなくなる危険があった。"
  },
  {
    "id": "extra-1304",
    "pattern": "VC02",
    "genre": "daily",
    "en": "I deserve to take a break.",
    "jp": "休憩を取ってもいいはずだ。"
  },
  {
    "id": "extra-1305",
    "pattern": "VC02",
    "genre": "it",
    "en": "The program appears to be working normally.",
    "jp": "プログラムは正常に動いているようだ。"
  },
  {
    "id": "extra-1306",
    "pattern": "VC03",
    "genre": "daily",
    "en": "I like to take a walk after dinner.",
    "jp": "夕食後に散歩するのが好きだ。"
  },
  {
    "id": "extra-1307",
    "pattern": "VC03",
    "genre": "work",
    "en": "We continued to check the damaged boxes.",
    "jp": "破損した箱の確認を続けた。"
  },
  {
    "id": "extra-1308",
    "pattern": "VC04",
    "genre": "daily",
    "en": "I'll never forget receiving my first paycheck.",
    "jp": "初めて給料を受け取ったことは決して忘れない。"
  },
  {
    "id": "extra-1309",
    "pattern": "VC04",
    "genre": "it",
    "en": "I tried installing an older version.",
    "jp": "試しに古いバージョンをインストールしてみた。"
  },
  {
    "id": "extra-1310",
    "pattern": "VC05",
    "genre": "daily",
    "en": "Let me turn on the light.",
    "jp": "照明をつけさせて。"
  },
  {
    "id": "extra-1311",
    "pattern": "VC05",
    "genre": "family",
    "en": "The music made the children dance.",
    "jp": "音楽を聞いて子どもたちが踊り出した。"
  },
  {
    "id": "extra-1312",
    "pattern": "VC06",
    "genre": "daily",
    "en": "I persuaded him to give it another try.",
    "jp": "もう一度試すよう彼を説得した。"
  },
  {
    "id": "extra-1313",
    "pattern": "VC06",
    "genre": "work",
    "en": "We expect the driver to arrive by noon.",
    "jp": "運転手は正午までに到着する見込みだ。"
  },
  {
    "id": "extra-1314",
    "pattern": "VC07",
    "genre": "daily",
    "en": "I caught my cat climbing the curtains.",
    "jp": "猫がカーテンをよじ登っているところを見つけた。"
  },
  {
    "id": "extra-1315",
    "pattern": "VC07",
    "genre": "it",
    "en": "I noticed the fan spinning faster.",
    "jp": "ファンがより速く回っていることに気づいた。"
  },
  {
    "id": "extra-1316",
    "pattern": "VC08",
    "genre": "daily",
    "en": "I had my coat dry-cleaned.",
    "jp": "コートをドライクリーニングしてもらった。"
  },
  {
    "id": "extra-1317",
    "pattern": "VC08",
    "genre": "work",
    "en": "We got the loading ramp fixed.",
    "jp": "積み込み用スロープを修理してもらった。"
  },
  {
    "id": "extra-1318",
    "pattern": "VC09",
    "genre": "daily",
    "en": "I need to decide what to bring.",
    "jp": "何を持っていくか決める必要がある。"
  },
  {
    "id": "extra-1319",
    "pattern": "VC09",
    "genre": "work",
    "en": "She explained how to fill out the form.",
    "jp": "彼女は用紙の記入方法を説明した。"
  },
  {
    "id": "extra-1320",
    "pattern": "VC10",
    "genre": "daily",
    "en": "I apologized for making so much noise.",
    "jp": "大きな音を立てたことを謝った。"
  },
  {
    "id": "extra-1321",
    "pattern": "VC10",
    "genre": "it",
    "en": "I'm thinking of replacing my old router.",
    "jp": "古いルーターの交換を考えている。"
  }
];

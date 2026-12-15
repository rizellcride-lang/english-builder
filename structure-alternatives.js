'use strict';
const STRUCTURE_ALTERNATIVES = {
  "base-VC02": [
    {
      "en": "I'd like to go home.",
      "note": "I'd like to は少し控えめに希望を伝える。"
    }
  ],
  "base-O08": [
    {
      "en": "I'd like to go home.",
      "note": "I'd like to は少し控えめに希望を伝える。"
    }
  ],
  "extra-001": [
    {
      "en": "I've finished washing my truck.",
      "note": "今終わっていることを強調するなら現在完了も使える。"
    }
  ],
  "extra-004": [
    {
      "en": "I'm fine with waiting here.",
      "note": "be fine with は構わないという意味。"
    }
  ],
  "extra-013": [
    {
      "en": "I have to check the delivery address.",
      "note": "have to は必要性や義務を伝える。"
    }
  ],
  "extra-014": [
    {
      "en": "We made the decision to leave early.",
      "note": "make the decision to は決定したことを明示する。"
    }
  ],
  "extra-015": [
    {
      "en": "I hope I'll see you again.",
      "note": "hope の後ろに小さな文を置くこともできる。"
    }
  ],
  "extra-016": [
    {
      "en": "She's planning to visit Japan next year.",
      "note": "進行形で現在の計画を表せる。"
    }
  ],
  "extra-019": [
    {
      "en": "I was able to fix the problem.",
      "note": "manage to は困難を乗り越えたことを強調する。"
    }
  ],
  "extra-023": [
    {
      "en": "I expect I'll arrive before noon.",
      "note": "expect の後ろに小さな文を置ける。"
    }
  ],
  "extra-025": [
    {
      "en": "It started to rain.",
      "note": "start は ing と to の両方が使える。"
    }
  ],
  "extra-026": [
    {
      "en": "It began snowing.",
      "note": "begin は ing と to の両方が使える。"
    }
  ],
  "extra-027": [
    {
      "en": "I love to listen to music.",
      "note": "love はどちらの形も取れる。"
    }
  ],
  "extra-059": [
    {
      "en": "I'm not sure where to park.",
      "note": "not sure は確信がないという柔らかい表現。"
    }
  ],
  "extra-061": [
    {
      "en": "We haven't decided when we're going to leave.",
      "note": "疑問詞＋to を小さな文に広げられる。"
    }
  ],
  "extra-062": [
    {
      "en": "I can't decide which one I should buy.",
      "note": "should を使うと判断する内容を明示できる。"
    }
  ],
  "extra-101": [
    {
      "en": "I know why you're upset.",
      "note": "understand は事情や気持ちへの理解を強調する。"
    }
  ],
  "extra-160": [
    {
      "en": "I don't get what he means.",
      "note": "get はくだけた会話で理解する意味に使える。"
    }
  ],
  "extra-162": [
    {
      "en": "I hope you'll feel better soon.",
      "note": "未来の回復を願う形。"
    }
  ],
  "base-O09": [
    {
      "en": "I understand what you mean.",
      "note": "know と understand の使い分け。"
    }
  ],
  "base-O10": [
    {
      "en": "I think he's right.",
      "note": "会話では that を省略できる。"
    }
  ],
  "extra-242": [
    {
      "en": "I think fuel prices will go up.",
      "note": "rise と go up は上がるという意味。"
    }
  ],
  "extra-324": [
    {
      "en": "I wonder why oil prices are going down.",
      "note": "fall と go down は下がるという意味。"
    }
  ],
  "extra-161": [
    {
      "en": "I heard the road was closed.",
      "note": "聞いた内容を過去形にそろえることもある。"
    }
  ],
  "extra-102": [
    {
      "en": "I believe we can do it.",
      "note": "that を省略できる。"
    }
  ],
  "extra-729": [
    {
      "en": "I realized I was wrong.",
      "note": "that を省略できる。"
    }
  ],
  "extra-731": [
    {
      "en": "I found out that the backup was incomplete.",
      "note": "find out は調べて分かることを表す。"
    }
  ],
  "extra-530": [
    {
      "en": "I'm nervous.",
      "note": "feel は自分の感覚を表す。"
    }
  ],
  "extra-244": [
    {
      "en": "I'm absolutely exhausted.",
      "note": "どちらも非常に疲れた状態を表す。"
    }
  ],
  "extra-327": [
    {
      "en": "I'm feeling much better now.",
      "note": "今の状態を進行形でも表せる。"
    }
  ],
  "extra-248": [
    {
      "en": "I feel proud of you.",
      "note": "どちらも相手への誇りを表す。"
    }
  ],
  "extra-555": [
    {
      "en": "I appreciate your support.",
      "note": "感謝の気持ちを別の構造で表す。"
    }
  ],
  "extra-335": [
    {
      "en": "The problem is that the app won't start.",
      "note": "won't start は起動しようとしても起動しないというニュアンス。"
    }
  ],
  "extra-224": [
    {
      "en": "I just arrived at the warehouse.",
      "note": "米語の会話では過去形もよく使われる。"
    }
  ],
  "extra-085": [
    {
      "en": "I'll give you a call later.",
      "note": "give someone a call は電話するという表現。"
    }
  ],
  "extra-087": [
    {
      "en": "I need to get up early tomorrow.",
      "note": "必要な行動を表す。"
    }
  ],
  "extra-088": [
    {
      "en": "You ought to take a break.",
      "note": "ought to も助言を表す。"
    }
  ],
  "extra-314": [
    {
      "en": "I don't have any milk left.",
      "note": "牛乳が残っていない状態を表す。"
    }
  ],
  "extra-445": [
    {
      "en": "I can carry this on my own.",
      "note": "on my own は自分一人でという意味。"
    }
  ],
  "extra-425": [
    {
      "en": "I did some grocery shopping on my way home.",
      "note": "grocery shopping は食料品の買い物。"
    }
  ],
  "extra-091": [
    {
      "en": "Please switch off the engine.",
      "note": "turn off と switch off は機器などを止める表現。"
    }
  ],
  "extra-148": [
    {
      "en": "Please fill in this form.",
      "note": "fill in は英国英語などでよく使われる。"
    }
  ],
  "extra-698": [
    {
      "en": "I searched for information about the error code.",
      "note": "look up は情報を調べるという意味。"
    }
  ],
  "extra-147": [
    {
      "en": "I went to pick up my son from school.",
      "note": "迎えに行ったことに焦点を当てる。"
    }
  ],
  "extra-093": [
    {
      "en": "I have confidence in you.",
      "note": "相手への信頼を表す。"
    }
  ],
  "extra-316": [
    {
      "en": "I'm grateful for it.",
      "note": "感謝を表す別の構造。"
    }
  ],
  "extra-235": [
    {
      "en": "I need a quicker internet connection.",
      "note": "faster と quicker はこの文脈で近い意味。"
    }
  ],
  "extra-321": [
    {
      "en": "I returned the jacket that I bought online.",
      "note": "目的語を説明する that は省略できる。"
    }
  ],
  "extra-098": [
    {
      "en": "I read the message that you sent me.",
      "note": "目的語を説明する that は省略できる。"
    }
  ],
  "extra-717": [
    {
      "en": "I wore the shirt that you gave me.",
      "note": "目的語を説明する that は省略できる。"
    }
  ],
  "extra-153": [
    {
      "en": "I like the house that's near the river.",
      "note": "場所を小さな文で説明できる。"
    }
  ],
  "base-S04": [
    {
      "en": "The man who is in the truck is sleeping.",
      "note": "場所の情報を関係詞で説明できる。"
    }
  ],
  "extra-130": [
    {
      "en": "The truck I bought last year broke down.",
      "note": "目的語になる that は省略できる。"
    }
  ],
  "extra-651": [
    {
      "en": "The jacket that I ordered finally arrived.",
      "note": "同じ構造の that あり・なし。"
    }
  ],
  "base-S09": [
    {
      "en": "What you said is correct.",
      "note": "true と correct は文脈によって近い意味。"
    }
  ],
  "extra-132": [
    {
      "en": "It's important to get enough sleep.",
      "note": "行動の塊を主語にする形から It is ... to に変換できる。"
    }
  ],
  "base-S08": [
    {
      "en": "It takes time to learn English.",
      "note": "会話では It takes ... to が自然。"
    }
  ],
  "extra-407": [
    {
      "en": "Driving safely requires concentration.",
      "note": "to の塊を ing の塊に置き換えられる。"
    }
  ],
  "extra-415": [
    {
      "en": "It was a relief that everyone arrived safely.",
      "note": "that の文を後ろに置く形も自然。"
    }
  ],
  "extra-419": [
    {
      "en": "It surprised us that the store was closed.",
      "note": "It を前に出す形も自然。"
    }
  ],
  "base-V02": [
    {
      "en": "Yesterday I worked.",
      "note": "時間の情報を前に出すこともできる。"
    }
  ],
  "base-M01": [
    {
      "en": "Yesterday I worked.",
      "note": "時間の情報を前に出すこともできる。"
    }
  ],
  "base-M03": [
    {
      "en": "Every day I study.",
      "note": "頻度の情報を前に出すこともできる。"
    }
  ],
  "extra-616": [
    {
      "en": "If you're hungry, I'll cook dinner.",
      "note": "条件を最初に置く形。"
    }
  ],
  "extra-121": [
    {
      "en": "If you need help, call me.",
      "note": "条件を最初に置く形。"
    }
  ],
  "extra-122": [
    {
      "en": "When you called, I was sleeping.",
      "note": "時の情報を最初に置く形。"
    }
  ],
  "extra-628": [
    {
      "en": "After the children went to bed, we talked.",
      "note": "出来事の順序を前に出せる。"
    }
  ],
  "extra-124": [
    {
      "en": "While I cooked, I listened to music.",
      "note": "同時進行の情報を前に出せる。"
    }
  ],
  "base-M06": [
    {
      "en": "I spent three hours studying.",
      "note": "spend＋時間＋ing で費やした時間を表せる。"
    }
  ],
  "extra-116": [
    {
      "en": "I paid with a credit card.",
      "note": "支払い方法を表す2つの形。"
    }
  ],
  "extra-606": [
    {
      "en": "I went to the store because I needed to buy milk.",
      "note": "目的を理由として言い換える場合。"
    }
  ],
  "base-VC10": [
    {
      "en": "I'm considering buying a car.",
      "note": "consider は検討するという意味。"
    }
  ],
  "extra-825": [
    {
      "en": "I'm considering taking a cooking class.",
      "note": "think about と consider の接続の違い。"
    }
  ],
  "extra-800": [
    {
      "en": "I recommend that you save a copy first.",
      "note": "recommend の後ろに小さな文を置ける。"
    }
  ],
  "extra-197": [
    {
      "en": "I'm sorry I told him the truth.",
      "note": "後悔を会話で表す形。"
    }
  ],
  "extra-034": [
    {
      "en": "Try rebooting your computer.",
      "note": "restart と reboot はパソコンの再起動を表す。"
    }
  ],
  "extra-035": [
    {
      "en": "I attempted to open the door.",
      "note": "attempt は試みるというやや硬い表現。"
    }
  ],
  "extra-807": [
    {
      "en": "I didn't forget to take my umbrella.",
      "note": "忘れずに行動したという意味。"
    }
  ],
  "extra-037": [
    {
      "en": "Allow me to check.",
      "note": "allow me to はより硬い表現。"
    }
  ],
  "base-VC06": [
    {
      "en": "I'd like you to help me.",
      "note": "依頼を柔らかく表現する形。"
    }
  ],
  "extra-043": [
    {
      "en": "I asked him if he could wait outside.",
      "note": "依頼を間接的に伝える形。"
    }
  ],
  "base-VC08": [
    {
      "en": "I got my truck repaired.",
      "note": "have/get＋もの＋過去分詞。"
    }
  ],
  "extra-054": [
    {
      "en": "I got my hair cut yesterday.",
      "note": "日常会話で get も使える。"
    }
  ],
  "extra-055": [
    {
      "en": "I had my phone repaired.",
      "note": "修理してもらうという表現。"
    }
  ],
  "extra-205": [
    {
      "en": "I got my tires replaced.",
      "note": "交換してもらうという表現。"
    }
  ],
  "base-VC09": [
    {
      "en": "I know what I should do.",
      "note": "疑問詞＋to を小さな文へ変換。"
    }
  ],
  "extra-064": [
    {
      "en": "Tell me what I should bring.",
      "note": "持ってくるべき物を尋ねる。"
    }
  ],
  "extra-288": [
    {
      "en": "Can you tell me how to get to the station?",
      "note": "道を尋ねる別の形。"
    }
  ],
  "extra-068": [
    {
      "en": "Thanks for helping me.",
      "note": "thanks はくだけた感謝表現。"
    }
  ],
  "extra-210": [
    {
      "en": "He said he was sorry for being late.",
      "note": "謝罪を別の形で伝える。"
    }
  ],
  "extra-066": [
    {
      "en": "I look forward to seeing you.",
      "note": "進行形と現在形の両方が使える。"
    }
  ],
  "exp-a-S01-01": [{"en":"Nora draws with charcoal.","note":"sketch はスケッチを描くこと、draw は絵を描くこと全般に使えます。"}],
  "exp-a-S04-02": [{"en":"The woman next to the elevator dropped her umbrella.","note":"next to はすぐ隣にいることを表し、by は近くにいる場合にも使えます。"}],
  "exp-a-S05-03": [{"en":"The drums and the bass both sounded muffled.","note":"both は名詞句の前にも、主語の後ろにも置けます。"}],
  "exp-a-S06-06": [{"en":"People who paid ahead of time can skip the line.","note":"ahead of time は予定より前に済ませることを表します。"}],
  "exp-a-S07-03": [{"en":"I can focus better when I work in silence.","note":"when を使うと、集中しやすい条件を示す言い方になります。"}],
  "exp-a-S08-01": [{"en":"It would take courage to admit defeat.","note":"It で文を始め、何をするのかを後ろの to 不定詞で言えます。"}],
  "exp-a-S10-02": [{"en":"It was a relief that nobody was hurt.","note":"It を主語にすれば、ほっとした理由を that 節で後から伝えられます。"}],
  "exp-a-V02-04": [{"en":"We sheltered in a bookshop.","note":"take shelter の代わりに shelter を動詞として使えます。"}],
  "exp-a-V05-04": [{"en":"Fixing the puncture won't take long.","note":"何に時間がかかるかを主語に置いた言い方です。"}],
  "exp-a-V06-04": [{"en":"There's a trolley we can borrow at the entrance.","note":"there is で、入り口に利用できる台車があることを先に伝えます。"}],
  "exp-a-V08-02": [{"en":"I suggest rehearsing the opening first.","note":"I suggest で、助言を話し手からの提案として伝えます。"}],
  "exp-a-VC03-01": [{"en":"The baby began crawling just before her first birthday.","note":"begin は、同じ動作の始まりを to 不定詞でも ing 形でも表せます。"}],
  "exp-a-VC04-05": [{"en":"See if soaking the pan overnight helps.","note":"see if は、試した結果が役に立つか確かめる言い方です。"}],
  "exp-a-VC05-04": [{"en":"Can you help me to lift this crate?","note":"help の後は、人の後に to を入れる形も使えます。"}],
  "exp-a-VC08-04": [{"en":"We arranged for someone to sweep the chimney in October.","note":"arranged for someone to は、人を手配したことをはっきり伝えます。"}],
  "exp-a-O05-02": [{"en":"We didn't hear thunder or sirens.","note":"否定文で or を使って、どちらも聞こえなかったことを表せます。"}],
  "exp-a-O06-03": [{"en":"She returned the book I lent her in June.","note":"that が lent の目的語に当たるので、that を省けます。"}],
  "exp-a-O10-02": [{"en":"I suspect someone moved the sign.","note":"suspect の後の that は、意味が明確なら省けます。"}],
  "exp-a-C02-03": [{"en":"Today's soup tastes a lot better.","note":"a lot better は much better と同じく、違いが大きいことを表します。"}],
  "exp-a-C08-02": [{"en":"I'm planning to cycle along the coast.","note":"My plan is を使わず、I を主語にして予定を伝えます。"}],
  "exp-a-M03-01": [{"en":"The gardener waters the seedlings on alternate days.","note":"on alternate days も一日おきの意味で、every other day よりやや硬い表現です。"}],
  "exp-a-M07-06": [{"en":"Leave a gap to allow air to circulate.","note":"to allow で、すき間を空ける目的を簡潔に表せます。"}],
  "exp-a-M09-02": [{"en":"You may have to stand if you don't reserve a seat.","note":"unless を if ... not で言い換えて、立つ可能性を先に伝えます。"}],
  "exp-a-M10-02": [{"en":"Give me a call the minute you reach the trailhead.","note":"the minute は、ある出来事の直後を表す会話表現です。"}]
};

# English Builder 公開前の確認と復旧

検査の基準は feature/structure-lab の 5295e82（キャッシュ v22）。修正版のキャッシュは v23。公開・main への統合は別途判断する。

## 公開ファイル

同じディレクトリに次の22ファイルをそろえる。sw.js の ASSETS にはディレクトリの ./ も含まれ、sw.js 自身は登録時に取得される。

- index.html、chunk-lab.html、structure-lab.html
- icon.png、icon512.png、manifest.webmanifest、sw.js
- data.js、study-storage.js、app.js
- structure-questions.js、structure-questions-stage2.js、structure-questions-stage3.js、structure-questions-expansion.js
- structure-bank.js、structure-alternatives.js、structure-random.js、structure-expansion.js
- structure-rules.js、structure-audio.js、structure-transform.js、structure-combined.js

tests、docs、README.txt、.git、ブラウザプロファイル、試験用の履歴・ログは配布物から除外する。公開ディレクトリをリポジトリのルートにするとテストや文書も配信され得る。配布前に上のファイル一覧と配布物を照合する。教材とスクリプト、HTML、sw.js は同一リビジョンでそろえる。

## 再検査

Node.js、Playwright、Chromium、Edge、旧版の Git 履歴がある環境で、リポジトリのルートから実行する。コマンドごとに終了コードを確認する。

```powershell
git status --short --branch
git rev-parse HEAD
git diff --check
node tests/validate-content.js
node tests/audio.js
Remove-Item -LiteralPath Env:BROWSER_CHANNEL -ErrorAction SilentlyContinue
node tests/browser.js
node tests/upgrade.js
$env:BROWSER_CHANNEL = 'msedge'
node tests/browser.js
node tests/upgrade.js
```

ブラウザ試験はローカルサーバーと使い捨てのブラウザ環境を使う。更新試験では v18、v21、v22 から切り替え、新しい Service Worker の制御と有効化を確認してからオフラインにする。ダウンロードの開始だけでは切り替えは完了しない。

## iPhone 実機の試験票（未実施）

既存の学習環境と分けた検証専用の HTTPS 環境を使う。旧版と新版でホスト名、ポート、パスを固定する。Safari とホーム画面からの起動は別々に試し、各環境内で更新前後を比較する。ブラウザの履歴やサイトデータは削除しない。

1. 機種、iOS、起動方法、日時、コミット、端末内の日本語・英語音声の有無を記録。旧版で通常、基本動詞、チャンク、構造を開き、正解・苦手を作って回答数を控える。英作文で英文を途中まで入力し、中断する。
2. 同じ検証先を新版に更新し、オンラインで開き直す。3,700件・3,696種類の表示、旧履歴、再開した問題の内容と入力を確認。旧版だけにある問題では別の問題に下書きが入らず、旧成績が累計に残ることを確認。
3. 縦横ともに見出し・選択欄・色分け・キーボード表示中の採点ボタンを確認。基本5文型、構造一覧、ランダム、並べ替え、拡張、変換、総合英作文、接続ルール、別解、音声、チャンク、基本動詞を往復する。
4. 5問・10問、候補50・100、未出題・苦手と候補ゼロを試す。同じセットに同一英文がないこと、採点を連打しても1回分だけ記録されることを確認。
5. 機内モードにして Wi-Fi も切り、いったん閉じて再起動。各研究室を開き、入力・中断・再開・採点する。接続を戻し、同じ記録が残ることを確認。
6. 日本語→待ち時間→英語2回の順序、発音と音量、途中停止、再生し直し、別画面への移動、ロックと解除、音声割り込み後を確認。オフラインで音声が利用できない場合の案内と、復帰後に学習を再開できるかを記録する。
7. 手順ごとに成否、実測値、再現条件を残す。記録消失、二重計上、表示不能があれば公開を保留する。

## 復旧手順

1. 配信前の正常なコミットと配布ファイル一式を記録しておく。5295e82 は今回の比較元であり、本番の正常版とは限らない。障害時は端末の学習を一旦止め、未保存警告があれば入力を控える。サイトデータ消去・アプリ削除・履歴初期化は行わない。
2. 検証用の別の作業ツリーで正常版を取り出す。例として `git worktree add --detach ../english-builder-recovery <正常版のコミットID>` を使う。現行ブランチのリセットや強制プッシュは行わない。
3. 正常版のファイルと ASSETS をそろえ、キャッシュ名だけは配布済みの最大番号より大きい未使用番号にする。v23 の次なら v24。古い番号を再利用しない。通常問題の旧IDと新IDを相互に付け替えない。
4. v23 で作った試験用の回答・下書きを用意し、同じ検証先で復旧候補に切り替える。旧版が新IDや下書きを扱えない場合は、保存・移行処理を維持したまま問題のある変更だけを戻す。履歴や下書きが消える版は配信しない。
5. 上記の更新・再開・オフライン・オンライン復帰の確認後、公開の承認を得た場合に限り、復旧用の一式を同じ配信先に反映する。旧タブを閉じて接続中に開き直し、新しいキャッシュと回答数を再確認する。キャッシュの復旧だけでは端末側で既に失われた記録は戻らない。

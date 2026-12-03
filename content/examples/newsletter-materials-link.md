+++
title = '勉強会の資料が引っ越しても、案内メールのリンクをそのまま使えるようにする'
date = '2026-11-29T21:50:00+09:00'
# 最終確認日。出典の確認日・現物が動くことを最後に確かめた日と揃える（ヘッダーに出る）
lastmod = '2026-12-03'
draft = false
summary = 'Buttondown・Short.io・GitHub Pages の無料枠を組み合わせ、勉強会の案内メールに載せた 1 本のリンクの先を、配信した後で予習シートから解答つき資料へ差し替えた作例。メールは 1 通のまま、同じ受信メールから両方の資料が開くことを記録した。'
# tags / categories は URL に載るため英語（小文字・ハイフン区切り）で書く。
# tags には部品の比較記事と同じ事業者名を入れる（タグページで比較記事と並ぶ）
categories = ['developer-tools', 'hosting']
tags = ['buttondown', 'short-io', 'github-pages']
# OGP 用の画像。本文と一覧には出さない（hidden）。生成は desk の images/
[cover]
  image = '/images/og/newsletter-materials-link.jpg'
  alt = '封筒から伸びた 1 本の線が分岐点を通り、薄い点線は上の資料へ、実線の矢印は下の資料へ向かう図'
  hidden = true
  hiddenInList = true
+++

{{< pr >}}

この作例は Claude が作り、判断と確認は私が行いました。成果物: [リポジトリ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link) / [公開ページ](https://kwrkb.github.io/kurabebako-example-newsletter-materials-link/)

## できたもの

勉強会の案内メールに載せた 1 本のリンクが、開催前は予習シートを、終了後は解答つき資料を開く仕組みです。
メールは 1 通だけ送り、資料の置き場所を替えた後も送り直していません。
リンクの作成と差し替え、メールの下書きは Claude が公式 API で行い、配信の実行と、届いたメールを開いて確かめる操作は私が行いました。

届いたメールはこのとおりです。「当日の資料を開く」が、差し替えられるリンクです。

![受信箱に届いた案内メール。件名は「【はじめての静的サイト公開】資料のご案内」で、本文の中ほどに「当日の資料を開く」というリンクがある](/images/examples/newsletter-materials-link/received-mail.png)

資料の見本は[公開ページ](https://kwrkb.github.io/kurabebako-example-newsletter-materials-link/)にあり、切り替えの前と後の 2 枚を見比べられます。
実行したときの記録は[リポジトリの runs/](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/tree/main/runs)にそのまま置いています。

## 完成形の全体像

{{< svg src="newsletter-materials-link-arch.svg" alt="構成図。Buttondown で 1 回だけ配信した案内メールの本文に、Short.io の短縮リンクが入っている。受信者がリンクを開くと、切り替え前は GitHub Pages に置いた予習シートへ、切り替え後は同じ GitHub Pages の解答つき資料へ転送される。Pages の有効化、短縮リンクの作成と転送先の差し替え、メールの下書きは Claude が公式 API で行い、配信の実行と届いたメールを開く操作は人が行う" caption="図: メールは 1 通のまま、短縮リンクの転送先だけを替える" >}}

部品は 3 つで、どれも無料枠に収まります。費用はこの作例の範囲では 0 円です。

| 部品 | 役割 | 無料枠で収まる条件 | 比較記事 |
| --- | --- | --- | --- |
| GitHub Pages | 予習シートと解答つき資料を、別々の URL で配信する | 公開リポジトリなら GitHub Free で使える。サイト 1 GB、転送量 月 100 GB（ソフト上限）。商取引が主目的のサイトは不可 [1][2] | [静的サイトの無料ホスティング 5 社比較](/posts/static-site-hosting-free-tier/) |
| Short.io（Free） | メールに載せる 1 本の短縮リンク。配信した後で転送先だけを替える | リンク 1,000 本、計測 月 5 万クリック。転送先の変更は無料で、回数の上限なし [4][5] | [短縮リンクサービスの無料枠比較](/posts/url-shortener-free-tier/) |
| Buttondown（Free） | 短縮リンクを載せた案内メールを下書きし、1 回だけ配信する | 購読者 100 まで。新しいアカウントは送信の前に審査があり、通常 1〜3 営業日 [7][8] | [海外のニュースレター配信サービス 5 つの無料枠比較](/posts/newsletter-free-tier/) |

配信から切り替えまでの記録です（2026-11-29、時刻は UTC。元の記録は [runs/ のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/tree/main/runs)）。

| 出来事 | 時刻 | 補足 | 記録の出どころ |
| --- | --- | --- | --- |
| Pages を有効化し、資料の 2 枚が 200 を返す | 10:42:20 → 10:43:11 | 有効化から 52 秒 | pages のログ |
| 短縮リンクを作り、開くと予習シートへ転送される | 10:43:24 → 10:43:26 | 応答は 302 | link のログ |
| 案内メールを下書きする | 10:43:40 | 送信は起きない | mail のログ |
| 配信が受け付けられ、送信済みになる | 11:09:57 → 11:10:09 | 受付から 12 秒。宛先 1 件、配達 1 件 | mail のログ |
| 届いたメールのリンクを開く → 予習シート | 11:12 ごろ | 私のスマートフォンの画面 | 下の画像の左 |
| 転送先を解答つき資料に替える（API が 200） | 11:15:10 | 短縮リンクの URL は同じ | link のログ |
| 短縮リンクが解答つき資料へ転送されるのを確かめる | 11:15:11 | 更新の送信から 3 秒後の、最初の確認 | link のログ |
| 同じメールのリンクを開き直す → 解答つき資料 | 11:15〜11:17 | 同じアプリ、同じブラウザ | 下の画像の右 |
| 配信済みのメールを数える | 11:18:02 | 1 通のまま | mail のログ |
| 検証用の短縮リンクを消し、開くと 404 になる | 11:18:52 → 11:18:54 | 削除の直後 | teardown のログ |

![同じメールのリンクから開いた 2 つの画面。左は切り替え前で「予習版（開催前）」の帯がある予習シート、右は切り替え後で「解答つき（終了後）」の帯がある解答つき資料](/images/examples/newsletter-materials-link/before-after.png)

## なぜこの組み合わせか

私は、部品がどれも比較記事で実行済みで、新しいアカウントを作らずに済む組み合わせを選びました。
送ったメールの本文は後から直せないので、直せる場所を「リンクの先」に 1 つだけ作る、という考え方です。

- **GitHub Pages**: 資料は HTML を置くだけで公開でき、[1 本目の作例](/examples/homepage-uptime-alert/)で公開の手順が済んでいました。
  置き場所が 2 つあれば足りるので、同じサイトの別々のパスにしています。
  広告やアフィリエイトリンクを載せる資料なら、比較記事の「主な制約」列を見て
  [Cloudflare Workers Static Assets](/posts/static-site-hosting-free-tier/#cloudflare-workers-static-assets) を選びます
- **Short.io**: 決め手は、短縮リンクの URL を変えずに転送先を替えられ、それを API から行えることです [5][6]。
  機械から転送を確かめられることも要りました。差し替えた直後に、人が開く前に結果を見たいからです。
  比較記事の実行の記録では、[Dub](/posts/url-shortener-free-tier/#dub) の既定ドメインの短縮リンクは curl から開けませんでした
- **Buttondown**: API キーだけで下書きから配信まで進められ、キーごとに権限を分けられます [9]。
  この作例のキーには、購読者・メール・送信の 3 つだけを許しました。
  配信は Buttondown が担うので、メール送信 API は足していません

{{< cta id="buttondown" text="Buttondown の Free プランに登録する（カード登録なし）" >}}

## 最初に自分ですること

人の操作が要るのは、アカウント・鍵・設定の 1 か所・配信の実行です。

- GitHub のアカウントと、`gh auth login` 済みの CLI（Pages の API は `repo` スコープで動きます [3]）
- Short.io のアカウントと、短縮リンクに使うドメイン 1 つ、Integrations & API で発行する秘密鍵。
  この作例は Short.io の無料のサブドメインを使いました。使い始める条件は比較記事の「前提条件」列にあります
- Buttondown のアカウント（送信前の審査が済んでいること [8]）と、API → Keys で作る追加のキー。
  権限は `subscriber_access`・`email_access`・`sending_access` を write に、ほかは none にします [9]
- Buttondown の設定（General → Basics）の Newsletter name。ここが空だと、API からの送信が受け付けられません
- 自分で管理している、検証用の宛先 1 件
- 鍵の置き場。この作例は 1Password に置き、`op run` で環境変数に注入してスクリプトを動かしました

私がしたのは、鍵を 2 本発行して 1Password に入れること、リポジトリを公開に切り替えること（GitHub Free の Pages は公開リポジトリだけなので [1]）、
Newsletter name を入れること、配信のコマンドを実行すること、届いたメールを開くことの 5 つです。

## Claude がしたこと

各段階は「実行したコマンド → 期待する結果」で、ログは[リポジトリの runs/](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/tree/main/runs) にあります。
鍵と宛先はログに出していません。時刻は「完成形の全体像」の 2 つ目の表にあります。

### 1. 資料を 2 枚書いて公開する

Claude は、案内メールの見本を載せたトップページと、予習シート、解答つき資料の 3 ページを書き、GitHub の REST API で Pages を有効化しました [3]。
どちらの資料が開いたかを一目で見分けられるよう、見出しの上に色の違う帯を付けています。

```bash
bash scripts/pages.sh enable
```

期待する結果: `POST /repos/{owner}/{repo}/pages` が 201 を返し、`pages.status` が `building` → `built` と進み、トップと資料の 2 枚が 200 を返します
（[pages のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/pages-20261129-1042.log)）。

### 2. 差し替えられるリンクを作る

Claude は Short.io の API で短縮リンクを 1 本作り、転送先を予習シートにしました。作った直後に短縮リンクを開いて、転送のされ方を記録しています。

```bash
op run --env-file=shortio.env.tpl -- bash scripts/link.sh create
```

期待する結果: `POST /links` が 200 で短縮 URL を返し、その URL への GET が 302 と、予習シートの URL を指す `Location` を返します
（[link のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/link-20261129-1043.log)）。

見ておくところ: 応答の `Cache-Control` は `no-cache, no-store, must-revalidate` でした。
ブラウザが転送先を覚えない指定なので、後で転送先を替えたときに、同じ端末でも新しい資料が開きます。

### 3. 案内メールを下書きし、1 件にだけ配信する

Claude は、短縮リンクを差し込んだ案内メールを Buttondown に下書きとして作りました [10]。ここまでは送信が起きません。

```bash
op run --env-file=buttondown.env.tpl -- bash scripts/mail.sh draft
```

期待する結果: `POST /emails`（`status` は `draft`）が 201 を返します。検証用の 1 通を公開アーカイブに載せないよう、`archival_mode` は `disabled` にしています [11]。

配信の実行は、私がしました。

```bash
MAIL_TO=<自分の宛先> op run --env-file=buttondown.env.tpl -- bash scripts/mail.sh send
```

期待する結果: スクリプトは購読者が 0 件なのを確かめてから宛先 1 件を登録し、`PATCH /emails/{id}` で `status` を `about_to_send` にします [10]。
応答が 200 で、その後の `GET /emails/{id}` が `sent` を返せば送信済みです
（[mail のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/mail-20261129-1109.log)）。

ハマりどころは 2 つありました。

1 つ目は本文の形式です。Buttondown の API は本文が Markdown か HTML かを自動で判定します [11]。
この作例の本文は Markdown の記法で書いたのに HTML と判定され、`[当日の資料を開く](URL)` がリンクにならず、段落の改行も詰まりました。
本文の先頭に、形式を Markdown と指定する 1 行（`buttondown-editor-mode: plaintext` と書いた HTML のコメント）を置くと直ります
（[入れ直したときのログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/mail-20261129-1103.log)）。

2 つ目は Newsletter name です。空のまま送ると 400 が返り、`You need to give your newsletter a name before sending emails.` と言われます
（[止まったときのログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/mail-20261129-1057.log)）。
設定画面の欄には入力例が薄く表示されているので、入っているように見えます。

### 4. 転送先を替えて、同じメールを開き直す

私が届いたメールのリンクを開いて予習シートを確かめた後、Claude は短縮リンクの転送先を解答つき資料に替えました [6]。

```bash
op run --env-file=shortio.env.tpl -- bash scripts/link.sh point answers
```

期待する結果: `POST /links/{linkId}` に `originalURL` だけを送ると 200 が返り、応答の短縮 URL は元のままです。
スクリプトは続けて短縮リンクを開き、`Location` が解答つき資料の URL に替わるまでを待ちます
（[link のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/link-20261129-1115.log)）。

その後、私は同じメールの同じリンクを、同じアプリで開き直しました。開いたのは解答つき資料で、古い予習シートは出ませんでした。
最後に Claude が配信済みのメールを数え、1 通のままなのを確かめています
（[mail のログ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link/blob/main/runs/mail-20261129-1117.log)）。

見ておくところ: 届いたメールのリンクは短縮リンクそのままで、Buttondown が末尾に `utm_source`・`utm_medium`・`utm_campaign` を足していました。
Buttondown の計測用の URL に差し替えられてはいないので、メールと資料の間に入るのは Short.io の 1 段だけです。
足されたクエリは、転送先の資料の URL までそのまま引き継がれます。

## 同じものを自分の環境で動かす

1. [リポジトリ](https://github.com/kwrkb/kurabebako-example-newsletter-materials-link)を fork し、実行時に `OWNER=<自分のユーザー名>` と `SHORTIO_DOMAIN=<Short.io に登録したドメイン>` を渡します
2. 「最初に自分ですること」の鍵を 2 つ用意し、`shortio.env.tpl` と `buttondown.env.tpl` の `op://` 参照を自分の 1Password に合わせます（1Password を使わないなら、同じ名前の環境変数を export します）
3. `scripts/pages.sh enable` → `scripts/link.sh create` → `scripts/mail.sh draft` → `scripts/mail.sh send` → `scripts/link.sh point answers` の順に実行します。撤収は `scripts/teardown.sh` です

## 判断と気づき

- 私は、公開ページのボタンを資料へ直接つなぎ、検証に使った短縮リンクは記録の後で消すことにしました。
  検証用の宛先やリンクを残し続けないためです。切り替えが起きた証拠は、ログと画面の記録で示しています
- 配信の実行は私が行いました。Claude のセッションは、メールの送信のような取り消せない操作を自動では実行しない設定で動かしているからです。
  下書きまでを Claude に任せ、送る前に文面を私が見る、という分担になりました
- 本文が崩れていることに気づいたのは私です。送る前に Buttondown の画面で下書きを開くと、リンクが文字のまま出ていました。
  Claude は下書きを作った直後に API で本文を読み返していましたが、先頭に付いていた形式の指定を読み落としていました。
  送る前に見つかったのは、最初の配信が Newsletter name の件で止まったからで、順番が逆なら崩れたメールが届いていました
- うまくいかなかった点は、配信のコマンドです。Claude が私に渡したコマンドは、動くまでに何度も直すことになりました。
  私の PowerShell では `bash` が WSL の bash を指していて、`op run` が渡した鍵が届かなかったのが、その 1 つです。
  Git for Windows の bash をフルパスで呼ぶ形に直し、リポジトリの README にも書き足してあります
- Claude の実装にも直しが入りました。購読者を登録した後で止まると、やり直しが「購読者が既にいる」という安全装置に当たります。
  前の実行が作った 1 件だけなら続ける、という形に直してから再実行しました
- メール送信 API を足す案は採りませんでした。作例の候補を挙げた時点では部品に入っていましたが、配信は Buttondown だけで足ります

## 制約と撤収

- 切り替えが効くのは、リンクを開いたその時です。すでに開いてあるタブや、保存された資料は古いままです。
  切り替えたことを受信者に知らせる仕組みもありません
- 同じメールから新しい資料が開くことを確かめたのは、スマートフォンのメールアプリとブラウザの 1 組だけです。
  ほかのメールソフトやブラウザでは試していません
- Short.io（Free）: リンクは 1,000 本、計測は月 5 万クリックまでです [4]。転送先の変更は無料で、回数の上限はありません [5]。
  短縮リンクを消すと、送ったメールのリンクは 404 になります。実際の案内に使うなら、リンクは消さずに残します
- Short.io の更新 API は、転送の種類を 301・302・307・308 から選べます [6]。この作例は 302 のまま使いました
- Buttondown（Free）: 購読者は 100 までで、料金は「全員への配信が 1 日 1 回まで」を前提にしています [7]。
  同じ宛先の購読と解除を短い間に繰り返すと、審査の対象になることがあります [8]。検証の配信は 1 回で済ませました
- Buttondown は、本文中のリンクの末尾に `utm_source` などのクエリを足します。`utm_source` の値はニュースレターのユーザー名です
- GitHub Pages: 公開リポジトリが前提で、サイトは 1 GB まで、転送量は月 100 GB がソフト上限です。
  オンラインビジネスや EC、商用 SaaS など商取引が主目的のサイトには使えません [2]。この見本はアフィリエイトリンクも広告も置いていません
- 検証に使った短縮リンク・購読者・メールは `scripts/teardown.sh` で消しました。動き続けているものは無く、残っているのは資料の 3 ページとリポジトリです。
  ページも止めるなら `bash scripts/pages.sh disable` です。鍵は作例専用に発行したもので、各サービスの画面から消します

## 出典

1. [GitHub Docs — What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) — 2026-12-03 確認
2. [GitHub Docs — GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) — 2026-12-03 確認
3. [GitHub REST API — Pages](https://docs.github.com/en/rest/pages/pages) — 2026-12-03 確認
4. [Short.io — Pricing](https://short.io/pricing) — 2026-12-03 確認
5. [Short.io Docs — How to edit destination (original) URLs](https://docs.short.io/articles/managing-links/how-to-edit-destination-original-url) — 2026-12-03 確認
6. [Short.io API — Update existing URL](https://developers.short.io/reference/post_links-linkid) — 2026-12-03 確認
7. [Buttondown Pricing](https://buttondown.com/pricing) — 2026-12-03 確認
8. [Buttondown Docs — Account review](https://docs.buttondown.com/account-review) — 2026-12-03 確認
9. [Buttondown Docs — Authentication](https://docs.buttondown.com/api-authentication) — 2026-12-03 確認
10. [Buttondown Docs — Drafting emails via the API](https://docs.buttondown.com/drafting-emails-via-the-api) — 2026-12-03 確認
11. [Buttondown Docs — Creating an email](https://docs.buttondown.com/api-emails-create) — 2026-12-03 確認

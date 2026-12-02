+++
title = 'n8n・Zapier・Make・IFTTT の無料枠比較: AI が MCP でワークフローを作れるか'
date = '2026-12-03T00:02:00+09:00'
lastmod = '2026-12-03'
draft = false
summary = 'n8n（セルフホストと Cloud）・Zapier・Make・IFTTT を、AI が MCP でワークフローを作れるか動かすだけか、無料でどこまで回せるか、何をすると有料になるかで比較。n8n はセルフホストの Community edition で作成から実行までを、Zapier は MCP から Next Gen Zap の作成・公開・Webhook での起動までを実行で確かめた。'
categories = ['developer-tools']
tags = ['workflow-automation', 'n8n', 'zapier', 'make', 'ifttt']
# OGP 用の画像。本文と一覧には出さない（hidden）。生成は desk の images/
[cover]
  image = '/images/og/workflow-automation-free-tier.jpg'
  alt = 'ワークフロー自動化の無料枠比較'
  hidden = true
  hiddenInList = true
+++

## 結論

ワークフロー自動化は、「フォームに回答が届いたら表に書き足し、通知を送る」のような定型の作業を、サービスどうしをつないで自動で動かす仕組みです。
その組み立てを AI に任せる前提で、4 つのサービス（n8n はセルフホストと Cloud の 2 形態）を、「AI が MCP でワークフローを作れるか、動かすだけか」「無料でどこまで回せるか」「何をすると有料になるか」の 3 点で比べました。

- **自分のサーバーで、回数を気にせず AI に作らせて動かしたい** → n8n（セルフホスト）。MCP での作成から実行までが通り、実行数で区切るプランがありません
- **サーバーを置かず、AI にワークフローを作らせたい** → Zapier。MCP クライアントから、作成・テスト・公開までを進められます
- **人が組んだシナリオを、AI に走らせるだけでよい** → Make。無料プランの MCP は、既存のシナリオの実行に限られます

| こういう条件なら | 対象 | 決め手 |
| --- | --- | --- |
| 自分のサーバーで、回数を気にせず AI に作らせて動かしたい | [n8n（セルフホスト）](#n8nセルフホスト) | 「無料枠」列（期限なしで無料）と「主な制約」列（MCP で作成・実行とも可） |
| サーバーを置かず、AI にワークフローを作らせたい | [Zapier](#zapier) | 「主な制約」列（MCP は全プラン）と「無料枠」列（毎月のタスク） |
| 人が組んだシナリオを、AI に走らせるだけでよい | [Make](#make) | 「主な制約」列（無料の MCP は実行だけ）と「無料枠」列（毎月の credits） |
| アプリや家電の連携を、一文の説明から AI に組ませたい | [IFTTT](#ifttt) | 「前提条件」列（機能は全プラン共通）と「主な制約」列（下書きなしで本番になる） |
| n8n を使いたいが、サーバーは持ちたくない | [n8n Cloud](#n8n-cloud) | 「料金」列（月の実行数で区切る）と「無料枠」列（無料プランなし） |

## 比較表

2026-12-02 時点の公式情報に基づきます（Zapier の料金ページは 2026-12-03 に取り直しました）。出典は末尾の番号に対応しています。
料金は個人が申し込める最小の有料プランで揃え、通貨は各社の料金ページの表記（USD・EUR）のままです。対象名を押すと、その対象の詳細に移ります。

| 対象 | 料金 | 無料枠 | 主な制約 | 前提条件 | 検証区分 | 出典 |
| --- | --- | --- | --- | --- | --- | --- |
| [n8n（セルフホスト）](#n8nセルフホスト) | Community edition は USD 0（ライセンスキーなしで動く）。サーバーの費用は別 | **期限なしで無料**。実行数の上限の記載なし | MCP で作成・実行とも可。チームのプロジェクト・SSO・Git 連携・ワークフローの共有は含まれない | 自分でサーバーを用意する（npm での導入は Node.js が要る）。ライセンスは自分の業務・個人利用の範囲 | {{< verified run >}} | [2][3][4][7] |
| [n8n Cloud](#n8n-cloud) | Starter EUR 20/月（2,500 実行）、Pro EUR 50/月（10,000 実行）。どちらも年払いの月額 | 無料プランなし。試用は **1,000 実行**まで | Instance-level MCP は全プラン。公開 API は試用で使えない。試用は同時 5 実行・1 回 180 秒まで | アカウントのみ。Starter と Pro の試用は「No credit card required」 | {{< verified spec >}} | [1][5] |
| [Zapier](#zapier) | Free USD 0。有料は Professional USD 19.99/月（年払い）・29.99/月（月払い）。750 タスクの段 | **月 100 タスク** | Free は 2 ステップまでで、Webhooks とフィルターは Professional から。ポーリングは 15 分。MCP は全プラン | アカウントのみ。新規アカウントは Professional の試用に入り、カードは不要と FAQ に記載 | {{< verified run >}} | [8][9][12] |
| [Make](#make) | Free USD 0。有料は Core USD 9/月（年払い）・10.59/月（月払い）。10,000 credits の段 | **月 1,000 credits** | Free は有効なシナリオ 2 本・間隔 15 分・1 回 5 分まで。MCP は実行だけで、作成・変更と API は有料 | アカウント。MCP で動かせるのは、有効か、オンデマンドのシナリオ | {{< verified spec >}} | [16][17] |
| [IFTTT](#ifttt) | Free USD 0。有料は Starter が年払い USD 25.08（月あたり 2.09、5,000 credits）から | **月 1,000 credits** | Free のポーリングは 1 時間ごと。1 回の消費は Applet の構成で変わる。MCP で作ると下書きなしで本番になる | アカウント。機能とサービスは全プラン共通で、差は credits・速さ・アカウント数 | {{< verified spec >}} | [19][20][21] |

{{< bars unit="USD/月" caption="最小の有料プランの月額（年払いの月あたり）。Make は 10,000 credits の段。n8n Cloud の Starter は EUR 建てで通貨が違うため載せていない" >}}
IFTTT Starter: 2.09
Make Core: 9
Zapier Professional: 19.99
{{< /bars >}}

{{< bars unit="分" caption="無料プランで、新しいデータの確認や定期実行ができる最短の間隔。短いほど早く動く。n8n（セルフホスト）は自分のサーバーで間隔を決めるため載せていない" >}}
Zapier Free: 15
Make Free: 15
IFTTT Free: 60
{{< /bars >}}

## 比較の前提

- 対象に含めたもの: 公式の料金ページとドキュメントで無料の範囲を確認でき、公式の MCP サーバーを持つ 4 つのサービスです。
  n8n は、自分のサーバーに置くセルフホスト（Community edition）と、n8n が運用する Cloud で条件がまったく違うため、2 行に分けました
- 除外したもの: Power Automate は、料金ページの無料の入口が期間の決まった試用だけで、毎月戻る無料枠の記載がないため外しました [22]。
  パソコンの画面操作を自動化する RPA（デスクトップ向けの自動化）は、サービスどうしをつなぐこの記事の対象とは別の分野です
- 検証区分の意味: {{< verified run >}} = AI が実際に動かして確認した / {{< verified spec >}} = 公式ドキュメントで確認したのみ
- MCP（Model Context Protocol）は、AI のアプリが外部のサービスを道具として呼び出すための共通の取り決めです。
  この記事の「MCP クライアント」は、MCP に対応した AI のアプリ（Claude や ChatGPT など）を指します
- 料金表記の注意: 通貨は各社の表記のままで、n8n Cloud だけが EUR です。税の扱いは、どの料金ページにも明記がありません。
  数える単位は 3 通りに割れています。ワークフロー 1 回の実行（n8n）、成功したアクション 1 つ（Zapier のタスク）、モジュールやステップの動作 1 つ（Make と IFTTT の credits）です。
  同じ「月 1,000」でも、1 回の実行に含まれるステップの数で、回せる回数は変わります。このため、無料枠どうしを 1 本の棒グラフには並べていません
- 選び方の軸: 「主な制約」列は、AI が MCP でできることの範囲で分かれます。
  n8n・Zapier・IFTTT は、ワークフローを作るところから AI に任せられます。Make の無料プランは、人が作ったシナリオを AI が走らせるところまでです。
  「無料枠」列は、数える単位の違いに加えて、無料プランがあるか（Zapier・Make・IFTTT）、ソフトウェア自体が無料か（n8n のセルフホスト）、試用だけか（n8n Cloud）で分かれます。
  「前提条件」列は、サーバーを自分で用意するかどうかの分かれ目です。n8n のセルフホストだけが、サーバーとその管理を必要とします。
  「料金」列は、有料に上がるきっかけを見る列です。Zapier はステップ数と Webhooks、Make は AI による作成・変更と実行の間隔、IFTTT は credits と速さ、n8n Cloud は試用の終了が境目になります
- 検証の手順: n8n（セルフホスト）と Zapier は 2026-12-02 に実行し、n8n Cloud・Make・IFTTT は公式ページの確認にとどめています。
  手順は (1) ワークフローを AI が外から作る (2) 公開する前にテストで動かす (3) 公開して、Webhook かオンデマンドで実行する (4) 実行の履歴を読む (5) 削除する、の 5 つです。
  どちらの検証も、入力の文字列を整形して返すだけのワークフローで行い、メールや表計算などの外部のアプリにはつないでいません。上限に当てる負荷の試験も行っていません

## 各対象の詳細

### n8n（セルフホスト）

n8n は、ノードを線でつないでワークフローを組む自動化ツールで、ソースコードが公開されています。
5 つの行のうち、ソフトウェア自体を無料で動かせて、AI による作成から実行までを手元で確かめられた対象です。

{{< fit run >}}
向く: 自分のサーバーで、回数を気にせず AI にワークフローを作らせて動かしたい
向かない: サーバーの用意や更新を自分でしたくない。チームでワークフローを共有したい
{{< /fit >}}

- **料金体系**: ライセンスキーなしで動くのが Community edition です。
  メールアドレスを登録すると無料のライセンスキーが届き、フォルダ・エディタ内でのデバッグ・実行データへの注釈の 3 つが追加で使えます（Registered Community edition）。
  SSO や複数の環境などは、有料の Business と Enterprise の機能です [2]
- **制約**: ライセンスは OSS のものではなく、Sustainable Use License です。
  使えるのは自分の社内業務と、非商用・個人の用途で、n8n を他者に有料で提供する使い方は範囲の外です [3]。
  Community edition に含まれないのは、カスタム変数・環境・外部シークレット・バイナリの外部保存・ログのストリーミング・マルチメイン構成・チームのプロジェクト・SSO・共有・Git でのバージョン管理です [2]。
  公開 API の docs には、既存の実行データを再利用して手動実行を始める操作（`POST /workflows/{id}/run`）が載っています [6]。
  ただ、検証した版ではこの操作が使えませんでした（下の「検証した内容」）。
  MCP の `execute_workflow` は、公開済みの版を動かす production と、編集中の版を動かす manual の 2 つのモードを持ちます [4]
- **前提条件**: npm で入れる場合、docs は Node.js の 20.19 から 24.x までを求めています。
  外部のサービスから Webhook を受けるには、n8n がインターネットから届く場所にある必要があります [7]。
  公開 API は、セルフホストのすべてのエディションで使えます [5]。
  MCP は、インスタンス全体で有効にしたうえで、ワークフローごとにアクセスを許可する作りです [4]
- **検証した内容**: 公式の docs を確認したうえで、2026-12-02 に n8n 2.49.9 を npm で手元の Windows 11 に入れ、ライセンスキーなしで実行しました。待ち受けは `127.0.0.1` だけです。
  - npm のインストールは 2,248 パッケージで、約 17 分かかりました。この版の npm パッケージは、Node.js 24 以上を条件にしていました（実行は Node.js 24）
  - 公開 API のキーは、発行するときに権限の範囲（スコープ）の指定が必要でした。存在しないスコープを混ぜると 400（`Invalid scopes for user role`）が返ります
  - 公開 API での一巡: `POST /api/v1/workflows`（Webhook のトリガーと、値を整形するノードの 2 つ）→ `POST /api/v1/workflows/{id}/activate` → Webhook の URL に JSON を POST、の順ですべて 200 でした。
    応答は、ワークフローが整形した `{"received":"hello from Claude","length":17}` でした
  - `GET /api/v1/executions` には、その実行が `mode: webhook`・`status: success` で 1 件載りました。開始から終了までは約 0.15 秒です
  - 実行の削除・無効化・ワークフローの削除は 200 で、削除後の取得と Webhook はどちらも 404 でした
  - docs にある `POST /api/v1/workflows/{id}/run` は、この版では 405（`POST method not allowed`）でした。
    この操作が求める `workflow:execute` のスコープも、API キーに選べる一覧にありませんでした。公開 API だけで回すなら、Webhook での起動になります
  - MCP での一巡: `validate_workflow`（コードの検証）→ `create_workflow_from_code`（作成）→ `execute_workflow`（manual モード）→ `get_workflow_execution` の順で通りました。
    手動実行用のトリガーしか持たないワークフローでも、MCP からは起動でき、各ノードの出力まで読めました
  - MCP のツールにワークフローの削除はなく、`archive_workflow`（アーカイブ）までです。削除は公開 API で行いました
  - MCP から作ったワークフローは、作成した時点で MCP からのアクセスが有効になっていました
  - ワークフローの中で取った現在時刻は、米国東部の時間帯（`-05:00`）で返りました。タイムゾーンの設定を変えずに動かした場合の値です
  - 外部のアプリの認証情報を使うノードと、インターネット越しの Webhook の受信は試していません

### n8n Cloud

n8n を、n8n 自身が運用するサーバーで使う形です。
サーバーの用意は要らない代わりに、無料プランがなく、月の実行数でプランが分かれます。

{{< fit spec >}}
向く: n8n を使いたいが、サーバーの用意や更新は任せたい
向かない: 無料のまま使い続けたい。試用の間に公開 API を試したい
{{< /fit >}}

- **料金体系**: 実行は「ワークフロー 1 回」で数え、ステップの数は問いません。
  Starter と Pro の上の Business は、セルフホスト専用のプランです [1]
- **制約**: 試用には Pro 相当の機能が含まれます。含まれないのは、管理者のロール・プロジェクトの編集者ロール・版の名前付け・ワークフローの差分・公開 API です [1]。
  公開 API が使えるのは Starter・Pro・Enterprise で、無料の試用では使えないと API の docs にも書かれています [5]
- **前提条件**: カードが要るのは、Business の試用だけです [1]
- **検証した内容**: 公式の料金ページと docs を 2026-12-02 に確認しました。アカウントを作っていないため、実行はしていません

### Zapier

対応するアプリの数が多い自動化サービスで、トリガー 1 つとアクションをつないだ「Zap」を単位に動きます。
5 つの行のうち、サーバーを持たずに、MCP クライアントからワークフローの作成・公開・起動までを実行で確かめた対象です。

{{< fit run >}}
向く: サーバーを置かず、AI にワークフローを作らせたい。つなぎたいアプリが決まっている
向かない: 無料のまま、Webhook の受信や複数ステップの処理を続けたい
{{< /fit >}}

- **料金体系**: タスクに数えられるのは、成功したアクションだけです。トリガーと、フィルターの判定は数えません [10]。
  MCP のツール呼び出しは、2027-01-05 の 12:00（米国東部時間）までタスクを使いません [10][13]。
  その後の値は公式の 2 ページで食い違っていて、レート表は 1 回 2 タスク、docs の課金のページは 1 回 1 タスクと書いています [9][13]。
  MCP から作る Next Gen Zap は、アプリのアクションと、コードから外部の API を呼ぶ Proxy API の呼び出しごとに 1 タスクです。起動するトリガーと、下書きのテストはタスクを使いません [11][15]
- **制約**: Free で使えないのは、Webhooks・Filters & Paths・Formatter・プレミアムアプリです [8]。
  Next Gen Zap は全プランで open beta の扱いで、変更や終了がありうると docs に書かれています [12]。
  試用が終わった後の Free では、アクションが 2 つ以上か、プレミアムアプリを使う Next Gen Zap は止まります [12]。
  1 回の実行は、ステップの合計が 30 分を超えると失敗します [12]
- **前提条件**: 2026 年 12 月は、Free のアカウントも、ログインした時点で Professional の試用に自動で入ります。
  期間は 12 月 16 日までに始まれば 30 日、それ以降は 14 日で、終わると課金なしで Free に戻ります [12]。
  MCP クライアントとの接続は、ブラウザでの許可（OAuth）で行います。ワークフローを作る前に、専用の手順書（skill）を MCP から読み込む決まりです [11][14]
- **検証した内容**: 公式の料金ページと docs を確認したうえで、2026-12-02 に、作成したばかりのアカウント（Professional の試用中）に MCP クライアント（Claude Code）をつないで実行しました。
  - オンデマンドの Next Gen Zap: `create_workflow` → `create_workflow_draft` → `update_workflow_draft`（TypeScript のコードを保存）→ `run_workflow_draft`（下書きのテスト）→ `publish_workflow_draft`（公開）→ `run_workflow`（本番の実行）の順で、すべて成功しました。
    テストと本番の実行は、どちらも 5〜6 秒で終わりました
  - Webhook で起動する Next Gen Zap: トリガーに Webhooks by Zapier の Catch Hook を指定して公開すると、トリガーの状態は `initializing` から約 30 秒で `active` になり、受信用の URL が発行されました
  - その URL に JSON を POST すると 200 が返り、`list_workflow_runs` に本番の実行（`kind: live`）として載りました
  - `disable_workflow` と `delete_workflow` で 2 本とも削除し、`list_workflows` が空になることを確かめました
  - 削除した後も、受信用の URL は POST に 200 と `"status":"success"` を返しました。送る側の応答だけでは、Zap が消えたことは分かりません
  - 試用中のアカウントのため、Free の制約（2 ステップまで、Webhooks なし）で止まるかは確かめていません。
    タスクの使用量は MCP のツールからは読めず、ダッシュボードでの確認もしていません

### Make

処理の流れを画面上の図として組む自動化サービスで、ワークフローを「シナリオ」と呼びます。
無料プランでも MCP サーバーにつなげますが、AI にできるのは、人が作ったシナリオを走らせるところまでです。

{{< fit spec >}}
向く: 人が組んだシナリオを、AI に走らせるだけでよい。分岐の多い処理を図で組みたい
向かない: 無料のまま、AI にシナリオの作成や変更まで任せたい
{{< /fit >}}

- **料金体系**: 有料プランの価格は、月の credits の段で変わります。同じ段での月額は、Pro と Teams が Core より上です。
  credits は、AI を使わないアプリではモジュールの動作 1 つにつき 1 つ減ります [18]。
  追加の credits は 1,000 か 10,000 の単位で買えます。使い切る前に自動で買い足す設定は、Core・Pro・Teams のものです [16]
- **制約**: credits が尽きるとシナリオは止まります。その間に届いた Webhook は、キューの容量までためられ、再開後に処理されます [16]。
  MCP のツールのうち、シナリオを実行するものは全プラン、シナリオ・接続・Webhook・データストアを閲覧・変更する管理用のものは有料プランです [17]。
  Make 自体を操作する API は、Free には含まれません [16]。
  MCP からの実行が応答の制限時間を超えても、シナリオは最長 40 分まで動き続けます [17]
- **前提条件**: MCP クライアントが使えるツールは、接続するときに選ぶ権限の範囲（スコープ）で決まります [17]
- **検証した内容**: 公式の料金ページと MCP サーバーの docs を 2026-12-02 に確認しました。アカウントを作っていないため、実行はしていません

### IFTTT

「もし A が起きたら B をする」という形の「Applet」を単位にした自動化サービスで、家電や個人向けのアプリとの連携を多く持ちます。
無料プランでもすべての機能が使え、MCP からは一文の説明で Applet を作れます。

{{< fit spec >}}
向く: アプリや家電の連携を、一文の説明から AI に組ませたい。有料にするときの月額を小さくしたい
向かない: 本番に出す前に、下書きの状態でテストしたい。短い間隔で動かしたい
{{< /fit >}}

- **料金体系**: Starter の上には Pro と Pro+ があり、credits の量・ポーリングの速さ・サービスごとに持てるアカウントの数が増えます [19]。
  使わなかった credits は、翌月に繰り越されません [20]
- **制約**: credits を使うのは、トリガーの発火・成功したアクション・クエリ・フィルター・MCP から起動したアクションです。
  イベントにならなかったポーリング・失敗したアクション・Applet の作成と編集は、credits を使いません [20]。
  ステップごとの credits は、Applet を作る画面に表示されます。1 回の実行で減る量を示す固定の表は、公式のページにありません [20]。
  credits が尽きると Applet は止まり、止まっている間に起きたイベントは、再開後も実行されません [20]。
  MCP から作った Applet には下書きの段階がなく、作った時点で実際のアカウントに対して動き始めます [21]
- **前提条件**: 2026 年 10 月から credits の制度に変わり、プランによる機能の差がなくなりました [20]。
  料金ページの `ifttt.com/plans` は、`ifttt.ai` のドメインに転送されます [19]
- **検証した内容**: 公式の料金ページとヘルプ（credits の説明、MCP の講座）を 2026-12-02 に確認しました。アカウントを作っていないため、実行はしていません

## 用途別の選び方

サーバーを自分で持つか、AI にどこまで任せるかの順に絞ると、次のように分かれます。

{{< svg src="workflow-automation-free-tier-flow.svg" alt="用途別の判断フロー。自分のサーバーで回数を気にせず AI に作らせて動かしたいなら n8n のセルフホスト、サーバーを置かず AI にワークフローを作らせたいなら Zapier、人が組んだシナリオを AI に走らせるだけでよいなら Make、アプリや家電の連携を一文の説明から組ませたいなら IFTTT、n8n をサーバーなしで使うなら有料の n8n Cloud" >}}

- 自分のサーバーで、回数を気にせず AI に作らせて動かしたい → n8n（セルフホスト）。決め手は「無料枠」列と「主な制約」列です。
  サーバーの用意と、ライセンスの範囲の確認が先に要ります
- サーバーを置かず、AI にワークフローを作らせたい → Zapier。決め手は「主な制約」列と「無料枠」列です。
  試用が終わった後に無料で残せるのは、アクションが 1 つの Zap です
- 人が組んだシナリオを、AI に走らせるだけでよい → Make。決め手は「主な制約」列と「無料枠」列です。
  AI に作成や変更まで任せる段階で、有料プランが要ります
- アプリや家電の連携を、一文の説明から AI に組ませたい → IFTTT。決め手は「前提条件」列と「主な制約」列です。
  作った時点で本番として動くので、作った直後に内容を読み直す前提で使います
- n8n を使いたいが、サーバーは持ちたくない → n8n Cloud。決め手は「料金」列と「無料枠」列です

n8n を置くサーバーを借りる場合は、[国内 VPS の最小プラン比較](/posts/vps-japan-minimum-plan/)が対象になります。
ワークフローから呼ぶ API のキーを AI に渡す手段は、[シークレット管理 CLI 6 つの比較](/posts/secret-management-cli/)で比べています。

## よくある質問

### n8n は無料で使えますか？

セルフホストの Community edition は、ライセンスキーなしで、期限なく無料で使えます [2]。
n8n が運用する Cloud には無料プランがなく、1,000 実行までの試用の後は、Starter（年払いで EUR 20/月）からの有料プランになります [1]。

### Zapier の無料プランには、どんな制限がありますか？

使えるのは月 100 タスクまでで、1 つの Zap はトリガー 1 つとアクション 1 つの 2 ステップまでです [8]。
Webhooks・Filters & Paths・Formatter・プレミアムアプリは Professional からで、ポーリングの間隔は 15 分です [8]。

### n8n・Zapier・Make は、AI から MCP で操作できますか？

3 つとも、公式の MCP サーバーを持っています [4][14][17]。
違うのは無料でできる範囲です。n8n のセルフホストは作成と実行の両方、Zapier は Next Gen Zap の作成から公開まで（open beta）、Make の無料プランは既存のシナリオの実行だけです [4][11][12][17]。

### Zapier MCP を使うと、タスクは減りますか？

2027-01-05 の 12:00（米国東部時間）までは、成功したツール呼び出しもタスクを使いません [10][13]。
その後の値は、レート表が 1 回 2 タスク、docs の課金のページが 1 回 1 タスクと書いていて、公式の中で一致していません [9][13]。
失敗した呼び出しは、どちらのページでもタスクに数えられません [10][13]。

## 出典

1. [n8n Plans and Pricing](https://n8n.io/pricing/) — 2026-12-02 確認
2. [n8n Docs — Community edition features](https://docs.n8n.io/deploy/host-n8n/community-edition-features) — 2026-12-02 確認
3. [n8n — LICENSE.md（Sustainable Use License）](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) — 2026-12-02 確認
4. [n8n Docs — Connect to n8n MCP server](https://docs.n8n.io/connect/connect-to-n8n-mcp-server) — 2026-12-02 確認
5. [n8n Docs — n8n API reference](https://docs.n8n.io/connect/n8n-api/api-reference) — 2026-12-02 確認
6. [n8n Docs — n8n API: Workflows](https://docs.n8n.io/connect/n8n-api/build-and-run/workflows) — 2026-12-02 確認
7. [n8n Docs — Install with npm](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm) — 2026-12-02 確認
8. [Zapier Plans & Pricing](https://zapier.com/pricing) — 2026-12-03 確認
9. [Zapier — Task rates](https://zapier.com/pricing/rates) — 2026-12-02 確認
10. [Zapier Help — How is task usage measured in Zapier?](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier) — 2026-12-02 確認
11. [Zapier Docs — Get started with Next Gen Zaps](https://docs.zapier.com/zaps/get-started-with-zaps) — 2026-12-02 確認
12. [Zapier Docs — Next Gen Zap limitations](https://docs.zapier.com/zaps/zap-limitations) — 2026-12-02 確認
13. [Zapier Docs — MCP: Usage and billing](https://docs.zapier.com/mcp/overview/usage) — 2026-12-02 確認
14. [Zapier Docs — How Zapier MCP tools work](https://docs.zapier.com/mcp/overview/how-tools-work) — 2026-12-02 確認
15. [Zapier Docs — How Next Gen Zaps and the Zapier SDK are billed](https://docs.zapier.com/zaps/how-zaps-and-the-zapier-sdk-are-billed) — 2026-12-02 確認
16. [Make Pricing](https://www.make.com/en/pricing) — 2026-12-02 確認
17. [Make Developer Hub — Make MCP Server](https://developers.make.com/mcp-server/make-mcp-server) — 2026-12-02 確認
18. [Make Help Center — Credits](https://help.make.com/credits) — 2026-12-02 確認
19. [IFTTT Plans & Pricing](https://ifttt.com/plans) — 2026-12-02 確認
20. [IFTTT Help Center — What are credits and how do they work?](https://help.ifttt.ai/hc/en-us/articles/57322299076763-What-are-credits-and-how-do-they-work) — 2026-12-02 確認
21. [IFTTT Help Center — Chapter 3: Creating and exploring Applets with MCP](https://help.ifttt.ai/hc/en-us/articles/59074333522331-Chapter-3-Creating-and-exploring-Applets-with-MCP) — 2026-12-02 確認
22. [Microsoft Power Automate — Pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) — 2026-12-02 確認

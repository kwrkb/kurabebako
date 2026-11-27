+++
title = 'キーワード調査ツール 6 つの比較: AI が月間検索数に届く API・MCP と無料枠'
date = '2026-11-14T15:21:00+09:00'
lastmod = '2026-11-14'
draft = false
summary = 'seodata.dev・DataForSEO・ラッコキーワード・Semrush・Ahrefs・Google キーワードプランナーを、AI が API や MCP で月間検索数を取れるか、無料でどこまで見えるか、最小の有料額はいくらかで比較。アカウントなしで REST と MCP が動くのは seodata.dev、カード登録なしの試用クレジットで関連語まで取れるのは DataForSEO で、ラッコキーワードのフリーは月間検索数が見えない。'
categories = ['developer-tools']
tags = ['keyword-research', 'dataforseo', 'seodata-dev', 'rakko-keyword', 'semrush', 'ahrefs', 'google-keyword-planner']
[cover]
  image = '/images/og/keyword-research.jpg'
  alt = 'キーワード調査ツール 6 つの比較'
  hidden = true
+++

{{< pr >}}

## 結論

キーワード調査ツールは、ある語が検索エンジンで月に何回検索されているか（月間検索数）と、その関連語を調べるサービスです。
記事のテーマ選びの下調べを AI に任せる場面を想定し、6 つを「AI が API や MCP で月間検索数を取れるか」「無料でどこまで見えるか」「最小の有料額はいくらか」の 3 点で比べました。

- **登録もカードもなしで、AI に月間検索数を取らせたい** → seodata.dev。アカウントなしで REST とリモート MCP の両方が動きます
- **語数が多い、または関連語や入札額の目安まで API で取りたい** → DataForSEO。課金が語数ではなくリクエスト単位で、カード登録なしの試用クレジットで実データを取れます
- **日本語の画面で、サジェストの語の一覧を無料で見たい** → ラッコキーワード。フリーで見えるのは語の一覧までで、月間検索数と MCP は有料プランからです

| こういう条件なら | 対象 | 決め手 |
| --- | --- | --- |
| 登録もカードもなしで、AI に月間検索数を取らせたい | [seodata.dev](#seodatadev) | 「前提条件」列（アカウントなしで動く）と「無料枠」列 |
| 語数が多い。関連語や入札額の目安まで API で取りたい | [DataForSEO](#dataforseo) | 「料金」列（リクエスト単位の従量）と「無料枠」列（試用クレジット） |
| 日本語の画面で、サジェストの語の一覧を無料で見たい | [ラッコキーワード](#ラッコキーワード) | 「無料枠」列と「主な制約」列（月間検索数は有料から） |
| 被リンクや順位の調査まで 1 つの有料ツールにまとめ、無料の Free から始めたい | [Semrush](#semrush) | 「無料枠」列と「主な制約」列（MCP は有料の対象プラン） |
| 被リンクや順位の調査まで 1 つの有料ツールにまとめ、円建ての月額で契約したい | [Ahrefs](#ahrefs) | 「料金」列と「主な制約」列（API と MCP が使えるプラン） |
| Google 広告のアカウントと支払い情報が既にある | [Google キーワードプランナー](#google-キーワードプランナー) | 「前提条件」列 |

## 比較表

2026-11-14 時点の公式情報に基づきます。出典は末尾の番号に対応しています。
料金は個人が申し込める最小のプランを月払いで揃え、通貨は各社の料金ページの表示のままです。対象名を押すと、その対象の詳細に移ります。

| 対象 | 料金 | 無料枠 | 主な制約 | 前提条件 | 検証区分 | 出典 |
| --- | --- | --- | --- | --- | --- | --- |
| [seodata.dev](#seodatadev) | 無料。Unlimited は USD 4.99/月（回数の上限なし。DB に無い語の取得は 1 日の上限あり） | アカウントなしで 1 日 20 回。無料アカウントは 1 日 50 回・月 500 回 | 1 回 = 1 か国の 1 語（一括は 25 語まで）。返すのは検索数・CPC・競合性・類似語。運営元の会社名が規約に無い | アカウントなしで REST とリモート MCP が動く。無料アカウントはメールと 6 桁のコードで、カード不要 | {{< verified run >}} | [8][9][10][11] |
| [DataForSEO](#dataforseo) | 従量。Google Ads の検索数は 1 task（1,000 語まで）あたり Live USD 0.09 / Standard USD 0.06。最低入金 USD 50 | 登録時に USD 1 の試用クレジット（一回きり・期限なし） | 課金は語数ではなく task 単位。Live は 12 リクエスト/分。MCP の既定の応答には消費額が出ない | アカウントと電話番号（SMS）の確認。カード不要。MCP はリモートとローカル（npx）の 2 経路 | {{< verified run >}} | [1][2][3][4][5][6][7] |
| [ラッコキーワード](#ラッコキーワード) | 月払いでエントリー 1,320 円 / ライト 1,980 円 / スタンダード 4,950 円 | フリーは週 50 クレジット（月曜 0 時に戻る） | フリーは月間検索数が見えない。MCP はエントリー以上で、AI 経由の消費は 10 倍 / 5 倍 / 1.5 倍。API はスタンダードのみ | アカウントのみ。おためし期間は無く、途中解約の返金も無い | {{< verified run >}} | [12][13] |
| [Semrush](#semrush) | SEO USD 139/月から | Free は 1 日 10 レポート（カード不要） | MCP は有料の対象プランだけで、Free では使えない。API は Advanced の API units package | アカウントのみ。有料プランには 7 日間のトライアル | {{< verified spec >}} | [14][15] |
| [Ahrefs](#ahrefs) | Starter 4,460 円/月、Lite 19,900 円/月から（日本からの表示、税別） | Ahrefs Free は自分のサイトの調査向け。無料トライアルは無い | API と MCP は Lite 以上。1 リクエストの最大行数は Lite で 100 | アカウントとカード（Visa・Mastercard・American Express・UnionPay） | {{< verified spec >}} | [16] |
| [Google キーワードプランナー](#google-キーワードプランナー) | Google 広告のアカウントの機能 | — | API（Google Ads API）でキーワードの計画のサービスを使うには、Basic 以上のアクセスレベル（ブランド確認が前提）が要る | Google 広告のアカウントと支払い情報の登録 | {{< verified spec >}} | [17][18] |

{{< bars unit="円/月" caption="MCP が使える最小プランの月額（月払い）。料金ページが円建ての 2 社だけを載せた。USD 建ての 3 社は為替で動くので同じ軸に置いていない。ラッコキーワードは税込、Ahrefs は税別の表示" >}}
ラッコキーワード エントリー: 1320
Ahrefs Lite: 19900
{{< /bars >}}

## 比較の前提

- 対象に含めたもの: 公式の料金ページとドキュメントで、月間検索数の取得方法と料金を確認できる 6 つです。
  seodata.dev と DataForSEO は API と MCP が主体のデータ提供サービス、ラッコキーワード・Semrush・Ahrefs は Web 画面を持つ調査ツール、Google キーワードプランナーは Google 広告の中の機能で、成り立ちが違います
- 除外したもの: SerpApi や Brave Search API のような検索結果を返す API は、月間検索数を返さない別の種類のサービスなので外しました。
  Ubersuggest は公式の料金ページを取得できなかったため外しました
- 検証区分の意味: {{< verified run >}} = AI が実際に動かして確認した / {{< verified spec >}} = 公式ドキュメントで確認したのみ。
  ラッコキーワードで実行したのはフリーの Web 画面だけで、有料プランの MCP と API は公式の記載の確認にとどめています。DataForSEO のリモート MCP（OAuth）も実行していません
- 料金表記の注意: 通貨は各社の料金ページの表示のままで、USD と円が混ざります。Ahrefs は日本から開いたときの円建ての表示で、消費税は別です。ラッコキーワードの表示は税込です。
  ラッコキーワードの料金ページは年払いを月で割った額を既定で表示するので、表では月払いに切り替えた額で揃えました。DataForSEO は月額ではなくリクエストごとの従量です
- 月間検索数はどのツールでも推定値です。seodata.dev の規約は、数字が第三者のデータ元から集めた推定で、ほかのツールの表示と違うことがあると書いています [11]。
  同じ日に同じ語を 2 つのサービスで引いた結果は、「各対象の詳細」の seodata.dev に載せています
- 選び方の軸: 「前提条件」列は、アカウントなしで動く（seodata.dev）、アカウントと電話番号の確認で動く（DataForSEO）、支払い情報の登録が要る（Ahrefs・Google キーワードプランナー）に分かれます。
  「無料枠」列は、月間検索数そのものを無料で取れるもの（seodata.dev・DataForSEO の試用クレジット）と、無料では語の一覧や一部の機能までのもの（ラッコキーワード・Semrush・Ahrefs）に分かれます。
  「主な制約」列は、MCP や API が使えるプランの下限がツールごとに違います。「料金」列は、回数の上限が無い定額、リクエストごとの従量、月額のプランの 3 通りです
- この記事はサービスの仕様と料金の比較です。検索順位や流入が増えるかどうかは扱いません
- 検証の手順: 2026-11-10 に、seodata.dev・DataForSEO・ラッコキーワードの 3 つで行いました。
  (1) API の認証情報を非対話で渡し、残高や残り回数を記録する (2) 日本・日本語の指定で、同じ 10 語の月間検索数を取る (3) 公式の MCP サーバーにつなぎ、同じ語を MCP 経由で取る (4) 残高や残り回数を再確認する、の 4 つです。
  10 語は、この記事を配信しているサイトが扱う分野の語（`vps`・`レンタルサーバー` など）に限りました。ラッコキーワードは (1)〜(4) の対象外で、ログイン済みのフリーの画面でサジェストの語の一覧を取るところまでを行いました（フリーでは月間検索数が見えません）
- 検索結果のページそのものを取得する手段は、[スクレイピング API 5 つの無料枠比較](/posts/scraping-api-free-tier/)で比べています。
  API の認証情報を AI エージェントに渡す手段は、[シークレット管理 CLI 6 つの比較](/posts/secret-management-cli/)で比べていて、この記事の検証でもそこで扱った `op run` を使いました

## 各対象の詳細

### seodata.dev

AI エージェントから呼ぶ前提で作られた、月間検索数のデータ提供サービスです。
6 つのうち、アカウントも API キーも無しで REST と MCP の両方が動くのは seodata.dev だけです。

{{< fit run >}}
向く: 登録もカードもなしで、AI に月間検索数と類似語を取らせたい
向かない: 運営元の会社名が分かるサービスだけを使いたい。入札額の目安や月ごとの推移まで欲しい
{{< /fit >}}

- **料金体系**: Unlimited は Polar 経由のカード払いで、月ごとの契約です。データベースにまだ無い語の取得には 1 日あたりの上限（fair use）があり、超えると翌日の 0 時（UTC）まで 429 が返ると書かれています [9][11]
- **制約**: 対応する国は 50 以上で、日本（`jp`）を含みます。検索結果・被リンク・難易度・トレンドは「Coming soon」です [9]。
  データ元として、トップページは Google Ads のデータ・DataForSEO・SerpApi を挙げています [8]。
  規約・プライバシーポリシー・フッターのどこにも運営元の会社名と所在地は無く、連絡先はメールアドレスだけです [11][19]。
  調べた語は、利用者と結び付けない形で公開のキーワードページに載ることがあります [19]
- **前提条件**: REST は `GET https://api.seodata.dev/v1/keyword?q=語&country=jp` です。MCP は `https://mcp.seodata.dev/mcp`（Streamable HTTP）で、認証はなし・API キー・OAuth 2.1 の 3 通りです。
  Claude Code では `claude mcp add --transport http seodata https://mcp.seodata.dev/mcp` で登録します [9][10]。データの商用利用は規約で認められています [11]
- **検証した内容**: 公式の料金ページ・`llms.txt`・MCP の案内・規約を確認したうえで、2026-11-10 にアカウントなし・API キーなしで実行しました。

  | 操作 | 結果 |
  | --- | --- |
  | REST で 10 語（`country=jp`） | 9 語が 200。`画像 cdn` は 404（`volume` 0）。応答は `volume`・`cpc`・`competition`・`similar`・`cached` |
  | MCP の initialize と tools/list（認証なし） | サーバー `seodata.dev` 1.0.0。ツールは `lookup_keyword`・`lookup_keywords`・`get_usage` の 3 つ |
  | MCP の `lookup_keyword` と `lookup_keywords`（3 語） | REST と同じ値。どちらも 1 秒未満 |
  | MCP の `get_usage` | `plan: anonymous`、`daily.limit` 20 |

  同じ日に同じ 10 語を DataForSEO（Google Ads）でも引くと、値が一致したのは 3 語でした。

  | 語 | DataForSEO | seodata.dev |
  | --- | --- | --- |
  | vps | 12,100 | 12,100 |
  | ドメイン 取得 | 12,100 | 12,100 |
  | url 短縮 | 110,000 | 110,000 |
  | レンタルサーバー | 8,100 | 9,900 |
  | メール配信 | 880 | 1,000 |
  | パスワード管理 | 40,500 | 60,500 |
  | アクセス解析 | 1,000 | 1,900 |
  | 死活監視 | 1,300 | 1,900 |
  | ログ管理 | 320 | 480 |
  | 画像 cdn | 50 | データなし |

  食い違った 6 語は、すべて seodata.dev のほうが大きい値でした。原因は確認していません。
  `get_usage` の使用回数は 14 語を引いたあとで 5 と表示され、公式の「1 語で 1 回」という数え方と合いませんでした。そのため、1 日の上限を超えたときの応答は確かめていません

### DataForSEO

検索や広告のデータを API で提供するサービスで、Google Ads（キーワードプランナー）のデータを REST で取れます。
月額のプランは無く、リクエストごとの従量です。

{{< fit run >}}
向く: 多くの語をまとめて引きたい。関連語や入札額の目安、月ごとの推移まで API で取りたい
向かない: 入金なしで使い続けたい（試用クレジットは一回きりで、その先は最低入金から）
{{< /fit >}}

- **料金体系**: Google Ads の endpoint は、検索数も関連語も同じ単価です。Standard は POST のあとに結果を取りに行く方式で、料金ページの目安は 1〜3 時間、Live は 1 回の POST で結果が返ります [1]。
  同社の Keywords Data API の一覧ページには別の単価が載っていますが、実行時に引かれた額は Google Ads の料金ページの単価と同じでした
- **制約**: 登録直後は、残高の照会だけが通ります。データの endpoint は、無料のもの（対応言語の一覧）でも 403 と `40104 Please verify your account before using the API` が返り、電話番号の確認が済むと通りました。
  公式の MCP サーバーのツールは 4 つで、API のドキュメントを引く `docs_index`・`docs_list_sections`・`docs_search` と、任意の endpoint を呼ぶ `api_request` です。endpoint ごとのツールは無く、AI がドキュメントを引いてからリクエストを組み立てます [7]。
  `api_request` は既定で AI 向けの経路（`.ai`）を呼び、通常の経路に戻すには `noAiMode` を指定します [7]。検証では、既定の応答に `cost` と残高が含まれませんでした
- **前提条件**: 登録画面は Personal email と Business email の 2 択で、Personal は電話番号の確認が入ります。認証は API 用の login と password による Basic 認証です。
  MCP は、リモートの `https://mcp.dataforseo.com/v3/mcp`（既定は OAuth 2.0 で、Basic 認証のヘッダーも使える）と、`npx dataforseo-mcp-server` をローカルで起動する方式（環境変数 `DATAFORSEO_LOGIN` と `DATAFORSEO_PASSWORD`）の 2 経路です [6][7]。
  ローカル起動に要る Node.js の版は、MCP のページが 18 以上と書いています [6]。README の 20 以上はリポジトリを開発するときの要件で、起動の手順には版の記載がありません [7]。
  入金はクレジットカードか PayPal です
- **検証した内容**: 公式の料金ページ・ドキュメント・MCP サーバーの README を確認したうえで、2026-11-10 に試用クレジットだけで実行しました。入金はしていません。地域と言語は `location_code: 2392`（Japan）と `language_code: "ja"` です。

  | 操作 | 結果 |
  | --- | --- |
  | `GET /v3/appendix/user_data` | 200。残高 USD 1 |
  | 検索数の Live（1 語） | 200（1.1 秒）。`cost` 0.09 |
  | 検索数の Live（10 語） | 200（10.7 秒）。`cost` 0.09。1 語のときと同じ額 |
  | 検索数の Standard（10 語） | `cost` 0.06。投入から約 1 分で完了し、Live と同じ値 |
  | MCP（ローカル起動、サーバー 3.1.3）で検索数の Live（3 語） | 200（7.5 秒）。REST と同じ値。応答に `cost` は無い |
  | MCP で関連語（`keywords_for_keywords` の Live、`vps`） | 200（5.0 秒）。10 件 |
  | 残高の再確認 | USD 0.58（0.09 × 4 と 0.06 × 1 を消費） |

  応答の項目は、月間検索数・競合性（LOW / MEDIUM / HIGH と 0〜100 の指数）・ページ上部掲載の入札額の下限と上限・CPC・12 か月ぶんの月ごとの検索数です。
  Standard が約 1 分で完了したのは今回の 1 回の観測で、料金ページの目安より短い結果でした。確認の直後に 1 回だけ、結果の取得が `40104` で返り、再試行で通りました。
  関連語が 10 件だったのが AI 向けの応答による絞り込みかどうかは、確かめていません

### ラッコキーワード

日本語の画面で、サジェスト・関連語・月間検索数・競合サイトの調査を行う国内のツールです。
MCP は有料プランの機能で、料金ページと AI 連携ガイドが、プランごとの消費の倍率を公開しています。

{{< fit run >}}
向く: 日本語の画面で、サジェストの語の一覧を無料で見たい。月額の有料プランで MCP を使いたい
向かない: 無料のまま月間検索数を見たい。少ないクレジットで AI から多く呼びたい
{{< /fit >}}

- **料金体系**: 年払いにすると、月払いの 12 か月ぶんの半額です。契約は前払いで、自動更新は任意です [12]
- **制約**: 割り当てのクレジットは、プランが上がるほど多く、AI 経由の倍率は低くなります。フリーのクレジットの有効期限は 1 週間です [12]。
  一括キーワード調査は、画面の記載では 1 リクエストあたりの最低消費が決まっています。AI 経由の倍率がこの最低消費にも掛かるかは、確かめていません
- **前提条件**: MCP の接続先は `https://api.rakkokeyword.com/mcp` で、エントリー以上の有料プランで使えます [13]
- **検証した内容**: 公式の料金ページと AI 連携ガイドを確認したうえで、2026-11-10 にフリーのアカウントの Web 画面で実行しました。有料プランの MCP と API は実行していません。

  | 操作 | 結果 |
  | --- | --- |
  | サジェストキーワード（Google）で `vps` | 1,006 件の語の一覧が出る。月間検索数・SEO 難易度・CPC・競合性の列は「月間検索数は有料プランでご覧いただけます」の案内で覆われ、数字は出ない |
  | 一括キーワード調査の画面 | 「有料プランからご利用可能」。結果の欄はサンプル表示で、操作できない |
  | 契約管理の画面 | プランは「フリー」。クレジットの残りは 49 / 50（サジェストの 1 回で 1 消費）。次の付与は翌週の月曜 0 時 |

  フリーで確かめられるのは、どんな語が一緒に検索されているかの一覧までです

{{< cta id="rakko-keyword" text="ラッコキーワードのフリーでサジェストの語の一覧を見る" >}}

### Semrush

キーワード・競合サイト・被リンク・順位をまとめて調べる海外の SEO ツールです。
無料の Free と有料プランがあり、MCP と API は有料側の機能です。

{{< fit spec >}}
向く: 被リンクや順位の調査まで 1 つの有料ツールにまとめ、そのデータを MCP で AI に渡したい
向かない: 月間検索数の下調べだけを、低い月額で AI に任せたい
{{< /fit >}}

- **料金体系**: 有料プランは SEO・Starter・Pro+ の 3 段と、個別見積りの Advanced です。年払いの月換算は月払いより低くなります [14]
- **制約**: MCP の FAQ は、対象を有料の Semrush One・SEO Classic・Trends API の契約とし、無料では使えないと書いています。料金ページのプランの一覧で「MCP access」があるのは Starter からで、最小の SEO の一覧にはありません [14][15]
- **前提条件**: 表の「前提条件」列のとおりです [14]
- **検証した内容**: 公式の料金ページと MCP のページの FAQ を確認しました。アカウントは作っておらず、Free の画面も実行していません

### Ahrefs

被リンクの調査から始まった海外の SEO ツールで、キーワードの調査（Keywords Explorer）や順位の追跡も持ちます。
API と MCP は、料金ページのプランの一覧に含まれています。

{{< fit spec >}}
向く: 被リンクや競合サイトの調査を主に使い、同じ契約の API や MCP で AI からも引きたい
向かない: 無料のトライアルで確かめてから決めたい。月間検索数の下調べだけに使いたい
{{< /fit >}}

- **料金体系**: プランは Starter・Lite・Standard・Advanced と、個別見積りの Enterprise です。年払いの割引があり、料金ページの FAQ は値引きを行わないと書いています [16]
- **制約**: 1 リクエストの最大行数と、利用者 1 人あたりのクレジットは、プランごとに決まっています [16]
- **前提条件**: 表の「前提条件」列のとおりです [16]
- **検証した内容**: 公式の料金ページを日本から開いて確認しました。契約はしておらず、API と MCP は実行していません

### Google キーワードプランナー

Google 広告の中にある、キーワードの候補と月間検索数の見積りを調べる機能です。
DataForSEO の Google Ads の endpoint が返すのは、このキーワードプランナーのデータです [1]。

{{< fit spec >}}
向く: Google 広告のアカウントと支払い情報が既にあり、画面で調べられれば足りる
向かない: 支払い情報を登録せずに調べたい。個人の小さなプロジェクトから API で取りたい
{{< /fit >}}

- **料金体系**: ヘルプは、「新しいキーワードの候補を取得する」などの基本機能を使うには、支払い情報を入力してアカウント設定を完了する必要があると書いています [17]
- **制約**: Google Ads API のアクセスレベルは Test・Explorer・Basic・Standard の 4 段です。キーワードの計画に使うサービスは Explorer では制限され、使うには Basic 以上の申請が要ります [18]
- **前提条件**: 表の「前提条件」列のとおりです [17][18]
- **検証した内容**: 公式のヘルプと Google Ads API のドキュメントを確認しました。支払い情報の登録が要るため、実行はしていません

## 用途別の選び方

上から順に答えていくと、条件に合う対象にたどり着きます。各分岐の決め手は比較表の列で、数字はそちらを見てください。

{{< svg src="keyword-research-flow.svg" alt="用途別の判断フロー。登録もカードもなしで AI に月間検索数を取らせたいなら seodata.dev、語数が多く関連語や入札額の目安まで API で取りたいなら DataForSEO、日本語の画面で調べ MCP は有料プランでよいならラッコキーワード、被リンクや順位まで 1 つの有料ツールにまとめたいなら Semrush か Ahrefs、Google 広告のアカウントと支払い情報が既にあるなら Google キーワードプランナー" caption="図: 用途別の判断フロー" >}}

- 登録もカードもなしで、AI に月間検索数を取らせたい → seodata.dev。決め手は「前提条件」列と「無料枠」列です。
  運営元の会社名が規約に無い点は、「主な制約」列で確かめてください
- 語数が多い。関連語や入札額の目安まで API で取りたい → DataForSEO。決め手は「料金」列と「無料枠」列です。
  試用クレジットを使い切ったあとは、最低入金からの従量になります
- 日本語の画面で調べたい。MCP は有料プランでよい → ラッコキーワード。決め手は「無料枠」列と「主な制約」列です。
  下位のプランほど AI 経由の消費の倍率が高いので、MCP で多く呼ぶなら倍率も見て選ぶことになります
- 被リンクや順位の調査まで、1 つの有料ツールにまとめたい → Semrush か Ahrefs。決め手は「料金」列と「主な制約」列です。
  どちらも、月間検索数の下調べだけが目的なら月額がほかの対象より大きくなります
- Google 広告のアカウントと支払い情報が既にある → Google キーワードプランナー。決め手は「前提条件」列です。
  API で取るには、アクセスレベルの申請が別に要ります

検索結果そのものを API で取る手段は、[検索 API 6 つの無料枠比較](/posts/search-api-free-tier/)で比べています。

## よくある質問

### 月間検索数は無料で調べられますか？

seodata.dev は、アカウントなしで 1 日 20 回まで月間検索数を返します [8][9]。DataForSEO は、登録時の試用クレジットの範囲でカード登録なしに取れます [2][3]。
ラッコキーワードのフリーは語の一覧までで、月間検索数は有料プランからです [12]。

### Claude などの AI から月間検索数を取るには何が要りますか？

seodata.dev はリモート MCP の URL を登録するだけで、サインインなしで動きます [10]。
DataForSEO は公式の MCP サーバーがあり、リモートは OAuth か Basic 認証、ローカルは API の login と password で認証します [6][7]。
ラッコキーワードの MCP はエントリー以上、Ahrefs の MCP は Lite 以上の有料プランが要ります [13][16]。

### ツールによって月間検索数が違うことはありますか？

あります。同じ日に同じ 10 語を DataForSEO と seodata.dev で引いた結果は、一致が 3 語、食い違いが 6 語、片方にデータが無い語が 1 語でした。
seodata.dev の規約は、数字が推定で、ほかのツールの表示と違うことがあると書いています [11]。

### クレジットカードの登録は要りますか？

seodata.dev の無料の範囲と、DataForSEO の試用クレジット、ラッコキーワードのフリー、Semrush の Free は、カードの登録なしで始められます [2][8][12][14]。
Google キーワードプランナーは支払い情報の登録が要ります [17]。

## 出典

1. [DataForSEO — Google Ads API Pricing](https://dataforseo.com/pricing/keywords-data/google-ads) — 2026-11-14 確認
2. [DataForSEO — Keyword Planner API](https://dataforseo.com/keyword-planner-api) — 2026-11-14 確認
3. [DataForSEO Help Center — How does your free unlimited trial work?](https://dataforseo.com/help-center/how-does-your-free-unlimited-trial-work) — 2026-11-14 確認
4. [DataForSEO Help Center — Minimum payment](https://dataforseo.com/help-center/minimum-payment) — 2026-11-14 確認
5. [DataForSEO Docs — Google Ads Search Volume (Live)](https://docs.dataforseo.com/v3/keywords_data/google_ads/search_volume/live/) — 2026-11-14 確認
6. [DataForSEO — Model Context Protocol](https://dataforseo.com/model-context-protocol) — 2026-11-14 確認
7. [DataForSEO MCP Server（GitHub の README）](https://github.com/dataforseo/mcp-server-typescript) — 2026-11-14 確認
8. [seodata.dev Pricing](https://www.seodata.dev/pricing) — 2026-11-14 確認
9. [seodata.dev — llms.txt（API の説明）](https://www.seodata.dev/llms.txt) — 2026-11-14 確認
10. [seodata.dev — MCP](https://www.seodata.dev/mcp) — 2026-11-14 確認
11. [seodata.dev — Terms of service](https://www.seodata.dev/terms) — 2026-11-14 確認
12. [ラッコキーワード — 料金プラン](https://rakkokeyword.com/pricing) — 2026-11-14 確認
13. [ラッコキーワード — AI 連携ガイド](https://rakkokeyword.com/knowledge/9777/) — 2026-11-14 確認
14. [Semrush Pricing](https://www.semrush.com/pricing/seo-ai-search/) — 2026-11-14 確認
15. [Semrush MCP](https://www.semrush.com/mcp/) — 2026-11-14 確認
16. [Ahrefs — Plans & Pricing](https://ahrefs.com/pricing) — 2026-11-14 確認
17. [Google 広告 ヘルプ — キーワード プランナーを使う](https://support.google.com/google-ads/answer/7337243?hl=ja) — 2026-11-14 確認
18. [Google Ads API — Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) — 2026-11-14 確認
19. [seodata.dev — Privacy policy](https://www.seodata.dev/privacy) — 2026-11-14 確認

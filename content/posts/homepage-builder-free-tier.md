+++
title = 'Wix・STUDIO・Jimdo の無料プラン比較: AI にホームページの作成と更新を任せられるか'
date = '2026-12-15T20:04:00+09:00'
lastmod = '2026-12-15'
draft = false
summary = 'コードを書かずにホームページを作れる Wix・STUDIO・Jimdo を、無料のままどこまで公開できるか、AI が API や MCP から作成・更新まで触れるか、何をすると有料になるかで比較。Wix は無料プランで発行した API キーで、サイトの作成・公開・ブログ記事の追加までを実行で確かめた。'
categories = ['hosting']
tags = ['website-builder', 'wix', 'studio', 'jimdo']
# OGP 用の画像。本文と一覧には出さない（hidden）。生成は desk の images/
[cover]
  image = '/images/og/homepage-builder-free-tier.jpg'
  alt = 'ホームページ作成サービスの無料プラン比較'
  hidden = true
  hiddenInList = true
+++

## 結論

コードを書かずにホームページを作れる 3 つのサービスを、「無料のままどこまで公開できるか」「AI が API や MCP から作成・更新まで触れるか」「何をすると有料になるか」の 3 点で比べました。
対象は、無料プランのまま公開までできるサービスに絞っています。

- **AI にサイトの作成と記事の更新を任せたい** → Wix。無料プランでも API キーを発行でき、サイトの作成・公開・記事の追加までが API で通りました
- **無料のまま、ページ数の多いサイトを自分で作りたい** → STUDIO。無料プランのページ数と CMS の上限が、料金ページに明記されています
- **数ページのサイトを、税込の円建てで料金を見通して始めたい** → Jimdo。有料プランの料金が税込の円で示され、契約期間を選べます

| こういう条件なら | 対象 | 決め手 |
| --- | --- | --- |
| AI にサイトの作成と記事の更新を任せたい | [Wix](#wix) | 「前提条件」列（API キーは無料プランで発行できる）と「主な制約」列（最初の公開は人の操作） |
| 無料のまま、ページ数の多いサイトを自分で作りたい | [STUDIO](#studio) | 「無料枠」列（ページ数と CMS の上限） |
| 数ページのサイトを、税込の円建てで料金を見通して始めたい | [Jimdo](#jimdo) | 「料金」列（税込の円）と「前提条件」列（契約期間） |

コードを自分で書いて置く場合は、[静的サイトホスティング 5 つの無料枠比較](/posts/static-site-hosting-free-tier/)が対象になります。

## 比較表

2026-12-15 時点の公式情報に基づきます。出典は末尾の番号に対応しています。
料金は個人が申し込める最小の有料プランで揃え、通貨と税の扱いは各社の料金ページの表記のままです。対象名を押すと、その対象の詳細に移ります。

| 対象 | 料金 | 無料枠 | 主な制約 | 前提条件 | 検証区分 | 出典 |
| --- | --- | --- | --- | --- | --- | --- |
| [Wix](#wix) | Free USD 0。有料は Light USD 17/月から（年払いの月額・税別の参考価格。地域で変わる） | Free プランあり。**ストレージ 500MB・帯域 1GB** まで。`wixsite.com` のアドレスで公開 | 独自ドメインと Wix の表示の非表示は有料から。API で入れたアプリのページは、エディタで 1 回公開するまで出ない | アカウントのみ（カード不要と明記）。API キーは Free でも発行でき、REST と公式 MCP の認証に使える | {{< verified run >}} | [1][2][3][4][14] |
| [STUDIO](#studio) | Free ¥0。有料は Mini ¥590/月（年払い）・¥1,290/月（月払い）から。税の別の記載なし | Free プランあり。**50 ページ**・CMS の公開アイテム 100・ストレージ 5GB・フォームの回答 100 件 | 独自ドメインと Studio バナーの非表示は Mini から。外からサイトを操作する API・MCP の記載なし | アカウント。API 連携（外部のデータを取り込んで表示する機能。取得だけ）は Business から | {{< verified spec >}} | [15][24] |
| [Jimdo](#jimdo) | Free ¥0。有料は Start ¥1,290/月から（12 か月契約の月額換算・税込） | Free プランあり。**5 ページ**・サーバー容量 5GB・フォーム 1 つ。`jimdosite.com` のサブドメインで公開 | Free は広告が出る。ドメインの接続とアクセス解析は Start から。料金ページに API・MCP の記載なし | アカウント。有料は契約期間（1 か月・1 年・2 年）の分を一括で払う。支払いはクレジットカード | {{< verified spec >}} | [16] |

{{< bars unit="GB" caption="無料プランのストレージ（サーバー容量）の上限。Wix は 500MB を 0.5GB として載せた" >}}
Wix Free: 0.5
STUDIO Free: 5
Jimdo Free: 5
{{< /bars >}}

{{< bars unit="ページ" caption="無料プランで作れるページ数の上限。Wix は上限の記載が公式ページに見当たらないため載せていない" >}}
STUDIO Free: 50
Jimdo Free: 5
{{< /bars >}}

## 比較の前提

- 対象に含めたもの: 公式の料金ページで無料プランを確認でき、無料のまま公開までできる 3 つのサービスです。
  Jimdo は、「AI ビルダー」と、自分で一から作る「クリエイター」の 2 製品があり、この記事は AI ビルダーの料金表で比べています [16]
- 除外したもの: ペライチは、フリープランで公開できるページが無く、無料で公開できるのはお試しの期間だけのため外しました [17][18]。
  グーペは、無料で使えるのがおためしの期間だけで、その間に正式な契約をしないと契約が終わるため外しました [19][20]。
  Git のリポジトリからコードを配信する静的サイトホスティングは、[別の記事](/posts/static-site-hosting-free-tier/)で比べています。
  商品の販売を主な目的にしたネットショップ作成サービスは、別の分野として扱います
- 検証区分の意味: {{< verified run >}} = AI が実際に動かして確認した / {{< verified spec >}} = 公式ドキュメントで確認したのみ
- MCP（Model Context Protocol）は、AI のアプリが外部のサービスを道具として呼び出すための共通の取り決めです
- 料金表記の注意: 通貨と税の扱いが 3 社で揃いません。
  Wix は USD の参考価格で、年払いの月額・税別です。料金ページに、通貨と価格は地域で変わり、最終の価格は購入ページで示すと注記があります [1]。
  STUDIO は円で、税込か税抜かの記載が料金ページにありません [15]。Jimdo は円の税込で、12 か月契約のときの月額換算です [16]。
  このため、有料プランの料金は棒グラフに並べていません
- 選び方の軸: 「主な制約」列と「前提条件」列は、AI が外からサイトに触れるかどうかで分かれます。
  Wix は API キーと公式の MCP を持ち、STUDIO と Jimdo は、確認した公式ページに外からサイトを作成・更新する手段の記載がありません。
  「無料枠」列は、無料のまま公開できる規模の違いです。ページ数・ストレージ・フォームの上限と、公開されるアドレスの形で分かれます。
  「料金」列は、独自ドメインをつなぐために有料へ上がるときの入口を見る列です
- 検証の手順: Wix は 2026-12-13 から 12-15 に実行し、STUDIO と Jimdo は公式ページの確認にとどめています。
  Wix の手順は (1) 無料プランのアカウントで API キーを発行する（人の操作）(2) API でサイトを作る (3) 公開する (4) ブログのアプリを入れて記事を追加する (5) 公開サイトに出るかを確かめる (6) ごみ箱へ移す、の 6 つです。
  呼び出しは REST の API だけで、公式の MCP は実行していません。キーにはすべての権限を付けたため、権限を絞ったキーでどこまで通るかは確かめていません

## 各対象の詳細

### Wix

Wix は、テンプレートとドラッグ操作のエディタでサイトを作るサービスです。
3 つの中で、無料プランのまま API キーを発行でき、AI からの作成・公開・記事の追加を実行で確かめられた対象です。

{{< fit run >}}
向く: サイトの作成・公開と記事の追加を、AI に API から任せたい
向かない: ページのデザインや配置まで AI に任せたい。無料のまま Wix の表示を消したい
{{< /fit >}}

- **料金体系**: Light の上に Core・Business・Business Elite があります。有料プランは、最初の申し込みから 14 日以内なら全額の返金を受けられます [1]。
  料金ページを、スクリプトを実行しない方法で取得すると、Light は USD 17.77 と出ました。この記事は、日本からブラウザで開いたときの表示を採っています
- **制約**: 無料プランの帯域は、ヘルプの記事によって記載が食い違います。ストレージと帯域を説明する記事は 1GB、サイトのホスティングを説明する記事は 500MB です [2][3]。
  無料プランのページ数の上限は、確認した公式ページに記載が見当たりませんでした。
  ページに要素を置いてレイアウトを組むための REST API は、開発者向けドキュメントの目次に見当たりません [25]。
  API でサイトを消す操作はごみ箱への移動で、完全な削除ではないと書かれています [13]
- **前提条件**: API キーを発行できるのは、アカウントの所有者と共同所有者です。キーは取り消すまで有効で、使える操作の範囲と、対象にできるサイトの範囲を持ちます [4]。
  発行は、アカウント設定の API Keys Manager で行います [23]。
  呼び出しでは `Authorization` ヘッダーにキーを入れ、アカウント単位の操作には `wix-account-id`、サイト単位の操作には `wix-site-id` を付けます [5]。
  公式の MCP は、Wix アカウントへのログインのほかに、API キーとアカウント ID でも認証できます [14]
- **検証した内容**: 公式の料金ページと docs を確認したうえで、2026-12-13 から 12-15 に、作成したばかりの無料プランのアカウント（カード未登録）で実行しました。
  - API キーは、無料プランのアカウントの API Keys Manager で発行できました（人の操作）。キーに有効期限の項目はありませんでした
  - サイトの作成（`POST /funnel/projects/v1/create`）は、テンプレートを指定しないと 200 が返るものの、エディタを持たないサイトになりました [6]。
    このサイトの公開は 428（`SITE_IS_NOT_DEFINED_AS_PUBLISHABLE`）で止まります。docs は、テンプレートの既定を白紙のテンプレートと書いています [6]
  - Wix 公式の GitHub にある白紙のエディタ用テンプレートの ID を `templateId` に指定すると、公開できるサイトになりました [7]。
    同じ呼び出しの `apps`（作成と同時に入れるアプリ）にブログを指定しても、作成後のサイトにブログは入っていませんでした
  - サイトの一覧（`POST /site-list/v2/sites/query`）は、名前空間を絞り込みに指定しないと、API で作ったサイトを返しませんでした [22]
  - 公開（`POST /site-publisher/v1/site/publish`）は 200 で、15 秒から 30 秒ほどで公開のアドレスが 200 を返しました [8]。
    公開されたページの上端には、Wix で作られたことを示す帯が出ます
  - ブログのアプリの導入（`POST /apps-installer-service/v1/app-instance/install`）は 200 でした [9]
  - 記事の下書きの作成（`POST /blog/v3/draft-posts`）は、持ち主を指定しないと 400（`Missing post owner information`）でした [10]。
    持ち主にできるのはサイトのメンバーで、作ったばかりのサイトのメンバーは 0 人です。メンバーを 1 人作り（`POST /members/v1/members`）、その ID を指定すると 200 になりました [11][21]
  - 下書きの公開（`POST /blog/v3/draft-posts/{id}/publish`）は 200 でした [26]。
    ただ、公開サイトの記事のページとブログの一覧は 404 のままで、サイトを公開し直しても変わりませんでした。ブログを入れてから初めて公開する順にしても、同じ結果です
  - 人がエディタを開いて公開のボタンを押すと、ブログの一覧と記事のページが公開サイトに置かれ、API で入れてあった記事が表示されました。
    エディタを開いた時点でブログは導入済みになっていて、ページを足す操作は要りませんでした。ヘルプは、ブログを追加すると一覧と記事の 2 ページが自動で加わると書いています [12]
  - その後に API で追加した 2 本目の記事は、エディタに触らないまま、公開から 17 秒後に記事のページが 200 になり、一覧にも出ました
  - ごみ箱への移動（`POST /site-actions/v1/bulk/sites/delete`）は 200 で、公開中だったサイトのアドレスは約 15 秒後に 404 になりました [13]
  - 公式の MCP での操作、権限を絞ったキー、CMS のコレクションへの書き込み、記事の更新と削除は試していません

### STUDIO

STUDIO は、コードを書かずに、画面上でデザインを組んでサイトを作るサービスです。
無料プランのページ数・CMS・フォームの上限が、料金ページの表に数値で示されています。

{{< fit spec >}}
向く: 無料のまま、ページ数の多いサイトを自分の手で作りたい。CMS で記事を管理したい
向かない: AI に外からサイトの作成や更新を任せたい。無料のまま独自ドメインで公開したい
{{< /fit >}}

- **料金体系**: 料金はサイト（プロジェクト）ごとにかかります。Mini の上は、Personal が年払いで ¥1,190/月・月払いで ¥1,720/月、Business が ¥3,980/月・¥5,460/月、Business Plus が ¥9,980/月・¥12,900/月で、Enterprise は問い合わせです [15]。
  Mini のページ数は 2 ページと 404 ページで、無料プランより少なくなります。契約後の返金はありません [15]
- **制約**: 上限の少ないプランへ下げたとき、契約期間の終わりに上限を超えていると、CMS のアイテムの一部やサイト全体が非公開になります [15]。
  「API 連携（Data Connect API）」は、外部のサービスが公開している API からデータを取得して、ページに表示する機能です。外部のデータの作成・更新・削除はできません [24]。
  この機能の対象プランは、ヘルプでは Business 以上です [24]。料金ページの機能比較表は、Personal の列に「1件・一覧エンドポイントのみ」と表示していて、公式のページの間で食い違います [15]。
  料金ページとこのヘルプの記事に、外から STUDIO のサイトを作成・更新するための API や MCP の記載は見当たりませんでした [15][24]
- **前提条件**: 支払いに使えるのは、クレジットカードとデビットカードです。年払いから月払いへは、いったん無料プランに下げないと変更できません [15]
- **検証した内容**: 公式の料金ページとヘルプを 2026-12-15 に確認しました。アカウントを作っていないため、実行はしていません

### Jimdo

Jimdo（ジンドゥー）は、「AI ビルダー」と「クリエイター」の 2 つの作成ツールを持つサイト作成サービスです。
有料プランの料金が税込の円で示され、契約期間と払い方が料金ページに書かれています。

{{< fit spec >}}
向く: 数ページの小さなサイトを作りたい。有料にするときの料金を、税込の円で見通したい
向かない: AI に外からサイトの作成や更新を任せたい。無料のまま広告を出さずに公開したい
{{< /fit >}}

- **料金体系**: Start の上に Grow（¥2,070/月）があります。表示は 12 か月契約のときの月額換算で、契約期間によって価格が変わる場合があると注記されています [16]。
  個人で使う場合は、住んでいる国の法律で認められていれば、14 日以内のキャンセルができます。法人と事業者は対象外です [16]
- **制約**: 無料プランに含まれないのは、広告の非表示・ドメインの接続・メールアドレスの接続・アクセス解析・上級者向けの SEO です。
  ページ数は Start で 10、Grow で 50 に増えます [16]。
  料金ページに、API や MCP についての記載はありません [16]
- **前提条件**: 使えるカードは VISA・MasterCard・American Express です [16]。
  料金ページは、日本から開くと円で表示されます。海外の接続元から取得したときは、USD で表示されました（2026-12-06）
- **検証した内容**: 公式の料金ページを 2026-12-15 に確認しました。アカウントを作っていないため、実行はしていません

## 用途別の選び方

AI にどこまで任せるか、無料のままどの規模で公開するかの順に絞ると、次のように分かれます。

{{< svg src="homepage-builder-free-tier-flow.svg" alt="用途別の判断フロー。AI にサイトの作成と記事の更新を任せたいなら Wix、無料のままページ数の多いサイトを自分で作りたいなら STUDIO、数ページのサイトを税込の円建てで料金を見通して始めたいなら Jimdo。コードを自分で書いて置くなら静的サイトホスティングの比較へ" >}}

- AI にサイトの作成と記事の更新を任せたい → Wix。決め手は「前提条件」列と「主な制約」列です。
  ブログのようなアプリのページを公開サイトに出すには、最初に 1 回、人がエディタを開いて公開します。その後の記事の追加は、API だけで公開サイトに出ました
- 無料のまま、ページ数の多いサイトを自分で作りたい → STUDIO。決め手は「無料枠」列です。
  独自ドメインをつなぐ段階で、有料プランが要ります
- 数ページのサイトを、税込の円建てで料金を見通して始めたい → Jimdo。決め手は「料金」列と「前提条件」列です。
  無料プランのままでは、広告が出ます

サイトにつなぐ独自ドメインの取得先は、[ドメインレジストラの比較](/posts/domain-registrar/)で比べています。
公開したサイトが落ちていないかを見張る手段は、[死活監視の無料枠比較](/posts/uptime-monitoring-free-tier/)が対象になります。

## よくある質問

### Wix の無料プランには、どんな制限がありますか？

ストレージは 500MB まで、帯域は 1GB までです [2]。
独自ドメインの接続と、Wix の表示の非表示は、有料プランの機能です [1]。

### Wix のサイトは、AI から API で更新できますか？

無料プランのアカウントでも API キーを発行でき、サイトの作成・公開・ブログ記事の追加は API で通りました [4][6][8][10]。
ただし、ブログのページを公開サイトに出すには、最初に 1 回、人がエディタを開いて公開する必要がありました。

### STUDIO と Jimdo の無料プランは、何ページまで作れますか？

STUDIO の Free は 50 ページ、Jimdo の Free は 5 ページです [15][16]。
どちらも、独自ドメインをつなぐには有料プランが要ります [15][16]。

### ペライチやグーペは、無料のまま公開できますか？

ペライチのフリープランは、公開できるページの上限が 0 です [18]。
グーペは 15 日間の無料おためしの後、正式な契約をしないと自動で契約が終わります [20]。

## 出典

1. [Wix — Pricing Information](https://www.wix.com/plans) — 2026-12-15 確認
2. [Wix Help Center — About Storage and Bandwidth](https://support.wix.com/en/article/about-storage-and-bandwidth) — 2026-12-15 確認
3. [Wix Help Center — Wix Site Hosting](https://support.wix.com/en/article/wix-site-hosting) — 2026-12-15 確認
4. [Wix Docs — Authentication methods](https://dev.wix.com/docs/overview/auth-permissions/authentication-methods.md) — 2026-12-15 確認
5. [Wix Docs — Make REST API Calls with an API Key](https://dev.wix.com/docs/go-headless/authentication/admin/make-rest-api-calls-with-an-api-key.md) — 2026-12-15 確認
6. [Wix Docs — Create Project](https://dev.wix.com/docs/api-reference/account-level/sites/projects/create-project.md) — 2026-12-15 確認
7. [wix/skills — Create Site from Template](https://github.com/wix/skills/blob/main/skills/wix-manage/references/sites/create-site-from-template.md) — 2026-12-15 確認
8. [Wix Docs — Publish Site](https://dev.wix.com/docs/api-reference/account-level/sites/site-actions/publish-site.md) — 2026-12-15 確認
9. [Wix Docs — Install App](https://dev.wix.com/docs/api-reference/business-management/app-installation/app-installation/install-app.md) — 2026-12-15 確認
10. [Wix Docs — Create Draft Post](https://dev.wix.com/docs/api-reference/business-solutions/blog/draft-posts/create-draft-post.md) — 2026-12-15 確認
11. [wix/skills — How to Create Blog Posts](https://github.com/wix/skills/blob/main/skills/wix-manage/references/blog/how-to-create-blog-posts.md) — 2026-12-15 確認
12. [Wix Help Center — Wix Blog: Adding and Setting Up Your Blog](https://support.wix.com/en/article/wix-blog-adding-and-setting-up-your-blog) — 2026-12-15 確認
13. [Wix Docs — Bulk Delete Site](https://dev.wix.com/docs/api-reference/account-level/sites/site-actions/bulk-delete-site.md) — 2026-12-15 確認
14. [Wix Docs — About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp.md) — 2026-12-15 確認
15. [STUDIO — 料金プラン](https://studio.design/ja/pricing) — 2026-12-15 確認
16. [Jimdo — プラン](https://www.jimdo.com/jp/pricing/) — 2026-12-15 確認
17. [ペライチ — 料金プラン](https://peraichi.com/pages/pricing) — 2026-12-15 確認
18. [ペライチヘルプ — お試しビジネスプランからフリープランに切り替わることで使えなくなる機能](https://support.peraichi.com/hc/ja/articles/360051571314) — 2026-12-15 確認
19. [グーペ — プラン・料金](https://goope.jp/service/price/) — 2026-12-15 確認
20. [グーペ サポート — 無料おためし期間について教えて](https://help.goope.jp/hc/ja/articles/360051059154) — 2026-12-15 確認
21. [Wix Docs — Create Member](https://dev.wix.com/docs/api-reference/crm/members-contacts/members/member-management/members/create-member.md) — 2026-12-15 確認
22. [Wix Docs — Query Sites](https://dev.wix.com/docs/api-reference/account-level/sites/sites/query-sites.md) — 2026-12-15 確認
23. [Wix Docs — Generate an API Key](https://dev.wix.com/docs/go-headless/authentication/admin/generate-an-api-key.md) — 2026-12-15 確認
24. [Studio Help — Data Connect API（API連携）](https://help.studio.design/ja/articles/6500751) — 2026-12-15 確認
25. [Wix Docs — llms.txt（ドキュメントの総目次）](https://dev.wix.com/docs/llms.txt) — 2026-12-15 確認
26. [Wix Docs — Publish Draft Post](https://dev.wix.com/docs/api-reference/business-solutions/blog/draft-posts/publish-draft-post.md) — 2026-12-15 確認

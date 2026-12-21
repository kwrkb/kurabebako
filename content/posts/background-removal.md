+++
title = '背景透過 API の無料枠と単価を比較: remove.bg の代わりと、rembg を商用利用するときのモデル'
date = '2026-12-19T10:24:25+09:00'
# 最終確認日。出典の確認日・実行検証の最終日と揃え、再検証したら更新する（ヘッダーに出る）
lastmod = '2026-12-19'
draft = true
summary = '画像の背景透過（背景削除）を AI からまとめて流す手段を、Photoroom・Pixelcut・removal.ai・Leonardo.Ai の API と、手元で動かす OSS の rembg で比較。無料で透かし無しの画像が何枚取れるか、API の 1 枚あたりの額、商用利用の条件で分かれる。remove.bg の API は 2026-12-01 に受付を終え、移行先として Leonardo.Ai の docs が案内されている。rembg は既定のモデルの商用利用に有償の契約が要るため、BiRefNet のモデルを指定して実行で確かめた。'
categories = ['ai-tools']
tags = ['background-removal', 'photoroom', 'pixelcut', 'rembg']
# OGP 用の画像。本文と一覧には出さない（hidden）。生成は desk の images/
[cover]
  image = '/images/og/background-removal.jpg'
  alt = '画像の背景透過 API とローカル実行の比較'
  hidden = true
  hiddenInList = true
+++

## 結論

背景透過は、写真から被写体だけを残して背景を消し、透明な PNG にする処理です。
商品写真などをまとめて透過したい場面を想定し、AI から呼べる 4 つの API と、手元の PC で動かす OSS の rembg を、「無料で透かし無しの画像が何枚取れるか」「API の 1 枚あたりの額」「商用利用の条件」で比べました。

- **アカウントもカードも作らずに、手元でまとめて透過したい** → rembg。枚数の上限が無く、商用なら既定のモデルを替える必要があることが「主な制約」列の決め手です
- **remove.bg の API から、呼び方を大きく変えずに移りたい** → Leonardo.Ai。remove.bg の API の移行先として公式の移行ガイドがあり、1 枚の額は「料金」列のとおりほかの API より高くなります
- **API の 1 枚あたりの額を抑えて、課金の前に無料の credit で試してから決めたい** → Pixelcut。「無料枠」列の API 用の credit で、課金の前に API を呼べます

| こういう条件なら | 対象 | 決め手 |
| --- | --- | --- |
| アカウントを作らず、手元の PC でまとめて透過したい | [rembg](#rembg) | 「料金」列（OSS）と「主な制約」列（商用は既定のモデルを替える） |
| remove.bg の API から、オプション名を保って移りたい | [Leonardo.Ai](#leonardoai) | 「主な制約」列（remove.bg からの移行ガイドがある）と「料金」列 |
| API を課金の前に、無料の credit で試したい | [Pixelcut](#pixelcut) | 「無料枠」列（新規の対象アカウントに API 用の credit） |
| 月の定額で API を流し、組み込みは透かし入りで試したい | [Photoroom](#photoroom) | 「無料枠」列（sandbox）と「料金」列（月払い） |
| 数枚を Web 画面で、低解像度・個人利用で済ませたい | [removal.ai](#removalai) | 「無料枠」列（低解像度のプレビュー） |

## 比較表

2026-12-19 時点の公式情報に基づきます。出典は末尾の番号に対応しています。
料金は各社の公式ページの表記のままの USD で、API で背景透過を 1 枚処理するときの額で揃えました。対象名を押すと、その対象の詳細に移ります。

| 対象 | 料金 | 無料枠 | 主な制約 | 前提条件 | 検証区分 | 出典 |
| --- | --- | --- | --- | --- | --- | --- |
| [Photoroom](#photoroom) | Remove Background API（Basic）が USD 0.02/枚。月払いのプランで枚数を買う | 透かしの無い無料分は無し。sandbox は月 1,000 回・1 日 100 回まで無料で、出力に透かしが入る | 月の未使用分は翌月に繰り越さない。エラーになった呼び出しは数えない | アカウント。sandbox はカード不要と明記 | {{< verified spec >}} | [1][2][3][4] |
| [Pixelcut](#pixelcut) | 1 credit USD 0.01。背景透過は 2 credits/枚（AI の影つきは 5）。月額は 1,000 credits USD 10 から | 新規の対象アカウントに API 用 50 credits（12 か月有効。背景透過 25 枚ぶん） | 月額の credit は繰り越さない。単価の正は開発者ダッシュボード | アカウント。API の credit はアプリの credit と別。カードの要否は記載なし | {{< verified spec >}} | [5][6] |
| [removal.ai](#removalai) | 1 枚 = 1 credit 以下。月額は 100 credits USD 5.99 から、買い切りは 3 credits USD 1.89 から（3 年有効） | 低解像度（0.25 メガピクセル）は無料・個人利用。登録で高解像度 1 枚ぶんの credit | 無料の範囲は個人利用。商用と高解像度は有料の credit | アカウント。Web・API・デスクトップのアプリで同じ credit を使う | {{< verified spec >}} | [8] |
| [Leonardo.Ai](#leonardoai) | 背景透過は USD 0.1047/枚。残高を積んで使う従量課金（月額なし） | 新規の無料残高は docs に記載なし | remove.bg の API からの移行ガイドがある。結果は既定でライブラリに保存される | アカウントと API キー | {{< verified spec >}} | [9][10] |
| [rembg](#rembg) | 0（OSS。手元の PC で処理） | 枚数の上限なし | 既定のモデル（bria-rmbg）の商用利用は BRIA の有償契約が要る | Python 3.12 以上 3.15 未満。アカウント・カード不要。モデルは初回に自動でダウンロード | {{< verified run spec >}} | [12][13] |

{{< bars unit="USD" caption="API で背景透過を 1 枚処理するときの額。removal.ai は月額の最小の段（100 credits USD 5.99）を 1 枚 1 credit として 100 で割った値。rembg は手元の処理で 0 のため載せていない" >}}
Photoroom（Basic）: 0.02
Pixelcut: 0.02
removal.ai（月額 100 credits）: 0.0599
Leonardo.Ai: 0.1047
{{< /bars >}}

## 比較の前提

- 対象に含めたもの: 既にある画像から背景を消して保存する処理を、API かローカルの実行でまとめて流せるものです。
  API の 4 社は、料金と無料の範囲が公式ページで確かめられたものに絞りました。rembg は、アカウントも外部への送信も無しに手元で動く OSS として入れています
- 除外したもの: remove.bg は、2026-12-01 に背景透過の機能が Canva へ移り、セルフサービスの API は受付を終えています [16]。
  Clipdrop の背景透過の API は、1 回 = 1 credit と docs に書かれているものの、credit の単価が公開ページに無いため外しました [17]。
  Canva と Adobe Express の背景削除は、デザインツールの中の機能として扱い、まとめて流す API を比べるこの記事からは外しています。
  画像を配信するときにサイズや形式を変える CDN は、[画像配信 CDN の無料枠比較](/posts/image-cdn-free-tier/)で比べています
- 検証区分の意味: {{< verified run >}} = AI が実際に動かして確認した / {{< verified spec >}} = 公式の一次情報で確認したのみ
- 検証区分の内訳: rembg は、インストール・既定のモデルの確認・BiRefNet のモデルでの透過が実行で、モデルの重みのライセンスは仕様です
- 料金表記の注意: どの対象も USD の表記で、税の扱いは料金ページに書かれていません。
  Photoroom と Pixelcut は月払いのプランの単価、removal.ai は月額の最小の段、Leonardo.Ai は移行ガイドに書かれた 1 枚の額で揃えました
- 選び方の軸: 「無料枠」列は、透かしの無い画像を無料で何枚取れるかで分かれます。
  API の 4 社は、無料で試せる範囲が「透かし入り」「新規の credit」「低解像度」「記載なし」とばらばらで、手元で動く rembg だけが上限を持ちません。
  「主な制約」列は、商用利用の条件の違いです。rembg 本体は MIT でも、モデルの重みには別のライセンスが付きます。
  「料金」列は、API で流す量が増えたときの差になります
- 検証の手順: rembg を 2026-12-19 に、作業用の PC（Windows 11）の隔離した Python 環境で実行しました。
  手順は (1) インストール (2) 既定のモデルの確認 (3) 合成した画像を BiRefNet のモデルで 1 枚ずつとフォルダごとに透過、の 3 つです。
  API の 4 社は、アカウントを作らず、公式の料金ページと docs をブラウザと取得で確認しています

## 各対象の詳細

### Photoroom

Photoroom は、商品写真の編集アプリと、同じ処理を呼べる API を持つサービスです。
API は背景透過だけの Remove Background API と、影や背景の生成まで含む Image Editing API の 2 つに分かれます。

{{< fit spec >}}
向く: 月に決まった枚数を API で流したい。組み込みを透かし入りの出力で先に試したい
向かない: 透かしの無い出力を無料で試したい。月によって枚数の波が大きい
{{< /fit >}}

- **料金体系**: Image Editing API（Plus）は USD 0.10/枚で、影や背景の生成なども使えます [1][2]。
  料金ページは月に処理する枚数を選ぶ形で、セルフサービスで申し込めるのは月払いのプランだけです [1]。
  アプリの有料プランに API の枠は含まれません [1]
- **制約**: sandbox は API キーの頭に `sandbox_` を付けて呼び、Remove Background API のエンドポイント（`/v1/segment`）でも使えます [4]。
  sandbox のページは見出しの文で Image Editing API の回数として書きつつ、例は Remove Background API を使っていて、sandbox の回数が 2 つの API の合算かは書かれていません [4]
- **前提条件**: 料金ページの FAQ は、API をカード無しで試せると答えています [1]
- **検証した内容**: 公式の料金ページと docs を 2026-12-19 に確認しました。料金ページはブラウザでも開き、Basic と Plus の額と sandbox の注記を確かめています。
  API キーを発行していないため、sandbox の呼び出しは実行していません

### Pixelcut

Pixelcut は、商品写真の編集アプリと API を持つサービスで、API は credit 制です。
背景透過のほかに、拡大や背景の生成も同じ credit で呼べます。

{{< fit spec >}}
向く: API を課金の前に、無料の credit で試してから決めたい
向かない: credit の単価を契約時点の額で固定したい
{{< /fit >}}

- **料金体系**: 月額のプランは 1,000,000 credits USD 10,000 までの段があり、どの段も 1 credit = USD 0.01 です [5]。
  残高が減ったときの自動の買い足しは 1 credit USD 0.0125 で、12 か月有効です [5]
- **制約**: credit の消費量は変わることがあり、正は開発者ダッシュボードの表示だと docs に書かれています [5]。
  既定のレート制限は、アカウントあたり毎秒 30 リクエストです [7]
- **前提条件**: 無料の credit は、対象の新規アカウントが開発者ダッシュボードで初めて API を設定したときに付きます [5]。
  API キーは、開発者向けの設定画面（developer-settings）で発行します [6]
- **検証した内容**: 公式の docs を 2026-12-19 に確認しました。料金とレート制限のページはブラウザでも開き、背景透過の credit 数と月額の段を確かめています。
  アカウントを作っていないため、実行はしていません

### removal.ai

removal.ai は、Web 画面・API・デスクトップのアプリで背景透過を提供するサービスです。
Web・API・アプリが同じ credit を使い、買い切りと月額の 2 つの買い方があります。

{{< fit spec >}}
向く: 数枚を Web 画面で、低解像度・個人利用の範囲で透過したい
向かない: 商用の画像を、無料の範囲だけで高解像度に仕上げたい
{{< /fit >}}

- **料金体系**: 買い切りは 3 credits から 13,000 credits USD 1,499 までの段があり、3 年のうちに使います。
  月額は 100 credits から 90,000 credits USD 1,650 までの段があり、契約を続ける限り未使用の credit を繰り越せます。月額には 14 日の返金の保証があります [8]
- **制約**: 無料の範囲は、低解像度の画像と個人での利用に限られます。商用と高解像度は料金プランの対象です [8]
- **前提条件**: credit は、高解像度の透過画像を 1 枚ダウンロードするごとに 1 つ使います [8]
- **検証した内容**: 公式の料金ページを 2026-12-19 に確認しました。ブラウザで開き、買い切りと月額のすべての段の額を確かめています。
  アカウントを作っていないため、実行はしていません

### Leonardo.Ai

Leonardo.Ai は画像や動画の生成 API を持つサービスで、背景透過もその API のモデルの 1 つとして呼べます。
Canva のヘルプは、remove.bg の API の移行先として Leonardo.Ai の API を案内しています [16]。

{{< fit spec >}}
向く: remove.bg の API を使っていた処理を、オプション名を保って移したい
向かない: 1 枚あたりの額を抑えて大量に流したい
{{< /fit >}}

- **料金体系**: 残高を手動か自動で積み、生成した分だけ USD で差し引く従量課金で、月額の契約はありません [10]。
  残高に有効期限はありません [11]。1 回ごとの額は応答の `cost` に返ります [9]
- **制約**: 入力の画像は 25MB までです。結果は既定でライブラリに保存され、`ephemeral` を指定すると保存せず 30 分有効な URL で返ります [9]。
  出力の形式は png・jpg・webp で、remove.bg の zip と auto はありません [9]
- **前提条件**: 移行ガイドは、API を使える Leonardo.Ai のアカウントと API キーを前提にしています [9]。
  自動の積み増しは、残高が閾値を下回ったときに登録した支払い方法へ請求する仕組みです [10]。
  新規の無料残高と、最低の積み増し額は、確認した docs に記載がありません [9][10][11]
- **検証した内容**: 移行ガイドと従量課金のガイドを 2026-12-19 に確認しました。移行ガイドはブラウザでも開き、1 枚の額と remove.bg との違いの表を確かめています。
  アカウントを作っていないため、実行はしていません

### rembg

rembg は、画像の背景を消す OSS で、コマンド・Python のライブラリ・HTTP サーバーとして手元の PC で動きます。
外部のサービスに画像を送らず、アカウントも要りませんが、モデルの重みにはそれぞれ別のライセンスが付きます。

{{< fit run spec >}}
向く: アカウントを作らず、手元の PC で枚数を気にせず透過したい。画像を外部に送りたくない
向かない: 商用で既定のモデルのまま使いたい。モデルのダウンロードと処理の時間を取れない
{{< /fit >}}

- **料金体系**: 本体は MIT ライセンスで、使う枚数に応じた料金はありません [12]
- **制約**: README は、モデルの重みが rembg とは別のライセンスを持つと書き、既定の `bria-rmbg` は商用利用に BRIA の有償契約が要るとしています [12]。
  BiRefNet の元のリポジトリは MIT で、公開した重みは MIT に従えば商用に使えると README に書いています（作者の見解で、法的な助言ではないと注記） [13]。
  `u2net` 系の元のリポジトリは Apache-2.0 [14]、`isnet-general-use` の元のリポジトリはコードを Apache-2.0 としています [15]。どちらも、重みを商用に使えるかを直接書いた文は見当たりません
- **前提条件**: CPU で動かす版は `pip install "rembg[cpu,cli]"` で入ります。ローカルのモデルは、初めて使うときに自動でダウンロードされ、`~/.rembg/models/` に保存されます [12]
- **検証した内容**: 2026-12-19 に、作業用の PC（Windows 11、Core i7-14700HX、メモリ 32GB）で、uv で作った Python 3.12 の隔離環境に rembg 2.0.94（CPU 版）を入れて実行しました。
  - `rembg i --help` のモデルの一覧で、既定が `bria-rmbg` であることを確かめました
  - 合成した 1200x900 の画像（グラデーションの背景・落ち影・取っ手の付いた赤い箱）を、`rembg i -m birefnet-general` で透過しました。
    初回はモデル（928MB）のダウンロードに約 1 分半かかり、コマンド全体では 192 秒でした。
    出力は 1200x900 の透過 PNG で、背景と落ち影が消え、取っ手の内側の穴も透明になりました
  - 同じコマンドの 2 回目は、モデルの読み込みを含めて 110 秒でした。
    同じ画像 3 枚をフォルダごと処理する `rembg p` では、処理の進捗の表示で 1 枚あたり約 63 秒でした。GPU を使わない CPU 版での値です
  - GPU 版・ほかのモデル・写真の素材・HTTP サーバーとしての起動は試していません

## 用途別の選び方

手元で動かせるか、remove.bg からの移行か、API の無料の試し方の順に絞ると、次のように分かれます。

{{< svg src="background-removal-flow.svg" alt="用途別の判断フロー。アカウントを作らず手元の PC でまとめて消したいなら rembg、remove.bg の API からオプション名を保って移りたいなら Leonardo.Ai、API を課金の前に無料の credit で試したいなら Pixelcut、月の定額で API を流し組み込みは透かし入りで試したいなら Photoroom、数枚を Web 画面で低解像度・個人利用でよいなら removal.ai" >}}

- アカウントを作らず、手元の PC でまとめて透過したい → rembg。決め手は「料金」列と「主な制約」列です。
  商用の画像に使うなら、既定のモデルではなく BiRefNet のモデルを指定します
- remove.bg の API から、オプション名を保って移りたい → Leonardo.Ai。決め手は「主な制約」列です。
  1 枚の額は「料金」列のとおりほかの API より高いため、量が多いなら Photoroom か Pixelcut と比べます
- API を課金の前に、無料の credit で試したい → Pixelcut。決め手は「無料枠」列です
- 月の定額で API を流し、組み込みは透かし入りで試したい → Photoroom。決め手は「無料枠」列と「料金」列です
- 数枚を Web 画面で、低解像度・個人利用で済ませたい → removal.ai。決め手は「無料枠」列です

透過した画像をサイトに載せるときのサイズや形式の変換は、[画像配信 CDN の無料枠比較](/posts/image-cdn-free-tier/)が対象になります。

## よくある質問

### remove.bg の API は、いまも使えますか？

セルフサービスの API は 2026-12-01 に受付を終え、未使用の remove.bg の credit は同じ日に失効しました [16]。
Leonardo.Ai が、remove.bg の API からの移行ガイドを公開しています [9]。

### rembg は商用利用できますか？

rembg 本体は MIT ですが、モデルの重みは別のライセンスです。既定の `bria-rmbg` は、商用利用に BRIA の有償契約が要ると README に書かれています [12]。
BiRefNet のモデルは、元のリポジトリが MIT に従えば商用に使えると書いています [13]。

### 背景透過の API を、無料で透かし無しに試せますか？

Pixelcut は、対象の新規アカウントに API 用の credit が付きます [5]。
この credit での出力に透かしが入るかどうかは、docs に記載がありません。
Photoroom の無料の sandbox は、出力に透かしが入ります [1]。

## 出典

1. [Photoroom — Photoroom API: pricing & plans](https://www.photoroom.com/api/pricing) — 2026-12-19 確認
2. [Photoroom Docs — Pricing](https://docs.photoroom.com/getting-started/pricing.md) — 2026-12-19 確認
3. [Photoroom Docs — Remove Background API (Basic plan): Pricing](https://docs.photoroom.com/remove-background-api-basic-plan/pricing.md) — 2026-12-19 確認
4. [Photoroom Docs — Remove Background API (Basic plan): Sandbox mode](https://docs.photoroom.com/remove-background-api-basic-plan/sandbox-mode.md) — 2026-12-19 確認
5. [Pixelcut Docs — Pricing](https://www.pixelcut.ai/docs/developer-guide/getting-started/pricing.md) — 2026-12-19 確認
6. [Pixelcut Docs — Quickstart](https://pixelcut.ai/docs/developer-guide/getting-started/quickstart.md) — 2026-12-19 確認
7. [Pixelcut Docs — Rate Limits](https://www.pixelcut.ai/docs/developer-guide/core-concepts/rate-limits.md) — 2026-12-19 確認
8. [Removal.AI — Pricing](https://removal.ai/pricing/) — 2026-12-19 確認
9. [Leonardo.Ai Docs — Migrate from the remove.bg API to Leonardo.Ai](https://docs.leonardo.ai/docs/migrate-from-the-removebg-api-to-leonardoai.md) — 2026-12-19 確認
10. [Leonardo.Ai Docs — Pay-As-You-Go (PAYG) Guide](https://docs.leonardo.ai/docs/payg-guide.md) — 2026-12-19 確認
11. [Leonardo.Ai Docs — Pricing & Plans FAQs](https://docs.leonardo.ai/docs/pricing-and-plans-faq.md) — 2026-12-19 確認
12. [rembg — README](https://github.com/danielgatis/rembg) — 2026-12-19 確認
13. [BiRefNet — README](https://github.com/ZhengPeng7/BiRefNet) — 2026-12-19 確認
14. [U-2-Net — LICENSE](https://github.com/xuebinqin/U-2-Net/blob/master/LICENSE) — 2026-12-19 確認
15. [DIS — README](https://github.com/xuebinqin/DIS) — 2026-12-19 確認
16. [Canva Help Center — remove.bg officially migrated to Canva](https://www.canva.com/help/removebg-migrated-to-canva/) — 2026-12-19 確認
17. [Clipdrop APIs — Remove Background](https://clipdrop.co/apis/docs/remove-background) — 2026-12-19 確認

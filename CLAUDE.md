# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

AIツール・開発環境・CLI・SaaS・サーバーを主力にした比較まとめサイト（領域は固定しない。`VISION.md`）。Hugo + Cloudflare Workers (Static Assets)。

ブログ運用とアフィリエイトをAIに委任し、収益化できるかを検証する実験。
**目的・スコープ・非スコープの正典は `VISION.md`。** 迷ったらそちらを読む。

矛盾したときの優先順位: **`VISION.md` > `PLAN.md` > コード > `NOTES.md`**
（`LESSONS.md` は序列外＝仕様ではなく記録）。
コードが `VISION.md` と矛盾していたら、勝手に寄せずに作業を止めて確認する。

## アーキテクチャ

ビルドとデプロイの経路が4ファイルに分散している。1本の鎖として読むこと。

```
main へ push
 └→ Cloudflare Workers Builds が起動
     ├ npm clean-install              package.json（wrangler をピン留め）
     └ npx wrangler deploy            ダッシュボードの Deploy command
        ├→ wrangler.jsonc の build.command（= node build.js）
        │   └→ build.js → build.sh    OS に応じた bash で build.sh を起動。
        │                             build.sh が Hugo extended を固定版でDL → hugo build → public/
        └→ public/ を Static Assets としてアップロード
```

| ファイル | 役割 |
| --- | --- |
| `wrangler.jsonc` | 配信設定。`main` なし＝Worker JS なし。`assets.directory=./public`、`not_found_handling=404-page`（Hugo が出す `404.html` を使う）、`workers_dev`/`preview_urls` は `false` |
| `build.js` | `build.sh` の起動ラッパー。macOS / Linux では PATH の bash、Windows では Git for Windows の bash を使う（開発環境は macOS と Windows を行き来するので両方の分岐を持つ）。ビルド手順は書かない |
| `build.sh` | **ツール版の唯一の真実**。Hugo の版はここだけで決まる。ローカル実行時は同版が既にあればDLを省く。自動導入は Linux 用 tarball 固定なので、macOS では未導入なら `.pkg` を展開する手順を案内して止まる（Mac 用バイナリを Linux 用で上書きしないため） |
| `hugo.toml` | `module.imports` でテーマを読む。`themes/` は空のまま使わない |
| `go.mod` | Hugo Modules の依存解決用。Go 自体は Cloudflare イメージ同梱のものを使う |

ダッシュボードの Build command が**空欄**なのは、`wrangler deploy` が `build.command` を自動実行するため。
両方に書くとビルドが2回走る。

`main` への push が本番デプロイに直結する。プレビュー環境はないので、
確認は `npm run preview`（ローカルで Workers 配信を再現）で行う。

開発環境は **macOS（Apple Silicon / zsh）と Windows 11（PowerShell）を行き来する**。手順は `README.md`。

- macOS: Hugo は公式 `.pkg` を `pkgutil` で展開して `~/.local/hugo` に置く（Homebrew の hugo は版を固定できないので使わない）。
  Node は fnm、Go は Homebrew
- Windows: Hugo は `winget install --id Hugo.Hugo.Extended --version <build.sh の版> --exact`。Node は fnm、Go は winget。
  Claude Code のツールシェルは PowerShell プロファイルを読まないので、`npm` が要る作業は Bash ツール側（`~/.bashrc` で fnm を初期化済み）で行う
- 改行は `.gitattributes` で全ファイル LF に固定してある。`core.autocrlf` の値に関係なく LF で checkout されるので、
  Windows でも設定を変えない。CRLF になると `bars` / `ranking` shortcode と型検査の partial が行末の `\r` で止まる

## 配信ドメイン

本番は `kurabebako.com`（Custom Domain）のみ。`*.workers.dev` と Preview URL は
`wrangler.jsonc` で閉じてある（同一内容が複数ドメインに出ると重複コンテンツになるため）。

## コマンド

| 目的 | コマンド |
| --- | --- |
| 開発サーバー | `npm run dev` |
| ビルド | `npm run build`（= `node build.js`。本番と同じ入口。Hugo の版確認・古い出力の掃除を含む） |
| 本番へ push | `npm run push:site`（ゲート → push → デプロイの確認。`-- --dry-run` でゲートだけ） |
| ゲートの判定関数の単体テスト | `npm run test:gate`（`tests/gate-lib.js` を触ったら。Git にも本番にも触らない） |
| 型検査の回帰テスト | `npm run test:checks`（`layouts/_partials/` の検査（`extend_post_content.html` / `example_checks.html` / `source_checks.html` / `front_matter.html` / `site_checks.html`）か shortcode を触ったら必ず回す） |
| 内部参照の検査 | `npm run test:links`（`npm run build` の後に。生成物の同一 origin の a / link / img / script / source と `#id` の先があるか。あわせて、noindex が記事が 1 本だけのタグ・カテゴリ以外に付いていないか・それ以外のページが sitemap にあるか） |
| 表示の崩れの検査 | `npm run test:layout`（`npm run build` の後に。全記事を 4 つの幅でヘッドレスの Chrome / Edge に開き、横はみ出しを見る。`layouts/` と CSS を触ったら必ず回す） |
| 公開の副作用が無い検査を全部 | `npm run check`（上の 4 つとビルドを順に。人が `git push origin main` で出す前に回す。`git config core.hooksPath tests/hooks` で pre-push フックにもできる。フックは、push する差分がルート直下の文書と `.claude/` `.agents/` だけなら検査を飛ばす） |
| Workers配信の再現 | `npm run preview` |
| デプロイ | `npm run deploy` |
| モジュール更新 | `npm run mod:update` |
| 記事の新規作成 | `hugo new content posts/<slug>.md`（`archetypes/posts.md` の骨組みで生成） |

linter は無い。テストは上の表の 4 つ（ゲートの単体テスト・型検査の回帰テスト・内部参照・表示の崩れ）で、一覧はこの表だけを正にする
（`AGENTS.md` と `README.md` はここを参照する）。表示の崩れの検査（`tests/layout-check.js`）が見るのはページ全体の横はみ出しだけで、
色・余白・図の見た目は分からない。型検査の回帰テスト（`tests/post-checks.js`）は `tests/fixtures/valid.md`（比較記事）と
`tests/fixtures/valid-example.md`（作例）を 1 か所ずつ壊した記事を `content/posts/` か `content/examples/` に一時的に置いてビルドし、
通る / 止まるを確かめる（広告リンクのケースは生成 HTML も読む）。動作確認は `npm run build` が通ることと、
`npm run preview` で該当ページが表示されることで行う。

## ブランチ運用

`main` に直接コミットする。**デフォルトブランチにいても、作業用ブランチを先に切らない**
（Claude Code の既定動作とは逆なので明記しておく）。
プレビュー環境を意図的に閉じているため、ブランチを切っても「描画結果を見てからマージ」は
できず、確認手段はどのみちローカルの `npm run preview` になる。PR を挟む価値がない。

- **AI が push するときは `npm run push:site` だけを使う**（`tests/push-site.js`。`git push` を直接打たない）。
  ゲートは 作業ツリーが clean → 公開を伴うコミットが無い → 表示・ビルドに効く変更が無い → ゲートの判定関数の単体テスト（`npm run test:gate`）→
  型検査の回帰テスト → 本番共通ビルド → 内部リンク切れ → 表示の崩れ（`tests/layout-check.js`）→ desk の `check-backlog.py` の順で、
  通ったら push して Workers Builds の check-run まで見る。
  自律で push してよいのは**公開を伴わず、表示にも効かない変更**だけ（2026-09-21 に決めた段階 1）。
  レイアウト・CSS の変更は、ユーザーが preview を見てから `git push origin main` で出す。ゲートもこれをコードで止める:
  `layouts/` `assets/` `static/` `hugo.toml` `go.mod` `go.sum` `build.*` `wrangler.jsonc` の変更が未 push にあると段階 1 では push しない
  （`--dry-run` は警告にして検査を続ける。2026-11-09、監査 F11。`content/` と `data/` は段階 1 のまま）。
  **記事の公開は段階 2**（2026-10-28）: 人の preview が見ていた「数字の正しさ」と「表示の崩れ」を、
  当日の出典の取り直しと全セル照合（desk の `research/<slug>/precheck-<日付>.md`）と、`tests/layout-check.js --shots` で撮った
  画像の全枚読み（同 `visual-<日付>.md`）に置き換え、`npm run push:site -- --prepare-publish <slug>` → `--publish <slug>` のゲートが
  その記録をハッシュつきで確かめる。環境変数 `KURABEBAKO_PUBLISH_STAGE=2` と `--publish` の両方が要り、公開は比較記事 1 本ずつ、
  公開のコミットに既存記事からの内部リンクと新しいタグの `_index.md` を同梱する（条件の全文は `tests/push-site.js` の `checkPublication`）。
  回すのは desk の `kurabebako-publish-weekly`（日曜）だけで、人が公開するときは従来どおり preview と `git push origin main` でよい
- 1 コミット＝デプロイできる状態に保つ。履歴は線形（merge commit を作らない）。壊れたら `git revert` で戻す
- 書きかけの記事は `draft = true` のまま `main` に置いてよい。本番ビルドは draft を出さない。
  公開はフラグを倒すコミット 1 つで行う
- ブランチを切るのは次の 2 つだけ。マージは fast-forward か squash にし、マージ後にブランチを消す
  - 全ページに効く変更（テーマ更新・`build.sh`・レイアウト）で、安定するまで複数コミットが要るとき
  - 公開前に `/code-review` をかけたいとき
- `main` 以外を push すると Cloudflare Workers Builds が非本番ビルドを走らせることがある。
  成果物は出ずビルド分数だけ消費するので、ブランチを常用し始めたらダッシュボードの Builds 設定で
  非本番ブランチのビルドを止める（Workers Paid では、込みの月 6,000 分を超えたビルド分数は止まらずに従量課金になる。2026-12-20 に公式で確認）
- claude.ai のプロジェクトのスレッド（クラウドで動くセッション）も同じ運用にする。スレッドの既定は作業用ブランチを切って
  Draft PR を作ることだが、このリポジトリでは使わない。スレッド用のブランチを push せず、PR を作らず、コミットは PC の `main` に
  対象ファイルを指定して行い、push はユーザーに依頼する（2026-11-27。約束の全文はプロジェクトの指示、写しは desk の
  `routines.md`「プロジェクトのスレッド」）
- GitHub Issue は**提案の置き場**で、タスクの正典ではない（フェーズは `PLAN.md`、記事候補は desk の `backlog.md`）。
  Issue を起点に作業するときも上の運用どおり `main` に直接コミットする。ブランチを切って Draft PR を作る
  `resolve-gh-issue-claude` スキルの手順はこのリポジトリでは使わない。リポジトリは public なので、報酬額・計測値など
  desk に置く情報を Issue に書かない

## 変更してはいけない前提

- **Cloudflare Pages は使わない**（レガシー扱い）。ホスティングは Workers Static Assets のみ
- **`wrangler.jsonc` に `main` を追加しない**。静的配信専用にして Worker 実行回数を消費しないための構成。
  アカウントは Workers Paid（ほかのサイトの都合で契約。2026-12-20 に確認。定額は `VISION.md` の最低ラインに入れない）なので、
  Worker スクリプトを置くと、込みの枠を超えた実行は止まらずに従量課金になる。
  `VISION.md` が「Cloudflare Workers は静的アセットの配信だけで従量課金が出ないので追加ゼロ」を12ヶ月の判定前提に置いているため、
  ここが崩れるとコスト計算そのものが変わる。追加が必要になった場合は理由を
  `wrangler.jsonc` のコメントに明記し、`VISION.md` の前提と矛盾しないか確認する
- **テーマは Hugo Modules で管理する**。git submodule は使わない
- **ダッシュボードの Build command は空欄**。ビルドは `wrangler.jsonc` の `build.command` → `build.sh` で駆動する
- **`HUGO_VERSION` 環境変数は設定しない**。Cloudflare 側で設定すると standard 版が入り extended にならない。
  バージョンは `build.sh` 内で固定する

## コーディング規約

- 設定ファイルのコメントは日本語。「何をしているか」ではなく **「なぜそうしたか」** を書く
- Hugo の設定キーは `hugo.toml` に集約する。環境変数での分岐は増やさない
- 追加の npm パッケージは原則入れない。`devDependencies` は wrangler のみ
- テーマの上書きは `layouts/` に同名ファイルを置く。テーマ本体（モジュールキャッシュ）は編集しない
- favicon 一式（`static/` 直下の 5 ファイル）は、テーマの `head.html` が決め打ちで参照する名前のまま置いてある。
  テーマに参照を止める設定は無く、止めるには `head.html` を丸ごと上書きすることになるため。
  描き直すときは desk の `images/draw-favicon.py` を直して実行する（手で編集しない）
- 記事は `content/posts/` 配下。front matter は `title` / `date` / `draft` / `summary` / `lastmod` を必須とする
  （`hugo new content posts/<slug>.md` で5キーとも生成される）。
  `lastmod` は「記事の内容を最後に確認した日」で、ヘッダーに「最終確認」として出る。
  出典節の確認日・実行検証の最終日のうち最新のものと揃え、料金改定などで再検証したら更新する。
  文言だけの修正では動かさない（git の更新日時は使わない設定にしてある）
- **URL に載る値はすべて英語**（小文字・ハイフン区切り）。対象はファイル名（＝slug）、
  `tags`、`categories`、セクション名。日本語を混ぜると percent-encode されて
  共有時に読めない長いURLになる。
  表示名を日本語にしたい場合は、タクソノミ用のページで `title` を与える:

  ```
  content/tags/ai-tools/_index.md
  +++
  title = 'AIツール'
  +++
  ```

  これで URL は `/tags/ai-tools/`、リンクの表示は「AIツール」になる。
  記事側の front matter には英語のスラッグ（`tags = ['ai-tools']`）を書く
- **記事が 1 本だけのタグ・カテゴリのページは noindex になり、sitemap に出ない**（2026-11-11。中身が記事 1 件へのリンクだけのため）。
  ビルド時に本数で決まり（`layouts/_partials/thin_term.html`）、2 本目の記事が付くと自動で戻る。front matter には何も書かない。
  タグは「同じ対象を扱う記事がほかにもある・これから書く」ものを優先し、記事ごとに新しいタグを増やすことを目的にしない
- **`date` を未来日時にしない。** Hugo は既定で未来日付の記事をビルド対象から外すため、
  エラーも警告も出ないまま記事がサイトから消える。draft でない記事が未来日付でビルド対象から
  外れていると、本番ビルドが止まる（`layouts/_partials/site_checks.html`）。予約投稿はこの構成では
  できない（push が無ければ再ビルドも走らない）ので、公開日は draft を倒すコミットの日時で決める

## バージョン整合

`build.sh` の `HUGO_VERSION` とローカルの `hugo version` は常に一致させる。版を上げるときは `HUGO_SHA256`
（Linux 用 extended tarball の SHA-256。GitHub Releases の `hugo_<版>_checksums.txt` の値を、取得した tarball の `sha256sum` でも
確かめてから書く）も対で更新する。合わないと Cloudflare のビルドが展開前に止まる。
`layouts/sitemap.xml` は Hugo の組み込みテンプレートの写しに条件を 1 つ足したものなので、版を上げるときは
組み込み側（`tpl/tplimpl/embedded/templates/sitemap.xml`）の変更を写す。
`go.mod` の `go` ディレクティブは Cloudflare のイメージ既定 Go（1.24.3）以下に保つ。
`hugo mod get` がローカルの Go 版に書き戻すことがあるため、モジュール更新後は `go.mod` を確認する。

## コンテンツ方針

`VISION.md` の「やらないこと」と「判断に迷ったときの優先順位」が正典。要点は以下。

- **YMYL 領域（医療・薬・健康・金融・保険・転職）に関する記述は書かない。**
  本文・見出し・front matter・タクソノミ（tags / categories）・メニュー名に加え、
  **動作確認用のサンプルコンテンツにも含めない**
- **根拠の種類を区別して書く。** 実行（AI が実際に試した結果）・仕様（公式の一次情報）・計算（公式情報からの算出）を主張ごとに分ける。
  試していないものを試したように書かない（架空の体験談、実測していない値や使用感）。区分の定義は「扱う対象の線引き」
- **実体験レビューを名乗らない。** 仕様・料金・制約を構造化して比較する情報サイトとして書く
- **量産しない。** Google の「スケールされたコンテンツ悪用」ポリシーに抵触するため、質を優先する。
  比較の独自性・意思決定への有用性・更新可能性を満たさない記事は出さない
- **アフィリエイトリンクには PR 表記を付ける**（運用は「記事の型」の節）

比較軸に価格が入る場合も、料金プランの事実記載にとどめ、
節税・資産運用・収入といった金融的な助言に踏み込まない。

## 記事の型

`content/posts/` の記事はすべて比較記事で、骨組みは `archetypes/posts.md` にある。
比較記事とは別に「作例」（既存記事の部品を組み合わせて作った成果物の解説。`content/examples/`、月 1 本まで）を置く
（2026-10-18 に決めた。型は節末の「作例の型」。方針・運用・書き方の調査は desk の
`reviews/2026-10-18-combination-articles.md` と `reviews/2026-10-18-examples-style.md`、台帳は desk の `examples.md`）。
以下「作例の型」までは比較記事の型で、作例には当てない。
`hugo new content posts/<slug>.md` で生成し、見出しの構成と比較表の列は変えない。節を減らさない（「よくある質問」だけは任意）。
型の違反（必須 front matter・見出しの構成と順番・比較表の列・各行の検証区分・計算と複数区分の明示（「比較の前提」の項目）・URL に載る値の英語・
出典の確認日の書式・`lastmod` が出典の確認日より古い・体験や主観を示す表現・扱わない領域の語・「よくある質問」の位置と質問文の形・
`fit` の引数と行の形式）はビルドで止まる（`layouts/_partials/extend_post_content.html`）。

他の比較サイトに共通する見せ方（結論ファーストの早見表、各対象の統一フォーマットと要点カード、選び方の軸の説明、
よくある質問、表から詳細へのジャンプ）は取り込む。星評価・口コミ・監修者の顔出し・JS の並べ替えは、
主観禁止・身元秘匿・JS なしの方針に当たるので取り込まない（2026-10-03 に決めた。経緯は `LESSONS.md`）。

- 見出し: 結論 → 比較表 → 比較の前提 → 各対象の詳細 → 用途別の選び方 →（よくある質問）→ 出典
- 比較表の列: 対象 / 料金 / 無料枠 / 主な制約 / 前提条件 / 検証区分 / 出典
- 比較表のセルは、対象を選ぶ判断に効く事実だけを書く。目安は 1 セル 80 字、長くても 100 字まで
  （表を画面幅に収めているので、長いセルはそのまま行の高さになる）。
  エラーメッセージの全文・レコード名・手順・バイナリサイズなどの実測値は「各対象の詳細」に置く。
  本文から「『主な制約』列が決め手」と参照している事実は表に残す
- 比較表の「対象」セルと、結論の早見表の「対象」セルは、各対象の詳細の見出しへのアンカーリンクにする（`[名前](#id)`）。
  id は Hugo が見出しから作る値で、英字は小文字・空白はハイフン・全角括弧は落ち・日本語はそのまま
  （`### Benchmark Email（日本語版）` → `#benchmark-email日本語版`）。生成後の `public/posts/<slug>/index.html` の `<h3 id=...>` で確かめる。
  早見表のセルが「Umami Cloud の Hobby」のようにプラン名を含むときも、セル全体をリンクにして対象の見出しに飛ばす
  （早見表は結論で対象を決めた読者の入口。目次を開かず詳細へ飛べるようにする。2026-10-21、Codex 報告 2026-10-19）
- **節ごとに役割を分け、同じ事実を 2 つ以上の節に書かない。** 数字（料金・上限・件数・期間）が載るのは比較表と `bars` だけで、
  ほかの節は表の列名で指す。読者は結論と早見表で止まってよく、詳細は調べ物で飛んでくる前提で書く
  - 結論: 導入 1〜2 文（分野名だけでは何のサービスか分からない記事なら「○○は、…するサービスです」の定義を 1 文足し、続けて何を、どういう軸で比べたか。
    「メール配信」「レンタルサーバー」「VPS」のように分野名で用途が分かる記事には足さない）+ 「**条件** → 対象。理由 1 文」の箇条書き 3 つ + 早見表（`| こういう条件なら | 対象 | 決め手 |` の 3 列）。
    数字なし。長い段落にしない（PC の最初の画面で候補を絞れるようにする。2026-10-03 の読者の指摘）。
    同じ用途を地域（国内／海外）・無料／有料・1 通ずつ／一斉で分けた兄弟記事があるなら、分かれ目をタイトルの頭と導入 1 文に出し、
    早見表の直後にもう一方への案内を 1 行置く。兄弟記事を直すときは同じ時期に書いた記事にも同じ修正を当てる
  - 比較の前提: 含めた／除外した／検証区分の凡例／料金表記の注意（税・通貨・プランの揃え方）／選び方の軸
    （「なぜその列で対象が分かれるか」。数字なし）／検証の手順の概要（対象・日付・段階）。
    calc を使う記事は「計算の前提と式」（出典・確認日・仮定・式。ここは式の数字を書いてよい）、
    1 つの対象に複数の区分を並べる記事は「検証区分の内訳」（どの主張がどの区分か）を足す
  - 各対象の詳細: 導入 2 文（位置づけ。数字なし）→ 要点カード `{{< fit run|spec|calc >}}`（「向く: 条件」「向かない: 条件」の 2 行）→
    料金体系・制約・前提条件は表のセルに入らなかった事実だけ（段階表・例外・エラー文・画面上の手順・公式内の矛盾。無ければ 1 文）→
    検証した内容（本文の主役）→ cta（提携があれば節末に）
  - 用途別の選び方: 前書き + フロー図 + 1 分岐 1〜2 文の「条件 → 対象。決め手は『○○』列」。セルの値を引用しない
  - よくある質問（任意）: 検索クエリの疑問形を `### 質問？` にし、事実だけで 2〜3 文、出典の番号を付ける。質問が無ければ節ごと消す
- 出典は公式の料金ページ・ドキュメントのみ。まとめ記事・ブログ・SNS を出典にしない。
  URL と確認日を「出典」節に列挙し、表のセルには番号 `[n]` で紐付ける。
  各行は `1. [ページ名](URL) — YYYY-MM-DD 確認` の形式で、行末の確認日が無いとビルドが止まる
- 関連する既存記事には本文から内部リンクを張る（「比較の前提」の除外理由や「用途別の選び方」の末尾など、
  読者がその記事を必要とする文脈に置く）。新しい記事を出したら、既存記事側からもリンクを足す
- 「使ってみた」「おすすめ」「筆者は」など体験や主観を示す表現を使わない。
  事実（仕様・料金・制約）と、そこから導かれる条件付きの結論だけを書く
  （作例は別。判断の理由に限って主観を入れてよく、語り手は人間が「私」、AI は「Claude」「Codex」の製品名で、モデルの版は書かない）
- 文体は **です・ます体**。だ・である体は硬くなるので使わない。
  結論と各節の冒頭には「何を、どういう条件で比べたか」の導入を 1〜2 文置く。
  数字は比較表に任せ、本文では「どこが分かれ目か」を書く（表の読み上げにしない）。
  「ただ」「一方で」で文を切り、1 文を短く保つ。丁寧だが読者に話しかける調子にする
- 段落や箇条書きの途中で改行するなら、句読点・括弧（、。）」など）の直後で折る。
  `hugo.toml` の CJK 設定（`css3draft`）が全角文字に接する改行を詰めるので、「が」の後で折って次の行を
  `REST API` で始めると「がREST API」になり、和字と英数の間の空白が消える。折る場所が無ければ 1 行を長いままにする
- archetype の指示コメント（`<!-- -->`）は書き終えたら消す。残っているとビルドが止まる
- shortcode は前後を空行で区切る。続けて書くと1つの段落にまとめられ、HTML が入れ子になる
- 図は 2 種類だけ使う。どちらも JS を使わず、色はテーマ変数に追従する
  - 数値の横並び（料金・上限・実測値）は `{{< bars >}}`（比較表の直後に置く。数値は表と同じ出典）
  - 「用途別の選び方」の分岐は `assets/figures/<slug>-flow.svg` を手で描き `{{< svg >}}` で
    インライン挿入する（`<img>` だと `currentColor` が効かずダークモードで読めない）。
    線と文字は `currentColor`、塗りは `none`。Mermaid は使わない（CDN の JS が要る）
- 要点カードは `{{< fit run >}}` / `{{< fit spec >}}` / `{{< fit calc >}}`（引数は検証区分。複数は `{{< fit run calc >}}`）。中の行は「向く: 条件」「向かない: 条件」の 2 行だけで、
  数字は書かない（書式は `layouts/_shortcodes/fit.html` 冒頭のコメント）

### 扱う対象の線引き

比較の中心となる主張を、公式の一次情報で裏付けられる対象だけを載せる。
公式の料金ページ・ドキュメントが公開されておらず、記述を一次情報で裏取りできない対象は載せない。

根拠は 3 種類あり、優劣は付けない。記事の主役（タイトルに出す対象・結論で推す対象）は、どの区分で裏付けたものでもよい
（2026-12-18 に「主役は実行に限る」を外した。経緯は `LESSONS.md`）。区分は、読者の判断に使う主張ごとに分ける。

- **実行（run）**: AI が実際に試した操作と結果。条件・確認日・試していない範囲を示す
- **仕様（spec）**: 公式の一次情報で確認した内容。出典と確認日を示し、実測値や使用感として書かない
- **計算（calc）**: 公式情報をもとに、仮定を置いて算出した値。出典・確認日・前提・式を示し、読者が再計算できるようにする。
  calc にするのは仮定を伴う計算だけ（期間・利用量・為替など）。年額 ÷ 12 のような単位の換算は spec のまま

たとえばドメインの更新料は仕様、現行料金が続くと仮定した「取得料 ＋ 更新料 × 9 年」は計算、実際に移管して確かめた手順と結果は実行。

検証区分は対象ごとに必ず書く。表のセル・要点カード・「比較の前提」の凡例には文字ではなく
`{{< verified run >}}` / `{{< verified spec >}}` / `{{< verified calc >}}` を書く（バッジで表示される）。
1 つの対象に複数の区分が当たるときは `{{< verified spec calc >}}` のように run → spec → calc の順で空白区切りに並べる
（未知の区分・重複・順の違いはビルドが止まる。辞書と検証は `layouts/_partials/verified_badges.html`）。
calc を使う記事は「比較の前提」に `- 計算の前提と式:`、複数の区分を並べる記事は `- 検証区分の内訳:`（どの主張がどの区分か）の
項目を置く（無いとビルドが止まる）。

実行で確かめる範囲は変えていない: 無料枠・トライアル・OSS、または `VISION.md` の「有料プランの検証（小さく始める）」で認める有料プランで、
個人アカウント（法人審査なし）から AI が実際に動かせるもの。有料プランの契約は VISION の 4 条件・上限・停止条件に従い、
契約月の解約と desk の `teardown.md` への記録を行う。動かしていない対象を実行にしない。

対象領域は IT 系（AI ツール・開発環境・CLI・SaaS・サーバー）を主力にし、固定しない。主力領域外は当面、新規記事の 20% 程度までを
実験として認める（数え方は desk の `neta-method.md`）。使いやすさ・体感の速度のように、体験でしか答えられない主張が
比較の中心になる題材は扱わない。

### PR 表記とアフィリエイトリンク

- アフィリエイトの URL は `data/affiliates.toml` にだけ書く。本文に生の URL を書かず、
  `{{< cta "案件id" >}}` / `{{< ranking >}}` で id を参照する（書式は各 shortcode 冒頭のコメント）
- アフィリエイトリンクを含む記事は本文の先頭に `{{< pr >}}` を置く。含まない記事には置かない。
  リンクより後に置いた・リンクが無いのに置いた・未登録の id を参照した、はいずれもビルドが止まる
- リンクには `rel="sponsored"` が付く（shortcode 側で固定。本文で外さない）
- ランキングの順位は本文の比較結果で決め、報酬額で並べ替えない。各行に理由を書く
- 案件が終了したら台帳から消す。参照している記事がビルドエラーになるので、そこで記事を直す
- 新しい ASP・計測基盤・自社プログラムに参加したら、`content/privacy.md` の「アフィリエイトプログラム」の一覧にも名前を足し、変更日を追記する
  （2026-10-15 に海外 7 件が載っていないことに気づいた。`data/affiliates.toml` の `program` と一覧を揃える）

### 作例の型

`content/examples/` の記事。`hugo new content examples/<slug>.md`（`archetypes/examples.md`）で生成する。
比較記事の検査は掛からず、`layouts/_partials/example_checks.html` の検査で止まる
（必須 front matter・URL に載る値の英語・H2 の構成と順番・冒頭の定型・AI 名の一致・モデルの版・出典の確認日と `lastmod`・扱わない領域の語。
体験や主観の表現は止めない）。回帰テストは `tests/fixtures/valid-example.md` を壊して `npm run test:checks` で回す。

- 見出しは 9 節で固定: できたもの → 完成形の全体像 → なぜこの組み合わせか → 最初に自分ですること → Claude がしたこと（Codex が作ったなら Codex）→
  同じものを自分の環境で動かす → 判断と気づき → 制約と撤収 → 出典
- 冒頭の 1 段落は定型: 「この作例は Claude が作り、判断と確認は私が行いました。成果物: [リポジトリ](https://github.com/kwrkb/kurabebako-example-<slug>) / [公開ページ](URL)」。
  AI は製品名（Claude / Codex）で書き、モデルの版は書かない。AI を著者欄に置かず、本文の冒頭で開示する
- 語り手は人間の「私」。判断は「私は〜」、制作は「Claude は〜」と主語を付けて書き分ける。主観は「なぜこの組み合わせか」と「判断と気づき」に集め、
  手順の節は「実行したコマンド → 期待する結果」の事実だけにする
- 数字は「完成形の全体像」の表と「制約と撤収」にだけ置き、他の節は部品の比較記事の列名で指す。事実には出典の番号か、リポジトリのコミット・ログへのリンクを付ける
- 現物は冒頭にリンクし、埋め込める成果物は埋め込む。コード全文はリポジトリに置き、本文は抜粋だけ。「同じものを自分の環境で動かす」は 3 手順以内
- 成果物は `kwrkb/kurabebako-example-<slug>`（public、1 作例 1 リポジトリ。作る前にユーザーの承認）。公開先の既定は GitHub Pages で、
  サーバー側の処理がある作例だけ Workers（`<slug>.kurabebako.com` の 1 段。サイトの `wrangler.jsonc` とは別プロジェクト）。
  動き続けるデモは記事の理解に要るものだけにし、作った時点で desk の `teardown.md` に 1 行。鍵は作例専用に発行し、本番の鍵・DNS に触らない
- PR 表記・出典の書式・内部リンク・文体（です・ます、改行の位置）は比較記事と同じ。公開時に部品の比較記事側から作例へリンクを足し、desk の `examples.md` を更新する
- トップの一覧には比較記事と並んで出る（`hugo.toml` の `mainSections`）。メニューは「作例」

## 作業机リポジトリ

記事のバックログ・記事ごとの調査メモ・観測データ（Search Console、PV、収益）・ASP の申請状況・
生成画像の作業場は、このリポジトリではなく `~/Code/kurabebako-desk`（`kwrkb/kurabebako-desk`、private）に置く。
本番に出ない運用データを、デプロイされるリポジトリに混ぜないため。
記事を書く前に desk の `backlog.md` で線引きを判定し、調査の生素材を `research/<slug>/` に残す。
Claude Code からは `claude --add-dir ~/Code/kurabebako-desk` で参照する。

## 秘匿事項

README・設定ファイル・コミットメッセージに勤務先が特定される情報を含めない。

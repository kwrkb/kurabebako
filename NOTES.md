# NOTES

内部構造の索引。**揮発的で鮮度は保証しない。** 仕様ではないので、
こことコードが食い違ったらコードが正しい。

## どこから読むか

| 知りたいこと | 見る場所 |
| --- | --- |
| ビルド〜デプロイの全体像 | `CLAUDE.md` の「アーキテクチャ」 |
| ビルドツールの版 | `build.sh` 冒頭の `HUGO_VERSION`（唯一の定義箇所） |
| 配信の挙動（404・末尾スラッシュ・ドメイン） | `wrangler.jsonc` の `assets` と `workers_dev`。平文 http から https への 301 だけはリポジトリの外で、Cloudflare の SSL/TLS → Edge Certificates の「Always Use HTTPS」（2026-09-07 に有効化。それまでは http が 200 を返し、Search Console に別 URL として出ていた） |
| サイト設定・テーマ読み込み | `hugo.toml` |
| アクセス解析のタグ | GA4 は `hugo.toml` の `services.googleAnalytics`、説明は `content/privacy.md`。Cloudflare Web Analytics は配信側で自動挿入 |
| GA4・Search Console（GSC）の API 観測 | 2026-09-19 から取得可能。手順は desk の `metrics/README.md`、実装は `metrics/fetch/fetch.py`。GA4 の PV・セッション・ユーザー数と、GSC のクリック・表示回数・CTR・掲載順位を CSV に保存する |
| 比較表の出典番号の折り返し | `layouts/_markup/render-table.html`（セルの `][` の間に `<wbr>` を挿入） |
| 記事の骨組み | 比較記事は `archetypes/posts.md`（`hugo new content posts/<slug>.md` が使う）、作例は `archetypes/examples.md`（`hugo new content examples/<slug>.md`） |
| テストの一覧と回し方 | `CLAUDE.md` の「コマンド」の表。実装は `tests/`、回すときの注意は下の「検査を回すときの注意」 |
| アフィリエイト案件の台帳 | `data/affiliates.toml`（id → 表示名・URL） |
| PR 表記・リンクボタン・ランキング | `layouts/_shortcodes/{pr,cta,ranking}.html`、見た目は `assets/css/extended/affiliate.css` |
| 棒グラフ・SVG 図 | `layouts/_shortcodes/{bars,svg}.html`、見た目は `assets/css/extended/charts.css`。SVG 本体は `assets/figures/`（比較記事の分岐図は `<slug>-flow.svg`、作例の構成図は `<slug>-arch.svg`） |
| OGP 画像 | `static/images/og/<slug>.jpg`（記事の `cover.image`、hidden）。作り方は 2 通りで、最近の記事は desk の `images/draw-<slug>.py`（Pillow で描画）→ `images/og.py`（1200x630 の JPEG にしてサイト側へ置く）。画像生成を使う `images/gen.sh` も最後に `og.py` を呼ぶ |
| 作例の本文に載せる画像（受信画面などの証拠） | `static/images/examples/<slug>/`。元のスクリーンショットと切り出しの記録は desk の `research/<slug>/` |
| 記事の規約違反をビルドで止める仕組み | `layouts/_partials/extend_post_content.html`（本文描画後の検査。作例は同じ partial から `example_checks.html` に分かれる）、`site_checks.html`（トップ描画時のサイト全体の検査）と各 shortcode の `errorf` |
| 記事が 1 本だけのタグ・カテゴリの noindex | 判定は `layouts/_partials/thin_term.html`。`extend_head.html`（robots の meta）と `layouts/sitemap.xml`（sitemap から外す）の両方が呼ぶ |
| なぜその構成なのか | `LESSONS.md`、各設定ファイルのコメント |

## テーマの実体の場所

テーマは Hugo Modules で読み込むため、リポジトリ内に実体が無い（`themes/` は空のまま）。
Go のモジュールキャッシュではなく **Hugo 独自のキャッシュ**に展開される。パスの取得:

```bash
hugo config mounts | grep -o '"dir": "[^"]*adityatelange[^"]*"'
```

大文字を含むモジュールパスはキャッシュ上で `!` エスケープされる（`hugo-PaperMod` →
`hugo-!paper!mod`）ため、`ls` のグロブでは見つけにくい。上のコマンドで引くのが確実。

テンプレートを上書きしたいときは、このディレクトリを編集せず
リポジトリの `layouts/` に同じ相対パスでファイルを置く。

## 出力の形

- 記事は `public/posts/<slug>/index.html`（末尾スラッシュ前提）
- タクソノミは `public/tags/<slug>/`、`public/categories/<slug>/`
  slug は英語で書く規約（`CLAUDE.md` 参照）。表示名は `content/tags/<slug>/_index.md` の
  `title` で与える。この2つは独立していて、URL を変えずに表示名だけ直せる
- `404.html` はテーマの `layouts/404.html` から生成される。
  これが無いと配信側の 404 設定が効かない
- ページネーションは1ページ目も `page/1/` を生成する（エイリアス扱い）

## 記事の検査の流れ

shortcode は本文中の出現順に処理され、`.Page.Store` に印を残す。
`pr` が `prDeclared`、`cta` / `ranking` が `hasAffiliate` を立てる。
`cta` / `ranking` は `prDeclared` が無ければその場で `errorf`（＝PR 表記より先にリンクが出るのを防ぐ）。
本文描画後にテーマが呼ぶ `extend_post_content.html` で、`prDeclared` だけ立っている記事と
HTML コメントが残っている記事を `errorf` で止める。

同じ partial で、`content/posts/` の単ページにだけ「記事の型」の検査を掛ける（about / privacy / contact は対象外）。
見るのは front matter の必須 5 キー（`front_matter.html` がファイルを読み直す。Hugo が date や summary を補うため
`.Params` では「書いてあるか」を判定できない）、slug / tags / categories が英小文字・数字・ハイフンであること、
H2 が型の節と同じ順で並ぶこと（「よくある質問」だけは任意で、用途別の選び方と出典の間に置ける）、「比較表」節の最初の表が 7 列で各行に `verified` shortcode があること、
区分が run / spec / calc であること（1 つのセルに複数可。辞書と検証は `verified_badges.html` で、`fit` shortcode と共用）、calc を使う記事の「計算の前提と式」と複数区分を並べる記事の「検証区分の内訳」（どちらも「比較の前提」節の項目）、結論の早見表の列と「対象」セルのアンカーリンク、体験や主観を示す表現と扱わない領域の語が無いこと。
「出典」節は `source_checks.html` が見る（連番・URL・`— YYYY-MM-DD 確認`・本文の `[n]` の範囲・`lastmod` が最新の確認日より古くないこと）。
`front_matter.html` と `source_checks.html` は作例の検査と共用。`.RawContent` は CRLF の記事もあるので `\r` を落としてから正規表現を掛ける。

`content/examples/` の単ページ（作例）には比較記事の検査を掛けず、同じ partial が `example_checks.html` を呼ぶ。
見出しの構成が別（9 節）で、体験や主観の表現を止めないため。HTML コメントが残っている記事を止めるのは共通で、
判定は `.RawContent` に `<!--` があるかどうかだけなので、コード例や説明として書いた `<!--` でも止まる（HTML のコメントに触れるときは言葉で言い換える）。

検査の動作確認は、`draft = true` で違反を 1 つ入れた記事を `content/posts/` に置き `hugo -D` を実行する
（`--quiet` を付けると ERROR 行ごと消えるので付けない）。`date` が現在時刻より後だと記事自体が
ビルド対象から外れて検査も走らないので、過去の日時にする。確認したら記事を消す。

未来日付や expiryDate で記事がビルド対象から外れるケースは、ページが無いので上の検査では拾えない。
`extend_head.html` がトップページの描画時に 1 回だけ `site_checks.html` を呼び、`content/posts/` の
`.md`（`_index.md` 以外）のうち `draft = true` でないものが `site.RegularPages` に無ければ止める。
`npm run dev` は `--buildFuture` 付きなので通り、本番ビルドで止まる。動作確認は `draft = false` で
未来日付の記事を置いて `hugo` を実行する。

`errorf` はビルドを失敗にするが、その場でテンプレートの実行を止めない。
後続が nil で落ちて本命のエラーが埋もれないよう、`affiliate.html` は未登録 id でも仮の値を返す。

shortcode を連続する行に書くと、Markdown 側で1つの段落として扱われ `<p>` の中に
`<div>` が入る。前後を空行で区切ると解消する。

## 検査を回すときの注意

- `npm run test:checks`（`npm run check` にも含まれる）は、壊した記事を `content/posts/` と `content/examples/` に一時的に置いてビルドを繰り返す。
  同じ時間に `npm run dev`（`hugo server`）を動かしていると、その記事を拾って「Hugo Server: Error」（500）になる。
  検査が終われば一時ファイルは消えて戻るので、表示の確認は検査の後にする
- draft の記事は本番と同じビルドに出ないので、`npm run check` では検査されない。公開前に見るときは draft を含めた出力を別の場所に作って渡す:
  `hugo --buildDrafts --destination .cache/draft-check` → `node tests/link-check.js .cache/draft-check` → `npm run test:layout -- .cache/draft-check`
  （型の検査はこのビルド自体で走る）
- `tests/layout-check.js` の横はみ出しの検査は `posts` と `examples` の両方を回るが、`--shots <slug>` の撮影は `/posts/<slug>/` だけが対象で、作例は撮れない。
  作例の見た目は `npm run dev` をブラウザで開いて確かめる（幅 375px と明・暗の配色）

## 空のまま置いているディレクトリ

`i18n/` `themes/`

`static/` には favicon 一式（直下の 5 ファイル）、採用済み OGP 画像（`static/images/og/`）、作例の本文の画像（`static/images/examples/`）がある。

git は空ディレクトリを追跡しないため、clone 直後には存在しない。
Hugo は無いディレクトリを無視するのでビルドには影響しない。

## ビルドログの読み方

`node build.js` では、導入済みの Hugo が固定版と一致すればダウンロードを省略し、
版の表示 → 出力の掃除 → ビルドの順で進む。次の行はそれぞれ 1 回だけ出る。

```
Logging tool versions...
Cleaning output directory...
Building the project...
```

`Pages` の数が前回より減っていたら、記事が除外されている可能性がある
（未来日付・`draft = true` など）。

## 既知の警告

2026-09-19 の `node build.js` は成功し、非推奨警告が 3 件出た。
`.Language.LanguageDirection` / `.Language.LanguageCode` の 2 件はテーマ内の古い変数名によるもの。
加えて `.Site.Data` の警告が出る。自前の `layouts/_partials/affiliate.html` にも
`site.Data.affiliates` の使用箇所があるため、対応時はテーマだけでなくこの partial も確認する。
言語関連の出所の確認:

```bash
grep -rn "LanguageDirection\|LanguageCode" "$(hugo config mounts | grep -o '"dir": "[^"]*adityatelange[^"]*"' | sed 's/"dir": "//; s/"$//')/layouts"
```

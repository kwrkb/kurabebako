#!/usr/bin/env node
//------------------------------------------------------------------------------
// 記事の型の検査（layouts/_partials/extend_post_content.html）の回帰テスト。
//
//   npm run test:checks
//
// 検査は Hugo のテンプレートの中にあり、単体では呼べない。そこで fixtures/valid.md（比較記事）と
// fixtures/valid-example.md（作例）を 1 か所ずつ壊した記事を content/posts/ か content/examples/ に一時的に置き、
// サイトごとビルドして「通る / この文言で止まる」を確かめる。contentDir を差し替えないのは、検査が
// content/ を決め打ちで読み直しており（front matter の検査と site_checks.html）、
// 本番と同じ経路を通さないと試したことにならないため。同じ理由で Hugo は build.sh と同じ環境
// （TZ=Asia/Tokyo と HUGO_CACHEDIR=.cache/hugo）で起動する（2026-11-09 の監査 CI-03）。
// 通るケースのうち広告リンク（pr / cta / ranking）のものは、終了コードだけでなく生成 HTML に
// rel="sponsored" のリンク・計測画像・PR 表記が出る / 出ないも読む（同 TEST-01）。
//
// 一時ファイルは finally で消す。途中で強制終了して残っても、.gitignore に入れてあるのでコミットには混ざらない。
// ただし Hugo はファイルがあれば読むので、本番の入口（build.sh）は残骸があるとビルドを止める（2026-11-06 の監査 F02）。
// 出力は一時ディレクトリに向け、public/ には触れない。
//------------------------------------------------------------------------------
"use strict";

const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { parseAffiliates } = require("./gate-lib.js");

const root = path.resolve(__dirname, "..");
// セクションごとの正常なフィクスチャと一時ファイルの置き場。作例（content/examples/）は比較記事と別の型で、
// 検査も別（layouts/_partials/example_checks.html）なので、ケースに section を書いて切り替える
const fixtures = {
  posts: fs.readFileSync(path.join(__dirname, "fixtures", "valid.md"), "utf8").replace(/\r/g, ""),
  examples: fs.readFileSync(path.join(__dirname, "fixtures", "valid-example.md"), "utf8").replace(/\r/g, ""),
};
const targets = {
  posts: path.join(root, "content", "posts", "zz-fixture-post-checks.md"),
  examples: path.join(root, "content", "examples", "zz-fixture-post-checks.md"),
};

// 置換が空振りすると「壊していない記事が通った」だけのテストになるので、必ず確かめる
function swap(src, from, to) {
  if (!src.includes(from)) {
    throw new Error(`フィクスチャに置換対象がありません: ${JSON.stringify(from)}`);
  }
  return src.replace(from, to);
}

const RUN = "{{< verified run >}}";
const SPEC = "{{< verified spec >}}";
const noBadge = (s) => swap(s, `| ${SPEC} |`, "| 仕様 |");
const CALC = "{{< verified calc >}}";
const noRun = (s) => swap(s, RUN, SPEC);
// 区分セルを差し替える。valid.md の 1 行目（サンプル A）は run、2 行目（サンプル B）は spec
const kindA = (s, kinds) => swap(s, `| ${RUN} |`, `| {{< verified ${kinds} >}} |`);
const kindB = (s, kinds) => swap(s, `| ${SPEC} |`, `| {{< verified ${kinds} >}} |`);
// 「比較の前提」節に足す項目。計算（calc）と複数区分を使う記事に要る
const PREMISE = "- 対象に含めたもの: サンプル A と B です。\n";
const withCalcNote = (s) => swap(s, PREMISE, PREMISE + "- 計算の前提と式: 現行の料金が続くと仮定し、取得料 + 更新料 × 9 年で求めます [1]。\n");
const withMultiNote = (s) => swap(s, PREMISE, PREMISE + "- 検証区分の内訳: 料金は仕様、10 年の総額は計算です。\n");
const noTable = (s) => s.split("\n").filter((line) => !line.startsWith("|")).join("\n");

const E_BADGE = "比較表の「検証区分」列に";
const E_KIND = "区分は run / spec / calc のみ";
const E_ORDER = "run → spec → calc の順に並べてください";
const E_CALC_NOTE = "「- 計算の前提と式:」の項目がありません";
const E_MULTI_NOTE = "「- 検証区分の内訳:」の項目がありません";
const E_TABLE = "「比較表」節に表がありません";
const E_H2 = "H2 の構成が型と違います";
const E_SEG = "「比較表」節を切り出せません";
const E_VOICE = "体験や主観を示す表現があります";
const E_YMYL = "扱わない領域（YMYL）の語があります";
const E_FAQ_POS = "「## よくある質問」は「## 用途別の選び方」と「## 出典」の間にだけ置けます";
const E_FAQ_Q = "「？」で終わる質問文にしてください";
const E_FIT_KIND = "fit: 区分は run / spec / calc のみ";
const E_FIT_ROWS = "fit には「向く:」と「向かない:」の 2 行が要ります";
const E_QUICK_LINK = "結論の早見表の「対象」セルは詳細の見出しへのアンカーリンク";
const E_QUICK_COLS = "結論の早見表の列が型と違います";

// 作例の検査（example_checks.html）の文言
const E_EX_H2 = "H2 の構成が作例の型と違います";
const E_EX_LEAD = "冒頭に定型の 1 段落がありません";
const E_EX_REPO = "成果物のリポジトリ";
const E_EX_AI = "5 節目の見出し";
const E_EX_MODEL = "モデルの版が書かれています";
const E_EX_SRC = "出典の行末は";
const ex = (c) => ({ section: "examples", ...c });

// 広告リンク。台帳（data/affiliates.toml）の実際の案件から、paused の無いものと有るものを 1 つずつ選ぶ。
// テスト用の id を台帳に置かないのは、台帳が privacy.md の一覧と checkPublication の突き合わせの対象でもあるため
// （台帳の変更でここが壊れる結合は受け入れる。paused の案件が無いときは paused のケースを skip する）
const ledger = parseAffiliates(fs.readFileSync(path.join(root, "data", "affiliates.toml"), "utf8"));
const ACTIVE_ID = Object.values(ledger).find((a) => a.name && !a.paused)?.id;
const PAUSED_ID = Object.values(ledger).find((a) => a.name && a.paused)?.id;
if (!ACTIVE_ID) throw new Error("data/affiliates.toml に paused の無い案件が 1 つも無いので、広告リンクのケースを組めません");
const PR = "{{< pr >}}\n\n";
const withPr = (s) => swap(s, "## 結論\n", PR + "## 結論\n");
const withCta = (s, id) => swap(s, "- **料金体系**: 無料です。\n", `- **料金体系**: 無料です。\n\n{{< cta "${id}" >}}\n`);
const withRanking = (s, lines) => swap(s, "- **料金体系**: 無料です。\n", `- **料金体系**: 無料です。\n\n{{< ranking >}}\n${lines}\n{{< /ranking >}}\n`);
const paused = (c) => ({ ...c, skip: PAUSED_ID ? "" : "台帳に paused の案件が無い" });

// 結論の早見表。valid.md には入れず、「## 比較表」の直前に差し込む
const quick = (target) => `| こういう条件なら | 対象 | 決め手 |\n| --- | --- | --- |\n| 無料で試したい | ${target} | 「無料枠」列 |\n\n`;

// 任意の「よくある質問」節と要点カード（fit）。valid.md には入れず、ここで差し込む
const FAQ = "## よくある質問\n\n### 無料で使えますか？\n\nサンプル A は無料です。\n\n";
const fit = (kind, body) => `{{< fit ${kind} >}}\n${body}\n{{< /fit >}}\n\n`;
const video = (args) => `{{< video ${args} >}}\n\n`;
const VIDEO_SRC = fs.readdirSync(path.join(root, "static", "videos")).find((f) => f.endsWith(".mp4"));
const FIT_BODY = "向く: 試すだけの用途\n向かない: 上限を超える用途";

// expect: null = ビルドが通る / 配列 = ビルドが止まり、どの文言もログに出る
// html: 通るケースで生成 HTML に含まれる文字列（has）・含まれない文字列（not）・出現回数（count）
const cases = [
  { name: "正常な記事", make: (s) => s, expect: null },
  { name: "CRLF の正常な記事", make: (s) => s.replace(/\n/g, "\r\n"), expect: null },
  { name: "見出し末尾に半角スペース（正常な表）", make: (s) => swap(s, "## 比較表\n", "## 比較表 \n"), expect: null },
  { name: "見出し末尾にタブ（正常な表）", make: (s) => swap(s, "## 比較表\n", "## 比較表\t\n"), expect: null },
  { name: "「## 出典」の末尾に半角スペース", make: (s) => swap(s, "## 出典\n", "## 出典 \n"), expect: null },

  // ここから 2 つが今回の回帰。修正前は切り出しが空振りして、どちらも黙って通っていた
  // （末尾の「全角スペース」も同じ経路で通っていた）
  {
    name: "見出し末尾に半角スペース + 検証区分の無い行",
    make: (s) => noBadge(swap(s, "## 比較表\n", "## 比較表 \n")),
    expect: [E_BADGE],
  },
  // 2026-12-18 に「実行が 1 つも無いと止まる」検査を外した（主役はどの区分でもよい）。以前は E_RUN で止まっていたケース
  {
    name: "見出し末尾にタブ + 全行 spec（実行なしでも通る）",
    make: (s) => noRun(swap(s, "## 比較表\n", "## 比較表\t\n")),
    expect: null,
  },
  {
    name: "「## 比較の前提」の末尾に半角スペース + 表なし",
    make: (s) => noTable(swap(s, "## 比較の前提\n", "## 比較の前提 \n")),
    expect: [E_TABLE],
  },

  { name: "検証区分の無い行", make: noBadge, expect: [E_BADGE] },
  { name: "全行 spec（実行なしでも通る）", make: noRun, expect: null, html: { has: ['class="verified verified-spec"'], not: ["verified-run"] } },

  // 検証区分は run / spec / calc の 3 つ。1 つのセルに複数並べてよい（run → spec → calc の順）。
  // calc を使う記事は「計算の前提と式」、複数区分を並べる記事は「検証区分の内訳」を「比較の前提」に書く
  {
    name: "全行 calc（前提の項目あり）",
    make: (s) => withCalcNote(kindB(kindA(s, "calc"), "calc")),
    expect: null,
    html: { has: ['class="verified verified-calc">計算</span>'], not: ["verified-run", "verified-spec"] },
  },
  { name: "calc を使い、計算の前提と式の項目が無い", make: (s) => kindB(s, "calc"), expect: [E_CALC_NOTE] },
  {
    name: "run / spec calc の混在（両方の項目あり）",
    make: (s) => withMultiNote(withCalcNote(kindB(s, "spec calc"))),
    expect: null,
    html: { has: ['<span class="verified verified-spec">仕様</span><span class="verified verified-calc">計算</span>', "verified-run"] },
  },
  { name: "複数区分を並べ、内訳の項目が無い", make: (s) => kindA(s, "run spec"), expect: [E_MULTI_NOTE] },
  { name: "複数区分 + calc で、内訳の項目だけ無い", make: (s) => withCalcNote(kindB(s, "spec calc")), expect: [E_MULTI_NOTE] },
  { name: "3 区分とも並べる（両方の項目あり）", make: (s) => withMultiNote(withCalcNote(kindA(s, "run spec calc"))), expect: null },
  { name: "未知の区分", make: (s) => kindB(s, "done"), expect: [E_BADGE, `verified: ${E_KIND}`] },
  { name: "区分の順が違う", make: (s) => withMultiNote(withCalcNote(kindB(s, "calc spec"))), expect: [E_ORDER] },
  { name: "区分の重複", make: (s) => withMultiNote(kindA(s, "run run")), expect: [E_ORDER] },
  { name: "区分の引数が無い", make: (s) => swap(s, `| ${SPEC} |`, "| {{< verified >}} |"), expect: [E_BADGE] },
  {
    name: "凡例に書いた verified calc は数えない",
    make: (s) => swap(s, PREMISE, PREMISE + `- 検証区分の意味: ${CALC} = 仮定を置いて算出した値。\n`),
    expect: null,
  },
  { name: "比較表が存在しない（節はある）", make: noTable, expect: [E_TABLE] },
  {
    name: "比較表が存在しない（節ごと無い）",
    make: (s) => swap(noTable(s), "## 比較表\n", ""),
    expect: [E_H2, E_SEG],
  },
  // 語の一覧による検査。壊した記事は content/posts/ に一時的に置くだけで、本番には出ない
  {
    name: "体験表現（本文）",
    make: (s) => swap(s, "無料です。", "無料です。実際に使ってみたところ快適でした。"),
    expect: [E_VOICE, "使ってみ"],
  },
  {
    name: "体験表現（summary）",
    make: (s) => swap(s, "summary = '記事の型の検査", "summary = 'おすすめを紹介します。記事の型の検査"),
    expect: [E_VOICE, "おすすめ"],
  },
  {
    name: "扱わない領域の語（本文）",
    make: (s) => swap(s, "試すだけなら → サンプル A。", "試すだけなら → サンプル A。転職を考えている人にも向きます。"),
    expect: [E_YMYL, "転職"],
  },
  { name: "辞書の語に似た語は通る（稼働・クレジットカード）", make: (s) => swap(s, "無料です。", "無料です。常時稼働で、クレジットカードの登録は不要です。"), expect: null },
  {
    name: "見出し末尾に全角スペース",
    make: (s) => swap(s, "## 比較表\n", "## 比較表　\n"),
    expect: [E_H2, E_SEG],
  },
  // 任意の「よくある質問」節。用途別の選び方と出典の間にだけ置ける
  { name: "よくある質問が用途別の選び方と出典の間", make: (s) => swap(s, "## 出典\n", FAQ + "## 出典\n"), expect: null },
  { name: "よくある質問が比較表の前", make: (s) => swap(s, "## 比較表\n", FAQ + "## 比較表\n"), expect: [E_FAQ_POS] },
  {
    name: "よくある質問の見出しが？で終わらない",
    make: (s) => swap(s, "## 出典\n", "## よくある質問\n\n### 無料で使えるか\n\nサンプル A は無料です。\n\n## 出典\n"),
    expect: [E_FAQ_Q],
  },
  // 要点カード fit。引数は run / spec / calc（複数可）、行は「向く:」「向かない:」の 2 行
  { name: "fit を正しく使う", make: (s) => swap(s, "- **料金体系**", fit("run", FIT_BODY) + "- **料金体系**"), expect: null },
  { name: "fit の引数が run / spec / calc 以外", make: (s) => swap(s, "- **料金体系**", fit("done", FIT_BODY) + "- **料金体系**"), expect: [E_FIT_KIND] },
  { name: "fit の引数が無い", make: (s) => swap(s, "- **料金体系**", "{{< fit >}}\n" + FIT_BODY + "\n{{< /fit >}}\n\n- **料金体系**"), expect: ["fit: 区分がありません"] },
  {
    name: "fit calc（前提の項目あり）",
    make: (s) => withCalcNote(swap(s, "- **料金体系**", fit("calc", FIT_BODY) + "- **料金体系**")),
    expect: null,
    html: { has: ['<div class="fit">', 'class="verified verified-calc">計算</span>'], not: ["fit-multi"] },
  },
  { name: "fit calc で、計算の前提と式の項目が無い", make: (s) => swap(s, "- **料金体系**", fit("calc", FIT_BODY) + "- **料金体系**"), expect: [E_CALC_NOTE] },
  {
    name: "fit run calc（両方の項目あり）",
    make: (s) => withMultiNote(withCalcNote(swap(s, "- **料金体系**", fit("run calc", FIT_BODY) + "- **料金体系**"))),
    expect: null,
    html: { has: ['<div class="fit fit-multi">'] },
  },
  { name: "fit run spec で、内訳の項目が無い", make: (s) => swap(s, "- **料金体系**", fit("run spec", FIT_BODY) + "- **料金体系**"), expect: [E_MULTI_NOTE] },
  { name: "fit の区分の順が違う", make: (s) => withMultiNote(swap(s, "- **料金体系**", fit("spec run", FIT_BODY) + "- **料金体系**")), expect: [E_ORDER] },
  { name: "fit に「向かない:」が無い", make: (s) => swap(s, "- **料金体系**", fit("spec", "向く: 試すだけの用途") + "- **料金体系**"), expect: [E_FIT_ROWS] },

  // 動画 video。static/videos/ の実物（動画と同じ名前のポスター）を引く。テスト用の動画は置かない
  { name: "video を正しく使う", make: (s) => swap(s, "- **料金体系**", video(`src="${VIDEO_SRC}" alt="実行ログの再生"`) + "- **料金体系**"), expect: null,
    html: { has: ['class="figure-video"', 'preload="none"', `poster="/videos/${VIDEO_SRC.replace(/\.mp4$/, ".jpg")}"`] } },
  { name: "video の動画ファイルが無い", make: (s) => swap(s, "- **料金体系**", video('src="no-such-video.mp4" alt="実行ログの再生"') + "- **料金体系**"), expect: ["video: static/videos/no-such-video.mp4 が見つかりません"] },
  { name: "video に alt が無い", make: (s) => swap(s, "- **料金体系**", video(`src="${VIDEO_SRC}"`) + "- **料金体系**"), expect: ["video: alt（動画の内容の説明）を書いてください"] },
  { name: "早見表の対象がアンカーリンク", make: (s) => swap(s, "## 比較表\n", quick("[サンプル A](#サンプル-a)") + "## 比較表\n"), expect: null },
  { name: "早見表の対象がリンクでない", make: (s) => swap(s, "## 比較表\n", quick("サンプル A") + "## 比較表\n"), expect: [E_QUICK_LINK] },
  {
    name: "早見表の列が型と違う",
    make: (s) => swap(s, "## 比較表\n", "| 条件 | 対象 |\n| --- | --- |\n| 無料で試したい | [サンプル A](#サンプル-a) |\n\n## 比較表\n"),
    expect: [E_QUICK_COLS],
  },

  // 2026-11-06 の監査で見つかった検査の穴（F01 / F03 / F12 / F13 / F14 / F15）。修正前はいずれも黙って通っていた
  {
    name: "本文のコード例に draft = true があっても公開記事（site_checks の draft 判定は front matter だけ）",
    make: (s) => swap(s, "- **料金体系**: 無料です。", "- **料金体系**: 無料です。\n\n```toml\ndraft = true\n```"),
    expect: null,
  },
  { name: "summary が空（注釈付き）", make: (s) => s.replace(/^summary = .*$/m, "summary = '' # あとで書く"), expect: ["summary が空です"] },
  {
    name: "type を上書きして型検査を外す",
    make: (s) => swap(swap(s, "draft = false\n", "draft = false\ntype = 'page'\n"), "## 比較表\n", "## Invalid\n"),
    expect: ["front matter の type を上書きしています"],
  },
  // 区分はセルの中だけで見る（2026-11-06 の監査 F03。以前は行全体・節全体で探していて、表の外に置けば通っていた）
  {
    name: "区分セルが文字で、表の外に verified がある",
    make: (s) => swap(noBadge(s), "2026-09-01 時点の公式情報に基づく。", "2026-09-01 時点の公式情報に基づく。凡例: {{< verified spec >}} は仕様。"),
    expect: [E_BADGE],
  },
  { name: "比較表の行が 7 列でない", make: (s) => swap(s, "| {{< verified run >}} | [1] |", "| {{< verified run >}} | [1] | 備考 |"), expect: ["7 列になっていません"] },
  { name: "検証区分が別の列にある", make: (s) => swap(s, "| アカウント | {{< verified run >}} | [1] |", "| {{< verified run >}} | アカウント | [1] |"), expect: ["「検証区分」列に"] },
  { name: "出典の行に URL が無い", make: (s) => swap(s, "[Example Domain](https://example.com/)", "Example Domain"), expect: ["出典の行に URL がありません"] },
  { name: "出典の確認日が実在しない", make: (s) => swap(s, "— 2026-09-01 確認", "— 2026-02-31 確認"), expect: ["実在しない日付"] },
  { name: "本文の出典番号に対応する出典が無い", make: (s) => swap(s, "| {{< verified spec >}} | [1] |", "| {{< verified spec >}} | [999] |"), expect: ["出典番号 [999] に対応する出典がありません"] },
  { name: "出典の番号が 1 から始まらない", make: (s) => swap(s, "1. [Example Domain]", "2. [Example Domain]"), expect: ["連番になっていません"] },
  { name: "bars の数値がすべて 0 でも通る", make: (s) => swap(s, "## 比較の前提\n", "{{< bars unit=\"円\" >}}\nサンプル A: 0\nサンプル B: 0\n{{< /bars >}}\n\n## 比較の前提\n"), expect: null },

  // 2026-11-09 の監査（BUG-02 / TEST-01 / TEST-03）。front matter の読み方・site_checks・広告リンクの約束を壊して確かめる
  {
    name: "[params] の下の draft = true はトップレベルの draft ではない（Hugo は公開する。必須キーの検査で止める）",
    make: (s) => swap(swap(s, "draft = false\n", ""), "tags = []\n", "tags = []\n[params]\ndraft = true\n"),
    expect: ["front matter に draft がありません"],
  },
  { name: "date が未来（Hugo が黙って外す記事を site_checks が止める）", make: (s) => swap(s, "date = '2026-09-01T00:00:00+09:00'", "date = '2099-01-01T00:00:00+09:00'"), expect: ["draft ではないのにビルド対象に入っていません"] },
  { name: "expiryDate を過ぎている", make: (s) => swap(s, "draft = false\n", "draft = false\nexpiryDate = '2020-01-01'\n"), expect: ["draft ではないのにビルド対象に入っていません"] },
  {
    name: "pr の後に cta（PR 表記と rel=sponsored のリンクが出る）",
    make: (s) => withCta(withPr(s), ACTIVE_ID),
    expect: null,
    html: { has: ['class="pr-notice"'], count: { 'rel="sponsored': 1 } },
  },
  { name: "cta が pr より前", make: (s) => swap(withCta(s, ACTIVE_ID), "## 出典\n", PR + "## 出典\n"), expect: ["cta より前に"] },
  { name: "pr だけあって広告リンクが無い", make: withPr, expect: ["があるのに cta / ranking がありません"] },
  { name: "未登録の案件 id", make: (s) => withCta(withPr(s), "zz-not-registered"), expect: ["登録されていません"] },
  paused({
    name: "paused の cta は pr なしで通り、リンク・計測画像・PR 表記を出さない",
    make: (s) => withCta(s, PAUSED_ID),
    expect: null,
    html: { has: ["cta-paused"], not: ['rel="sponsored', "cta-pixel", "pr-notice"] },
  }),
  paused({
    name: "ranking に有効と paused が混ざる（有効の分だけリンク、paused は注意書き）",
    make: (s) => withRanking(withPr(s), `${ACTIVE_ID}: 理由 A\n${PAUSED_ID}: 理由 B`),
    expect: null,
    html: { has: ["cta-paused", 'class="ranking"', 'class="pr-notice"'], count: { 'rel="sponsored': 1 } },
  }),
  paused({
    name: "ranking が全部 paused なら pr なしで通り、リンクを出さない",
    make: (s) => withRanking(s, `${PAUSED_ID}: 理由 B`),
    expect: null,
    html: { has: ["cta-paused"], not: ['rel="sponsored', "pr-notice"] },
  }),
  { name: "ranking が pr より前", make: (s) => withRanking(s, `${ACTIVE_ID}: 理由 A`), expect: ["ranking より前に"] },
  { name: "ranking の行が「案件id: 理由」でない", make: (s) => withRanking(withPr(s), "理由だけの行"), expect: ["ranking の各行は"] },

  // 作例（content/examples/）。比較記事の検査は掛からず、作例の検査だけが掛かる
  ex({ name: "作例: 正常", make: (s) => s, expect: null }),
  ex({ name: "作例: CRLF の正常な記事", make: (s) => s.replace(/\n/g, "\r\n"), expect: null }),
  ex({
    name: "作例: 体験や主観の表現があっても通る（判断の理由に主観を入れてよい）",
    make: (s) => swap(s, "私は無料で始められる点で選びました。", "私は無料で始められる点で選びました。使ってみて快適だったのでおすすめです。"),
    expect: null,
  }),
  ex({ name: "作例: H2 が欠ける", make: (s) => swap(s, "## 判断と気づき\n", ""), expect: [E_EX_H2] }),
  ex({ name: "作例: H2 の順番が違う", make: (s) => swap(swap(s, "## 制約と撤収\n", "## 一時\n"), "## 判断と気づき\n", "## 制約と撤収\n").replace("## 一時\n", "## 判断と気づき\n"), expect: [E_EX_H2] }),
  ex({ name: "作例: 冒頭の定型に AI の製品名が無い", make: (s) => swap(s, "この作例は Claude が作り、", "この作例は AI が作り、"), expect: [E_EX_LEAD] }),
  ex({
    name: "作例: 冒頭にリポジトリのリンクが無い",
    make: (s) => swap(s, "https://github.com/kwrkb/kurabebako-example-fixture", "https://example.com/"),
    expect: [E_EX_REPO],
  }),
  ex({ name: "作例: 冒頭の AI 名と 5 節目の見出しが違う", make: (s) => swap(s, "## Claude がしたこと", "## Codex がしたこと"), expect: [E_EX_AI] }),
  ex({ name: "作例: Codex で揃っていれば通る", make: (s) => swap(swap(s, "この作例は Claude が作り", "この作例は Codex が作り"), "## Claude がしたこと", "## Codex がしたこと"), expect: null }),
  ex({
    name: "作例: モデルの版が書かれている",
    make: (s) => swap(s, "サンプル A で公開したページです。", "サンプル A で公開したページです。制作には Claude Opus 5.5 を使いました。"),
    expect: [E_EX_MODEL],
  }),
  ex({ name: "作例: 出典に確認日が無い", make: (s) => swap(s, " — 2026-10-23 確認", ""), expect: [E_EX_SRC] }),
  // 出典の構造の検査は比較記事と共通（source_checks.html）。作例側に写っていなかった 4 つ（2026-11-09 の監査 BUG-03）
  ex({ name: "作例: 出典の行に URL が無い", make: (s) => swap(s, "[サンプル A の料金](https://example.com/pricing)", "サンプル A の料金"), expect: ["出典の行に URL がありません"] }),
  ex({ name: "作例: 出典の確認日が実在しない", make: (s) => swap(s, "— 2026-10-23 確認", "— 2026-02-31 確認"), expect: ["実在しない日付"] }),
  ex({ name: "作例: 出典の番号が 1 から始まらない", make: (s) => swap(s, "1. [サンプル A の料金]", "3. [サンプル A の料金]"), expect: ["連番になっていません"] }),
  ex({ name: "作例: 本文の出典番号に対応する出典が無い", make: (s) => swap(s, "無料です [1]", "無料です [9]"), expect: ["出典番号 [9] に対応する出典がありません"] }),
  ex({
    name: "作例: 扱わない領域の語",
    make: (s) => swap(s, "サンプル A で公開したページです。", "サンプル A で公開したページです。転職にも向きます。"),
    expect: [E_YMYL, "転職"],
  }),
  ex({ name: "作例: HTML コメントが残っている", make: (s) => swap(s, "## できたもの\n", "<!-- 指示 -->\n\n## できたもの\n"), expect: ["本文に HTML コメントが残っています"] }),
];

function build(dest) {
  const r = spawnSync("hugo", ["--destination", dest, "--logLevel", "error"], {
    cwd: root,
    encoding: "utf8",
    timeout: 5 * 60_000,
    // build.sh と同じ環境。TZ は日付の判定、HUGO_CACHEDIR はモジュールの取得先（既定のユーザーの一時領域に取り直させない）
    env: { ...process.env, TZ: "Asia/Tokyo", HUGO_CACHEDIR: path.join(root, ".cache", "hugo") },
  });
  if (r.error) {
    throw r.error;
  }
  return { ok: r.status === 0, log: `${r.stdout}\n${r.stderr}` };
}

// 通るケースの生成 HTML を読む（has / not / count）。文言が合わなければ理由を返す
function checkHtml(html, spec) {
  for (const h of spec.has || []) if (!html.includes(h)) return `生成 HTML に ${h} が無い`;
  for (const h of spec.not || []) if (html.includes(h)) return `生成 HTML に ${h} がある`;
  for (const [h, n] of Object.entries(spec.count || {})) {
    const k = html.split(h).length - 1;
    if (k !== n) return `生成 HTML の ${h} が ${k} 個（期待 ${n}）`;
  }
  return "";
}

for (const target of Object.values(targets)) {
  if (fs.existsSync(target)) {
    console.error(`前回の一時ファイルが残っています。消してから実行してください: ${target}`);
    process.exit(1);
  }
}

const dest = fs.mkdtempSync(path.join(os.tmpdir(), "kurabebako-post-checks-"));
let failed = 0;
let skipped = 0;
try {
  for (const c of cases) {
    if (c.skip) {
      skipped += 1;
      console.log(`skip  ${c.name} — ${c.skip}`);
      continue;
    }
    const section = c.section || "posts";
    const target = targets[section];
    // 前のケースの生成 HTML を読まないよう、同じ slug の出力を先に消す（Hugo は出力先を掃除しない）
    const htmlFile = path.join(dest, section, "zz-fixture-post-checks", "index.html");
    fs.rmSync(htmlFile, { force: true });
    fs.writeFileSync(target, c.make(fixtures[section]));
    const { ok, log } = build(dest);
    // 壊した記事を次のケース（別セクション）に持ち越さない
    fs.rmSync(target, { force: true });
    let reason = "";
    if (c.expect === null) {
      if (!ok) reason = "通るはずのビルドが止まった";
      else if (c.html) reason = checkHtml(fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, "utf8") : "", c.html);
    } else if (ok) {
      reason = "止まるはずのビルドが通った";
    } else {
      const missing = c.expect.filter((m) => !log.includes(m));
      if (missing.length) reason = `期待した文言がログに無い: ${missing.join(" / ")}`;
    }
    if (reason) {
      failed += 1;
      console.log(`FAIL  ${c.name} — ${reason}`);
      console.log(log.trim().split("\n").map((l) => `      ${l}`).join("\n"));
    } else {
      console.log(`ok    ${c.name}`);
    }
  }
} finally {
  for (const target of Object.values(targets)) fs.rmSync(target, { force: true });
  fs.rmSync(dest, { recursive: true, force: true });
}

console.log(`\n${cases.length - failed - skipped} / ${cases.length - skipped} passed${skipped ? `（${skipped} skip）` : ""}`);
process.exit(failed ? 1 : 0);

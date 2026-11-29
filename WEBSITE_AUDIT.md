# YouthMappers AGU ウェブサイト現状分析・包括的レビュー

調査日：2026年11月29日（日本時間）  
対象：[公開サイト](https://furuhashilab.github.io/youthmappers4agu/)／[公開リポジトリ](https://github.com/furuhashilab/youthmappers4agu)

## 1. エグゼクティブサマリー

現行サイトは、HTML5 UP「Dimension」を利用した、背景動画と4つのメニューを持つ静的な団体紹介サイトである。団体名、設立時期、理念、メンバー、国際ネットワークの資料への入口は揃っている。GitHub上に翻訳、ロゴ、集合写真、発表資料、制作成果物が保存されている点も価値がある。

一方、現在の参加希望者や協働先が知りたい「いま何をしているか」「どう参加・連絡できるか」が不足する。**総合所見は2/5相当（定性的な判断であり、各点数の平均ではない）**。優先すべきは装飾の刷新より、問い合わせ導線の実用性、最新情報、活動実績、利用しやすさの回復である。

主要な課題は次のとおり。

1. **問い合わせフォームに配送先の実装が確認できない。** `action="#"` のPOSTフォームで、公開されたJavaScriptにも送信処理がない。実際の送信は実施していないが、閲覧者が問い合わせ可能と受け取るUIと実装が一致していない。
2. **団体紹介が2022年度のまま。** 調査時点の現役メンバー・活動予定・参加方法を判断できない。これはサイトの状態の評価であり、団体が活動していないという意味ではない。
3. **活動資産がサイトで十分に紹介されていない。** 翻訳は見える一方、2020年のポスターや2022年の制作成果への直接導線がない。OpenStreetMap欄は動画の見出しだけで、動画本体がない。
4. **操作・読みやすさに構造的な課題がある。** 閉じる操作がクリック専用の`div`、言語指定なし、拡大抑止指定、停止できない背景動画などを確認した。
5. **年度交代に必要な更新手順が不足する。** HTMLへの情報直書き、CSSとSassの差分、ビルド・公開・復旧手順の未記載が引き継ぎを難しくする。

侵害や機密情報流出など、Criticalと断定できる事実は確認していない。既存改修でも主要な不具合は改善可能である。活動記事を継続して増やす場合は静的サイト生成への段階的移行が候補になるが、担当者のスキルと編集頻度を確認して決定する。

### 調査範囲と証拠の扱い

- **ローカル環境の事実：** 作業フォルダには開始時点で`.git`のみが存在し、追跡対象のソース、remote、HEADコミットがなかった。したがって「ローカルソースをレビュー済み」とは扱わない。
- **代替した調査：** 公開リポジトリの`master`をコネクターから読み取り、全ディレクトリのファイル一覧を再帰的に確認した。98ファイル、合計65,782,660 bytes（約65.8 MB、履歴を除く）。HTML・CSS・JS・Sass・Markdown・テキスト資料を取得し、実装と説明を調査した。画像等は一覧・サイズ・参照関係を調べ、公開画面で使用中のロゴと動画を目視した。全画像の視覚検査や全バイナリ内容の精査は行っていない。
- **版の識別：** `index.html`のblob SHAは`b16291eec64c6fbff79121b04a93e26b5bcabc9e`。以下の行番号は調査時点の公開`master`に対するもの。リンク先ブランチは今後変わり得る。
- **公開応答：** HTTPSのHEAD取得でHTTP 200、`Content-Length: 15857`、`Last-Modified: Mon, 30 May 2022 13:47:54 GMT`を確認。公開HTMLの長さはリポジトリの15,857 bytesと一致し、主要本文・構造も一致する。バイト単位の全ファイル同一性は未照合。
- **ブラウザ：** アプリ内ブラウザでPC幅1440×900、スマートフォン相当390×844、補助的に320×740を確認。実機ではない。画面・アクセシビリティツリー・読み取り専用DOM検査を使用した。
- 本文の「確認」は取得した実装・画面等の事実、「懸念」「可能性」「推奨」は評価または提案を表す。採点は公開情報に基づく暫定評価で、適合認証・侵入試験ではない。
- 作成対象は本書のみ。ソース・設定の変更、フォーム送信、コミット、Push、デプロイは行っていない。スクリーンショットや取得ソースは成果物ファイルとして保存していない。

## 2. 現行サイトの構成

### 2.1 技術スタック

| 層 | 確認した構成 | 意味・留意点 |
| --- | --- | --- |
| ページ | HTML5、単一の`index.html` | 内容と表示構造が同居する |
| テンプレート | HTML5 UP Dimension | 記事をハッシュで切り替える1ページ構成 |
| スタイル | CSS、Sass/SCSS | コンポーネント・レイアウト別のSassが存在 |
| JavaScript | jQuery 3.4.1、browser.js 1.0、breakpoints.js 1.0、`main.js`、`util.js` | バージョンは各ファイル冒頭の表記。ローカル同梱 |
| アイコン | Font Awesome Free 5.9.0 | CSS・複数形式のフォントを同梱 |
| 書体 | Google FontsのSource Sans Pro、sans-serifフォールバック | 日本語専用書体の明示はない |
| ホスティング | GitHub Pages | 公開URL、`server: GitHub.com`、リポジトリの`has_pages: true`を確認 |
| コンテンツ | HTML直書き、GitHub上のMarkdown・PDF等 | CMSや投稿管理画面のコードはない |
| 開発・検証 | npm等のmanifest、lockfile、テスト、CI workflowなし | 確認した公開ブランチ内の事実。組織側の別運用は未確認 |

根拠：[HTML](https://github.com/furuhashilab/youthmappers4agu/blob/master/index.html)、[JS](https://github.com/furuhashilab/youthmappers4agu/tree/master/assets/js)、[CSS](https://github.com/furuhashilab/youthmappers4agu/tree/master/assets/css)、[テンプレート説明](https://github.com/furuhashilab/youthmappers4agu/blob/master/README/README.txt)。

### 2.2 ディレクトリ構成

```text
公開リポジトリ master/
├── index.html                 # 唯一のHTML、団体紹介とテンプレートサンプル
├── README.md                  # 資料リンク、タスク管理、ロゴ
├── LICENSE.md                 # CC BY 4.0本文
├── README/                    # テンプレート説明・CC BY 3.0本文
├── assets/
│   ├── css/                   # main、noscript、Font Awesome
│   ├── js/                    # ライブラリ3本、main、util
│   ├── sass/
│   │   ├── base/              # reset、page、typography
│   │   ├── components/        # form、image、table、button等
│   │   ├── layout/            # bg、wrapper、header、main、footer
│   │   └── libs/              # 変数、関数、mixin、breakpoints等
│   └── webfonts/              # Font Awesome 15ファイル
├── docs/                      # 倫理規定、参加・応募手順、MapSwipe翻訳等
│   └── posters/               # SotM2020ポスター（JPEG、PDF、Keynote）
├── gacha/                     # 2022年ハッカソン、Blender/STL成果物
├── images/                    # 背景動画、背景・装飾画像等
├── img/                       # ロゴ各種・編集用Keynote
└── photo/                     # 2019年集合写真とサイズ違い
    └── raw/                   # HEIC原本
```

ファイル一覧を確認した範囲では、`.github/`、`AGENTS.md`、`package.json`、`_config.yml`、`CNAME`、`robots.txt`、`sitemap.xml`、専用404ページはない。これだけで検索不能、公開設定不備、権限管理不備とは判断しない。

### 2.3 ページ構成・サイトマップ

```text
/youthmappers4agu/             トップ（ロゴ・団体名・4メニュー）
├── #intro                    About us：概要、2022年度の目的・メンバー
├── #work                     YouthMappers：原文・和訳へのリンク3組
│   ├── docs/Wcodeof.md        倫理規定の和訳（GitHubへ移動）
│   ├── docs/Whowto.md         支部参加手順の和訳（GitHubへ移動）
│   └── docs/Wastepby.md       プログラム応募手順の和訳（GitHubへ移動）
├── #about                    OpenStreetMap：説明文・動画見出しのみ
├── #contact                  連絡先：フォーム・SNSリンク
└── #elements                 テンプレートデモ（メニュー非表示、HTML内に残存）

関連資産（トップの主要メニューから直接案内されない）
├── README.md → MapSwipe原文・翻訳、GitHub Projects
├── docs/posters/ → SotM2020ポスター
├── gacha/ → 2022年制作成果
└── photo/、img/ → 写真・ロゴ
```
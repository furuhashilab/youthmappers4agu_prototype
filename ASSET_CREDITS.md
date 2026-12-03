# ASSET_CREDITS — 素材・データの出典と利用条件（v0.2）

確認日：2026年11月29日。この文書は権利の確認状況を記録するもので、法的な判断ではありません。「要確認」とした項目は、正式公開の前に団体・研究室で確認してください。

## 1. 区分ごとのライセンス

| 区分 | 対象 | 条件 | 根拠 |
|---|---|---|---|
| ソースコード | `src/`、`scripts/`、設定ファイル | CC BY 4.0（サイト全体と同じ。`LICENSE.md`） | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 団体のコンテンツ | サイトの文章、翻訳資料、団体の制作物 | CC BY 4.0（元リポジトリの `LICENSE.md` を継承） | [furuhashilab/youthmappers4agu](https://github.com/furuhashilab/youthmappers4agu) |
| 活動記録の出典 | 古橋研究室 Medium の記事 | 各記事の著作権は原著者に帰属し、アーカイブ全体は「原則 CC BY 4.0」。サイトでは**要約とリンクだけ**を載せ、本文や画像は転載していない | [CONTENT_LICENSE.md](https://github.com/furuhashilab/MediumArchive4furuhashilab/blob/main/CONTENT_LICENSE.md) |
| 地図データ | 国の境界・海岸線 | パブリックドメイン | Natural Earth（world-atlas 2.0.2 経由、ISC） |
| 地点の座標 | `places.geojson` の一部の代表地点 | © OpenStreetMap contributors（ODbL 1.0）。Nominatim で個別の地点を取得 | 各地点の `coordSource` |
| ライブラリ | MapLibre GL JS 6（BSD-3-Clause）、Astro（MIT）、Tailwind CSS（MIT）、Lucide（ISC）、d3-geo（ISC、ビルド時のみ） | 各ライセンス | `node_modules/*/LICENSE` |
| フォント | Inter（SIL OFL 1.1、@fontsource-variable/inter） | OFL 1.1 | — |

v0.2 で Noto Sans JP の同梱をやめ、日本語は端末のフォントを使うようにしました。

## 2. 画像・ロゴ（公開画面で使用中）

| ファイル | 内容 | 作者・出典 | 条件 | 状況 |
|---|---|---|---|---|
| `public/logos/agu-logo-2019.png`、`agu-symbol.png`、`public/favicon.png`、`public/images/ogp.jpg` | YouthMappers AGU ロゴ（2019年版）と、そこから切り出したシンボル | 元リポジトリの `img/` | シンボル部分は YouthMappers の公式マーク。YouthMappers のロゴ利用規定に従う（色・形は変更していない） | 規定の本文との照合は**要確認** |
| `src/assets/photos/groupphoto-2019.jpg` | 2019年の集合写真（メンバー9人） | 元リポジトリの `photo/` | リポジトリは CC BY 4.0 | **要確認**：写っている本人の掲載許可（肖像） |
| `src/assets/photos/sotm2020-poster.jpg`、`public/documents/SotM2020poster_YouthMappersAGU.pdf` | SotM2020 ポスター | 元リポジトリの `docs/posters/`（著者名はポスターに記載） | ポスター自体は団体の制作物として CC BY 4.0 | **要確認**：ポスター内の MSF のロゴ、会場の写真（人物が写っている）、衛星画像を写した画面は第三者の素材で、CC BY 4.0 の対象外の可能性がある |
| `src/assets/works/airpeak.webp`、`youth1.webp`、`youth2.webp` | 2022年ハッカソンの 3D モデルの描画 | 元リポジトリ `gacha/*.stl` を `scripts/render-stl.mjs` で描画 | CC BY 4.0 / ODbL 1.0（ハッカソンの規定） | 確認済み |
| Hero・Impact・Activities の地図 SVG | ビルド時に生成した地図 | Natural Earth と places.geojson | パブリックドメインと ODbL（座標） | 確認済み |

## 3. Medium アーカイブの写真（v0.2 では使用していない）

調査した活動記事には写真が多数ありますが、次の理由で**公開画面では使っていません**。

| 種類 | 例 | 使っていない理由 | 必要な確認 |
|---|---|---|---|
| 集合写真・作業風景 | IHM 2026、SotM 2025・2026、淵野辺のマッピングパーティー | 学生や一般の参加者の顔が写っている。撮影者が記事の著者と同じとは限らない | 撮影者の確認と、写っている人の掲載許可 |
| HOT Tasking Manager・JOSM・iD の画面 | 与論島（#19113）、セブ（#32511）、シエラレオネ（#44589） | 背景の衛星画像（Bing、Maxar／Vantor、Esri など）は各社の利用規約に従うため、CC BY 4.0 だけでは再掲載の可否を判断できない | 画像の提供元の規約（帰属表示つきでの再掲載の可否） |
| グラフィックレコーディング | 多くの週報の末尾 | 手描きか生成 AI によるものかが記事から判別できない記事がある（2025年12月以降は生成 AI と明記された回がある） | 作者と制作方法の確認 |
| 大学ニュースの写真 | Open Mapping Women Awards 2024 の記事 | 大学の著作物 | 大学広報への確認 |

**候補（確認が取れれば使いたいもの）**

- 淵野辺駅南口マッピングパーティーの記録写真（2026-11-27 の記事）：人が写っていないカットがあれば、最も新しい活動写真として有力です。
- IHM 2026 の集合写真（2026-05-07 の記事）：全員の掲載許可が必要です。

確認が取れた画像は、`src/assets/news/` に WebP として置き、活動記録の `image`・`imageAlt`・`imageCredit` に設定する想定です（ローカルで管理し、外部の画像 URL は直接読み込まない）。

## 4. 公開画面のクレジット表記

フッターには、次の項目を区別して表示しています。

- 団体のコンテンツ（CC BY 4.0）
- 3D モデル（CC BY 4.0 / ODbL 1.0）
- YouthMappers のロゴの扱い
- 地図データ（Natural Earth）
- 地図表示（MapLibre）
- この文書へのリンク
- サイト全体（文章・デザイン・コード）が CC BY 4.0 であること（ライセンス本文へのリンクつき）

Impact の地図の右下には「Natural Earth」の帰属表示があります。

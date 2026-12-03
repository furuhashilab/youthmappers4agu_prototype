# YouthMappers AGU Website Renewal — Prototype v0.2

青山学院大学ユースマッパーズ（YouthMappers AGU）のウェブサイトをリニューアルするための、独立したプロトタイプです。
現在の公式サイト（<https://furuhashilab.github.io/youthmappers4agu/>）とそのリポジトリには、一切手を入れていません。

- 公開先：<https://furuhashilab.github.io/youthmappersAGUweb/>（リポジトリ `furuhashilab/youthmappersAGUweb`）
- 技術：Astro 7（静的出力）／TypeScript／Tailwind CSS 4／MapLibre GL JS 6／Lucide／Markdown・JSON・GeoJSON
- サーバー処理・データベース・認証・API キー・有料サービスは使っていません。

| 文書 | 内容 |
|---|---|
| [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) | 実装の経緯・判断・テスト結果・TODO |
| [CONTENT_AUDIT.md](CONTENT_AUDIT.md) | Medium アーカイブの調査、掲載の判断、出典 |
| [ASSET_CREDITS.md](ASSET_CREDITS.md) | 写真・地図・ロゴ・ライブラリの利用条件 |
| [REVIEW_RESPONSE.md](REVIEW_RESPONSE.md) | 第三者レビュー（Codex）への対応 |

## 必要なもの

- **Node.js 22.22.1 以上**（`.nvmrc` に記載。依存パッケージの sitemap が 22.22.1 以上を要求します）、npm
- テスト（`test:smoke`）とスクリーンショットを使う場合のみ：Google Chrome

## ローカルで動かす

```sh
nvm use           # または Node 22.22.1 以上を用意する
npm ci            # 依存関係のインストール
npm run dev       # 開発サーバー → http://localhost:4321/youthmappersAGUweb/
npm run build     # dist/ に静的ファイルを出力
npm run preview   # ビルド結果をサブパス付きで確認
```

| コマンド | 内容 |
|---|---|
| `npm run check:types` | 型検査（astro check） |
| `npm run check:links` | `dist/` 内の内部リンク・画像・GeoJSON のパスを確認。`-- --external` で外部リンクも確認（HOT のページは API で確認） |
| `npm run test:smoke` | `npm run preview` を起動した状態で、ブラウザで27項目を確認（表示幅、直接アクセス、絞り込み、地図とデータの対応、地球儀の回転制御など） |
| `npm run medium:candidates <アーカイブ>` | Medium アーカイブから、まだ記録にしていない Youth 関連記事の候補を出す（下記） |
| `npm run screenshots` | `screenshots/` に画面を保存（任意） |

## 公開（GitHub Pages）

`.github/workflows/deploy.yml` が、`main` ブランチへの push をきっかけにビルドと公開を行います（Node は `.nvmrc` の版）。リポジトリの **Settings → Pages → Source** は **GitHub Actions** にしておきます。`site` と `base` はリポジトリ名から自動で決まるので、リポジトリ名を変えても設定を直す必要はありません。

プロトタイプの間は、すべてのページに `noindex` を付けています。正式に公開するときは、`src/data/site.ts` の `noindex` を `false` にしてください。

## コンテンツの更新方法

ページやコンポーネントを触らずに、下の表のファイルを編集するだけで関連するページに反映されます。項目の抜けや、存在しない地点・カテゴリへの参照、同じ記事の二重登録は、**ビルド時にエラー**になります。

| 更新したいもの | 編集するファイル | 反映されるページ |
|---|---|---|
| 活動記録（イベント・報告・受賞・Medium 記事） | `src/content/news/*.md`（**1つの活動 = 1ファイル**） | Home、News、記事ページ、Activities の事例、Impact の地点、About の沿革 |
| 活動の種類（6カテゴリ） | `src/data/activities.json` | Activities、News の絞り込み |
| 地点（拠点・開催地・対象地域） | `src/data/places.geojson` | Hero の地球儀、Impact の地図と一覧、Home |
| 受賞歴 | `src/data/awards.json` | About、Home |
| メンバー | `src/data/members.json` | About |
| 成果物（ポスター・3D モデルなど） | `src/data/works.json` | Impact |
| 公開資料 | `src/data/resources.json` | Resources、Home |
| 団体名・SNS・メール・外部リンク | `src/data/site.ts` | 全ページ |
| 色・文字 | `src/styles/global.css` | 全ページ |

### 活動記録を追加する

`src/content/news/2026-12-example.md`：

```md
---
title: "活動内容が具体的にわかる日本語タイトル"
date: 2026-12-10            # 並び替えに使う活動日
datePrecision: day           # day / month / year（分かっている精度）
dateLabel: "2026年12月10日"  # 表示する日付。分からない日は作らない（例："2026年12月"）
activities: [mapathon, disaster]   # activities.json の id。1つ目が主カテゴリ
summary: "一覧に出る1〜2文の要約。"
places: [yoron]              # places.geojson の id（対象地域・開催地）
relation: "chapter"          # chapter = AGU 主催・AGU として参加 / members = メンバーが参加 / lab = 研究室の活動
featured: true               # Home の「What's new.」の候補にする
milestone: false             # About の沿革に載せる
auditId: "C-24"              # CONTENT_AUDIT.md の行
sources:                     # 同じ活動の記事はすべてここにまとめる（ファイルを分けない）
  - title: "Medium 記事のタイトル"
    url: https://medium.com/furuhashilab/...
    publishedAt: 2026-12-12  # 記事の公開日（活動日とは別）
links:
  - label: "#12345 HOT プロジェクト名"
    href: https://tasks.hotosm.org/projects/12345
---

本文（要点だけ。Medium の全文は転載しない）。
```

- 確認中の活動は `status: "needs-review"` にしておくと、公開されません。
- 年間のまとめ記事のように、複数の活動にまたがる出典には `scope: roundup` を付けます。

### Medium アーカイブから記事の候補を探す

```sh
git clone --depth 1 https://github.com/furuhashilab/MediumArchive4furuhashilab ../MediumArchive
npm run medium:candidates ../MediumArchive -- --since 2026-11-01
```

まだどの記録にも使っていない Youth 関連記事の一覧が出ます。同時に、記録に使った Medium の URL がアーカイブに実在するかも確認します。候補は **人が読んで** CONTENT_AUDIT.md で「掲載可能／要確認／対象外」に分けてから、記録にしてください（自動では公開しません）。

### 地点を追加する

`src/data/places.geojson` に Feature を追加します。

- `kind`：`base`（活動拠点。1件だけ）／`venue`（イベント開催地）／`area`（マッピングの対象地域）
- `precision`：`exact`／`representative`（代表地点）／`country`（国単位。`iso` に ISO 3166-1 の数字コードの配列を入れると、その国が塗られる）
- `status`：公開資料で確認できたら `"verified"`、確認中は `"unverified"`（どのページにも出ない）
- `source`（根拠）、`coordSource`（座標の取得元）、`checkedAt`（確認日）、`note`（画面に出す注記）
- オンラインのマッパソンでは、参加者がいた場所ではなく、**実際にマッピングした範囲**を `area` にします。HOT のプロジェクトなら、範囲は公開 API（`https://tasking-manager-production-api.hotosm.org/api/v2/projects/<id>/`）で確認できます。

### 現役メンバー・受賞歴

- 現役メンバー：`members.json` の `years` の先頭に年度を追加し、`"current": true` にします。**掲載は本人の了承を得てから**にしてください。
- 受賞歴：一次資料（主催者・大学のニュースなど）で確認できたものだけを `awards.json` に追加します。

### 写真

`src/assets/` に置くと、ビルド時に最適化されます。実際の活動写真だけを使い、撮影者と写っている人の掲載許可を確かめて、ASSET_CREDITS.md に記録してください。

## ディレクトリ構成

```text
├── .github/workflows/deploy.yml   GitHub Pages へのビルドと公開
├── .nvmrc                         Node.js の版（22.22.1）
├── public/                        そのまま配信するファイル（ロゴ、PDF、世界地図 GeoJSON、OGP）
├── scripts/                       アセット準備・リンク確認・スモークテスト・Medium 候補抽出
├── src/
│   ├── assets/                    最適化する写真・ポスター・3D モデルの画像
│   ├── components/                ヘッダー、フッター、地図、一覧などの部品
│   ├── content/news/              活動記録（Markdown）
│   ├── content.config.ts          記録の項目定義（スキーマ）
│   ├── data/                      JSON / GeoJSON / サイト設定
│   ├── layouts/                   共通の head（SEO・OGP）
│   ├── lib/                       データ取得（content.ts、places.ts）、URL、ビルド時の地図 SVG
│   ├── pages/                     Home と6ページ、記事ページ、404、robots.txt、places.geojson
│   ├── scripts/                   MapLibre の読み込みと地図スタイル
│   └── styles/global.css          デザイントークン
├── CONTENT_AUDIT.md / ASSET_CREDITS.md / REVIEW_RESPONSE.md / IMPLEMENTATION_REPORT.md
├── PROTOTYPE_REVIEW.md / FIX_REQUESTS.md / BEFORE_AFTER_COMPARISON.md   第三者レビューの原本
└── IMPLEMENTATION_SPEC.md / WEBSITE_AUDIT.md                            仕様書・現状分析の原本
```

## ライセンス

詳しくは [ASSET_CREDITS.md](ASSET_CREDITS.md) を参照してください。

- このウェブサイト全体（文章・団体の資料・デザイン・ソースコード）：CC BY 4.0（[LICENSE.md](LICENSE.md)）
- 3D モデル：CC BY 4.0 / ODbL 1.0
- 地図データ：Natural Earth（パブリックドメイン）。地点の座標の一部は © OpenStreetMap contributors（ODbL）
- YouthMappers のロゴ：YouthMappers のロゴ利用規定に従う
- 第三者の素材（ロゴ・地図データ・ライブラリ・要確認の画像）は CC BY 4.0 の対象外で、それぞれの条件に従う

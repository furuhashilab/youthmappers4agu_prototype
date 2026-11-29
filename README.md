# YouthMappers AGU Website Renewal — Prototype v0.1

青山学院大学ユースマッパーズ（YouthMappers AGU）のウェブサイトをリニューアルするための、独立したプロトタイプです。
現在の公式サイト（<https://furuhashilab.github.io/youthmappers4agu/>）とそのリポジトリには、一切手を入れていません。

- 想定公開先：`https://furuhashilab.github.io/youthmappers4agu_prototype/`（リポジトリ `furuhashilab/youthmappers4agu_prototype`）
- 技術：Astro 7（静的出力）／TypeScript／Tailwind CSS 4／MapLibre GL JS 6／Lucide／Markdown・JSON・GeoJSON
- サーバー処理・データベース・認証・API キー・有料サービスは使っていません。

実装の経緯と判断は [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) にまとめています。

## 必要なもの

- Node.js 20.3 以上（22 で確認）、npm
- スクリーンショットを撮る場合のみ：Google Chrome

## ローカルで動かす

```sh
npm ci            # 依存関係のインストール（初回は npm install でも可）
npm run dev       # 開発サーバー → http://localhost:4321/youthmappers4agu_prototype/
npm run build     # dist/ に静的ファイルを出力
npm run preview   # ビルド結果をサブパス付きで確認
```

ほかのコマンド:

| コマンド | 内容 |
|---|---|
| `npm run check:links` | `dist/` 内の内部リンク・画像・GeoJSON のパスを確認します。`-- --external` を付けると外部リンクも確認します |
| `npm run screenshots` | `npm run preview` を起動した状態で実行すると、`screenshots/` に PC・スマホの画面を保存します |
| `npm run geo:countries` | 世界地図の GeoJSON（Natural Earth）を作り直します。通常は不要です |

## 公開（GitHub Pages）

`.github/workflows/deploy.yml` が、`main` ブランチへの push をきっかけにビルドと公開を行います。

1. GitHub にリポジトリを作り、このフォルダを push する
2. リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選ぶ
3. Actions の実行が終わると `https://<owner>.github.io/<repo>/` で公開される

`site` と `base` はワークフローがリポジトリ名から自動で決めます。リポジトリ名を変えたりフォークしたりしても、設定を直す必要はありません。
ローカルで別のパスを試すときは、次のように環境変数で指定します。

```sh
SITE_URL=https://example.github.io BASE_PATH=/other-name npm run build
```

> プロトタイプの段階では、すべてのページに `noindex` を付け、`robots.txt` でクロールを止めています。
> 正式に公開するときは `src/data/site.ts` の `noindex` を `false` に変えてください。

## コンテンツの更新方法

HTML やコンポーネントを触らなくても、下の表のファイルを編集するだけで関連するページに反映されます。編集したら `npm run build` が通ることを確認してください（項目の抜けや型の違いはビルド時にエラーになります）。

| 更新したいもの | 編集するファイル | 反映されるページ |
|---|---|---|
| 活動報告・Medium 記事 | `src/content/news/*.md`（1記事 = 1ファイル） | Home（最新3件）、News、記事ページ、Activities（関連する記録） |
| 活動の説明 | `src/data/activities.json` | Activities、Home |
| 成果物（ポスター・3D モデルなど） | `src/data/works.json` | Impact |
| 活動地域 | `src/data/places.geojson` | Home（地球儀・地図）、Impact、Activities |
| メンバー | `src/data/members.json` | About |
| 受賞歴 | `src/data/awards.json` | About |
| 沿革 | `src/data/history.json` | About |
| 公開資料 | `src/data/resources.json` | Resources、Home |
| 団体名・SNS・メールアドレス・外部リンク | `src/data/site.ts` | 全ページ（ヘッダー、フッター、Contact） |
| 色・文字サイズ | `src/styles/global.css` の `@theme` と `:root` | 全ページ |

### 活動報告を追加する（例）

`src/content/news/2026-12-mapathon.md` を作ります。

```md
---
title: 学内マッパソンを開催
date: 2026-12-10
category: マッパソン        # 活動報告 / マッパソン / 国際交流 / 発表 / 制作 / 翻訳 / 教育 / お知らせ
summary: 一覧に表示される1〜2文の要約。
activities: [mapathon]      # activities.json の id。Activities ページの「関連する記録」に出ます
medium: https://medium.com/furuhashilab/...   # Medium 記事があれば。後から追記しても構いません
links:
  - label: HOT のプロジェクト
    href: https://tasks.hotosm.org/projects/00000
source: 確認した資料や担当者（公開画面に「出典」として表示されます）
---

本文（Markdown）。
```

日付がはっきりしないときは `dateLabel: 2026年12月` を追加すると、その文字が表示されます（並び順には `date` を使います）。`draft: true` にすると、その記事は公開されません。

### 現役メンバーを追加する

`src/data/members.json` の `years` の先頭に、その年度を追加して `"current": true` にします。前の年度は `"current": false` にすると「歴代メンバー」に移ります。**掲載は本人の了承を得てからにしてください。**

### 活動地域を追加する

`src/data/places.geojson` に Feature を追加します。

- `kind`：`base`（活動拠点・オレンジのピン）か `area`（マッピングの対象地域・緑）
- `iso`：`area` のときは ISO 3166-1 の数字コード（例：中央アフリカ共和国は `"140"`）。その国全体が緑で表示されます
- `status`：公開資料で確認できたら `"verified"`。確認中のものは `"unverified"` にしておくと、どのページにも表示されません
- `source`：根拠となる資料（必須）

### 写真を追加する

`src/assets/` に置くと、ビルド時に WebP への変換とサイズ違いの生成が自動で行われます。実際の活動写真だけを使い、写っている人の掲載許可を取ってください。

## ディレクトリ構成

```text
youthmappers4agu_prototype/
├── .github/workflows/deploy.yml   GitHub Pages へのビルドと公開
├── public/                        そのままコピーされるファイル
│   ├── documents/                 SotM2020 ポスターの PDF
│   ├── geojson/                   世界地図（Natural Earth 1:110m）
│   ├── images/ogp.jpg             SNS で共有したときの画像
│   ├── logos/                     既存ロゴ（2019年版）とシンボル
│   └── favicon.png
├── scripts/                       アセット準備・リンク確認・スクリーンショット用の補助スクリプト
├── screenshots/                   レビュー用の画面キャプチャ（Git 管理外。npm run screenshots で生成）
├── src/
│   ├── assets/                    最適化する写真・ポスター・3D モデルの画像
│   ├── components/                ヘッダー、フッター、地図、一覧などの部品
│   ├── content/news/              活動報告（Markdown）
│   ├── content.config.ts          コンテンツの項目定義（スキーマ）
│   ├── data/                      JSON / GeoJSON / サイト設定
│   ├── layouts/BaseLayout.astro   共通の head（SEO・OGP）とページ骨格
│   ├── lib/                       URL 補助、データ取得、ビルド時の地図 SVG 生成
│   ├── pages/                     Home と6つの下層ページ、記事ページ、404、robots.txt
│   ├── scripts/                   MapLibre の読み込みと地図スタイル
│   └── styles/global.css          デザイントークンと共通スタイル
├── astro.config.mjs
├── CLAUDE.md                      開発エージェント向けの作業ルール
├── IMPLEMENTATION_REPORT.md       実装報告・TODO
├── IMPLEMENTATION_SPEC.md         実装仕様書（原本）
├── WEBSITE_AUDIT.md               現行サイトの現状分析（原本）
└── LICENSE.md                     CC BY 4.0（元リポジトリから継承）
```

## 地図について

- 世界地図は [Natural Earth](https://www.naturalearthdata.com/)（パブリックドメイン）の 1:110m データを、[world-atlas](https://github.com/topojson/world-atlas)（ISC）経由で GeoJSON にして同梱しています。タイルサーバーと API キーは使いません。
- MapLibre GL JS（BSD-3-Clause）は、地図が画面に近づいてから読み込みます。WebGL が使えない環境では、ビルド時に生成した静的な SVG の地図を表示します。
- Hero の地球儀は操作を受け付けない装飾です。Impact の地図は、2本指（PC は Ctrl / ⌘ + スクロール）のときだけ拡大と移動ができるので、ページのスクロールを妨げません。

## 既知の課題

[IMPLEMENTATION_REPORT.md の「確認できなかった事項」「今後の改善」](IMPLEMENTATION_REPORT.md) を参照してください。

## ライセンス

- 文章・写真・資料：元リポジトリと同じ CC BY 4.0（[LICENSE.md](LICENSE.md)）。3D モデルは CC BY 4.0 / ODbL 1.0
- YouthMappers のロゴ：YouthMappers のロゴ利用規定に従います
- ソースコードのライセンス：**未定（TODO）**。正式に公開する前に決めてください

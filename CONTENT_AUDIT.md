# CONTENT_AUDIT — YouthMappers AGU 活動記事の調査（v0.2）

- 調査日：2026年11月29日
- 調査対象
  - 古橋研究室 Medium アーカイブ [furuhashilab/MediumArchive4furuhashilab](https://github.com/furuhashilab/MediumArchive4furuhashilab)（`main` / `bbf0867`、2026-11-29 時点、全1,756記事）
  - 青山学院大学公式ニュース
  - 団体関係者が確認した事項（活動拠点）
- 方法
  1. 各記事の frontmatter（`title` / `author` / `medium_url` / `published_at` / `tags`）と本文を機械的に読み込んだ。
  2. Youth 関連のタグと、仕様書のキーワード（団体・マッピング・イベント関連）で、2023〜2026年の記事を抽出した（208件）。
  3. 本文を読んで、活動の単位にまとめた。
- アーカイブで実際に使われていたタグ：`youthmappers`（51件）、`youthmappersagu`（31件）、`youth`（3件）、`youthmappresagu`（1件・誤記）、`mapathon`、`crisismapping` / `crisis-mapping`、`sotm` / `state-of-the-map` / `sotm2025` / `sotm-asia2026`、`hot-tasking-manager` など。
  - 2023年以降の週報（「Youth週報」「Youth①／Youth②」）はタグが付いていないことが多い。そのため、**タイトルと本文の検索を主な手段**にした。

## 判断の基準

| 区分 | 意味 |
|---|---|
| **掲載可能** | YouthMappers AGU として主催・参加した、またはメンバーが AGU の活動として報告・発表したことが本文で確認できる |
| **要確認** | 関連はあるが、団体としての活動か個人の活動か、または事実関係（日付・結果・受賞）が一次資料で確かめられない |
| **対象外** | Youth 系の週報やタグはあるが、内容が個人の話題・ハッカソン・研究室の別の部の活動で、サイトの目的と異なる |

「団体との関係」の欄は、次の3つで区別しています。

- **団体**：AGU が主催した、または「YouthMappers AGU として／全体として」と明記がある
- **メンバー**：Youth のメンバー（グループ）が参加したと報告している
- **研究室**：古橋研究室が主体で、AGU のメンバーが運営・発表に関わった

## 日付の扱い

- **活動日**：イベントが行われた日です。本文に明記された日だけを使いました。
- **記事公開日**：Medium の `published_at` です。活動日とは区別しています。
- 年や月しか分からないものは、その精度で表示しています。架空の月日は作っていません。
  - サイトの内部では並び替えのために `date` を持っています。ただし、表示には `dateLabel`（実際に分かっている精度）を使い、`datePrecision` で精度を明示しています。

---

## 1. 活動一覧

> 元記事URL：代表的な1本を示しています。同じ活動のほかの出典は、第4節の「出典一覧」にまとめました。
> 画像利用条件：アーカイブ全体は原則 CC BY 4.0 です。ただし、記事内の写真には学生・参加者の顔や、第三者の衛星画像（Bing・Maxar／Vantor・Esri など）を写した画面が多く含まれます。そのため、素材ごとの確認が終わるまで**すべて「公開画面では使用しない」**としました（詳細は ASSET_CREDITS.md）。

| ID | 活動名 | 活動日 | 記事公開日 | カテゴリ | 対象地域 | 元記事URL | 団体との関係 | 掲載判断 | 画像利用条件 |
|---|---|---|---|---|---|---|---|---|---|
| C-01 | トルコ・シリア地震支援マッパソン（オンライン主催） | 2023-02-17 19:00–21:00 JST | 2023-02-18〜03-09（5本） | 災害支援／マッパソン | トルコ南部（HOT #14233：Osmaniye・Dörtyol・İskenderun・Kırıkhan。API で確認） | [EN記事](https://medium.com/furuhashilab/youthmappers-agu-japan-held-mapathon-in-support-of-turkey-and-syria-b141649a4269) | 団体（主催） | 掲載可能 | 未確認・使用しない |
| C-02 | State of the Map 2023（コソボ・プリズレン）での活動紹介 | 2023年（月日は未確認） | —（大学ニュース 2024-05-31） | 国際交流 | 開催地：プリズレン | [大学ニュース](https://www.aoyama.ac.jp/faculty112/2024/news_20240531) | 団体 | 掲載可能（年のみ） | 使用しない |
| C-03 | SotM Asia 2023 / FOSS4G Thailand（バンコク）で登壇 | 2023-11-16〜18 | 2023-11-27〜12-04（3本） | 国際交流 | 開催地：バンコク | [記事](https://medium.com/furuhashilab/sotm-asia-2023-foss4g-thailand%E5%8F%82%E5%8A%A0%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88-cf83c8bc533e) | 団体（「YouthMappersAGUとして参加・登壇」） | 掲載可能 | 使用しない |
| C-04 | Open Mapping Women Awards 2024「YouthMappers of the Year」賞 受賞 | 2024-03-11（オンライン授賞） | 大学ニュース 2024-05-31、Medium 2024-06-17 | 受賞 | — | [大学ニュース](https://www.aoyama.ac.jp/faculty112/2024/news_20240531) | 団体 | 掲載可能（awards.json） | 大学サイトの画像は使用しない |
| C-05 | International Humanitarian Mapathon 2024 に参加 | 2024-04-24〜26（オンライン） | 2024-05-20〜21（3本） | マッパソン／国際交流 | 未特定（作業プロジェクトの記載なし） | [記事](https://medium.com/furuhashilab/%E6%98%A8%E5%B9%B4%E3%82%88%E3%82%8A%E9%80%B2%E5%8C%96%E3%81%97%E3%81%9Finternational-humanitarian-mapathon-2024-2224814381bb) | メンバー | 掲載可能（地図には載せない） | 使用しない |
| C-06 | 『Open Mapping towards Sustainable Development Goals』日本語翻訳 | 2024年〜（継続中） | 2024-06-21、2026-05-19 | 翻訳・公開資料 | — | [進捗報告](https://medium.com/furuhashilab/%E7%BF%BB%E8%A8%B3%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%E9%80%B2%E6%8D%97%E5%A0%B1%E5%91%8A-open-mapping-towards-sustainable-development-goals-%E6%97%A5%E6%9C%AC%E8%AA%9E%E9%80%A3%E8%BC%89%E3%81%AE%E9%80%B2%E6%8D%97%E7%8A%B6%E6%B3%81%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-51c909c21114) | メンバー（SotM Asia 2024 で AGU の活動として発表） | 掲載可能（進行中と明記） | 使用しない |
| C-07 | SotM Asia 2024（バングラデシュ、ハイブリッド）で2024年の活動を発表 | 2024-12-01（発表日） | 2024-12-08 | 国際交流 | オンライン登壇のため地図に載せない | [記事](https://medium.com/furuhashilab/sotm-asia-2024%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%A6%E3%81%8D%E3%81%BE%E3%81%97%E3%81%9F-bc389fe9bec2) | 団体 | 掲載可能 | 使用しない |
| C-08 | **与論島支援マッパソン**（AGU 主催・新入生向けプレマッパソン） | 2025年1月（下記注1） | 2024-12-10、12-13、2025-01-14 | 災害支援／マッパソン／教育 | 与論島（鹿児島県与論町）代表地点 | [記事](https://medium.com/furuhashilab/agu%E4%B8%BB%E5%82%AC%E3%81%AE%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E9%96%8B%E5%82%AC%E3%81%AB%E5%90%91%E3%81%91%E3%81%9F%E4%BC%9A%E8%AD%B0%E3%82%92%E8%A1%8C%E3%81%84%E3%81%BE%E3%81%97%E3%81%9F-e96bd821efb0) | 団体（主催） | **掲載可能（P0）** | 使用しない（参加者の画面・顔を含む） |
| C-09 | ミャンマー地震のクライシスマッピング（MapSwipe・HOT #18577） | 2025年4月の週報で報告（地震は 2025-03-28） | 2025-04-14 | 災害支援 | ミャンマー中部（HOT #18577 の範囲） | [記事](https://medium.com/furuhashilab/youth-%E9%80%B1%E5%A0%B1-4-15-f0447e834d97) | メンバー | 掲載可能 | 使用しない |
| C-10 | **International Humanitarian Mapathon 2025**（Part1 Crisis Map Challenge／Part2 与論島 農地マッピング HOT #19113） | 2025年4〜5月（Part2 は 5/1 から作業した記録あり） | 2025-04-29〜05-13（9本以上） | 人道支援／災害支援／マッパソン | 与論島（Part2）。Part1 は岩手県大船渡市の林野火災のストーリーマップ（OSM 編集ではないため地図に載せない） | [記事](https://medium.com/furuhashilab/international-humanitarian-mapathon-2025-youth%E2%91%A1%E9%80%B1%E5%A0%B1-4-29-e15b232c4222) | 団体（HOT #19113 の企画者に YouthMappers AGU が明記） | **掲載可能（P0）** | 使用しない |
| C-11 | YouthMappersAGU × シーナカリンウィロート大学（SWU）w/ TomTom 合同マッパソン | 2025年8月（8月9日開催として告知。実施は 2026-01-13 の振り返りで確認） | 2025-06-17〜07-21、2026-01-13 | 国際交流／マッパソン | 確定した作業対象は未確認（与論島の道路・タイが「案」） | [記事](https://medium.com/furuhashilab/youthmappersagu-swu-w-tomtom-joint-mapathon%E2%91%A0%E9%80%B1%E5%A0%B1-2025-6-17-7729760cbfe2) | 団体（主催） | 掲載可能（地図には載せない） | 使用しない |
| C-12 | UN Maps Learning Hub「OSM Basics」日本語翻訳プロジェクト | 2025年5〜6月に開始 | 2025-06-09 | 翻訳・公開資料／教育 | — | [記事](https://medium.com/furuhashilab/youth2-un-maps-learning-hub-osm-basics-%E3%82%B3%E3%83%BC%E3%82%B9%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%BF%BB%E8%A8%B3%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88-2bb2473c47ae) | メンバー | 掲載可能（「開始」まで。完了は未確認） | 使用しない |
| C-13 | State of the Map 2025（マニラ）で与論島マッパソンを発表 | 2025-10-03〜05 | 2025-10-10〜14（10本以上） | 国際交流 | 開催地：フィリピン大学ディリマン校 | [記事](https://medium.com/furuhashilab/sotm-2025-manila%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-9fd758b85a1b) | メンバー（AGU の与論島マッパソンを登壇で紹介） | 掲載可能 | 使用しない |
| C-14 | セブ島地震のクライシスマッピング（MapSwipe・HOT #32511 の検証） | 2025年10月（地震は 2025-09-30） | 2025-10-13、10-21 | 災害支援 | セブ島北部（HOT #32511「Northern Cebu」） | [記事](https://medium.com/furuhashilab/%E6%9C%80%E9%80%9F%E3%81%A7%E3%82%BB%E3%83%96%E5%B3%B6%E3%82%92%E6%95%91%E3%81%A3%E3%81%9F%E8%A9%B1-youth2%E9%80%B1%E5%A0%B1-288cd5227d19) | 団体（「YouthMappers AGU全体として」） | 掲載可能 | 使用しない |
| C-15 | Humanitarian Mapathon for the Southern Thailand Floods（緊急開催）に参加 | 2025-12-02 | 2025-12-03、12-08 | 災害支援／マッパソン | タイ・インドネシア・スリランカ（国単位） | [記事](https://medium.com/furuhashilab/12-9-youth%E9%80%B1%E5%A0%B1-humanitarian-mapathon-for-the-southern-thailand-floods%E5%8F%82%E5%8A%A0%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88-fa8b6fedf0d1) | メンバー（「YouthMappersAGUからは…4名」） | 掲載可能 | 使用しない |
| C-16 | **International Humanitarian Mapathon 2026** と、その後のシエラレオネのマッピング | 2026-04-23〜24（その後6月も継続） | 2026-05-07〜06-12（4本） | 人道支援／マッパソン／教育 | 陸前高田市（#49143）、ビエンチャン（#44787）、フリータウン東部（#44589）、ザンビア・チャンベシ（#48780） | [記事](https://medium.com/furuhashilab/youth1-humanitarian-mapathon%E6%88%90%E6%9E%9C%E5%A0%B1%E5%91%8A-31671e6e4d36) | メンバー（Youth①・②が参加し、新3年生に指導） | **掲載可能（P0）** | 使用しない |
| C-17 | コンゴ民主共和国 エボラ対応の建物マッピング（HOT #51222） | 2026年6月の週報で報告 | 2026-06-08 | 人道支援 | モンブワル（代表地点） | [記事](https://medium.com/furuhashilab/6-8youth-1-instagram%E5%8B%95%E3%81%8B%E3%81%97%E3%81%BE%E3%81%99-01a16d8d9d14) | メンバー（Youth①） | 掲載可能 | 使用しない |
| C-18 | SotM Asia 2026 Osaka の運営と NANBA Wheelchair Mapping Party | 2026-09-06〜07 | 2026-09-18〜10-02（15本以上） | 国際交流／教育 | 開催地：大阪・中崎町。マッピング対象：難波周辺 | [記事](https://medium.com/furuhashilab/state-of-the-map-asia-2026-osaka-9270d76ba38a) | 研究室（主催）＋メンバー（マッピングパーティーを運営） | 掲載可能（主催は研究室と明記） | 使用しない |
| C-19 | 淵野辺駅南口マッピングパーティー（Youth① 主催） | 2026-11-26 13:20–14:50 | 2026-11-17（告知）、2026-11-27（報告） | 教育 | 淵野辺駅南口周辺（相模原市） | [報告](https://medium.com/furuhashilab/youth1%E9%80%B1%E5%A0%B1-0b10be62ed31) | 団体（主催） | 掲載可能 | 使用しない |
| C-20 | ウクライナ支援マッピング（アーカイブ） | 2022年3月〜 | 2023-01-10 ほか | 災害・人道支援 | 対象範囲は未特定のため地図に載せない | [記事](https://medium.com/furuhashilab/2022-timeline-of-youthmappers-agu-c88ba1564faf) | 団体 | 掲載可能（アーカイブ） | 使用しない |
| C-21 | Pista ng Mapa / SotM Asia 2022（レガスピ）で登壇（アーカイブ） | 2022-11-21〜25 | 2022-11-30、12-05 | 国際交流 | 開催地：レガスピ | 同上 | 団体 | 掲載可能（アーカイブ） | 使用しない |
| C-22 | State of the Map Japan 2022（加古川）で登壇（アーカイブ） | 2022-12-03 | 2022-12-05 | 国際交流 | 開催地：加古川 | 同上 | 団体 | 掲載可能（アーカイブ） | 使用しない |
| C-23 | 国連 OSS4SDG ハッカソン ファイナリスト（49チーム中の上位8チーム）（アーカイブ） | 2022-12-07（授賞式） | 2022-12-19 | 受賞 | — | [記事](https://medium.com/furuhashilab/top-8-teams-of-oss4sdg-e190b5cef86e) | 団体 | 掲載可能（awards.json） | 使用しない |

注1（C-08 の日付）：2025-01-14 公開の週報に「1/21 マッパソンが無事終了したので」という追記があり、2025年1月の開催と判断しました。一方、2025-06-17 の記事には「2025年2月に…行われた与論島マッピング」とあります。そこで月日は特定せず「2025年1月（記事により2月とする記載あり）」とし、正確な日は TODO にしています。

注2（与論町の所在地）：HOT #19113 の説明文の引用では「沖縄県与論町」となっていますが、与論町は**鹿児島県大島郡**です（OSM relation 4098961 で確認）。サイトでは「鹿児島県与論町（与論島）」と表記しています。

注3（C-10 の主催者）：記事によって「麗澤大学が開催」（2025-04-29）、UCLA Library の Padlet、mapathon.la と書き方が異なります。サイトでは主催者を断定せず、公式サイト（mapathon.la）へのリンクを示すだけにしました。

注5（HOT Tasking Manager の確認）：記録に載せた9件のプロジェクト（#14233、#18577、#19113、#32511、#44589、#44787、#48780、#49143、#51222）は、公開 API（`tasking-manager-production-api.hotosm.org/api/v2/projects/<id>/`）で名前・状態・対象範囲を確認しました（2026-11-29）。地図の代表地点には、各プロジェクトの対象範囲の中心を使っています。#14233 はトルコ側（Osmaniye, Dörtyol, İskenderun, Kırıkhan）のプロジェクトです。HOT のプロジェクトページ（tasks.hotosm.org）は自動アクセスに 403 を返すため、リンク確認は API で代替しました。

注4（C-15 の日付）：古橋教授の記事のリンクの説明文には「2026年11月27日」とあります。記事の公開日（2025-12-03）と前後関係から、2025年の誤記と判断しました。サイトでは参加者の記事にある「12/2」（2025-12-02）を使っています。

---

## 2. 要確認

| ID | 内容 | 根拠 | 確認が必要な点 |
|---|---|---|---|
| R-01 | YouthMappers の各賞（Women's Participation Award、Community Outreach Award、2025年の Chapter Inspiration Award） | 2026-05-18 の学生の記事に「2021〜2025年に受賞」とある（出典は短縮URL） | 受賞年と賞名を youthmappers.org などの一次資料で確認する |
| R-02 | International Humanitarian Mapathon 2023 への参加 | 2024-05-20 の記事に「昨年のIHM 2023に引き続き」とある | 2023年の参加記事・参加者 |
| R-03 | ベネズエラ地震の建物被害マッピング（HOT #54357、2026年6月） | メンバー1名の週報 | 個人の活動か団体の活動か |
| R-04 | #MapGiveImpact 24時間テレマッパソン（2024年12月） | メンバー1名の記事 | 個人参加か団体参加か |
| R-05 | Wheelmap Mapathon（@Visa Japan、2024年）、UN Mappers Validation Workshop（2024年） | SotM Asia 2024 の発表項目 | 日付・主催・AGU の役割（サイトでは SotM Asia 2024 の発表内容としてだけ触れる） |
| R-06 | FOSS4G Asia 2024（バンコク、2024年12月）への参加 | メンバーの記事、SWU 学生との出会いのきっかけ | 研究室としての参加か、AGU としての参加か |
| R-07 | UN Mappers の Validation プログラム（2025年） | 2025-04-22 の週報（参加予定の段階） | 参加の実績 |
| R-08 | ルワンダ（v0.1 から継続） | SotM2020 ポスターの画面に写り込んでいるだけ | HOT のプロジェクト番号・期間 |
| R-09 | 合同マッパソン（C-11）の実施日と作業対象 | 告知では 8/9、作業対象は「案」 | 実施日と、実際にマッピングした範囲 |
| R-10 | ジオ展（2023〜2026年）への出展 | 研究室の行事として Youth のメンバーが展示物を制作 | AGU の活動として載せるかどうか |

## 3. 対象外（代表例）

- Youth 週報のうち、個人の話題や趣味の記事：散歩日記、アウトドア、サッカー、ハリー・ポッターの考察、帰省など
- 研究室のハッカソン：画像生成、Notion、Blender、ジオガチャの景品案、知識蒸留ハッカソンなど。ただし AGU の活動を直接扱うものは除く
- ドローン部・デザイン部・横瀬部の活動：能登半島地震のクライシスマッピング（ドローン部1、2025年4月）、Drone Territory の開発など
- 個人のストーリーテリング作品や研究（PLATEAU の OSM インポート、Overture Maps、CesiumJS など）
- SotM 2025・SotM Asia 2026 に関する個人の感想記事：活動の記録としては代表記事だけを出典にし、ほかは出典一覧にも載せていない

## 4. 出典一覧（活動ごと）

アーカイブ内のファイルパスは `furuhashilab/MediumArchive4furuhashilab` の `bbf0867` 時点のものです。
C-02・C-04 の大学ニュース：<https://www.aoyama.ac.jp/faculty112/2024/news_20240531>（2026-11-29 に HTTP 200 を確認）。


### C-01（`turkey-syria-2023`）

- 2023-02-18｜[YouthMappers AGU, Japan held Mapathon in support of Turkey and Syria](https://medium.com/furuhashilab/youthmappers-agu-japan-held-mapathon-in-support-of-turkey-and-syria-b141649a4269)｜`posts/2023/2023-02-18-youthmappers-agu-japan-held-mapathon-in-support-of-turkey-an.md`
- 2023-02-22｜[日本のYouthMappersAGUが トルコ・シリア支援の マッパソンを開催しました](https://medium.com/furuhashilab/%E6%97%A5%E6%9C%AC%E3%81%AEyouthmappersagu%E3%81%8C-%E3%83%88%E3%83%AB%E3%82%B3-%E3%82%B7%E3%83%AA%E3%82%A2%E6%94%AF%E6%8F%B4%E3%81%AE-%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E3%82%92%E9%96%8B%E5%82%AC%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-cc472d2cb461)｜`posts/2023/2023-02-22-日本のyouthmappersaguが-トルコシリア支援の-マッパソンを開催しました.md`
- 2023-02-27｜[REPORT: YouthMappersAGU Online Mapathon 2023Feb17](https://medium.com/furuhashilab/%EF%BC%92%E6%9C%88%EF%BC%91%EF%BC%97%E6%97%A5%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E3%81%AE%E3%82%B0%E3%83%A9%E3%83%AC%E3%82%B3-7696df5885f7)｜`posts/2023/2023-02-27-report-youthmappersagu-online-mapathon-2023feb17.md`
- 2023-02-28｜[トルコ・シリア支援マッパソンから得た学び](https://medium.com/furuhashilab/%E3%83%88%E3%83%AB%E3%82%B3-%E3%82%B7%E3%83%AA%E3%82%A2%E6%94%AF%E6%8F%B4%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E3%81%8B%E3%82%89%E5%BE%97%E3%81%9F%E5%AD%A6%E3%81%B3-1c297d173c44)｜`posts/2023/2023-02-28-トルコシリア支援マッパソンから得た学び.md`
- 2023-03-09｜[トルコ・シリア支援マッパソンを視聴しました](https://medium.com/furuhashilab/%E3%83%88%E3%83%AB%E3%82%B3-%E3%82%B7%E3%83%AA%E3%82%A2%E6%94%AF%E6%8F%B4%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E3%82%92%E8%A6%96%E8%81%B4%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-377300ae32bf)｜`posts/2023/2023-03-09-トルコシリア支援マッパソンを視聴しました.md`

### C-03（`sotm-asia-2023`）

- 2023-11-27｜[FOSS4G Thailand, SotM Asia 2023に参加しました！](https://medium.com/furuhashilab/foss4g-thailand-sotm-asia-2023%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-9526db42444a)｜`posts/2023/2023-11-27-foss4g-thailand-sotm-asia-2023に参加しました.md`
- 2023-11-28｜[SOTM Asia 2023/FOSS4G Thailand参加レポート](https://medium.com/furuhashilab/sotm-asia-2023-foss4g-thailand%E5%8F%82%E5%8A%A0%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88-cf83c8bc533e)｜`posts/2023/2023-11-28-sotm-asia-2023foss4g-thailand参加レポート.md`
- 2023-12-04｜[SOTM Asia2023/FOSS4G Thailandに行ってきました！](https://medium.com/furuhashilab/sotm-asia2023-foss4g-thailand%E3%81%AB%E8%A1%8C%E3%81%A3%E3%81%A6%E3%81%8D%E3%81%BE%E3%81%97%E3%81%9F-a9d843e40e00)｜`posts/2023/2023-12-04-sotm-asia2023foss4g-thailandに行ってきました.md`

### C-04（`omwa-2024`）

- 2024-06-17｜[【Youth週報6/18】今後やってみたいこと-ブレインストーミング](https://medium.com/furuhashilab/youth%E9%80%B1%E5%A0%B16-18-%E4%BB%8A%E5%BE%8C%E3%82%84%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F%E3%81%84%E3%81%93%E3%81%A8-%E3%83%96%E3%83%AC%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%9F%E3%83%B3%E3%82%B0-77a49527c255)｜`posts/2024/2024-06-17-youth週報618今後やってみたいこと-ブレインストーミング.md`

### C-05（`ihm-2024`）

- 2024-05-20｜[昨年より進化したInternational Humanitarian Mapathon 2024](https://medium.com/furuhashilab/%E6%98%A8%E5%B9%B4%E3%82%88%E3%82%8A%E9%80%B2%E5%8C%96%E3%81%97%E3%81%9Finternational-humanitarian-mapathon-2024-2224814381bb)｜`posts/2024/2024-05-20-昨年より進化したinternational-humanitarian-mapathon-2024.md`
- 2024-05-20｜[International Humanitarian Mapathon 2024に参加しました。](https://medium.com/furuhashilab/international-humanitarian-mapathon-%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-904e79e3cb1c)｜`posts/2024/2024-05-20-international-humanitarian-mapathon-2024に参加しました.md`
- 2024-05-21｜[IHM 2024に参加しました](https://medium.com/furuhashilab/ihm-2024%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-21218da390b6)｜`posts/2024/2024-05-21-ihm-2024に参加しました.md`

### C-06（`sdgs-translation`）

- 2024-06-21｜[【Youth 週報 6/25】今週もOpen Mapping towards Sustainable DevelopmentGoals の翻訳活動をやりました！](https://medium.com/furuhashilab/youth-%E9%80%B1%E5%A0%B1-6-25-%E4%BB%8A%E9%80%B1%E3%82%82open-mapping-towards-sustainable-developmentgoals-%E3%81%AE%E7%BF%BB%E8%A8%B3%E6%B4%BB%E5%8B%95%E3%82%92%E3%82%84%E3%82%8A%E3%81%BE%E3%81%97%E3%81%9F-593c9c569bf9)｜`posts/2024/2024-06-21-youth-週報-625今週もopen-mapping-towards-sustainable-developmentg.md`
- 2026-05-19｜[翻訳プロジェクト進捗報告：『Open Mapping towards Sustainable Development Goals』日本語連載の進捗状況について](https://medium.com/furuhashilab/%E7%BF%BB%E8%A8%B3%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%E9%80%B2%E6%8D%97%E5%A0%B1%E5%91%8A-open-mapping-towards-sustainable-development-goals-%E6%97%A5%E6%9C%AC%E8%AA%9E%E9%80%A3%E8%BC%89%E3%81%AE%E9%80%B2%E6%8D%97%E7%8A%B6%E6%B3%81%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-51c909c21114)｜`posts/2026/2026-05-19-翻訳プロジェクト進捗報告open-mapping-towards-sustainable-development-goa.md`

### C-07（`sotm-asia-2024`）

- 2024-12-08｜[SotM Asia 2024に参加してきました！](https://medium.com/furuhashilab/sotm-asia-2024%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%A6%E3%81%8D%E3%81%BE%E3%81%97%E3%81%9F-bc389fe9bec2)｜`posts/2024/2024-12-08-sotm-asia-2024に参加してきました.md`

### C-08（`yoron-premapathon-2025`）

- 2024-12-10｜[12/10週報](https://medium.com/furuhashilab/12-10%E9%80%B1%E5%A0%B1-9a5690a4dbcd)｜`posts/2024/2024-12-10-1210週報.md`
- 2024-12-13｜[AGU主催のマッパソン開催に向けた会議を行いました！](https://medium.com/furuhashilab/agu%E4%B8%BB%E5%82%AC%E3%81%AE%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E9%96%8B%E5%82%AC%E3%81%AB%E5%90%91%E3%81%91%E3%81%9F%E4%BC%9A%E8%AD%B0%E3%82%92%E8%A1%8C%E3%81%84%E3%81%BE%E3%81%97%E3%81%9F-e96bd821efb0)｜`posts/2024/2024-12-13-agu主催のマッパソン開催に向けた会議を行いました.md`
- 2025-01-14｜[1/21週報](https://medium.com/furuhashilab/1-13%E9%80%B1%E5%A0%B1-193c9ca53897)｜`posts/2025/2025-01-14-121週報.md`

### C-09（`myanmar-2025`）

- 2025-04-14｜[Youth 週報 4/15](https://medium.com/furuhashilab/youth-%E9%80%B1%E5%A0%B1-4-15-f0447e834d97)｜`posts/2025/2025-04-14-youth-週報-415.md`

### C-10（`ihm-2025`）

- 2025-04-29｜[International Humanitarian Mapathon 2025 ／ Youth②週報(4/29)](https://medium.com/furuhashilab/international-humanitarian-mapathon-2025-youth%E2%91%A1%E9%80%B1%E5%A0%B1-4-29-e15b232c4222)｜`posts/2025/2025-04-29-international-humanitarian-mapathon-2025-youth②週報429.md`
- 2025-05-06｜[4月29日マッパソン報告会](https://medium.com/furuhashilab/4%E6%9C%8829%E6%97%A5%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E5%A0%B1%E5%91%8A%E4%BC%9A-98288f5cd166)｜`posts/2025/2025-05-06-4月29日マッパソン報告会.md`
- 2025-05-08｜[【5/12 週報】与論島の農地マッピングに挑戦！](https://medium.com/furuhashilab/5-12-%E9%80%B1%E5%A0%B1-%E4%B8%8E%E8%AB%96%E5%B3%B6%E3%81%AE%E8%BE%B2%E5%9C%B0%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E3%81%AB%E6%8C%91%E6%88%A6-7d8d2d92c113)｜`posts/2025/2025-05-08-512-週報与論島の農地マッピングに挑戦.md`
- 2025-05-12｜[貢献度1位と上級マッパーを目指して！！](https://medium.com/furuhashilab/%E8%B2%A2%E7%8C%AE%E5%BA%A61%E4%BD%8D%E3%81%A8%E4%B8%8A%E7%B4%9A%E3%83%9E%E3%83%83%E3%83%91%E3%83%BC%E3%82%92%E7%9B%AE%E6%8C%87%E3%81%97%E3%81%A6-d0bed970295d)｜`posts/2025/2025-05-12-貢献度1位と上級マッパーを目指して.md`
- 2025-05-12｜[【5/13週報】クライシスマッピング実践記](https://medium.com/furuhashilab/%E3%82%AF%E3%83%A9%E3%82%A4%E3%82%B7%E3%82%B9%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E5%AE%9F%E8%B7%B5%E8%A8%98-62cd989cd4f9)｜`posts/2025/2025-05-12-513週報クライシスマッピング実践記.md`
- 2025-05-12｜[Beginner of Crisis Mapping［週報5/11］](https://medium.com/furuhashilab/beginner-of-crisis-mapping-%E9%80%B1%E5%A0%B15-11-28514608f9e9)｜`posts/2025/2025-05-12-beginner-of-crisis-mapping週報511.md`
- 2025-05-13｜[マッピングで与論島を救え！災害支援のための地図づくりプロジェクト](https://medium.com/furuhashilab/%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E3%81%A7%E4%B8%8E%E8%AB%96%E5%B3%B6%E3%82%92%E6%95%91%E3%81%88-%E7%81%BD%E5%AE%B3%E6%94%AF%E6%8F%B4%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E5%9C%B0%E5%9B%B3%E3%81%A5%E3%81%8F%E3%82%8A%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88-0edf2a508903)｜`posts/2025/2025-05-13-マッピングで与論島を救え災害支援のための地図づくりプロジェクト.md`
- 2025-05-13｜[与論島農地マッピングに挑戦！](https://medium.com/furuhashilab/%E4%B8%8E%E8%AB%96%E5%B3%B6%E8%BE%B2%E5%9C%B0%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E3%81%AB%E6%8C%91%E6%88%A6-c1d7e9594da5)｜`posts/2025/2025-05-13-与論島農地マッピングに挑戦.md`
- 2025-05-13｜[【5/13週報】目指せ中級マッパー！International Humanitarian Mapathon 2025 part2](https://medium.com/furuhashilab/5-13%E9%80%B1%E5%A0%B1-%E7%9B%AE%E6%8C%87%E3%81%9B%E4%B8%AD%E7%B4%9A%E3%83%9E%E3%83%83%E3%83%91%E3%83%BC-international-humanitarian-mapathon-2025-part2-3b17151a9f8e)｜`posts/2025/2025-05-13-513週報目指せ中級マッパーinternational-humanitarian-mapathon-2025-part2.md`

### C-11（`swu-joint-mapathon-2025`）

- 2025-06-17｜[YouthMappersAGU × SWU w/ TomTom: Joint Mapathon①週報【2025/6/17】](https://medium.com/furuhashilab/youthmappersagu-swu-w-tomtom-joint-mapathon%E2%91%A0%E9%80%B1%E5%A0%B1-2025-6-17-7729760cbfe2)｜`posts/2025/2025-06-17-youthmappersagu-swu-w-tomtom-joint-mapathon①週報2025617.md`
- 2025-06-30｜[TomTomってどんな会社？／マッパソンの当日スケジュール共有【7/1 Youth1週報】](https://medium.com/furuhashilab/7-1-youth1%E9%80%B1%E5%A0%B1-96b6cb102591)｜`posts/2025/2025-06-30-tomtomってどんな会社マッパソンの当日スケジュール共有71-youth1週報.md`
- 2025-07-21｜[Mapathon の準備(スライド作成班)](https://medium.com/furuhashilab/mapathon-%E3%81%AE%E6%BA%96%E5%82%99-%E3%82%B9%E3%83%A9%E3%82%A4%E3%83%89%E4%BD%9C%E6%88%90%E7%8F%AD-f2a87bb54f08)｜`posts/2025/2025-07-21-mapathon-の準備スライド作成班.md`
- 2026-01-13｜[【Youth②週報】学生最後の週報⁉️2025振り返り](https://medium.com/furuhashilab/youth%E2%91%A1%E9%80%B1%E5%A0%B1-%E5%AD%A6%E7%94%9F%E6%9C%80%E5%BE%8C%E3%81%AE%E9%80%B1%E5%A0%B1-%EF%B8%8F2025%E6%8C%AF%E3%82%8A%E8%BF%94%E3%82%8A-311a14191e9c)｜`posts/2026/2026-01-13-youth②週報学生最後の週報2025振り返り.md`

### C-12（`osm-basics-translation`）

- 2025-06-09｜[【youth2】UN Maps Learning Hub「OSM Basics」コース日本語翻訳プロジェクト](https://medium.com/furuhashilab/youth2-un-maps-learning-hub-osm-basics-%E3%82%B3%E3%83%BC%E3%82%B9%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%BF%BB%E8%A8%B3%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88-2bb2473c47ae)｜`posts/2025/2025-06-09-youth2un-maps-learning-hubosm-basicsコース日本語翻訳プロジェクト.md`

### C-13（`sotm-2025`）

- 2025-10-10｜[SotM 2025 Manilaに参加しました！](https://medium.com/furuhashilab/sotm-2025-manila%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%BE%E3%81%97%E3%81%9F-9fd758b85a1b)｜`posts/2025/2025-10-10-sotm-2025-manilaに参加しました.md`
- 2025-10-13｜[国際会議に参加したら急遽登壇までしちゃった件](https://medium.com/furuhashilab/%E5%9B%BD%E9%9A%9B%E4%BC%9A%E8%AD%B0%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%9F%E3%82%89%E6%80%A5%E9%81%BD%E7%99%BB%E5%A3%87%E3%81%BE%E3%81%A7%E3%81%97%E3%81%A1%E3%82%83%E3%81%A3%E3%81%9F%E4%BB%B6-89a8d00af0b3)｜`posts/2025/2025-10-13-国際会議に参加したら急遽登壇までしちゃった件.md`
- 2025-10-14｜[国際会議に参加！まさかの発表まで](https://medium.com/furuhashilab/%E5%9B%BD%E9%9A%9B%E4%BC%9A%E8%AD%B0%E3%81%AB%E5%8F%82%E5%8A%A0-%E3%81%BE%E3%81%95%E3%81%8B%E3%81%AE%E7%99%BA%E8%A1%A8%E3%81%BE%E3%81%A7-a806e8921cfb)｜`posts/2025/2025-10-14-国際会議に参加まさかの発表まで.md`

### C-14（`cebu-2025`）

- 2025-10-13｜[最速でセブ島を救った話【Youth2週報】](https://medium.com/furuhashilab/%E6%9C%80%E9%80%9F%E3%81%A7%E3%82%BB%E3%83%96%E5%B3%B6%E3%82%92%E6%95%91%E3%81%A3%E3%81%9F%E8%A9%B1-youth2%E9%80%B1%E5%A0%B1-288cd5227d19)｜`posts/2025/2025-10-13-最速でセブ島を救った話youth2週報.md`
- 2025-10-21｜[セブ島建物マッピングValidationで貢献！](https://medium.com/furuhashilab/%E3%82%BB%E3%83%96%E5%B3%B6%E5%BB%BA%E7%89%A9%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0validation%E3%81%A7%E8%B2%A2%E7%8C%AE-eee6813ace78)｜`posts/2025/2025-10-21-セブ島建物マッピングvalidationで貢献.md`

### C-15（`thailand-floods-2025`）

- 2025-12-03｜[洪水が来てもマップは沈まない ― 2025アジアクライシスマッピング奮闘記](https://medium.com/furuhashilab/%E6%B4%AA%E6%B0%B4%E3%81%8C%E6%9D%A5%E3%81%A6%E3%82%82%E3%83%9E%E3%83%83%E3%83%97%E3%81%AF%E6%B2%88%E3%81%BE%E3%81%AA%E3%81%84-2025%E3%82%A2%E3%82%B8%E3%82%A2%E3%82%AF%E3%83%A9%E3%82%A4%E3%82%B7%E3%82%B9%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E5%A5%AE%E9%97%98%E8%A8%98-4caf48f06014)｜`posts/2025/2025-12-03-洪水が来てもマップは沈まない-2025アジアクライシスマッピング奮闘記.md`
- 2025-12-08｜[【12/9 Youth週報】Humanitarian Mapathon for the Southern Thailand Floods参加レポート](https://medium.com/furuhashilab/12-9-youth%E9%80%B1%E5%A0%B1-humanitarian-mapathon-for-the-southern-thailand-floods%E5%8F%82%E5%8A%A0%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88-fa8b6fedf0d1)｜`posts/2025/2025-12-08-129-youth週報humanitarian-mapathon-for-the-southern-thailand-f.md`

### C-16（`ihm-2026`）

- 2026-05-07｜[【Youth①】2026 International Humanitarian Mapathon取り組み報告](https://medium.com/furuhashilab/youth1-humanitarian-mapathon%E6%88%90%E6%9E%9C%E5%A0%B1%E5%91%8A-31671e6e4d36)｜`posts/2026/2026-05-07-youth①2026-international-humanitarian-mapathon取り組み報告.md`
- 2026-05-12｜[【Youth2】今年度初めてマッパソンに参加してみた](https://medium.com/furuhashilab/youth2-%E4%BB%8A%E5%B9%B4%E5%BA%A6%E5%88%9D%E3%82%81%E3%81%A6%E3%83%9E%E3%83%83%E3%83%91%E3%82%BD%E3%83%B3%E3%81%AB%E5%8F%82%E5%8A%A0%E3%81%97%E3%81%A6%E3%81%BF%E3%81%9F-7aa4e08ac667)｜`posts/2026/2026-05-12-youth2今年度初めてマッパソンに参加してみた.md`
- 2026-06-01｜[【Youth1 6/2週報】シエラレオネマッピング](https://medium.com/furuhashilab/youth1-6-2%E9%80%B1%E5%A0%B1-%E3%82%B7%E3%82%A8%E3%83%A9%E3%83%AC%E3%82%AA%E3%83%8D%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0-da24c69a8b26)｜`posts/2026/2026-06-01-youth1-62週報シエラレオネマッピング.md`
- 2026-06-12｜[Youth1 シエラレオネマッピング継続](https://medium.com/furuhashilab/youth1-%E3%82%B7%E3%82%A8%E3%83%A9%E3%83%AC%E3%82%AA%E3%83%8D%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E7%B6%99%E7%B6%9A-bb4cbb7b97df)｜`posts/2026/2026-06-12-youth1-シエラレオネマッピング継続.md`

### C-17（`drc-ebola-2026`）

- 2026-06-08｜[【6/8Youth 1】Instagram動かします！](https://medium.com/furuhashilab/6-8youth-1-instagram%E5%8B%95%E3%81%8B%E3%81%97%E3%81%BE%E3%81%99-01a16d8d9d14)｜`posts/2026/2026-06-08-68youth-1instagram動かします.md`

### C-18（`sotm-asia-2026`）

- 2026-09-18｜[ありがとう！State of the Map Asia 2026 OSAKA](https://medium.com/furuhashilab/state-of-the-map-asia-2026-osaka-9270d76ba38a)｜`posts/2026/2026-09-18-ありがとうstate-of-the-map-asia-2026-osaka.md`
- 2026-10-02｜[SotM Asia Osaka 2026: 難波エリアでのMapping Partyの活動報告](https://medium.com/furuhashilab/sotm-asia-osaka-2026-%E9%9B%A3%E6%B3%A2%E3%82%A8%E3%83%AA%E3%82%A2%E3%81%A7%E3%81%AEmapping-party%E3%81%AE%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%91%8A-86334589be24)｜`posts/2026/2026-10-02-sotm-asia-osaka-2026-難波エリアでのmapping-partyの活動報告.md`

### C-19（`fuchinobe-party-2026`）

- 2026-11-17｜[YouthMappers AGUによるマッピングパーティ](https://medium.com/furuhashilab/youthmappers-agu%E3%81%AB%E3%82%88%E3%82%8B%E3%83%9E%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0%E3%83%91%E3%83%BC%E3%83%86%E3%82%A3-0ada7a37732c)｜`posts/2026/2026-11-17-youthmappers-aguによるマッピングパーティ.md`
- 2026-11-27｜[Youth1週報](https://medium.com/furuhashilab/youth1%E9%80%B1%E5%A0%B1-0b10be62ed31)｜`posts/2026/2026-11-27-youth1週報.md`

### C-20〜C-23（`archive-2022`）

- 2022-10-10｜[YouthMappers AGU の夏とこれから](https://medium.com/furuhashilab/youthmappers-agu-%E3%81%AE%E5%A4%8F%E3%81%A8%E3%81%93%E3%82%8C%E3%81%8B%E3%82%89-7a5318a80ac2)｜`posts/2022/2022-10-10-youthmappers-agu-の夏とこれから.md`
- 2022-11-30｜[フィリピン行ってきました](https://medium.com/furuhashilab/%E3%83%95%E3%82%A3%E3%83%AA%E3%83%94%E3%83%B3%E8%A1%8C%E3%81%A3%E3%81%A6%E3%81%8D%E3%81%BE%E3%81%97%E3%81%9F-bdb87c7a763b)｜`posts/2022/2022-11-30-フィリピン行ってきました.md`
- 2022-12-05｜[SotM Asia to SotM Japan](https://medium.com/furuhashilab/sotm-asia-to-sotm-japan-544527da9e53)｜`posts/2022/2022-12-05-sotm-asia-to-sotm-japan.md`
- 2022-12-19｜[TOP 8 TEAMS OF OSS4SDG](https://medium.com/furuhashilab/top-8-teams-of-oss4sdg-e190b5cef86e)｜`posts/2022/2022-12-19-top-8-teams-of-oss4sdg.md`
- 2023-01-10｜[2022 Timeline of YouthMappers AGU](https://medium.com/furuhashilab/2022-timeline-of-youthmappers-agu-c88ba1564faf)｜`posts/2023/2023-01-10-2022-timeline-of-youthmappers-agu.md`

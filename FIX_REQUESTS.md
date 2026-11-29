# Claude Codeへの修正依頼案
対象は独立プロトタイプ9e976b6。団体側の確認作業と実装作業の完了条件を併記する。

|ID|時期・深刻度|カテゴリ・該当箇所|問題・根拠|変更内容と完了条件|
|---|---|---|---|---|
|01|公開前・High|地理情報 src/data/places.geojson L9–31、site.ts L11–12、Hero.astro L46–51、pages/index.astro L91|仮置きの相模原キャンパスをverifiedとして表示し、Homeは東京と記述|団体が地点を確認するまで精密座標と断定的地名を非表示にする。確定後は一つのデータから生成。Hero、Impact、配信GeoJSONのすべてを照合する|
|02|公開前・High|連絡 src/data/site.ts L24–31、ContactPaths.astro L13–26|SNSを現在監視しているか不明なのに受付中と表示|主担当が現行窓口を確認し確認日を記録。未確認なら過去の公開アカウントとして案内し、受付中表記を外す。支部設立資料と学生個人の入会案内も明確に区別|
|03|期限内・Medium|README.md L14、package.json engines|Node 20.3を許容するが固定依存sitemapは22.22.1以上を要求|README・engines・CIの対応版を合わせ、その最小版でci/buildがエンジン警告なく通る|
|04|期限内・Medium|components/home/Hero.astro L153–166|reduceで開始するとボタンのイベント登録を飛ばす。設定を通常に戻すと回転だけ始まる|イベントを常に登録し表示と回転を同期。設定変更の両方向で、動いている間はキーボードで停止できる|
|05|期限内・Medium|components/Footer.astro L33、data/site.ts のsiteIssues|プロトタイプの不具合報告が旧リポジトリを指す|担当者の指定した受付先を設定。フッターから正しいプロジェクトへ遷移する|
|06|正式版・Medium|Footer.astro L43–45、README.md L155|資料・写真の一括ライセンス表示とコードの適用範囲が不明瞭|団体が素材別の作者・条件を確認し、ロゴ等も含めて対象別の表記を公開。違反の認定ではない|
|07|正式版・Medium|scripts/maplibre.ts L2–7、layouts/BaseLayout.astro|地図本体とworkerが大きく、共有CSSも約340KiB|実機の初回転送と操作可能時刻を測り、静止画優先やフォント削減を比較。採用理由と測定条件を残す|
|08|正式版・Low|pages/index.astro L91–120|英語見出しの連続と近年の記事不足|各見出しに具体的な日本語の目的を添え、確認済みの最新記事を1件追加。参加希望者が成果と連絡先を説明できるか確かめる|

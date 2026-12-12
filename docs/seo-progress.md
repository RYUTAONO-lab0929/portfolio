# SEO 作業メモ（ループ用の進捗記録）

ブランチ: `seo/search-foundation`（main から作成、未push）
公開URL: https://portfolio-f0v.pages.dev/

## タスク一覧
- [x] 1. クロール／インデックス（2026-12-12）
- [x] 2. ページごとの検索意図（title・description・H1）（2026-12-12）
- [ ] 3. alt・OG画像・ProfilePage/Person 構造化データ
- [ ] 4. 最終ビルド検証・PR・Search Console 手順書

## 1. クロール／インデックス — 完了
**原因**
- `astro.config.mjs` の `site` が `PUBLIC_SITE_URL` 未設定時に `http://localhost:4321` へフォールバックしていた → 本番 canonical が localhost。
- `404.html` が無いため Cloudflare Pages が SPA 扱いし、存在しないURL（robots.txt / sitemap も含む）にトップの HTML を 200 で返していた。

**対応**
- `site` の既定値を `https://portfolio-f0v.pages.dev` に。環境変数は https かつ localhost 以外の時だけ採用。`trailingSlash: 'always'`。
- `BaseLayout` で絶対URLの自己参照 canonical と og:url を1つだけ出力。`noindex` プロパティ追加（404で使用、canonical なし）。
- `src/pages/robots.txt.ts`、`src/pages/sitemap.xml.ts`（固定4ページ＋作品詳細、`src/data/routes.ts`）、`src/pages/404.astro`。
- 内部リンクを末尾スラッシュ付きの正規URLへ（308 リダイレクトを経由しない）。

**検証（wrangler pages dev で dist を配信）**
- `/` `/about/` `/works/` `/contact/` `/works/music-for-moving-image-ggb96w1xk2c/` → 200、canonical 各1件・絶対URL。
- `/about` → 308 → `/about/`、`/index.html` → 308 → `/`。
- `/robots.txt` 200 text/plain、`/sitemap.xml` 200 application/xml（5 URL、ダミー作品なし）。
- `/no-such-page-xyz` `/works/tidal-memory/` `/sitemap-index.xml` → 404（noindex）。
- dist に localhost の文字列なし。GA4 `G-C5ZSLQ86TF` は全ページに残存。

**未確認・要本人判断**
- Cloudflare の本番設定（独自ドメイン・環境変数）は wrangler トークンに Pages 読み取り権限が無く未確認。独自ドメインを付けるなら Cloudflare の環境変数 `PUBLIC_SITE_URL` に https の本番URLを設定すれば canonical・sitemap が追従する。
- ビルドはローカルで Sanity 未接続（fallback データ）。本番ビルド時に Sanity 側にダミー作品があればサイトマップに載るため、Sanity の Works を確認すること（現行本番の作品一覧は1件のみ）。
- プレビューURL（`<hash>.portfolio-f0v.pages.dev`）は Cloudflare が `X-Robots-Tag: noindex` を付与する前提。

## 2. ページごとの検索意図 — 完了
| ページ | title | H1 | 狙い |
|---|---|---|---|
| / | Ryuta Ono / 小野竜太 \| Sound Art & Ambient Music | Ryuta Ono / 小野竜太 | 名前・間（Awai）・分野 |
| /about/ | About Ryuta Ono / 小野竜太 — Founder of 間 (Awai) | About | 名前・間（Awai）・経歴 |
| /works/ | Works — Sound Art & Ambient Music \| Ryuta Ono / 小野竜太 | Works | 分野＋実作品（Water Flow / Kodama / Consciousness） |
| /works/[slug]/ | 作品名 (年) — 媒体 \| Ryuta Ono / 小野竜太 | 作品名 | 作品＋名前 |
| /contact/ | Contact \| Ryuta Ono / 小野竜太 | Contact | 問い合わせ |
| 404 | Page not found \| Ryuta Ono | 404 — Page not found | noindex |

- H1 は各ページ1つ。`Section` に `level="h1"`、`ProfileHeader` に `pageHeading`（トップのみ名前がH1、他ページは名前がホームへのリンク付き `<p>`）。見た目のクラスは同じ。
- 名前の横に「/ 小野竜太」を小さく表示（`fallbackProfile.nameJa`、Sanity 取得時も保持）。唯一の見た目の変化。
- description は確認済み事実のみ（間（Awai）主宰、筑波大学大学院 情報学学位プログラム修了、グラーツ大学交換留学、SoundCloud の3曲、映像音楽）。新しい実績は書いていない。
- 日英の別ページは作っていないので hreflang は付けていない。
- 検証: build 0 errors、dist で title/description/H1 を確認、プレビューでトップと About の見た目を確認。
- 本人確認ポイント: 「アンビエント音楽」を活動の説明として使ってよいか（依頼文の割り当てに従った）。

# Artist Portfolio — Astro + Sanity + Cloudflare

現代美術・サウンドアート向けの、軽量なポートフォリオサイトです。Astro公式テーマ「Minimalist Printable CV」の中央カラム、Bricolageフォント、セクション構造、カード表現、印刷しやすい設計をそのまま土台として使用し、内容を作品・プロフィール・連絡先へ置き換えています。

## ローカルで確認する

```bash
npm install
npm run dev
```

Sanity未接続の状態では、`src/data/fallback.ts` のサンプル作品が表示されます。

## Sanityをつなぐ

1. [sanity.io/manage](https://www.sanity.io/manage) でプロジェクトを作成します。
2. `.env.example` を `.env` にコピーし、Project IDとDataset名を記入します。
3. `npm run studio` で編集画面を起動します。
4. Sanityの管理画面で、サイトの公開URLと `http://localhost:4321` をCORS Originsへ追加します。
5. `Profile` を1件、`Works` を必要な数だけ作成・公開します。

作品はタイトル、制作年、素材、説明、メイン画像、追加画像、動画URL、音声URLを編集できます。プロフィールでは名前、作家ステートメント、経歴、ポートレート、連絡先、SNS、CV PDFを更新できます。

## Cloudflare Pagesへ公開する

Cloudflare Pagesでこのリポジトリを接続し、次を設定します。

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `.env.example` と同じ4つの `PUBLIC_...` 値

手元から公開する場合は、Cloudflareへログイン後に次を実行します。

```bash
npm run deploy
```

Sanityの内容を更新すると、静的サイト側は次回ビルド時に反映されます。自動反映したい場合は、SanityのWebhookからCloudflare PagesのDeploy Hookを呼び出してください。

## 主なページ

- `/` — トップ・注目作品
- `/works/` — 作品一覧
- `/works/[slug]/` — 作品詳細
- `/about/` — プロフィール
- `/contact/` — 連絡先

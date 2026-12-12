# 公開後の Search Console 手順

> この PR の作成時点では Search Console にアクセスしていません（**未確認**）。
> 以下は本番公開後に本人が行う手順です。順位やインデックス登録は保証されません。

## 0. 公開直後の確認（5分）
1. 本番で次を開き、ステータスを確認する。
   - `https://portfolio-f0v.pages.dev/robots.txt` → テキストで `Sitemap:` 行が出る
   - `https://portfolio-f0v.pages.dev/sitemap.xml` → XML に 5 URL（/, /about/, /works/, /contact/, 作品詳細）
   - `https://portfolio-f0v.pages.dev/no-such-page` → 404 ページ
2. 任意のページでソースを表示し、`<link rel="canonical"` が `https://portfolio-f0v.pages.dev/...` であること（localhost でないこと）。
3. 独自ドメインを付けた場合は、Cloudflare Pages の環境変数 `PUBLIC_SITE_URL` に `https://<独自ドメイン>` を設定して再ビルドし、上を独自ドメインで確認する。Search Console もそのドメインで登録する。

## 1. プロパティ登録とサイトマップ送信
1. https://search.google.com/search-console で「URL プレフィックス」に `https://portfolio-f0v.pages.dev/` を追加。
   - 所有権確認は「Google アナリティクス」（GA4 `G-C5ZSLQ86TF` を設置済み）か「HTML タグ」を使う。
     （`pages.dev` はドメインプロパティの DNS 確認ができないため URL プレフィックスを使う）
2. 左メニュー「サイトマップ」→ `sitemap.xml` を入力して送信。
3. ステータスが「成功しました」、検出された URL が 5 件前後であることを確認。

## 2. 主要 URL の検査
「URL 検査」に次を1つずつ入れて、「公開 URL をテスト」→ 問題なければ「インデックス登録をリクエスト」。
- `https://portfolio-f0v.pages.dev/`
- `https://portfolio-f0v.pages.dev/about/`
- `https://portfolio-f0v.pages.dev/works/`
- `https://portfolio-f0v.pages.dev/works/music-for-moving-image-ggb96w1xk2c/`

確認点: 「ユーザーが指定した正規 URL」が自分自身の URL／「ページの取得: 成功」／About で「プロフィール ページ」の構造化データが検出されること。
構造化データは https://search.google.com/test/rich-results でも確認できる。

## 3. 28日単位の指名／非指名クエリ比較
「検索パフォーマンス」→「検索結果」で、次を毎回同じ条件で記録する。

1. 期間: 「比較」タブ →「過去 28 日間と前の期間を比較」。
2. 指標: 合計クリック数・合計表示回数・平均 CTR・平均掲載順位をすべてオン。
3. **指名クエリ**: 「＋新しい」→「検索キーワード」→「カスタム（正規表現）」→「一致する」に
   `(?i)ryuta|ono ryuta|小野\s*竜太|おの\s*りゅうた|awai|間`
4. **非指名クエリ**: 同じ正規表現で「一致しない」に切り替え。
   （例: sound art japan / ambient music artist japan / サウンドアート / アンビエント音楽 など）
5. 「ページ」タブも見て、どの URL に表示が付いているかを確認。
6. 下の表に記録する（初回は公開日から 28 日後が目安）。

| 期間 | 区分 | 表示回数 | クリック数 | CTR | 平均掲載順位 | メモ |
|---|---|---|---|---|---|---|
| YYYY-MM-DD〜 | 指名 | | | | | |
| YYYY-MM-DD〜 | 非指名 | | | | | |

注意: 表示回数が少ない間は数値がぶれやすい。クエリ数が少ないとプライバシー上の理由で一部クエリが表示されない。

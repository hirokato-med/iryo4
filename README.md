# 医療4.0（試作）

**医療の未来を読み解き、実装する。**
加藤浩晃が主宰する、医療DXとヘルスケアビジネスの専門メディア「医療4.0」の入口サイト。
既存の「ヘルスケアビジネスニュース」と「HealthtechDB」を主要コンテンツとしてまとめて案内する。

```
healthbiz-news/data/*.json ─┐
                            ├─ scripts/sync.mjs ─▶ data/snapshot.json ─ next build ─▶ out/（静的HTML）
healthtech-db（data・記事）─┘
```

## ページ

| URL | 内容 |
|---|---|
| `/` | トップ。コンセプトと3つの変化、ニュース、今週のまとめ、解説、DB、対談・動画、メルマガ、主宰者 |
| `/news/` | ヘルスケアビジネスニュース（分野で絞り込み。記事本文はニュースサイトへ） |
| `/insights/` | 解説・特集（医療4.0の基本概念＋HealthtechDB の解説記事） |
| `/insights/iryo4/` | 医療4.0とは何か（基本概念の記事・試作原稿） |
| `/db/` | 企業・サービスを探す（HealthtechDB の入口） |
| `/about/` | このメディアについて（紹介文・編集の基準・問い合わせの分け方） |

## 開発

```bash
npm install
npm run sync     # 既存2サイトのデータを data/snapshot.json に取り込む
npm run dev      # http://localhost:3000
npm run build    # sync してから out/ に静的書き出し
```

名前・URL・関連サイトは `src/lib/site.ts` にまとめてある。ドメイン（iryo4.jp は候補・未取得）が決まったらここを直す。
試作のあいだは `robots: noindex` にしている（`src/app/layout.tsx`）。

## 画像の置き場所（加藤さんが用意する画像）

`public/images/` に次の名前で置いて `npm run build` すると差し替わる（jpg・png・webp のどれでもよい）。無いあいだは色の付いた仮の絵と「ここに画像」が出る。定義は `src/lib/images.ts`。

| ファイル名 | 場所 | 目安 |
|---|---|---|
| `hero.jpg` | トップの大きな画像（未来の医療の街の絵） | 横長 1600px 以上。左に文字が載るので主役は右側 |
| `feature-iryo4.jpg` | 特集「医療4.0とは」 | 1200×630px |
| `feature-ai.jpg` | 特集「AI医療機器」 | 1200×630px |
| `feature-telemedicine.jpg` | 特集「オンライン診療」 | 1200×630px |

## 医療DXの見取り図の出どころ

トップの「3つの変化で読む」（医療1.0〜4.0、2030／2040年の姿、0次予防、2040年の産業の変化）は、
加藤浩晃「2040年の医療・ヘルスケア市場の展望と戦略的アプローチ」（財務省 財務総合政策研究所 講演、2026年2月19日）の言葉から。定義は `src/lib/site.ts` の SHIFTS・ERAS・IMPACTS。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * 医療4.0 の関連書籍4冊（加藤浩晃）。本文は data/books/*.json（原稿から要点を言い換えてまとめたもの）。
 * JSON がまだ無い本は、ここにある基本情報だけで出す。
 */
export type Concept = { id: string; name: string; chapter?: string; summary: string; points?: string[]; numbers?: string[]; quote?: string };
export type Article = { slug: string; title: string; lead: string; concepts?: string[]; outline: { h2: string; body: string }[] };
export type Book = {
  slug: string; title: string; subtitle?: string; publisher: string; year: number; cover: string; buy?: string; partial?: boolean;
  catch?: string; summary?: string; readers?: string[];
  toc?: { no: string; title: string; sections?: string[] }[];
  concepts?: Concept[]; articles?: Article[]; keywords?: string[];
  futures?: { year: number; title: string; points?: string[] }[];
  industries?: { name: string; now?: string; future?: string; points?: string[] }[];
  definition?: { zero?: string; levels?: { name: string; text: string }[]; layers?: { name: string; text: string }[] };
  policy?: { title: string; text?: string; points?: string[] }[];
  role: string; // シリーズの中での位置づけ
  color: string;
};

type Base = Pick<Book, 'slug' | 'title' | 'subtitle' | 'publisher' | 'year' | 'cover' | 'buy' | 'role' | 'color'> & { file: string };

const BASE: Base[] = [
  { file: 'b2018', slug: 'iryo40', title: '医療4.0', subtitle: '第4次産業革命時代の医療', publisher: '日経BP', year: 2018, cover: 'iryo40.jpg', buy: 'https://www.amazon.co.jp/dp/4822256103', role: '原点：医療4.0という見取り図', color: '#1f9ad9' },
  { file: 'b2022', slug: 'iryo40-jissen', title: '医療4.0 実践編', subtitle: 'これからのヘルステック戦略', publisher: '日経BP', year: 2022, cover: 'iryo40jissen.jpg', buy: 'https://www.amazon.co.jp/dp/429610442X', role: '実践：ヘルステックをどう実装するか', color: '#00a89c' },
  { file: 'b2025', slug: 'iryo-to-soroban', title: '医療と算盤', subtitle: '2035年の医療崩壊を避け、2040年の医療を創る思考法', publisher: 'メディカ出版', year: 2025, cover: 'soroban.jpg', buy: 'https://www.amazon.co.jp/dp/4840487634', role: '思考法：2040年の医療を創る人のOS', color: '#2fa85a' },
  { file: 'b2026', slug: 'zero-prevention', title: '0次予防から始まる健康国家戦略', publisher: 'メディカルレビュー社', year: 2026, cover: 'zero.jpg', buy: 'https://med.m-review.co.jp/merebo/products/detail/978-4-7792-2969-5', role: '集大成：治療から設計へ、0次予防', color: '#f29100' },
];

function load(file: string) {
  const p = join(process.cwd(), 'data', 'books', `${file}.json`);
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {};
}

export function books(): Book[] {
  return BASE.map(({ file, ...b }) => {
    const d = load(file);
    // 基本情報（タイトル・出版社・リンク・色）はここの値を優先し、中身は JSON から
    return { ...d, ...b, subtitle: b.subtitle ?? d.subtitle } as Book;
  });
}

export function book(slug: string) {
  return books().find((b) => b.slug === slug);
}

export function allArticles() {
  return books().flatMap((b) => (b.articles ?? []).map((a) => ({ ...a, book: b })));
}

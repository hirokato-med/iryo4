'use client';
import { useState } from 'react';
import { NewsRow } from '@/components/News';
import { CATEGORIES } from '@/lib/site';
import type { NewsArticle } from '@/lib/data';

export function NewsFilter({ articles }: { articles: NewsArticle[] }) {
  const [cat, setCat] = useState<string>('all');
  const cats = Object.entries(CATEGORIES).filter(([k]) => articles.some((a) => a.category === k));
  const shown = (cat === 'all' ? articles : articles.filter((a) => a.category === cat)).slice(0, 40);
  return (
    <>
      <div className="tabs" role="toolbar" aria-label="分野で絞り込む">
        <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>すべて</button>
        {cats.map(([k, c]) => (
          <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)} style={{ ['--c' as string]: c.color }}>
            {c.name}
          </button>
        ))}
      </div>
      <ul className="rows">
        {shown.map((a) => (
          <NewsRow key={a.id} a={a} />
        ))}
      </ul>
    </>
  );
}

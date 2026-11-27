'use client';
import { useEffect, useState } from 'react';
import { NewsRow } from '@/components/News';
import type { Insight, NewsArticle } from '@/lib/data';
import { LINKS } from '@/lib/site';

export function SearchClient({ news, insights }: { news: NewsArticle[]; insights: Insight[] }) {
  const [q, setQ] = useState('');
  useEffect(() => setQ(new URLSearchParams(window.location.search).get('q') ?? ''), []);
  const k = q.trim().toLowerCase();
  const hitN = k ? news.filter((a) => (a.title + a.summary + a.source + a.comment).toLowerCase().includes(k)) : [];
  const hitI = k ? insights.filter((i) => (i.title + i.summary + i.tags.join(' ')).toLowerCase().includes(k)) : [];
  return (
    <>
      <form className="big-search" onSubmit={(e) => e.preventDefault()} role="search">
        <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="気になるキーワードを入力" aria-label="キーワード" />
      </form>
      {k && (
        <p className="search-meta">
          「{q}」の検索結果：ニュース {hitN.length}件・解説 {hitI.length}件　
          <a href={`${LINKS.dbSearch}?q=${encodeURIComponent(q)}`}>HealthtechDB で企業・サービスを探す →</a>
        </p>
      )}
      {hitI.length > 0 && (
        <ul className="ins-list">
          {hitI.map((i) => (
            <li key={i.slug}>
              <a href={LINKS.dbArticle(i.slug)}>
                <h3>{i.title}</h3>
                <p className="clamp2">{i.summary}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
      <ul className="rows">
        {hitN.slice(0, 40).map((a) => (
          <NewsRow key={a.id} a={a} />
        ))}
      </ul>
    </>
  );
}

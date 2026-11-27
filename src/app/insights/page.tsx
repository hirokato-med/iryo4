import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { allArticles } from '@/lib/books';
import { formatDate, insightsOrdered } from '@/lib/data';
import { INSIGHT_GROUPS as GROUPS } from '@/lib/insights';
import { LINKS } from '@/lib/site';

export const metadata: Metadata = { title: '解説・特集' };

export default function InsightsPage() {
  const all = allArticles();
  const bySlug = new Map(all.map((a) => [a.slug, a]));
  const listed = new Set(GROUPS.flatMap((g) => g.slugs));
  const sections = GROUPS.map((g) => ({ ...g, items: g.slugs.map((x) => bySlug.get(x)).filter((a): a is NonNullable<typeof a> => !!a) }));
  const extra = all.filter((a) => !listed.has(a.slug));
  if (extra.length) sections.push({ title: 'そのほかの解説', lead: '', color: '#1f9ad9', slugs: [], items: extra });

  return (
    <PageShell current="/insights/" crumbs={[{ label: '解説・特集' }]}>
      <div className="page-head">
        <div className="page-kicker">INSIGHTS</div>
        <h1>解説・特集</h1>
        <p>医療の変化を、体系的に理解するための記事。主宰・加藤浩晃が、いまの視点で改めて書いています。事実と見解、現在の状況と将来予測を分けて書きます。</p>
      </div>

      <Link className="ins-feature" href="/iryo4/">
        <span className="eyebrow">基本概念</span>
        <b>医療4.0とは：3つの変化と、2030年・2040年の姿</b>
        <span>多角化・個別化・主体化。そして2040年の姿としての、設計医療≒0次予防。</span>
      </Link>

      {sections.filter((s) => s.items.length).map((s) => (
        <section key={s.title} className="ins-sec">
          <div className="h2">
            <h2>
              {s.title}
              <small>{s.lead}</small>
            </h2>
          </div>
          <ul className="ins-cards">
            {s.items.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}/`}>
                  <b>{a.title}</b>
                  <span>{a.lead}</span>
                  <small>文・加藤浩晃</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="ins-sec">
        <div className="h2">
          <h2>
            業界・市場の解説<small>HealthtechDB 編集部</small>
          </h2>
        </div>
        <ul className="ins-cards">
          {insightsOrdered().map((i) => (
            <li key={i.slug}>
              <a href={LINKS.dbArticle(i.slug)}>
                <b>{i.title}</b>
                <span>{i.summary}</span>
                <small>HealthtechDB 編集部・{formatDate(i.date)}</small>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}

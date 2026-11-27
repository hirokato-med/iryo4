import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { newsByKeys } from '@/lib/data';
import { PILLARS, pillar } from '@/lib/pillars';
import { LINKS } from '@/lib/site';

export function generateStaticParams() {
  return PILLARS.map((p) => ({ shift: p.key }));
}
export async function generateMetadata({ params }: { params: Promise<{ shift: string }> }): Promise<Metadata> {
  const { shift } = await params;
  const p = pillar(shift);
  return { title: p ? `${p.name}（${p.theme}）：2030年と2040年` : '医療4.0' };
}

export default async function PillarPage({ params }: { params: Promise<{ shift: string }> }) {
  const { shift } = await params;
  const p = pillar(shift);
  if (!p) notFound();
  const i = PILLARS.indexOf(p);
  const next = PILLARS[i + 1];
  const news = newsByKeys(p.keys, 5);
  return (
    <PageShell current="/iryo4/" crumbs={[{ href: '/iryo4/', label: '医療4.0とは' }, { label: p.name }]}>
      <div className="p-hero" style={{ ['--pc' as string]: p.color, ['--ps' as string]: p.soft }}>
        <span className="p-no">
          {p.no} {p.en}
        </span>
        <h1>
          {p.name}
          <small>{p.theme}</small>
        </h1>
        <p>{p.one}</p>
      </div>

      {[
        { y: '2030', d: p.y2030, label: 'いま〜2030年' },
        { y: '2040', d: p.y2040, label: '2030〜2040年' },
      ].map(({ y, d, label }) => (
        <section key={y} className="p-year" style={{ ['--pc' as string]: p.color, ['--ps' as string]: p.soft }}>
          <div className="py-head">
            <span className="py-y">{y}</span>
            <span className="py-l">{label}</span>
          </div>
          <h2>{d.title}</h2>
          {y === '2040' && (
            <div className="ba">
              <div>
                <small>これまで</small>
                <span>{p.y2040.before}</span>
              </div>
              <i aria-hidden>→</i>
              <div className="ba-after">
                <small>2040年に向けて</small>
                <span>{p.y2040.after}</span>
              </div>
            </div>
          )}
          <p className="py-lead">{d.lead}</p>
          {y === '2040' && (
            <p className="py-tags">
              {p.y2040.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
          )}
          <ol className="py-items">
            {d.items.map((it) => (
              <li key={it.t}>
                <b>{it.t}</b>
                <span>{it.d}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <Link href="/iryo4/zero/" className="p-zero">
        <small>そして、設計医療 ≒ 0次予防へ</small>
        <span>{p.toZero}</span>
        <b>0次予防とは →</b>
      </Link>

      {news.items.length > 0 && (
        <section className="sec">
          <div className="h2">
            <h2>
              いま起きている「{p.name}」<small>直近のニュースから {news.count}本</small>
            </h2>
          </div>
          <ul className="links">
            {news.items.map((a) => (
              <li key={a.id}>
                <a href={LINKS.newsArticle(a.id)}>{a.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="p-next">
        {PILLARS.map((x) => (
          <Link key={x.key} href={`/iryo4/${x.key}/`} aria-current={x.key === p.key ? 'page' : undefined} style={{ ['--pc' as string]: x.color }}>
            {x.no} {x.name}
          </Link>
        ))}
        <Link href="/iryo4/zero/">2040 0次予防</Link>
      </nav>
      {next && (
        <p className="src-note">
          次は <Link href={`/iryo4/${next.key}/`}>{next.name}（{next.theme}）</Link>
        </p>
      )}
    </PageShell>
  );
}

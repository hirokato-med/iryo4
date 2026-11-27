import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DxThumb } from '@/components/DxThumb';
import { KatoAvatar } from '@/components/News';
import { PageShell } from '@/components/PageShell';
import { type DxBlock, dxPosts, dxShort } from '@/lib/dx';
import { LINKS } from '@/lib/site';

export function generateStaticParams() {
  const ps = dxPosts();
  return ps.length ? ps.map((p) => ({ slug: p.slug })) : [{ slug: '_' }];
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = dxPosts().find((x) => x.slug === slug);
  return { title: p?.title ?? '医療DXの最前線' };
}

function Blocks({ items }: { items: DxBlock[] }) {
  return (
    <>
      {items.map((b, i) =>
        b.link ? (
          <p key={i} className="dx-link">
            <a href={b.link}>{b.link.replace(/^https?:\/\//, '').slice(0, 70)}</a>
          </p>
        ) : b.h ? (
          <h3 key={i}>{b.text}</h3>
        ) : (
          <p key={i}>{b.text}</p>
        ),
      )}
    </>
  );
}

export default async function DxArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = dxPosts();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = all.indexOf(p);
  const newer = all[i - 1];
  const older = all[i + 1];
  return (
    <PageShell current="/dx/" crumbs={[{ href: '/dx/', label: '医療DXの最前線' }, { label: dxShort(p.title) }]}>
      <div className="page-head">
        <div className="page-kicker">
          医療DXの最前線　<span className={`rg rg-${p.region === '海外' ? 'w' : 'j'}`}>{p.region}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="byline">
          {p.dateJst.replaceAll('-', '.')}　文・加藤浩晃
        </p>
      </div>
      <article className="prose dx-art">
        <DxThumb p={p} className="dx-cover" eager />
        {p.credit && (
          <p className="dx-credit">{p.creditUrl ? <a href={p.creditUrl}>{p.credit}</a> : p.credit}</p>
        )}
        {p.intro.length > 0 && (
          <div className="dx-lede">
            {p.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        )}

        {p.paid && (
          <a className="dx-paid" href={p.url}>
            <b>この記事の続きは、有料メルマガでお読みいただけます。</b>
            <span>配信からしばらく全文を公開したあと、有料会員向けになりました。ヘルスケアイノベーション通信で続きを読む →</span>
          </a>
        )}

        {p.summary.length > 0 && (
          <div className="dx-sum">
            <b>3行でわかる</b>
            <ul>
              {p.summary.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        )}

        {!p.paid && <h2>何が起きたのか</h2>}
        {p.sources.length > 0 && (
          <ul className="dx-src">
            {p.sources.map((s) => (
              <li key={s.title}>
                <small>出典</small>
                {s.url ? <a href={s.url}>{s.title}</a> : s.title}
              </li>
            ))}
          </ul>
        )}
        <Blocks items={p.body} />

        {p.view.length > 0 && (
          <section className="dx-view">
            <div className="dv-head">
              <KatoAvatar size={44} />
              <span>
                <small>加藤浩晃の視点</small>
                <b>ここがポイント</b>
              </span>
            </div>
            <Blocks items={p.view} />
          </section>
        )}

        {!p.paid && (
        <a className="dx-cta" href={LINKS.newsletter}>
          <b>この解説を、毎朝メールで。</b>
          <span>加藤浩晃のヘルスケアイノベーション通信を購読する →</span>
        </a>
        )}
        <p className="dx-orig">
          この記事は、{p.dateJst.replaceAll('-', '.')}配信のメルマガ{p.vol ? `（vol.${p.vol}）` : ''}をもとにしています。<a href={p.url}>メルマガで読む</a>
        </p>

        <nav className="dx-nav">
          {newer ? <Link href={`/dx/${newer.slug}/`}>← 新しい記事：{dxShort(newer.title, 26)}</Link> : <span />}
          {older ? <Link href={`/dx/${older.slug}/`}>前の記事：{dxShort(older.title, 26)} →</Link> : <span />}
        </nav>
      </article>
    </PageShell>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { allArticles } from '@/lib/books';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function generateStaticParams() {
  return allArticles().map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = allArticles().find((x) => x.slug === slug);
  return { title: a?.title ?? '解説' };
}

/** 医療4.0の解説記事（加藤浩晃が、いまの視点で改めて書いたもの） */
export default async function InsightArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = allArticles();
  const art = all.find((x) => x.slug === slug);
  if (!art) notFound();
  const b = art.book;
  const concepts = (b.concepts ?? []).filter((c) => art.concepts?.includes(c.id));
  const i = all.indexOf(art);
  const others = [...all.slice(i + 1), ...all.slice(0, i)].slice(0, 4);
  return (
    <PageShell current="/insights/" crumbs={[{ href: '/insights/', label: '解説・特集' }, { label: art.title }]}>
      <div className="page-head">
        <div className="page-kicker">解説</div>
        <h1>{art.title}</h1>
        <p className="byline">文・加藤浩晃</p>
      </div>
      <article className="prose libart">
        <p className="lede">{art.lead}</p>
        {art.outline.map((o) => (
          <section key={o.h2}>
            <h2>{o.h2}</h2>
            {o.body.split(/\n+/).map((p) => (
              <p key={p.slice(0, 16)}>{p}</p>
            ))}
          </section>
        ))}

        {concepts.length > 0 && (
          <div className="kc">
            <b>キーワード</b>
            <ul>
              {concepts.map((c) => (
                <li key={c.id}>
                  <Link href={`/library/${b.slug}/#${c.id}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link className="related-book" href={`/library/${b.slug}/`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/images/${b.cover}`} alt="" />
          <span>
            <small>関連書籍</small>
            <b>『{b.title}』</b>
            <span>
              加藤浩晃 著　{b.publisher}・{b.year}年
            </span>
          </span>
        </Link>

        {others.length > 0 && (
          <>
            <h2>ほかの解説を読む</h2>
            <ul className="ins-cards">
              {others.map((x) => (
                <li key={x.slug}>
                  <Link href={`/insights/${x.slug}/`}>
                    <b>{x.title}</b>
                    <span>{x.lead}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    </PageShell>
  );
}

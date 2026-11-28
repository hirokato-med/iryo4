import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { book, books } from '@/lib/books';
import { TalkSeries } from '@/components/TalkSeries';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function generateStaticParams() {
  return books().map((b) => ({ book: b.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ book: string }> }): Promise<Metadata> {
  const { book: s } = await params;
  const b = book(s);
  return { title: b ? `『${b.title}』` : '書籍' };
}

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: s } = await params;
  const b = book(s);
  if (!b) notFound();
  return (
    <PageShell current="/library/" crumbs={[{ href: '/library/', label: '医療4.0 ライブラリ' }, { label: `『${b.title}』` }]}>
      <div className="book-hero" style={{ ['--bc' as string]: b.color }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/images/${b.cover}`} alt={`『${b.title}』`} />
        <div>
          <span className="bh-role">{b.role}</span>
          <h1>『{b.title}』</h1>
          {b.subtitle && <p className="bh-sub">{b.subtitle}</p>}
          <p className="bh-meta">
            加藤浩晃 著　{b.publisher}・{b.year}年
          </p>
          {b.catch && <p className="bh-catch">{b.catch}</p>}
          {b.buy && (
            <a className="bh-buy" href={b.buy}>
              書籍を見る →
            </a>
          )}
        </div>
      </div>

      <article className="prose book">
        {b.summary && (
          <>
            <h2>この本について</h2>
            <p>{b.summary}</p>
          </>
        )}
        {b.readers && b.readers.length > 0 && (
          <div className="readers">
            <b>こんな人に</b>
            <ul>
              {b.readers.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {b.slug === 'zero-prevention' && (
          <>
            <h2>出版記念対談（動画）</h2>
            <p>加藤浩晃 × 鴨下一郎（元環境大臣・元厚生労働副大臣）。本のテーマを、街づくり・医師の役割・医療費・高齢者の健康の4つの切り口で語りました（メディカルレビュー社）。</p>
            <TalkSeries head={false} />
          </>
        )}

        {b.definition?.zero && (
          <>
            <h2>0次予防とは</h2>
            <p className="def">{b.definition.zero}</p>
            {b.definition.levels && (
              <table>
                <tbody>
                  {b.definition.levels.map((l) => (
                    <tr key={l.name}>
                      <th>{l.name}</th>
                      <td>{l.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {b.definition.layers && b.definition.layers.length > 0 && (
              <div className="cgrid">
                {b.definition.layers.map((l) => (
                  <div key={l.name} className="cc">
                    <b>{l.name}</b>
                    <p>{l.text}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {b.futures && b.futures.length > 0 && (
          <>
            <h2>2040年に向けた医療の未来構想</h2>
            <ol className="futures">
              {b.futures.map((f) => (
                <li key={f.year}>
                  <span className="fy">{f.year}</span>
                  <div>
                    <b>{f.title}</b>
                    {f.points && (
                      <ul>
                        {f.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {b.industries && b.industries.length > 0 && (
          <>
            <h2>業界ごとの未来</h2>
            <div className="cgrid">
              {b.industries.map((x) => (
                <div key={x.name} className="cc">
                  <b>{x.name}</b>
                  {x.now && <p className="cc-now">いま：{x.now}</p>}
                  {x.future && <p className="cc-fut">これから：{x.future}</p>}
                </div>
              ))}
            </div>
          </>
        )}

        {b.concepts && b.concepts.length > 0 && (
          <>
            <h2>キーコンセプト</h2>
            <div className="concepts">
              {b.concepts.map((c) => (
                <details key={c.id} id={c.id} className="concept">
                  <summary>
                    <b>{c.name}</b>
                    {c.chapter && <small>{c.chapter}</small>}
                  </summary>
                  <p>{c.summary}</p>
                  {c.points && c.points.length > 0 && (
                    <ul>
                      {c.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {c.numbers && c.numbers.length > 0 && (
                    <p className="nums">
                      {c.numbers.map((n) => (
                        <span key={n}>{n}</span>
                      ))}
                    </p>
                  )}
                  {c.quote && <blockquote>{c.quote}</blockquote>}
                </details>
              ))}
            </div>
          </>
        )}

        {b.policy && b.policy.length > 0 && (
          <>
            <h2>健康国家戦略の提言</h2>
            <div className="cgrid">
              {b.policy.map((x) => (
                <div key={x.title} className="cc">
                  <b>{x.title}</b>
                  {x.text && <p>{x.text}</p>}
                </div>
              ))}
            </div>
          </>
        )}

        {b.articles && b.articles.length > 0 && (
          <>
            <h2>関連する解説</h2>
            <ul className="lib-arts">
              {b.articles.map((a) => (
                <li key={a.slug} style={{ ['--bc' as string]: b.color }}>
                  <Link href={`/insights/${a.slug}/`}>
                    <b>{a.title}</b>
                    <span className="la-lead">{a.lead}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {b.toc && b.toc.length > 0 && (
          <>
            <h2>目次</h2>
            <ol className="toc">
              {b.toc.map((t) => (
                <li key={t.no + t.title}>
                  <b>
                    {t.no}　{t.title}
                  </b>
                  {t.sections && t.sections.length > 0 && <span>{t.sections.join('／')}</span>}
                </li>
              ))}
            </ol>
          </>
        )}


        {b.partial && <p className="draft">この本は、医療4.0という考え方の原点として紹介しています。考え方の今の形は、『0次予防から始まる健康国家戦略』（2026年）のページで詳しく読めます。</p>}
      </article>
    </PageShell>
  );
}

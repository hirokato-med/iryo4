import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { allArticles, books } from '@/lib/books';

export const metadata: Metadata = { title: '医療4.0 ライブラリ' };
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function LibraryPage() {
  const bs = books();
  const arts = allArticles();
  return (
    <PageShell current="/library/" crumbs={[{ label: '医療4.0 ライブラリ' }]}>
      <div className="page-head">
        <div className="page-kicker">LIBRARY</div>
        <h1>医療4.0 ライブラリ</h1>
        <p className="anniv">
          <b>SINCE 2017</b>医療4.0は2017年から提唱し、2018年に初めて本で発表した考え方です。<em>2027年に10周年。</em>
        </p>
        <p>主宰・加藤浩晃の4冊の著書から、医療4.0の考え方を読む。2018年の『医療4.0』から、2026年の『0次予防から始まる健康国家戦略』まで、考え方がどう深まり、解像度が上がってきたかをたどれます。</p>
      </div>

      <ol className="series">
        {bs.map((b, i) => (
          <li key={b.slug} style={{ ['--bc' as string]: b.color }}>
            <Link href={`/library/${b.slug}/`}>
              <span className="s-year">{b.year}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/images/${b.cover}`} alt={`『${b.title}』`} />
              <span className="s-body">
                <span className="s-no">BOOK {i + 1}</span>
                <b>『{b.title}』</b>
                <small>{b.role}</small>
                {b.catch && <span className="s-catch">{b.catch}</span>}
                <span className="s-meta">
                  {b.publisher}・{b.year}年{b.articles?.length ? `・解説${b.articles.length}本` : ''}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {arts.length > 0 && (
        <section className="sec">
          <div className="h2">
            <h2>
              関連する解説<small>{arts.length}本</small>
            </h2>
          </div>
          <ul className="lib-arts">
            {arts.map((a) => (
              <li key={a.book.slug + a.slug} style={{ ['--bc' as string]: a.book.color }}>
                <Link href={`/insights/${a.slug}/`}>
                  <b>{a.title}</b>
                  <span className="la-lead">{a.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}

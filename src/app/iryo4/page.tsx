import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PILLARS, ZERO } from '@/lib/pillars';

export const metadata: Metadata = { title: '医療4.0とは：3つの変化と2030年・2040年' };

export default function Iryo4Hub() {
  return (
    <PageShell current="/iryo4/" crumbs={[{ label: '医療4.0とは' }]}>
      <div className="page-head">
        <div className="page-kicker">WHAT IS IRYO 4.0 — SINCE 2017</div>
        <h1>医療4.0とは</h1>
        <p>
          医療4.0は、主宰・加藤浩晃が2017年から提唱し、2018年に初めて本で発表した考え方です（2027年に10周年）。デジタルで医療のあり方そのものが変わる2020〜2040年を、<b>多角化・個別化・主体化</b>の3つの変化で読み解きます。
        </p>
      </div>

      <div className="mx" role="table" aria-label="医療4.0の3つの変化と、2030年・2040年の姿">
        <div className="mx-row mx-h" role="row">
          <span role="columnheader">3つの変化</span>
          <span role="columnheader">
            <b>2030年</b>までの具体
          </span>
          <span role="columnheader">
            <b>2040年</b>までの具体
          </span>
        </div>
        {PILLARS.map((p) => (
          <Link key={p.key} href={`/iryo4/${p.key}/`} className="mx-row" role="row" style={{ ['--pc' as string]: p.color, ['--ps' as string]: p.soft }}>
            <span className="mx-name" role="rowheader">
              <small>{p.no}</small>
              <b>{p.name}</b>
              <em>{p.theme}</em>
            </span>
            <span className="mx-cell" role="cell">
              {p.y2030.title}
            </span>
            <span className="mx-cell" role="cell">
              {p.y2040.title}
            </span>
          </Link>
        ))}
        <Link href="/iryo4/zero/" className="mx-zero">
          <span>3つの変化が統合されるとき</span>
          <b>2040年の姿 ＝ 設計医療 ≒ 0次予防</b>
          <em>{ZERO.short}</em>
        </Link>
      </div>

      <div className="pillar-links">
        {PILLARS.map((p) => (
          <Link key={p.key} href={`/iryo4/${p.key}/`} style={{ ['--pc' as string]: p.color, ['--ps' as string]: p.soft }}>
            <small>{p.no} {p.en}</small>
            <b>{p.name}</b>
            <span>{p.one}</span>
          </Link>
        ))}
        <Link href="/iryo4/zero/" className="pl-zero">
          <small>2040</small>
          <b>設計医療 ≒ 0次予防</b>
          <span>{ZERO.def}</span>
        </Link>
      </div>

      <p className="src-note">
        2030年は『医療4.0 実践編』（2022年）、2040年は2026年2月の財務総合政策研究所での講演「2040年の医療・ヘルスケア市場の展望と戦略的アプローチ」と『0次予防から始まる健康国家戦略』（2026年）をもとに構成しています。
      </p>
    </PageShell>
  );
}

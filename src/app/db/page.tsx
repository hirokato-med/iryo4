import type { Metadata } from 'next';
import { SecHead } from '@/components/Chrome';
import { PageShell } from '@/components/PageShell';
import { data } from '@/lib/data';
import { LINKS } from '@/lib/site';

export const metadata: Metadata = { title: '企業・サービスを探す（HealthtechDB）' };

const ENTRIES = [
  { path: 'companies', title: '企業', note: '事業・所在地・創業年・代表者・上場区分' },
  { path: 'services', title: 'サービス・事業', note: '開始年・提供状況・沿革' },
  { path: 'talents', title: '人物', note: '創業者・代表者' },
  { path: 'global', title: '海外企業', note: '米国・欧州・アジア' },
  { path: 'funding', title: '資金調達', note: '調達の動き' },
  { path: 'ma', title: 'M&A', note: '買収・事業譲渡' },
  { path: 'earnings', title: '決算', note: '上場企業の決算' },
  { path: 'categories', title: 'カテゴリ', note: '疾患／ソリューション／事業領域' },
];

export default function DbPage() {
  const c = data.db.counts;
  return (
    <PageShell current="/db/" crumbs={[{ label: '企業・サービスを探す' }]}>
        <div className="page-head">
          <div className="page-kicker" style={{ color: 'var(--db)' }}>HealthtechDB｜医療4.0</div>
          <h1>企業・サービスを探す</h1>
          <p>
            HealthtechDB は、ヘルスケア領域に特化した事業データベースです。国内ヘルステック企業 {c.companies.toLocaleString()}社、サービス {c.services.toLocaleString()}件、人物 {c.people.toLocaleString()}名、海外企業 {c.overseas.toLocaleString()}社を、疾患・ソリューション・事業領域の3つの軸でつないでいます。
          </p>
          <form className="search" action={LINKS.dbSearch} method="get" role="search" style={{ maxWidth: 560, marginTop: 20 }}>
            <input name="q" type="search" placeholder="企業名・サービス名・キーワード" aria-label="HealthtechDBを検索" />
            <button type="submit">検索</button>
          </form>
        </div>
        <section className="sec">
          <SecHead title="目的から探す" more={{ href: LINKS.db, label: 'HealthtechDBを開く' }} />
          <ul className="links" style={{ borderTop: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', columnGap: 32 }}>
            {ENTRIES.map((e) => (
              <li key={e.path}>
                <a href={LINKS.dbPath(e.path)}>
                  {e.title} <span>{e.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="sec">
          <SecHead title="HealthtechDB のあゆみ" />
          <div className="prose" style={{ paddingTop: 12 }}>
            <p>
              2021年にアイリス株式会社の新規事業「DX Healthcare」として始まり、同年10月に Healthtech DB へ。2023年6月に一時閉鎖したのち、当時の企業データ・カテゴリ体系・設計資料をもとに再構築して再開しました。今後は医療4.0の「企業・サービスを調べる」機能として、ニュースや解説記事とつないでいきます。
            </p>
          </div>
        </section>
    </PageShell>
  );
}

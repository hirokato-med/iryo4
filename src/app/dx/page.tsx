import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { dxPoint, dxPosts } from '@/lib/dx';
import { LINKS } from '@/lib/site';

export const metadata: Metadata = { title: '医療DXの最前線' };

export default function DxList() {
  const posts = dxPosts();
  return (
    <PageShell current="/dx/" crumbs={[{ label: '医療DXの最前線' }]}>
      <div className="page-head dx-head">
        <div className="page-kicker">FRONTLINE OF MEDICAL DX — 毎朝更新</div>
        <h1>医療DXの最前線</h1>
        <p>
          海外と国内の医療DX・ヘルスケアの最新事例を、毎朝ひとつ、主宰・加藤浩晃が読み解きます。何が起きたのか、なぜ大事なのか、日本ではどうか。毎朝のメルマガ「ヘルスケアイノベーション通信」から、記事として読みやすく再構成しています。配信からしばらくのあいだは全文を公開し、その後はメルマガの有料会員向けになります。
        </p>
        <a className="dx-sub" href={LINKS.newsletter}>
          毎朝メールで受け取る（無料）→
        </a>
      </div>
      <ul className="dx-list">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/dx/${p.slug}/`}>
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt="" loading="lazy" />
              )}
              <span className="dx-body">
                <span className="dx-meta">
                  <time>{p.dateJst.replaceAll('-', '.')}</time>
                  <span className={`rg rg-${p.region === '海外' ? 'w' : 'j'}`}>{p.region}</span>
                  {p.paid ? <span className="lock">有料メルマガ</span> : <span className="free">全文公開中</span>}
                </span>
                <b>{p.title}</b>
                <span className="dx-pt">{dxPoint(p)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

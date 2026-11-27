import { Breadcrumb, Footer, Header } from '@/components/Chrome';
import { Sidebar } from '@/components/Sidebar';

/** 下層ページの共通の枠：ヘッダー → パンくず → 本文＋サイドバー → フッター */
export function PageShell({ current, crumbs, children }: { current?: string; crumbs: { href?: string; label: string }[]; children: React.ReactNode }) {
  return (
    <>
      <Header current={current} />
      <main className="wrap">
        <Breadcrumb items={crumbs} />
        <div className="columns">
          <div className="main-col">{children}</div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </>
  );
}

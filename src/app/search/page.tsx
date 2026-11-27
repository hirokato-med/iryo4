import type { Metadata } from 'next';
import { Breadcrumb, Footer, Header } from '@/components/Chrome';
import { SearchClient } from '@/components/SearchClient';
import { Sidebar } from '@/components/Sidebar';
import { data } from '@/lib/data';

export const metadata: Metadata = { title: '検索' };

export default function SearchPage() {
  return (
    <>
      <Header />
      <main className="wrap">
        <Breadcrumb items={[{ label: '検索' }]} />
        <div className="columns">
          <div className="main-col">
            <div className="page-head">
              <h1>サイト内検索</h1>
            </div>
            <SearchClient news={data.news.articles} insights={data.db.insights} />
          </div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </>
  );
}

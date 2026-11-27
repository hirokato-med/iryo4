import type { Metadata } from 'next';
import { Breadcrumb, Footer, Header } from '@/components/Chrome';
import { NewsFilter } from '@/components/NewsFilter';
import { Sidebar } from '@/components/Sidebar';
import { data } from '@/lib/data';
import { LINKS } from '@/lib/site';

export const metadata: Metadata = { title: 'ニュース' };

export default function NewsPage() {
  return (
    <>
      <Header current="/news/" />
      <main className="wrap">
        <Breadcrumb items={[{ label: 'ニュース' }]} />
        <div className="columns">
          <div className="main-col">
            <div className="page-head">
              <span className="page-kicker">ヘルスケアビジネスニュース｜医療4.0</span>
              <h1>ニュース</h1>
              <p>
                毎日12時・18時・22時、プレスリリース・適時開示から選んだニュースに加藤浩晃のコメントを添えて配信。全文・保存・決算は
                <a href={LINKS.news}>ヘルスケアビジネスニュース</a>で。
              </p>
            </div>
            <NewsFilter articles={data.news.articles} />
          </div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </>
  );
}

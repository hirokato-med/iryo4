import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb, Footer, Header } from '@/components/Chrome';
import { NewsRow } from '@/components/News';
import { Sidebar } from '@/components/Sidebar';
import { newsByCategory } from '@/lib/data';
import { CATEGORIES } from '@/lib/site';

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: CATEGORIES[id]?.name ?? 'カテゴリ' };
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cat = CATEGORIES[id];
  if (!cat) notFound();
  const list = newsByCategory(id).slice(0, 40);
  return (
    <>
      <Header current={`/category/${id}/`} />
      <main className="wrap">
        <Breadcrumb items={[{ href: '/news/', label: 'ニュース' }, { label: cat.name }]} />
        <div className="columns">
          <div className="main-col">
            <div className="page-head">
              <span className="page-kicker">カテゴリ</span>
              <h1>{cat.name}</h1>
              <p>{cat.name}のニュース。加藤浩晃のコメント付きで配信しています。</p>
            </div>
            <ul className="rows">
              {list.map((a) => (
                <NewsRow key={a.id} a={a} />
              ))}
            </ul>
          </div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </>
  );
}

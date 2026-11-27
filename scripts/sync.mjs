/**
 * 既存の2サイトの公開データを取り込み、医療4.0 で使う分だけを data/snapshot.json にまとめる。
 *   - ヘルスケアビジネスニュース（hirokato-med/healthbiz-news）: 記事・今週のまとめ・メルマガ
 *   - HealthtechDB（hirokato-med/healthtech-db）: 収録数・解説記事・#月刊ヘルステック
 * 取得に失敗したときは前回の snapshot.json をそのまま使う（ビルドは止めない）。
 */
import { readFile, writeFile } from 'node:fs/promises';

const RAW = 'https://raw.githubusercontent.com/hirokato-med';
/** 解説記事の一覧は、HealthtechDB が公開している検索インデックスから取る */
const DB_INDEX = 'https://hirokato-med.github.io/healthtech-db/search-index.json';
const OUT = new URL('../data/snapshot.json', import.meta.url);

const getJson = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'iryo4-sync' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};
const getText = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'iryo4-sync' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
};

/** Markdown の frontmatter から必要な項目だけ読む（title, date, summary, featured, tags, slug） */
function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const o = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let [, k, v] = kv;
    v = v.trim();
    if (v.startsWith('[')) o[k] = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else if (v === 'true' || v === 'false') o[k] = v === 'true';
    else o[k] = v.replace(/^["']|["']$/g, '');
  }
  return o;
}

/** 出典の種類（カードのラベル）。URL の場所から判定する */
function sourceType(url) {
  const h = new URL(url).hostname;
  if (h === 'prtimes.jp' || /prnewswire|globenewswire|businesswire/.test(h)) return 'プレスリリース';
  if (/jpx\.co\.jp|eir-parts|xj-storage|tdnet/.test(h)) return '適時開示';
  if (/\.go\.jp$|fda\.gov|cms\.gov|hhs\.gov/.test(h)) return '行政・公的機関';
  return '企業発表';
}

async function main() {
  const news = `${RAW}/healthbiz-news/main/data`;
  const db = `${RAW}/healthtech-db/main/data`;

  const [articles, weekly, substack, companies, overseas, services, people, monthly, files] = await Promise.all([
    getJson(`${news}/articles.json`),
    getJson(`${news}/weekly.json`),
    getJson(`${news}/substack.json`),
    getJson(`${db}/companies.json`),
    getJson(`${db}/overseas.json`),
    getJson(`${db}/services.json`),
    getJson(`${db}/people.json`),
    getJson(`${db}/monthly.json`),
    getJson(DB_INDEX),
  ]);

  const slugs = files.filter((i) => i.t === 'article').map((i) => i.id);
  const insights = (
    await Promise.all(
      slugs.map(async (slug) => {
        const fm = frontmatter(await getText(`${RAW}/healthtech-db/main/content/articles/${slug}.md`));
        return {
          slug: fm.slug || slug,
          title: fm.title,
          date: fm.date,
          summary: fm.summary,
          featured: !!fm.featured,
          tags: fm.tags || [],
        };
      }),
    )
  ).sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.slug.localeCompare(b.slug));

  const picked = new Set(weekly.issues.slice(0, 1).flatMap((w) => (w.items || []).map((i) => i.article_id)));
  const published = articles.articles
    .filter((a) => a.status === 'published')
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .filter((a, i) => i < 120 || picked.has(a.id))
    .map((a) => ({
      id: a.id,
      date: a.published_date,
      createdAt: a.created_at,
      category: a.category,
      featured: !!a.featured,
      title: a.title,
      source: a.source_name,
      image: a.image_url || null,
      summary: (a.summary || [])[0] || '',
      comment: a.comment || '',
      sourceType: sourceType(a.source_url),
    }));

  // 直近30日に取り上げた記事数をカテゴリ別に数える（サイドバーの「よく取り上げたテーマ」）
  const since = new Date(Date.parse(articles.updated_at) - 30 * 864e5).toISOString().slice(0, 10);
  const recent = articles.articles.filter((a) => a.status === 'published' && a.published_date >= since);
  const themeCounts = Object.entries(recent.reduce((m, a) => ((m[a.category] = (m[a.category] || 0) + 1), m), {}))
    .sort((a, b) => b[1] - a[1])
    .map(([id, count]) => ({ id, count }));

  const snapshot = {
    syncedAt: new Date().toISOString(),
    news: { updatedAt: articles.updated_at, total: articles.articles.length, since, themeCounts, articles: published },
    weekly: weekly.issues.slice(0, 4).map((w) => ({ id: w.id, date: w.published_date, title: w.title, range: w.range, total: w.total, note: w.note, image: w.image_url || null, items: (w.items || []).map((i) => ({ id: i.article_id, comment: i.comment })) })),
    newsletter: substack.posts.slice(0, 6).map((p) => ({ title: p.title, url: p.url, date: p.published_date, excerpt: p.excerpt, image: p.image_url || null })),
    db: {
      counts: { companies: companies.length, overseas: overseas.length, services: services.length, people: people.length },
      insights,
      monthly: monthly.slice(0, 6),
      monthlyTotal: monthly.length,
    },
  };
  await writeFile(OUT, JSON.stringify(snapshot, null, 1) + '\n');
  console.log(`snapshot: ニュース${published.length}本 / 解説${insights.length}本 / 企業${companies.length}社`);
}

main().catch(async (e) => {
  try {
    await readFile(OUT);
    console.warn(`取り込みに失敗したため前回のデータを使います: ${e.message}`);
  } catch {
    console.error(e);
    process.exit(1);
  }
});

import snapshot from '../../data/snapshot.json';

export type NewsArticle = (typeof snapshot.news.articles)[number];
export type Insight = (typeof snapshot.db.insights)[number];

export const data = snapshot;

/** 決算は件数が多いので、トップの記事枠では除く */
const nonEarnings = () => snapshot.news.articles.filter((a) => a.category !== 'earnings');

/** トップの大枠（左の大1本＋右の2本）。注目記事で画像があるものを優先 */
export function featureNews() {
  const list = nonEarnings().filter((a) => a.image);
  const ordered = [...list.filter((a) => a.featured), ...list.filter((a) => !a.featured)];
  return ordered.slice(0, 3);
}

export function latestNews(exclude: string[], n: number) {
  return nonEarnings().filter((a) => !exclude.includes(a.id)).slice(0, n);
}

export function newsByCategory(cat: string) {
  return snapshot.news.articles.filter((a) => a.category === cat);
}

export function findNews(id: string) {
  return snapshot.news.articles.find((a) => a.id === id);
}

/** 今週のまとめで加藤浩晃が選んだ記事（コメント付き） */
export function weeklyPicks() {
  const w = snapshot.weekly[0];
  return (w?.items ?? [])
    .map((i) => ({ a: findNews(i.id), comment: i.comment }))
    .filter((x): x is { a: NewsArticle; comment: string } => !!x.a);
}

export function insightsOrdered() {
  return [...snapshot.db.insights].sort((a, b) => Number(b.featured) - Number(a.featured));
}

/** 直近30日でよく取り上げたテーマ（決算は件数が季節で偏るので除く） */
export function themeRanking(n: number) {
  return snapshot.news.themeCounts.filter((t) => t.id !== 'earnings').slice(0, n);
}

export function formatDate(iso: string) {
  // 日付は日本時間で表示する（ビルド環境のタイムゾーンに左右されないように）
  const d = iso.length === 10 ? iso : new Date(new Date(iso).getTime() + 9 * 3600e3).toISOString().slice(0, 10);
  return d.replaceAll('-', '.');
}

export function clip(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

/** ニュース本文（題名・要約・コメント）にキーワードが出てくる本数。「3つの変化」の図の件数に使う */
export function keywordCount(k: string) {
  const re = new RegExp(k, 'i');
  return snapshot.news.articles.filter((a) => re.test(a.title + a.summary + a.comment)).length;
}

export function insight(slug: string) {
  return snapshot.db.insights.find((i) => i.slug === slug);
}

/** 解説記事の題名を、一覧用に短くする（【2026年版】や副題を落とす） */
export function shortTitle(t: string) {
  return t
    .replace(/【[^】]*】/g, '')
    .replace(/（20\d\d年版）/g, '')
    .split(/──|｜|：/)[0]
    .trim();
}

/** ニュース題名の先頭の句（カードの見出し用） */
export function hook(t: string, n = 24) {
  const first = t.split('、')[0];
  return first.length > n ? first.slice(0, n - 1) + '…' : first;
}

/** キーワード（正規表現の | 区切り）に当たるニュース。「3つの変化で読む」に使う */
export function newsByKeys(keys: string, n: number, exclude: Set<string> = new Set()) {
  const re = new RegExp(keys, 'i');
  const hits = snapshot.news.articles.filter((a) => a.category !== 'earnings' && re.test(a.title + a.summary + a.comment));
  const items = hits.filter((a) => !exclude.has(a.id)).slice(0, n);
  items.forEach((a) => exclude.add(a.id)); // 3つの変化で同じ記事を重ねて出さない
  return { count: hits.length, items };
}


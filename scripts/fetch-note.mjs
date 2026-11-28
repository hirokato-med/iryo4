/**
 * 加藤浩晃の note（https://note.com/hiroakikato）の新しい記事を data/note.json に取り込む。
 * 無料の記事だけ。題名・日付・見出し画像・書き出しを持つ（本文は載せず、note へリンクする）。
 * 取れなかったときは、前に取り込んだ data/note.json をそのまま使う。
 */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../data/note.json', import.meta.url);
const API = 'https://note.com/api/v2/creators/hiroakikato/contents?kind=note&page=1';

try {
  const r = await fetch(API, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; iryo4-sync)' } });
  if (!r.ok) throw new Error(String(r.status));
  const list = (await r.json()).data.contents
    .filter((n) => !n.price)
    .slice(0, 8)
    .map((n) => ({
      key: n.key,
      title: n.name,
      url: n.noteUrl,
      date: (n.publishAt || '').slice(0, 10),
      image: n.eyecatch || null,
      excerpt: (n.body || '').replace(/（出典\d+）/g, '').replace(/\s+/g, ' ').slice(0, 90),
    }));
  if (!list.length) throw new Error('empty');
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), posts: list }, null, 1) + '\n');
  console.log(`note: ${list.length}本`);
} catch (e) {
  const old = await readFile(OUT, 'utf8').catch(() => null);
  if (!old) await writeFile(OUT, JSON.stringify({ updatedAt: null, posts: [] }) + '\n');
  console.warn('note: 取り込めなかったので前のデータを使います', e.message);
}

/**
 * 毎朝のメルマガ「加藤浩晃のヘルスケアイノベーション通信」（Substack）を、サイトの記事「医療DXの最前線」に取り込む。
 * - 全号の一覧は sitemap.xml、本文は /api/v1/posts/{slug} から。
 * - 無料公開（audience=everyone）の号は記事として全文。有料の号（only_paid）は見出し・日付・冒頭だけ（paid: true）。
 *   メルマガは配信からしばらくすると有料に切り替わるので、無料で持っている号は毎回たしかめ、有料になったら冒頭だけにする。
 * - 画像はメルマガの画像を優先する。メルマガに画像がない号だけ、出典ページの公式画像（og:image）を使い、「画像：提供元」を付ける。
 * - data/dx.json に貯めていく。
 * - 本文から、あいさつ・購読の案内・Q&A・編集後記・連絡先を除き、
 *   「ニュースの中身」「加藤浩晃の視点」「今日のまとめ」に分けて持つ。
 */
import { readFile, writeFile } from 'node:fs/promises';

const BASE = 'https://hiroakikato.substack.com';
const OUT = new URL('../data/dx.json', import.meta.url);
const UA = { 'User-Agent': 'iryo4-sync' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const decode = (s) =>
  s
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/[ \t　]+$/gm, '')
    .trim();

const SKIP = [/^おはようございます/, /^━+$/, /^＝+$/, /読者の支援によって成り立っています/, /^加藤浩晃のヘルスケアイノベーション通信[　\s]*vol/, /^それでは、今日のニュースです/, /^(月|火|水|木|金|土|日)曜日です。/];
const COUNTRY = /米国|アメリカ|米 ?CMS|米FDA|FDA|CMS|英国|イギリス|NHS|欧州|EU|ドイツ|フランス|中国|インド|シンガポール|韓国|台湾|オーストラリア|カナダ|イスラエル|OpenAI|ChatGPT|Google|Apple|Amazon|Microsoft|Epic|Oura|Rock Health|HLTH|Nvidia|NVIDIA|Lancet|NEJM|JAMA|Nature|CB Insights|WHO|Mayo|Kaiser|Zocdoc|OpenEvidence|Anthropic|Gemini/;

/** Substack の画像変換URLから、元の画像ファイルのURLを取り出す（変換URLはブラウザによって表示されないため） */
function origImage(u) {
  if (!u) return null;
  const i = u.indexOf('/https%3A');
  return i >= 0 ? decodeURIComponent(u.slice(i + 1)) : u;
}

/**
 * 出典ページ（会社・役所の発表ページ）が共有用に用意している公式の画像（og:image）を取る。
 * メルマガに画像がない号の画像に使い、記事には「画像：提供元」と書く。
 */
async function sourceImage(src) {
  if (!src?.url) return null;
  try {
    const r = await fetch(src.url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; iryo4-sync)' }, redirect: 'follow' });
    if (!r.ok) return null;
    const html = (await r.text()).slice(0, 300000);
    const m =
      html.match(/<meta[^>]+(?:property|name)=["']og:image(?::secure_url)?["'][^>]*content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']og:image["']/i) ||
      html.match(/<meta[^>]+(?:property|name)=["']twitter:image["'][^>]*content=["']([^"']+)["']/i);
    if (!m) return null;
    const image = new URL(m[1].replace(/&amp;/g, '&'), r.url).href;
    // サイト共通のロゴ画像などは「いい画像」ではないので使わない
    const file = new URL(image).pathname.split('/').pop() || '';
    if (/logo|^og[_-]?img|^ogp\.(png|jpe?g)$|^default|favicon|icon|share[_-]?image|placeholder/i.test(file)) return null;
    // 画像として開けるか確かめる
    const h = await fetch(image, { method: 'GET', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; iryo4-sync)' } });
    if (!h.ok || !/^image\//.test(h.headers.get('content-type') || '')) return null;
    // 提供元：「◆タイトル（WebMD Ignite、2026年11月24日）」の括弧の中の名前。無ければドメイン名
    const who = (src.title.match(/（([^、（）]+)、[^（）]*）\s*$/) || [])[1] || new URL(src.url).hostname.replace(/^www\./, '');
    return { image, credit: `画像：${who}`, from: src.url };
  } catch {
    return null;
  }
}

function parse(post) {
  const html = post.body_html || '';
  // 段落ごとに分ける（画像・ボタンは捨てる）
  const paras = [...html.matchAll(/<(p|h[1-6]|li|blockquote)[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => decode(m[2])).flatMap((t) => t.split(/\n+/)).map((t) => t.trim()).filter(Boolean);
  const intro = [];
  const sources = [];
  const body = [];
  const view = [];
  const summary = [];
  let mode = 'intro';
  for (const t of paras) {
    if (SKIP.some((r) => r.test(t))) continue;
    if (/^＜Q＆Aコーナー＞|^＜編集後記＞|加藤浩晃への質問募集|^※今日はQ＆A/.test(t)) {
      if (mode === 'summary' || mode === 'view') mode = 'end';
      if (/^＜編集後記＞|^※今日はQ＆A/.test(t)) mode = 'end';
      continue;
    }
    if (mode === 'end') continue;
    if (/^ここから、自分の考えを書いていきます/.test(t)) { mode = 'view'; continue; }
    if (/^＜今日のまとめ＞/.test(t)) { mode = 'summary'; continue; }
    if (/^◆/.test(t)) { sources.push({ title: t.replace(/^◆\s*/, ''), url: '' }); mode = 'body'; continue; }
    if (/^https?:\/\/\S+$/.test(t)) {
      const last = sources[sources.length - 1];
      if (last && !last.url) last.url = t;
      else (mode === 'view' ? view : body).push({ link: t });
      continue;
    }
    if (/hirokato\.manage@|@gmail\.com/.test(t)) continue;
    const item = { text: t.replace(/(https?:\/\/\S+)$/, '').trim() };
    if (/^\d+つ目は、/.test(t) || /^そして面白いのは/.test(t) || /^また、日本はどうか/.test(t)) item.h = true;
    ({ intro, body, view, summary, end: [] })[mode].push(item);
  }
  const m = post.title.match(/^(\d+)月(\d+)日（.）vol\.(\d+)[：:]\s*(.*)$/);
  const headline = m ? m[4] : post.title;
  const text = [post.title, ...body.map((b) => b.text || '')].join(' ');
  return {
    slug: post.slug,
    vol: m ? Number(m[3]) : null,
    date: post.post_date.slice(0, 10),
    // 日本時間の朝に配信（UTC の前日 22時）なので、日本時間の日付にする
    dateJst: new Date(Date.parse(post.post_date) + 9 * 3600e3).toISOString().slice(0, 10),
    title: headline,
    image: origImage(post.cover_image),
    url: post.canonical_url || `${BASE}/p/${post.slug}`,
    region: COUNTRY.test(text) ? '海外' : '国内',
    intro: intro.map((x) => x.text).filter(Boolean),
    sources,
    body,
    view,
    summary: summary.map((x) => x.text).filter(Boolean),
  };
}

/** 有料の号：見出し・日付・画像・冒頭（あいさつを除いた最初の数行）だけ */
function teaserFromPost(post) {
  const m = post.title.match(/^(\d+)月(\d+)日（.）vol\.(\d+)[：:]\s*(.*)$/);
  if (!m) return null; // 「近日公開」などの号は載せない
  const p = parse({ ...post, body_html: post.body_html || post.truncated_body_html || '' });
  const intro = p.intro.length ? p.intro : [post.description || post.subtitle || ''].filter(Boolean);
  return { ...toTeaser({ ...p, intro }), title: m[4] };
}
function toTeaser(p) {
  return { ...p, paid: true, intro: p.intro.slice(0, 3), sources: [], body: [], view: [], summary: [] };
}

async function main() {
  let have = [];
  try { have = JSON.parse(await readFile(OUT, 'utf8')).posts; } catch {}
  // 無料で持っている号が有料に切り替わっていないか確かめる
  for (const p of have.filter((x) => !x.paid)) {
    try {
      const r = await fetch(`${BASE}/api/v1/posts/${p.slug}`, { headers: UA });
      if (r.ok) {
        const j = await r.json();
        if (j.audience !== 'everyone') Object.assign(p, toTeaser(p));
        else if (j.cover_image) { p.image = origImage(j.cover_image); delete p.credit; delete p.creditUrl; } // メルマガの画像に戻す
      }
    } catch {}
    await sleep(1200);
  }
  // メルマガに画像がない無料の号だけ、出典ページの公式画像を入れる（取り込み済みの号にも）
  for (const p of have.filter((x) => !x.paid && !x.image && x.sources?.length)) {
    const si = await sourceImage(p.sources[0]);
    if (si) Object.assign(p, { image: si.image, credit: si.credit, creditUrl: si.from });
  }
  const known = new Set(have.map((p) => p.slug));
  const sm = await (await fetch(`${BASE}/sitemap.xml`, { headers: UA })).text();
  const slugs = [...sm.matchAll(/<loc>https:\/\/hiroakikato\.substack\.com\/p\/([^<]+)<\/loc>/g)].map((m) => m[1]).filter((s) => !known.has(s));
  const limit = Number(process.env.DX_LIMIT || 400);
  let added = 0, skipped = 0;
  const skippedWhy = [];
  for (const slug of slugs.slice(0, limit)) {
    try {
      let r;
      for (let k = 0; k < 4; k++) {
        r = await fetch(`${BASE}/api/v1/posts/${slug}`, { headers: UA });
        if (r.status !== 429) break;
        await sleep(15000 * (k + 1)); // 混んでいるときは待ってからやり直す
      }
      if (!r.ok) throw new Error(String(r.status));
      const post = await r.json();
      if (post.audience !== 'everyone' || !post.body_html) {
        const t = teaserFromPost(post);
        if (t) { have.push(t); added++; } else { skipped++; skippedWhy.push(`${slug}:${post.audience}`); }
        await sleep(1200);
        continue;
      }
      const p = parse(post);
      if (!p.body.length && !p.view.length) { skipped++; continue; }
      p.paid = false;
      if (!p.image && p.sources?.length) {
        const si = await sourceImage(p.sources[0]);
        if (si) Object.assign(p, { image: si.image, credit: si.credit, creditUrl: si.from });
      }
      have.push(p); added++;
    } catch (e) { console.warn('skip', slug, e.message); }
    await sleep(1200);
  }
  have.sort((a, b) => b.date.localeCompare(a.date));
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), posts: have }, null, 1) + '\n');
  console.log(`dx: +${added}本（取り込み済み ${have.length}本、対象外 ${skipped}本）`);
  if (skippedWhy.length) console.log('対象外:', skippedWhy.slice(0, 12).join(' '));
}

main().catch(async (e) => {
  try { await readFile(OUT); console.warn('メルマガの取り込みに失敗。前回分を使います', e.message); }
  catch { await writeFile(OUT, JSON.stringify({ updatedAt: null, posts: [] }) + '\n'); }
});

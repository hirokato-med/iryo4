import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** 毎朝のメルマガから取り込んだ「医療DXの最前線」（scripts/fetch-dx.mjs が data/dx.json に貯める） */
export type DxBlock = { text?: string; h?: boolean; link?: string };
export type DxPost = {
  slug: string; vol: number | null; date: string; dateJst: string; title: string; image: string | null; url: string;
  region: '海外' | '国内'; paid?: boolean; intro: string[]; sources: { title: string; url: string }[]; body: DxBlock[]; view: DxBlock[]; summary: string[];
};

export function dxPosts(): DxPost[] {
  const p = join(process.cwd(), 'data', 'dx.json');
  if (!existsSync(p)) return [];
  const fix = (u: string | null) => (u && u.includes('/https%3A') ? decodeURIComponent(u.slice(u.indexOf('/https%3A') + 1)) : u);
  return (JSON.parse(readFileSync(p, 'utf8')).posts as DxPost[]).filter((x) => x.paid || x.body.length || x.view.length).map((x) => ({ ...x, image: fix(x.image) }));
}

/** 一覧・カード用のひとこと（「今回の話で一番のポイントは」の一文を優先） */
export function dxPoint(p: DxPost) {
  const v = p.view.find((b) => b.text && /一番のポイント|ポイントは/.test(b.text))?.text ?? p.intro[0] ?? p.summary[0] ?? '';
  return v.replace(/^今回の話で一番のポイントは、/, '').replace(/^今回の(話|ニュース)のポイントは、/, '');
}

/** 見出しを短く（最初の「、」まで） */
export function dxShort(t: string, n = 34) {
  const s = t.split('、')[0];
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

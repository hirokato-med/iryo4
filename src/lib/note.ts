import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type NotePost = { key: string; title: string; url: string; date: string; image: string | null; excerpt: string };
export const NOTE_URL = 'https://note.com/hiroakikato';

/** 加藤浩晃の note の新しい記事（scripts/fetch-note.mjs がビルドの前に取り込む） */
export function notePosts(): NotePost[] {
  const p = join(process.cwd(), 'data', 'note.json');
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')).posts : [];
}

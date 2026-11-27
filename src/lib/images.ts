import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * 加藤さんが用意する画像の置き場所（public/images/）。
 * ファイルがあればその画像を、無ければ色の付いた仮の絵と「ここに画像」を出す。
 * ビルドのときに確かめるので、画像を置いたら npm run build し直す。
 */
export const IMAGES = {
  hero: { file: 'hero.jpg', size: '横長 1600px以上', note: 'トップの大きな画像（加藤さんの未来の医療の街の絵）。左に文字が載るので、主役は右側に' },
  featIryo4: { file: 'feature-iryo4.jpg', size: '1200×630px', note: '特集「医療4.0とは」' },
  featAi: { file: 'feature-ai.jpg', size: '1200×630px', note: '特集「AI医療機器」' },
  featTele: { file: 'feature-telemedicine.jpg', size: '1200×630px', note: '特集「オンライン診療」' },
} as const;

export type ImageKey = keyof typeof IMAGES;

/** 同じ名前なら jpg・jpeg・png・webp のどれでもよい */
export function imageSrc(key: ImageKey): string | null {
  const stem = IMAGES[key].file.replace(/\.[a-z]+$/, '');
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    if (existsSync(join(process.cwd(), 'public', 'images', `${stem}.${ext}`))) return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/${stem}.${ext}`;
  }
  return null;
}

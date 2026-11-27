import { Mark } from '@/components/Chrome';
import type { DxPost } from '@/lib/dx';

/**
 * 医療DXの最前線の画像。メルマガに画像がない号は、記事の色の代わりのタイルを出す
 * （海外＝空色、国内＝緑。ロゴのマーク・号数・見出しの最初の言葉）。
 */
export function DxThumb({ p, className, eager = false }: { p: Pick<DxPost, 'image' | 'title' | 'vol' | 'region'>; className?: string; eager?: boolean }) {
  if (p.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={className} src={p.image} alt="" loading={eager ? 'eager' : 'lazy'} />;
  }
  const word = p.title.split(/[、，,]/)[0].replace(/^(今週の注目|Rock Healthレビュー)$/, (m) => m);
  return (
    <span className={`dx-tile ${p.region === '海外' ? 'w' : 'j'} ${className ?? ''}`} aria-hidden>
      <span className="dt-top">
        <Mark size={22} />
        <span>医療DXの最前線{p.vol ? `　vol.${p.vol}` : ''}</span>
      </span>
      <b>{word.length > 26 ? word.slice(0, 25) + '…' : word}</b>
      <span className="dt-rg">{p.region}</span>
    </span>
  );
}

import { CATEGORIES, LINKS } from '@/lib/site';
import { formatDate, type NewsArticle } from '@/lib/data';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function catName(id: string) {
  return CATEGORIES[id]?.name ?? '';
}

/** 出典の種類のバッジ（プレスリリース／適時開示／行政・公的機関／企業発表） */
export function SourceBadge({ t }: { t: string }) {
  const cls = t === '適時開示' ? 'ev-est' : t === 'プレスリリース' ? 'ev-pro' : t === '行政・公的機関' ? 'ev-emp' : 'ev-plan';
  return <span className={`ev ${cls}`}>{t}</span>;
}

export function KatoAvatar({ size }: { size?: number }) {
  return (
    <span className="av" style={size ? { width: size, height: size } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/images/kato-avatar.jpg`} alt="" />
    </span>
  );
}

/** トップの大きな1本：写真＋見出し＋加藤コメント */
export function LeadStory({ a }: { a: NewsArticle }) {
  return (
    <a className={`lead-story g-${a.category}`} href={LINKS.newsArticle(a.id)}>
      <Thumb src={a.image} cat={a.category} ratio="16 / 9" />
      <span className="ls-meta">
        <span className="cat">{catName(a.category)}</span>
        <span>{a.source}・{formatDate(a.date)}</span>
        {a.sourceType && <SourceBadge t={a.sourceType} />}
      </span>
      <h3>{a.title}</h3>
      {a.comment && (
        <span className="kato">
          <KatoAvatar size={34} />
          <span>
            <b>加藤浩晃のコメント</b>
            <span className="clamp3">{a.comment}</span>
          </span>
        </span>
      )}
    </a>
  );
}

/** トップの一覧：日付・分野・見出し・コメントの冒頭、右に小さな写真 */
export function NewsItem({ a }: { a: NewsArticle }) {
  return (
    <li className={`ni g-${a.category}`}>
      <a href={LINKS.newsArticle(a.id)}>
        <span className="ni-body">
          <span className="ni-meta">
            <time>{formatDate(a.date)}</time>
            <span className="dotcat">{catName(a.category)}</span>
          </span>
          <b className="clamp2">{a.title}</b>
          {a.comment && (
            <span className="ni-c clamp1">
              <i>加藤</i>
              {a.comment}
            </span>
          )}
        </span>
        <Thumb src={a.image} cat={a.category} ratio="1 / 1" />
      </a>
    </li>
  );
}

/** 画像。無いときはカテゴリ名の代替タイル */
export function Thumb({ src, cat, ratio = '16 / 10' }: { src?: string | null; cat?: string; ratio?: string }) {
  return (
    <span className={`thumb g-${cat ?? 'dx'}`} style={{ aspectRatio: ratio }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" />
      ) : (
        <span className="thumb-alt">{cat ? catName(cat) : '医療4.0'}</span>
      )}
    </span>
  );
}

/** 一覧ページの行 */
export function NewsRow({ a }: { a: NewsArticle }) {
  return (
    <li className={`row g-${a.category}`}>
      <a className="row-thumb" href={LINKS.newsArticle(a.id)} tabIndex={-1} aria-hidden>
        <Thumb src={a.image} cat={a.category} />
      </a>
      <div>
        <span className="cat">{catName(a.category)}</span>
        <a href={LINKS.newsArticle(a.id)}>
          <h3 className="clamp2">{a.title}</h3>
        </a>
        {a.summary && <p className="row-sum clamp2">{a.summary}</p>}
        <div className="row-ft">
          {a.comment && (
            <span className="sup">
              <KatoAvatar />
              コメント 加藤浩晃
            </span>
          )}
          <span className="meta">
            {a.source}・{formatDate(a.date)}
          </span>
          {a.sourceType && <SourceBadge t={a.sourceType} />}
        </div>
      </div>
    </li>
  );
}

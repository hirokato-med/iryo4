import Link from 'next/link';
import { LINKS, NAV, SITE } from '@/lib/site';

/** 外部リンクと内部リンクを同じ書き方で */
export function A({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href.startsWith('http') ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

/** マーク：6色の輪が花びらのように並ぶ（加藤さんの講演スライドのロゴと同じ形・色） */
const PETALS: [string, number][] = [
  ['#ff1a1a', -105], // 赤
  ['#35b4f4', -45], // 空色
  ['#00d6c9', 15], // 水色
  ['#5ccc78', 75], // 緑
  ['#f7ee00', 135], // 黄
  ['#ffbe00', 195], // オレンジ
];
export function Mark({ size = 50 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      {PETALS.map(([c, a]) => {
        const r = (a * Math.PI) / 180;
        const cx = 20 + 7.6 * Math.cos(r);
        const cy = 20 + 7.6 * Math.sin(r);
        return <ellipse key={c} cx={cx.toFixed(2)} cy={cy.toFixed(2)} rx="9.6" ry="5.4" fill="none" stroke={c} strokeWidth="2.2" transform={`rotate(${a} ${cx.toFixed(2)} ${cy.toFixed(2)})`} />;
      })}
    </svg>
  );
}

/** ロゴ：マーク＋「医療4.0」（4.0 は赤） */
export function Logo({ light = false, sub = false }: { light?: boolean; sub?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? ' light' : ''}`} aria-label={`${SITE.name} トップへ`}>
      <Mark />
      <span className="lwrap">
        <span className="lname">
          医療<em>4.0</em>
        </span>
        {sub && <span className="lsub">{SITE.tagline}</span>}
      </span>
    </Link>
  );
}

const Svg = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
};

export function Header({ current }: { current?: string } = {}) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo sub />
        <nav className="gnav" aria-label="メインメニュー">
          {NAV.filter((n) => n.label !== '実践・対談' && n.label !== '医療4.0とは').map((n) => (
            <A key={n.href} href={n.href} className={current === n.href ? 'on' : undefined}>
              {n.label}
            </A>
          ))}
        </nav>
        <Link className="ibtn" href="/search/" aria-label="サイト内検索">
          {Svg.search}
        </Link>
        <a className="mail-btn" href={LINKS.newsletter}>
          メルマガ
        </a>
        <details className="menu">
          <summary className="ibtn" aria-label="メニュー">{Svg.menu}</summary>
          <nav className="menu-panel" aria-label="メニュー">
            {NAV.map((n) => (
              <A key={n.href} href={n.href}>
                {n.step && <small>{n.step}</small>}
                {n.label}
              </A>
            ))}
            <A href="/about/">このメディアについて</A>
            <a href={LINKS.newsletter}>メルマガ</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumb" aria-label="パンくず">
      <Link href="/">トップ</Link>
      {items.map((i) => (
        <span key={i.label}>
          {' / '}
          {i.href ? <Link href={i.href}>{i.label}</Link> : i.label}
        </span>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo light />
            <p className="fcopy">{SITE.tagline}</p>
            <p className="ftext">
              医師・加藤浩晃が主宰する、医療DXとヘルスケアビジネスの専門メディア。医療現場・制度・ビジネスをつなぎ、医療の未来をつくる人の意思決定と行動を支えます。
            </p>
          </div>
          <div>
            <h3>知る・理解する・調べる・学ぶ</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <A href={n.href}>{n.label}</A>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>このメディアについて</h3>
            <ul>
              <li><Link href="/about/">編集の基準</Link></li>
              <li><a href={LINKS.official}>主宰者（加藤浩晃オフィシャルサイト）</a></li>
              <li><a href={LINKS.official}>講演・取材のご依頼</a></li>
              <li><Link href="/about/#contact">掲載・広告のご相談</Link></li>
              <li><a href={LINKS.newsletter}>メルマガ</a></li>
              <li><a href="https://note.com/hiroakikato">加藤浩晃のnote</a></li>
            </ul>
          </div>
        </div>
        <p className="fb">© 2026 {SITE.name}　主宰 {SITE.editor}　（試作版）</p>
      </div>
    </footer>
  );
}

/** 章の見出し：番号＋動詞（知る・理解する…）＋名前＋説明 */
export function Chapter({ no, verb, title, lead, more }: { no?: string; verb?: string; title: string; lead?: string; more?: { href: string; label: string } }) {
  return (
    <div className="chap">
      <div className="chap-l">
        {no && (
          <span className="chap-no">
            <b>{no}</b>
            {verb}
          </span>
        )}
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {more && (
        <A href={more.href} className="chap-more">
          {more.label}
        </A>
      )}
    </div>
  );
}

/** 下層ページで使う小さめの見出し */
export function SecHead({ title, sub, more }: { title: string; sub?: string; more?: { href: string; label: string } }) {
  return (
    <div className="h2">
      <h2>
        {title}
        {sub && <small>{sub}</small>}
      </h2>
      {more && <A href={more.href}>{more.label} ›</A>}
    </div>
  );
}

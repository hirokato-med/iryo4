import Link from 'next/link';
import { CatIcon } from '@/components/Icons';
import { data, formatDate, themeRanking } from '@/lib/data';
import { CATEGORIES, LINKS, PROFILE_200, PROFILE_TITLE, SITE } from '@/lib/site';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function Sidebar() {
  const themes = themeRanking(5);
  const c = data.db.counts;
  const m = data.db.monthly[0];
  return (
    <aside className="sidebar">
      {/* メルマガ */}
      <a className="bn bn-mail" href={LINKS.newsletter}>
        <span className="bn-kicker">毎日更新</span>
        <span className="bn-title">
          <CatIcon id="mail" size={26} />
          ヘルスケアイノベーション通信
        </span>
        <span className="bn-text">加藤浩晃のメルマガ。国内外の医療DX・ヘルスケアビジネスの動きを、ニュースと解説で。</span>
        <span className="bn-btn">メルマガ登録はこちら</span>
      </a>

      {/* 医療4.0（著書） */}
      <Link className="bn bn-book" href="/library/">
        <span className="bn-kicker">主宰の著書4冊</span>
        <span className="bn-title s">医療4.0 ライブラリ</span>
        <span className="bn-books4">
          {[
            ['iryo40.jpg', '『医療4.0』', '2018'],
            ['iryo40jissen.jpg', '『医療4.0 実践編』', '2022'],
            ['soroban.jpg', '『医療と算盤』', '2025'],
            ['zero.jpg', '『0次予防から始まる健康国家戦略』', '2026'],
          ].map(([f, t, y]) => (
            <span key={f}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/images/${f}`} alt={t} />
              <small>{y}</small>
            </span>
          ))}
        </span>
        <span className="bn-text">『医療4.0』から『0次予防から始まる健康国家戦略』まで、4冊で読む医療の未来。</span>
      </Link>

      {/* よく取り上げたテーマ */}
      <section className="side-sec">
        <h2 className="side-head">
          <span className="en">RANKING</span>
          <small>今月よく取り上げたテーマ</small>
        </h2>
        <ol className="rank">
          {themes.map((t, k) => (
            <li key={t.id}>
              <span className={`rank-n n${k + 1}`}>{k + 1}</span>
              <Link href={`/category/${t.id}/`}>{CATEGORIES[t.id]?.name ?? t.id}</Link>
              <span className="rank-c num">{t.count}本</span>
            </li>
          ))}
        </ol>
        <p className="side-note">{formatDate(data.news.since)} 以降のニュース本数（決算を除く）</p>
      </section>

      {/* 主宰者 */}
      <section className="side-sec">
        <h2 className="side-head">
          <span className="en">EDITOR</span>
          <small>主宰者</small>
        </h2>
        <div className="editor-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/images/kato-avatar.jpg`} alt={SITE.editor} />
          <div>
            <div className="editor-name">{SITE.editor}</div>
            <div className="editor-title">{PROFILE_TITLE}</div>
          </div>
        </div>
        <p className="editor-text">{PROFILE_200}</p>
        <a className="side-more" href={LINKS.official}>プロフィール・講演のご依頼</a>
      </section>

      {/* HealthtechDB */}
      <a className="bn bn-db" href={LINKS.db}>
        <span className="bn-kicker">HealthtechDB｜医療4.0</span>
        <span className="bn-title s">
          <CatIcon id="db" size={24} />
          企業・サービスを調べる
        </span>
        <span className="bn-nums num">
          <span><b>{c.companies.toLocaleString()}</b>社</span>
          <span><b>{c.services.toLocaleString()}</b>サービス</span>
          <span><b>{c.people.toLocaleString()}</b>人物</span>
        </span>
      </a>

      {/* 月刊ヘルステック */}
      {m && (
        <a className="bn bn-video" href={m.url}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${m.videoId}/mqdefault.jpg`} alt="" loading="lazy" />
          <span className="bn-kicker">YouTube 毎月配信</span>
          <span className="bn-title s">#月刊ヘルステック</span>
          <span className="bn-text">{m.title.replace(/^【Live】/, '')}</span>
        </a>
      )}
    </aside>
  );
}

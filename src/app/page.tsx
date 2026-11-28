import Link from 'next/link';
import { A, Chapter, Footer, Header, Mark } from '@/components/Chrome';
import { KatoAvatar, NewsItem } from '@/components/News';
import { clip, data, formatDate, insightsOrdered, latestNews, newsByKeys, shortTitle, weeklyPicks } from '@/lib/data';
import { CATEGORIES, DX_MAP, ERAS, IMPACTS, JOURNEY, LINKS, NOW_SHIFTS, PROFILE_200, PROFILE_TITLE, SHIFTS, SITE, SOURCE_MOF } from '@/lib/site';
import { IMAGES, imageSrc, type ImageKey } from '@/lib/images';
import { INSIGHT_GROUPS } from '@/lib/insights';
import { TALKS } from '@/lib/talks';
import { NOTE_URL, notePosts } from '@/lib/note';
import { TalkSeries } from '@/components/TalkSeries';
import { allArticles, books } from '@/lib/books';
import { dxPoint, dxPosts } from '@/lib/dx';
import { DxThumb } from '@/components/DxThumb';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** 企画書の「コンテンツ同士のつなぎ方」：知る→理解する→調べる→学ぶ */
const FLOW = [
  { no: '01', verb: '知る', name: 'ニュース', href: '#know', id: 'know', en: 'KNOW' },
  { no: '02', verb: '理解する', name: '解説・特集', href: '#understand', id: 'understand', en: 'UNDERSTAND' },
  { no: '03', verb: '調べる', name: 'HealthtechDB', href: '#search', id: 'search', en: 'SEARCH' },
  { no: '04', verb: '学ぶ', name: '実践・対談', href: '#learn', id: 'learn', en: 'LEARN' },
];

/** 画像の枠：画像があれば画像、無ければ色の付いた仮の絵＋「ここに画像」 */
function Visual({ k, className }: { k: ImageKey; className?: string }) {
  const src = imageSrc(k);
  const im = IMAGES[k];
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={src} alt="" />
  ) : (
    <span className={`ph ${className ?? ''}`} aria-hidden>
      <i className="b1" />
      <i className="b2" />
      <i className="b3" />
      <i className="b4" />
      <span className="ph-note">
        ここに画像：{im.file}（{im.size}）
      </span>
    </span>
  );
}

const CATS = ['dx', 'device', 'digital', 'drug', 'service', 'policy', 'global', 'longevity'];

export default function Home() {
  const c = data.db.counts;
  const dx = dxPosts().slice(0, 5); // 毎朝のメルマガから「医療DXの最前線」（新しい順。有料になった号も見出しは出す）
  const list = latestNews([], 6);
  const usedInShifts = new Set<string>();
  const picks = weeklyPicks().slice(0, 3);
  const week = data.weekly[0];
  const others = insightsOrdered().slice(0, 4);
  const notes = notePosts().slice(0, 4);
  const bySlug = new Map(allArticles().map((x) => [x.slug, x]));
  const themes = INSIGHT_GROUPS.map((g, n) => ({ ...g, items: g.slugs.map((x) => bySlug.get(x)).filter((x): x is NonNullable<typeof x> => !!x).slice(0, n === 0 ? 4 : 3) }));
  const counts = { know: `${data.news.total.toLocaleString()}本`, understand: `${data.db.insights.length + 1}本`, search: `${c.companies.toLocaleString()}社`, learn: `${data.db.monthlyTotal ?? data.db.monthly.length}回` };

  return (
    <>
      <Header />
      <main>
        {/* ヒーロー：画像の上にタグライン */}
        <section className="hero">
          <div className="wrap">
            <div className="kv">
              <Visual k="hero" className="kv-img" />
              <div className="kv-in">
                <p className="kicker">{SITE.description}</p>
                <h1>
                  医療の未来を
                  <br />
                  <span className="nb">読み解き、</span><em className="nb">実装する。</em>
                </h1>
                <p className="hero-lead">
                  何が変わっているのかを知り、その変化が診療・経営・事業に持つ意味を理解し、次に取る行動を考える。医療現場・制度・ビジネスをつなぐ視点で、医療の未来をつくる人の意思決定と行動を支えます。
                </p>
                <Link className="thought" href="/about/why/">
                  <KatoAvatar size={52} />
                  <span className="th-body">
                    <b>医療4.0 への想い</b>
                    <small>なぜ医療4.0を提唱したのか —— 主宰 加藤浩晃</small>
                  </span>
                  <span className="th-go">読む →</span>
                </Link>
              </div>
            </div>
            <ol className="flow">
              {FLOW.map((f) => (
                <li key={f.no} className={`c-${f.id}`}>
                  <A href={f.href}>
                    <span className="fen">
                      {f.no} {f.en}
                    </span>
                    <b>{f.verb}</b>
                    <span className="fname">{f.name}</span>
                    <span className="fcount">{counts[f.id as keyof typeof counts]}</span>
                  </A>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 医療DXの最前線（毎朝のメルマガから） */}
        {dx.length > 0 && (
          <section className="front">
            <div className="wrap">
              <div className="front-h">
                <div>
                  <p className="kicker">FRONTLINE OF MEDICAL DX — 毎朝更新</p>
                  <h2>医療DXの最前線</h2>
                  <p>海外と国内の最新事例を、毎朝ひとつ、加藤浩晃が読み解く。</p>
                </div>
                <Link className="chap-more front-more" href="/dx/">
                  すべての記事
                </Link>
              </div>
              <div className="front-grid">
                <Link className="front-lead" href={`/dx/${dx[0].slug}/`}>
                  <DxThumb p={dx[0]} className="fl-img" eager />
                  <span className="fl-meta">
                    <span className="fl-new">最新</span>
                    <time>{dx[0].dateJst.replaceAll('-', '.')}</time>
                    <span className={`rg rg-${dx[0].region === '海外' ? 'w' : 'j'}`}>{dx[0].region}</span>
                  </span>
                  <b>{dx[0].title}</b>
                  <span className="fl-point">
                    <KatoAvatar size={30} />
                    <span>{dxPoint(dx[0])}</span>
                  </span>
                </Link>
                <ul className="front-list">
                  {dx.slice(1, 5).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/dx/${p.slug}/`}>
                        <DxThumb p={p} className="fs-img" />
                        <span>
                          <span className="fl-meta">
                            <time>{p.dateJst.replaceAll('-', '.')}</time>
                            <span className={`rg rg-${p.region === '海外' ? 'w' : 'j'}`}>{p.region}</span>
                          </span>
                          <b>{p.title}</b>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* 3つの変化で読む（医療DXの見取り図。2026年2月 財務総研の講演資料より） */}
        <section className="shifts">
          <div className="wrap">
            <div className="shifts-head">
              <div>
                <p className="kicker">READING LENS</p>
                <h2>3つの変化で読む</h2>
              </div>
              <p>
                医療DXとは、デジタルで「医療のあり方（OS）」が根本から変わること。<b>どこにいても、データにより医療を提供する</b>時代へ。医療4.0では、その変化を多角化・個別化・主体化の3つの視点で読み解きます。
              </p>
            </div>

            <ol className="eras" aria-label="医療1.0から医療4.0、そして0次予防へ">
              {ERAS.map((e) => (
                <li key={e.v} className={e.v === '4.0' ? 'now' : undefined}>
                  <span className="ev-v">
                    医療<b>{e.v}</b>
                  </span>
                  <span className="ev-y">{e.y}</span>
                  <b className="ev-t">{e.t}</b>
                  <span className="ev-d">{e.d}</span>
                </li>
              ))}
              <li className="next">
                <span className="ev-v">
                  <b>2040</b>
                </span>
                <span className="ev-y">2040年へ</span>
                <b className="ev-t">0次予防（設計医療）</b>
                <span className="ev-d">治療中心から、<wbr />健康を設計する医療へ</span>
              </li>
            </ol>

            <div className="shift3">
              {SHIFTS.map((s, i) => {
                const r = newsByKeys(s.keys, 2, usedInShifts);
                return (
                  <Link key={s.key} href={`/iryo4/${s.key}/`} className={`shift s-${s.key}`}>
                    <div className="shift-top">
                      <span className="snum">0{i + 1}</span>
                      <span className="sname">{s.name}</span>
                      <span className="stheme">{s.theme}</span>
                    </div>
                    <dl className="syears">
                      <div>
                        <dt>2030</dt>
                        <dd>{s.y2030}</dd>
                      </div>
                      <div>
                        <dt>2040</dt>
                        <dd>{s.y2040}</dd>
                      </div>
                    </dl>
                    <p className="sq">
                      <span>問い</span>
                      {s.question}
                    </p>
                    <div className="snews">
                      <small>
                        関連するニュース <b>{r.count}</b>本（直近120本）
                      </small>
                      <ul>
                        {r.items.map((a) => (
                          <li key={a.id}>
                            {clip(a.title, 46)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="zero">
              <div className="zero-l">
                <p className="kicker">2040 — ZERO PREVENTION</p>
                <h3>
                  3つの変化が統合されるとき、
                  <br />
                  <em>「0次予防」</em>が始まる。
                </h3>
                <p>
                  個人・環境・社会の構造を設計することによって、疾病リスクが生まれにくい条件をつくる。「病気を防ぐ」から「病気を成立させない」へ。医療は「治す技術」から「社会を健康に設計する技術」へ進化します。
                </p>
                <p className="zero-quote">医療は衰退する産業ではない。再設計すれば、再成長する。</p>
              </div>
              <div className="zero-r">
                <b className="zt">2040年、医療産業はこう変わる</b>
                <ul>
                  {IMPACTS.map((m) => (
                    <li key={m.who}>
                      <span className="zw">{m.who}</span>
                      <span className="zf">{m.from}</span>
                      <span className="za" aria-hidden>→</span>
                      <b className="zto">{m.to}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="src-note">
              出典：<a href={SOURCE_MOF.url} target="_blank" rel="noopener">{SOURCE_MOF.label}　講演資料（PDF）↗</a>
            </p>
          </div>
        </section>

        {/* 4冊で読む医療4.0 */}
        <section className="libband">
          <div className="wrap">
            <div className="lb-head">
              <div>
                <p className="kicker">IRYO 4.0 LIBRARY — SINCE 2017</p>
                <h2>4冊で読む、医療4.0</h2>
                <p>
                  2017年から提唱し、2027年に<b className="ten">10周年</b>を迎える「医療4.0」。2018年の『医療4.0』から2026年の『0次予防から始まる健康国家戦略』まで、主宰・加藤浩晃の著書で考え方の深まりをたどります。
                </p>
              </div>
              <Link className="chap-more lb-more" href="/library/">
                ライブラリへ
              </Link>
            </div>
            <ol className="lb-books">
              {books().map((b) => (
                <li key={b.slug} style={{ ['--bc' as string]: b.color }}>
                  <Link href={`/library/${b.slug}/`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${base}/images/${b.cover}`} alt={`『${b.title}』`} />
                    <span className="lb-y">{b.year}</span>
                    <b>『{b.title}』</b>
                    <small>{b.role}</small>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 医療DXのいま（2026年11月26日の講演より） */}
        <section className="dxnow">
          <div className="wrap">
            <div className="shifts-head">
              <div>
                <p className="kicker">MEDICAL DX — AUTUMN 2026</p>
                <h2>医療DXのいま</h2>
              </div>
              <p>
                2026年秋、医療DXは「業務改善」から<b>「AI・データ駆動型」</b>へ決定的な転換点を迎えています。AI、ウェアラブル、新しいビジネスモデルがつながり、新たな医療体験をつくる。いま起きている3つのシフトです。
              </p>
            </div>
            <div className="ns3">
              {NOW_SHIFTS.map((n, i) => (
                <article key={n.no} className={`ns n${i + 1}`}>
                  <span className="ns-no">SHIFT {n.no}</span>
                  <h3>{n.title}</h3>
                  <p className="ns-lead">{n.lead}</p>
                  <ul>
                    {n.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="journey">
              <b className="jt">
                新しい<span className="grad-text">「AI-First」</span>なペイシェント・ジャーニー
              </b>
              <ol>
                {JOURNEY.map((j, i) => (
                  <li key={j.step} className={`j${i + 1}`}>
                    <span className="jn">{i + 1}</span>
                    <b>{j.step}</b>
                    <small>{j.who}</small>
                    <p>{j.text}</p>
                  </li>
                ))}
              </ol>
              <p className="jmsg">
                医療の入り口から出口まで、患者のすべてのタッチポイントの「一次受け」がAIに置き換わり、医師はより高度な<b>最終決定と共感</b>に特化していく。
              </p>
            </div>

            <div className="dxmap">
              <b className="jt">2026年秋・医療DXマップ</b>
              <div className="dxm-grid">
                {DX_MAP.map((m, i) => (
                  <div key={m.tag} className={`dxm d${i + 1}`}>
                    <span className="dxm-tag">{m.tag}</span>
                    <b>{m.title}</b>
                    <p>{m.text}</p>
                  </div>
                ))}
                <div className="dxm-core">
                  <b>AI × ウェアラブル × 新しいビジネスモデル</b>
                  <span>がシームレスにつながり、新たな医療体験をつくる。</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 知る */}
        <section className="chapter c-know" id="know">
          <div className="wrap">
            <Chapter no="01" verb="知る" title="ヘルスケアビジネスニュース" lead="動きを継続して知る。プレスリリース・適時開示から選び、加藤浩晃のコメントを添えて届けます。" more={{ href: '/news/', label: 'ニュース一覧' }} />
            <div className="cat-row">
              {CATS.map((id) => (
                <Link key={id} href={`/category/${id}/`} className={`chip g-${id}`}>
                  {CATEGORIES[id].name}
                </Link>
              ))}
            </div>
            <ul className="nlist nlist-2">
              {list.map((a) => (
                <NewsItem key={a.id} a={a} />
              ))}
            </ul>

            {week && (
              <div className="weekly">
                <div className="weekly-l">
                  <span className="wk">今週のまとめ</span>
                  <span className="wr">{week.range}</span>
                  <h3>{week.title.replace(/^今週のまとめ｜/, '')}</h3>
                  <p>{week.note}</p>
                  <span className="wsign">
                    <KatoAvatar size={28} />
                    加藤浩晃（{week.total}本から選んだトップ3）
                  </span>
                </div>
                <ol className="weekly-r">
                  {picks.map(({ a, comment }) => (
                    <li key={a.id}>
                      <a href={LINKS.newsArticle(a.id)}>
                        <b>{clip(a.title, 52)}</b>
                        <span className="clamp2">{comment}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* 02 理解する */}
        <section className="chapter c-understand" id="understand">
          <div className="wrap">
            <Chapter no="02" verb="理解する" title="解説・特集" lead="変化を体系的に理解する。技術には解決する課題を、制度には実現の条件を添えて。" more={{ href: '/insights/', label: '解説・特集の一覧' }} />
            <div className="theme-grid">
              {themes.map((g, n) => (
                <div key={g.title} className={`theme${n === 0 ? ' theme-main' : ''}`} style={{ '--tc': g.color } as React.CSSProperties}>
                  <div className="theme-h">
                    <span className="theme-no">{String(n + 1).padStart(2, '0')}</span>
                    <h3>{g.title}</h3>
                    <p>{g.lead}</p>
                  </div>
                  <ul>
                    {g.items.map((x) => (
                      <li key={x.slug}>
                        <Link href={`/insights/${x.slug}/`}>
                          <b>{x.title}</b>
                          {n === 0 && <span className="clamp2">{x.lead}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <span className="theme-by">文・加藤浩晃</span>
                </div>
              ))}
            </div>
            {notes.length > 0 && (
              <div className="notes">
                <div className="notes-h">
                  <span className="notes-k">note</span>
                  <b>加藤浩晃のnote</b>
                  <small>医療とヘルスケアビジネスのしくみを、毎日ひとつ解説</small>
                  <a className="notes-more" href={NOTE_URL}>
                    noteをすべて見る →
                  </a>
                </div>
                <ul className="notes-list">
                  {notes.map((n) => (
                    <li key={n.key}>
                      <a href={n.url}>
                        {n.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={n.image} alt="" loading="lazy" />
                        )}
                        <time>{n.date.replace(/-/g, '.')}</time>
                        <b>{n.title}</b>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="ins-mini-h">業界・市場の解説<small>HealthtechDB 編集部</small></p>
            <ul className="ins-mini">
              {others.map((i) => (
                <li key={i.slug}>
                  <a href={LINKS.dbArticle(i.slug)}>
                    {i.tags[0] && <span className="tag">{i.tags[0]}</span>}
                    <b>{shortTitle(i.title)}</b>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 調べる */}
        <section className="chapter c-search" id="search">
          <div className="wrap">
            <Chapter no="03" verb="調べる" title="HealthtechDB" lead="企業やサービスを調べる。ニュースで知った企業を、その場で事業・沿革・資金調達までたどれます。" more={{ href: LINKS.db, label: 'HealthtechDB を開く' }} />
            <div className="db-panel db-grid">
              <form className="db-search" action={LINKS.dbSearch} method="get" role="search">
                <input name="q" type="search" placeholder="企業名・サービス名・キーワード" aria-label="HealthtechDBを検索" />
                <button type="submit">検索</button>
              </form>
              <div className="db-nums">
                {[
                  [c.companies, '社', '国内企業'],
                  [c.services, '件', 'サービス・事業'],
                  [c.people, '名', '人物'],
                  [c.overseas, '社', '海外企業'],
                ].map(([n, u, t]) => (
                  <div key={t as string}>
                    <b>
                      {(n as number).toLocaleString()}
                      <small>{u as string}</small>
                    </b>
                    <span>{t as string}</span>
                  </div>
                ))}
              </div>
              <div className="db-links">
                {[
                  ['companies', '企業'],
                  ['services', 'サービス'],
                  ['funding', '資金調達'],
                  ['ma', 'M&A'],
                  ['earnings', '決算'],
                  ['global', '海外'],
                ].map(([p, t]) => (
                  <a key={p} href={LINKS.dbPath(p)}>
                    {t}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 学ぶ */}
        <section className="chapter c-learn" id="learn">
          <div className="wrap">
            <Chapter no="04" verb="学ぶ" title="実践・対談" lead="実現する方法を学ぶ。導入や事業開発の過程、課題、成果、失敗からの学びまで。" more={{ href: LINKS.monthly, label: '#月刊ヘルステック 一覧' }} />
            <div className="learn-grid">
              {TALKS.slice(0, 1).map((t) => (
                <a key={t.videoId} className="video talk" href={`https://www.youtube.com/watch?v=${t.videoId}`}>
                  <span className="vthumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${t.videoId}/mqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" aria-hidden />
                  </span>
                  <span className="vk">対談・{t.series}</span>
                  <b>{t.title}</b>
                  <span className="vby">{t.guest}</span>
                </a>
              ))}
              {data.db.monthly.slice(0, 2).map((m) => (
                <a key={m.videoId} className="video" href={m.url}>
                  <span className="vthumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${m.videoId}/mqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" aria-hidden />
                  </span>
                  <span className="vk">#月刊ヘルステック</span>
                  <b>{m.title.replace(/^【Live】/, '').replace(/【[^】]*】$/, '')}</b>
                  <span className="vby">{(m.title.match(/【([^】]*)】$/) ?? [])[1]}</span>
                </a>
              ))}
              <div className="coming">
                <span className="vk">準備中</span>
                <b>実践事例</b>
                <p>医療機関・企業の導入と事業開発を、過程・課題・成果・失敗からの学びまで取材してお届けします。</p>
              </div>
            </div>
            <TalkSeries />
          </div>
        </section>

        {/* 主宰者と編集の基準 */}
        <section className="chapter c-about">
          <div className="wrap about-grid">
            <div className="editor">
              <p className="kicker">EDITOR</p>
              <div className="ed-head">
                <KatoAvatar size={88} />
                <div>
                  <span className="ed-role">主宰</span>
                  <b>加藤浩晃</b>
                  <span className="ed-title">{PROFILE_TITLE}</span>
                </div>
              </div>
              <p className="ed-text">{PROFILE_200}</p>
              <ul className="ed-books4">
                {books().map((bk) => (
                  <li key={bk.slug}>
                    <Link href={`/library/${bk.slug}/`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${base}/images/${bk.cover}`} alt={`『${bk.title}』`} />
                      <span style={{ color: bk.color }}>{bk.year}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="ed-links">
                <Link href="/library/">4冊をライブラリで読む →</Link>
                <a href={LINKS.official}>オフィシャルサイト →</a>
              </p>
            </div>
            <div className="rules">
              <p className="kicker">EDITORIAL STANDARDS</p>
              <h2>編集の基準</h2>
              <ol>
                <li>
                  <b>事実と見解、現在と将来予測を分ける</b>
                  <span>起きたことと加藤浩晃の見方、今の状況と予測を混ぜずに書きます。</span>
                </li>
                <li>
                  <b>技術には課題を、制度には条件を添える</b>
                  <span>何を解決する技術か。制度はどうすれば現場で実現するか。</span>
                </li>
                <li>
                  <b>提供状況・薬事承認・保険適用を別々に確かめる</b>
                  <span>それぞれを確かめ、いつの時点の情報かを示します。</span>
                </li>
                <li>
                  <b>関係のある企業は、その関係を明示する</b>
                  <span>主宰者や編集部と関係のある企業を扱うときに明記します。</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* メルマガ */}
        <section className="mail">
          <div className="wrap mail-grid">
            <div>
              <p className="kicker">NEWSLETTER</p>
              <h2>日々の変化を、メルマガで。</h2>
              <p>国内外の医療DX・ヘルスケアビジネスの動きを、加藤浩晃が解説します。</p>
              <a className="mail-cta" href={LINKS.newsletter}>
                メルマガを読む・登録する
              </a>
            </div>
            <ul>
              {data.newsletter.slice(0, 3).map((p) => (
                <li key={p.url}>
                  <a href={p.url}>
                    <time>{p.date.replaceAll('-', '.')}</time>
                    <span>{clip(p.title.replace(/^\d+月\d+日（.）/, ''), 64)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PILLARS, ZERO } from '@/lib/pillars';
import { IMPACTS } from '@/lib/site';

export const metadata: Metadata = { title: '設計医療 ≒ 0次予防：2040年の医療の姿' };

const LEVELS = [
  { n: '0次予防', t: 'リスクが生まれる構造そのものを設計し直す', fire: '燃えにくい建物をつくる', now: true },
  { n: '1次予防', t: 'ワクチン、禁煙、運動、食事などで病気の発生を防ぐ', fire: '火の始末に気をつける' },
  { n: '2次予防', t: '健診や検診で早く見つけ、早く治療する', fire: '煙感知器で早く気づく' },
  { n: '3次予防', t: '重症化や再発を防ぎ、機能を保つ', fire: '被害が広がらないようにする' },
];
const LAYERS = [
  { n: '個人', t: 'ゲノムや代謝の特性に合わせて、その人に合う食事・運動・生活リズムを設計する', ex: '糖代謝の特性に合わせた食事' },
  { n: '環境', t: '住まい・職場・地域を、健康的な行動が自然に促される形に設計する', ex: '自動販売機で水やお茶をいちばん手に取りやすい位置に' },
  { n: '社会', t: '医療・保険・教育・労働の制度を、健康を支える形に設計する', ex: '糖質量が分かりやすい食品表示、学校で糖代謝の個人差を教える' },
];

export default function ZeroPage() {
  return (
    <PageShell current="/iryo4/" crumbs={[{ href: '/iryo4/', label: '医療4.0とは' }, { label: '設計医療 ≒ 0次予防' }]}>
      <div className="z-hero">
        <span className="z-k">2040 — DESIGN MEDICINE</span>
        <span className="z-tag">「治療中心」から、健康構造の「設計中心」へ</span>
        <h1>
          設計医療 ≒ <em>0次予防</em>
        </h1>
        <p className="z-def">{ZERO.def}</p>
        <p className="z-short">{ZERO.short}</p>
      </div>

      <article className="prose zero-art">
        <h2>3つの変化が統合されるとき</h2>
        <p>
          多角化・個別化・主体化は、それぞれ別々に進んでいるように見えます。しかし2040年に向けて、この3つが重なり、さらに年に1回の健診という「点」のデータが、日々つながった「線」のデータに変わっていきます。その重なった先にあるのが、病気になってから対応する「治療中心」の医療を超えた、健康を前もって設計する医療です。加藤浩晃はこれを「0次予防」と名づけました。
        </p>
        <div className="z-merge">
          {PILLARS.map((p) => (
            <Link key={p.key} href={`/iryo4/${p.key}/`} style={{ ['--pc' as string]: p.color, ['--ps' as string]: p.soft }}>
              <b>{p.name}</b>
              <small>{p.theme}</small>
            </Link>
          ))}
          <span className="zm-eq">→</span>
          <span className="zm-zero">0次予防</span>
        </div>

        <h2>これまでの予防と、何が違うのか</h2>
        <p>1次・2次・3次予防は、どれも「病気が起こること」を前提にしていました。0次予防は、リスクそのものが生まれにくい構造をつくります。火事にたとえると、違いがよく分かります。</p>
        <div className="levels">
          {LEVELS.map((l) => (
            <div key={l.n} className={l.now ? 'lv now' : 'lv'}>
              <b>{l.n}</b>
              <span>{l.t}</span>
              <small>火事なら：{l.fire}</small>
            </div>
          ))}
        </div>
        <p>
          たとえば糖尿病なら、「糖尿病にならないように我慢する」のではなく、「糖尿病になりようがない生活と環境を設計する」。我慢や努力に頼らず、普通に暮らしているだけで健康が保たれる社会を目指します。
        </p>

        <h2>個人・環境・社会の3つのレベルで設計する</h2>
        <div className="layers">
          {LAYERS.map((l) => (
            <div key={l.n}>
              <b>{l.n}の設計</b>
              <p>{l.t}</p>
              <small>例：{l.ex}</small>
            </div>
          ))}
        </div>
        <p>3つのレベルは別々ではなく、つながっています。一人ひとりのデータが社会の設計の根拠になり、社会の制度が環境を変え、環境が一人ひとりの行動を支えます。</p>

        <h2>なぜ、いまできるようになったのか</h2>
        <p>
          テクノロジーが「設計」を可能にしました。生まれ持った設計図であるゲノム、日々の状態を記録するライフログ、その2つから体を仮想空間に再現するデジタルツイン。この3つが組み合わさることで、試してみるまで分からなかった医療から、前もって予測して選ぶ医療へ近づいていきます。
        </p>

        <h2>2040年、医療産業はこう変わる</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>これまで</th>
              <th>これから</th>
            </tr>
          </thead>
          <tbody>
            {IMPACTS.map((m) => (
              <tr key={m.who}>
                <th>{m.who}</th>
                <td>{m.from}</td>
                <td>
                  <b>{m.to}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>2040年に目指す姿：努力しなくても健康になれる社会</h2>
        <p>
          「健康のために頑張る」必要はない。環境と社会が最適化されているため、普通に暮らしているだけで、自然と健康が保たれる。それが0次予防が実装された世界です。
        </p>
        <h3>医師は「健康設計の支援者」へ</h3>
        <p>
          弁護士の世界では、地域の「街弁」が中心だった時代から、顧問弁護士、そして企業内弁護士が大きく増える時代へ移りました（企業内弁護士は2001年の60人程度から、2023年には3000人程度に）。医療でも、地域の開業医が中心だった時代から、2030年代には顧問医師や企業内医師が広がり、医師の一部が個人や環境の「健康設計の支援者」になっていくと見ています。
        </p>

        <h2>2040年の医療は明るい</h2>
        <p>
          医療は衰退する産業ではありません。再設計すれば、もう一度成長できます。0次予防は治療を置き換えるものではなく、治療と補い合いながら、医療を「治す技術」から「社会を健康に設計する技術」へ進化させる考え方です。
        </p>

        <Link href="/library/zero-prevention/" className="bookbox" style={{ ['--bc' as string]: '#f29100' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/zero.jpg`} alt="" />
          <span>
            <small>くわしくは</small>
            <b>『0次予防から始まる健康国家戦略』</b>
            <span>加藤浩晃 著　メディカルレビュー社・2026年</span>
          </span>
        </Link>
      </article>
    </PageShell>
  );
}

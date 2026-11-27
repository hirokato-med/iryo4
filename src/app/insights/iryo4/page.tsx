import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { ERAS, IMPACTS, SHIFTS, SOURCE_MOF } from '@/lib/site';

export const metadata: Metadata = { title: '医療4.0とは' };

export default function Iryo4Page() {
  return (
    <PageShell current="/insights/iryo4/" crumbs={[{ href: '/insights/', label: '解説・特集' }, { label: '医療4.0とは' }]}>
        <div className="page-head">
          <div className="page-kicker">基本概念</div>
          <h1>医療4.0とは何か ── 2020〜2040年の医療を、3つの変化で読む</h1>
          <p>文・加藤浩晃</p>
        </div>
        <article className="prose">
          <p className="lede">
            日本の医療は、およそ20年ごとに形を変えてきました。2020年から2040年にかけて進む段階を、私は「医療4.0」と呼んでいます。デジタルで「医療のあり方（OS）」が根本から変わる、つまり医療DXの時代です。中心となる変化は、多角化・個別化・主体化の3つです。
          </p>

          <h2>3つの変化</h2>
          <table>
            <thead>
              <tr>
                <th>視点</th>
                <th>2030年</th>
                <th>2040年</th>
                <th>このメディアで扱う問い</th>
              </tr>
            </thead>
            <tbody>
              {SHIFTS.map((s) => (
                <tr key={s.key}>
                  <th className={`c-${s.key}`}>
                    {s.name}
                    <br />
                    <small>{s.theme}</small>
                  </th>
                  <td>{s.y2030}</td>
                  <td>{s.y2040}</td>
                  <td>{s.question}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            医療との接点が日常生活へ広がること。一人ひとりに合った医療が届くこと。患者・生活者自身が、医療や健康に主体的に関わること。医療4.0では、こうした変化がどこまで進み、実現に何が必要なのかを考えます。
          </p>

          <h2>医療1.0から医療4.0へ</h2>
          <table>
            <tbody>
              {ERAS.map((e) => (
                <tr key={e.v}>
                  <th>医療{e.v}</th>
                  <td>{e.y}</td>
                  <td>
                    <b>{e.t}</b>　{e.d}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>2040年へ：3つの変化が統合されて「0次予防」へ</h2>
          <p>
            多角化・個別化・主体化が統合されるとき、「0次予防（設計医療）」が始まります。0次予防とは、個人・環境・社会の構造を設計することによって、疾病リスクが生まれにくい条件をつくることです。「病気を防ぐ」から「病気を成立させない」へ。医療は「治療中心」から、健康構造の「設計中心」へ移っていきます。
          </p>
          <table>
            <thead>
              <tr>
                <th>2040年に</th>
                <th>これまで</th>
                <th>これから</th>
              </tr>
            </thead>
            <tbody>
              {IMPACTS.map((m) => (
                <tr key={m.who}>
                  <th>{m.who}</th>
                  <td>{m.from}</td>
                  <td>{m.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>医療は衰退する産業ではない。再設計すれば、再成長する。その再設計の中核にあるのが「0次予防」です。</p>

          <h2>著書と発信の展開</h2>
          <p>
            医療4.0は、私が2017年から提唱してきた考え方です。初めて本として発表したのは2018年の『医療4.0』で、2027年に10周年を迎えます。2018年の『医療4.0』では、2030年への展望と、技術を医療現場の課題解決につなげる視点を示しました。2022年の『医療4.0 実践編』では、2040年に向けた展望、製品・サービスの開発、そのための考え方と行動を扱っています。
          </p>
          <p>
            近年は、3つの変化を、リスクが生まれにくい構造をあらかじめ設計する「0次予防」と結びつけて論じています。このメディアでも、こうした発展を将来構想として扱っていきます。
          </p>

          <h2>このメディアの読み方</h2>
          <p>3つの変化は、記事を分類するラベルではなく、ニュースや事例を読み解くための視点です。たとえば治療用アプリなら、次の順に深められるようにします。</p>
          <div className="flow">
            <div><b>ニュースで知る</b><span>承認・発売・提携などの動きを、コメント付きで追う</span></div>
            <div><b>解説で理解する</b><span>制度や事業上の意味、実現の条件を整理する</span></div>
            <div><b>DBで調べる</b><span>具体的な企業・サービスを比べる</span></div>
            <div><b>対談で学ぶ</b><span>開発・導入の経験、課題、失敗からの学び</span></div>
          </div>
          <p>
            <Link href="/news/">ニュース</Link>・<Link href="/insights/">解説・特集</Link>・<Link href="/db/">企業・サービスを探す</Link>から、目的に合わせて読み進めてください。
          </p>

          <h2>参考資料</h2>
          <ol className="refs">
            <li>みんなの介護 賢人論 加藤浩晃インタビュー（2022年1月31日）<br />https://www.minnanokaigo.com/news/special/hiroakikato/</li>
            <li>『医療4.0』（2018年）公開紹介 https://webview.isho.jp/book/detail/abs/10.24630/9784822256104</li>
            <li>『医療4.0 実践編』（2022年）公開紹介と目次 https://webview.isho.jp/book/detail/abs/10.24630/9784296104420</li>
            <li><a href={SOURCE_MOF.url} target="_blank" rel="noopener">{SOURCE_MOF.label}　講演資料（PDF）↗</a></li>
          </ol>
          <p className="draft">試作版の原稿です。企画書（2026年11月26日）と、2026年2月19日の財務総合政策研究所での講演資料をもとに構成しています。公開前に本人の確認と加筆を行います。</p>
        </article>
    </PageShell>
  );
}

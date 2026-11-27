import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { LINKS, SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'このメディアについて' };

export default function AboutPage() {
  return (
    <PageShell current="/about/" crumbs={[{ label: 'このメディアについて' }]}>
        <div className="page-head">
          <div className="page-kicker">About</div>
          <h1>このメディアについて</h1>
          <p>{SITE.tagline}</p>
        </div>
        <article className="prose">
          <p className="lede">「医療4.0」は、医師・加藤浩晃が主宰する、医療DXとヘルスケアビジネスの専門メディアです。</p>
          <p>加藤が提唱する医療4.0は、2020年から2040年にかけて進む医療の変化を、多角化・個別化・主体化の3つの視点から捉える考え方です。</p>
          <p>
            医療との接点が日常生活へ広がること。一人ひとりに合った医療が届くこと。患者・生活者自身が、医療や健康に主体的に関わること。私たちは、こうした変化がどこまで進み、実現に何が必要なのかを考えます。
          </p>
          <p>
            医療現場・制度・ビジネスを横断する解説に、ヘルスケアビジネスニュース、企業・サービスを調べるHealthtechDB、実践者の経験を組み合わせ、医療の未来をつくる人の意思決定と行動を支えます。
          </p>

          <h2>こんな方に</h2>
          <ul>
            <li>医療・ヘルスケア企業の経営者、新規事業の担当者</li>
            <li>医療機関の経営者</li>
            <li>医療の現場から変化を起こしたい医療者</li>
          </ul>

          <h2>構成</h2>
          <table>
            <tbody>
              <tr><th>ニュース</th><td>動きを継続して知る。加藤浩晃のコメント、今週のまとめ、決算。</td></tr>
              <tr><th>解説・特集</th><td>制度・技術・経営の変化を体系的に理解する。</td></tr>
              <tr><th>企業・サービスを探す</th><td>HealthtechDB で企業・サービス・人物を調べる。</td></tr>
              <tr><th>対談・事例</th><td>導入や事業開発の過程、課題、成果、失敗からの学び。</td></tr>
            </tbody>
          </table>

          <h2>編集の基準</h2>
          <ul>
            <li>事実と見解、現在の状況と将来予測を分けて書きます。</li>
            <li>技術の紹介には、それが解決する課題を添えます。制度の解説には、実現の条件を添えます。</li>
            <li>提供状況・薬事承認・保険適用は別々に確認し、いつの時点の情報かを示します。</li>
            <li>主宰者や編集部と関係のある企業を扱うときは、その関係を明示します。</li>
          </ul>

          <h2>主宰者</h2>
          <p>
            <Link href="/about/why/">医療4.0 への想い（主宰 加藤浩晃）</Link>
          </p>
          <p>
            加藤浩晃（医師）。詳しい略歴、著書、登壇・出演の実績は<a href={LINKS.official}>オフィシャルサイト</a>をご覧ください。
          </p>

          <h2 id="contact">お問い合わせ</h2>
          <table>
            <tbody>
              <tr><th>講演・取材・顧問のご依頼</th><td><a href={LINKS.official}>加藤浩晃 オフィシャルサイト</a>の窓口へ</td></tr>
              <tr><th>メディアへの掲載・広告のご相談</th><td>窓口を準備中です</td></tr>
            </tbody>
          </table>
          <p className="draft">試作版です。運営主体の表記、掲載・広告の窓口は今後決めます。</p>
        </article>
    </PageShell>
  );
}

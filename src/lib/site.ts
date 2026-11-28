/** サイト名・紹介文・関連サイト。名前や URL を変えるときはここだけ直す */
export const SITE = {
  name: '医療4.0',
  nameEn: 'IRYO 4.0',
  tagline: '医療の未来を読み解き、実装する。',
  description: '加藤浩晃が主宰する、医療DXとヘルスケアビジネスの専門メディア。',
  /** 候補。取得可否は未確認 */
  url: 'https://iryo4.jp',
  editor: '加藤浩晃',
  /** 医療4.0 を提唱し始めた年（本で初めて発表したのは2018年『医療4.0』）。2027年に10周年 */
  since: 2017,
};

export const LINKS = {
  official: 'https://hiroakikato.jp/',
  news: 'https://hirokato-med.github.io/healthbiz-news/',
  newsArticle: (id: string) => `https://hirokato-med.github.io/healthbiz-news/article/${id}`,
  db: 'https://hirokato-med.github.io/healthtech-db/',
  dbArticle: (slug: string) => `https://hirokato-med.github.io/healthtech-db/articles/${slug}/`,
  dbSearch: 'https://hirokato-med.github.io/healthtech-db/search/',
  dbPath: (p: string) => `https://hirokato-med.github.io/healthtech-db/${p}/`,
  newsletter: 'https://hiroakikato.substack.com/',
  monthly: 'https://hirokato-med.github.io/healthtech-db/monthly/',
};

/** 主メニュー。企画書の「読者の目的に合わせる」構成（知る・理解する・調べる・学ぶ） */
export const NAV = [
  { href: '/dx/', label: '医療DXの最前線', step: '毎朝' },
  { href: '/news/', label: 'ニュース', step: '知る' },
  { href: '/insights/', label: '解説・特集', step: '理解する' },
  { href: '/db/', label: '企業・サービスを探す', step: '調べる' },
  { href: 'https://hirokato-med.github.io/healthtech-db/monthly/', label: '実践・対談', step: '学ぶ' },
  { href: '/library/', label: 'ライブラリ', step: '4冊' },
  { href: '/iryo4/', label: '医療4.0とは', step: '' },
];

/**
 * ニュースの分類。id は ヘルスケアビジネスニュース の category と同じ。
 * 色は「栄養医学ペディア」型の落ち着いた9色＋決算（濃い色 g と淡い色 gs の組）。
 * sym はカードの透かし文字、en はタイルの英字ラベル。
 */
export const CATEGORIES: Record<string, { name: string; en: string; sym: string; color: string; soft: string }> = {
  dx: { name: '医療DX', en: 'Medical DX', sym: 'DX', color: '#4A7DBB', soft: '#E7EEF8' },
  device: { name: '医療機器', en: 'Device', sym: '器', color: '#2A8C95', soft: '#E1F1F2' },
  digital: { name: 'デジタルヘルス', en: 'Digital Health', sym: 'App', color: '#7C69B5', soft: '#EFEBF8' },
  drug: { name: '製薬・創薬', en: 'Pharma', sym: '薬', color: '#BE5676', soft: '#F9E7ED' },
  service: { name: 'ヘルスケアサービス', en: 'Service', sym: 'Care', color: '#4E8B5F', soft: '#E7F1E9' },
  policy: { name: '政策・規制', en: 'Policy', sym: '政', color: '#2F416F', soft: '#E9ECF5' },
  global: { name: '海外', en: 'Global', sym: 'World', color: '#D2774F', soft: '#FBEEE6' },
  longevity: { name: 'ロンジェビティ', en: 'Longevity', sym: '寿', color: '#C4708B', soft: '#FAEAF0' },
  wearable: { name: 'ウェアラブル', en: 'Wearable', sym: 'Wear', color: '#C08A28', soft: '#FAF1DC' },
  earnings: { name: '決算', en: 'Earnings', sym: '決算', color: '#5C6B82', soft: '#ECEFF4' },
};

/**
 * 医療4.0の3つの変化（加藤浩晃の概念）。
 * 2030年・2040年の言葉は 2026年2月19日 財務総合政策研究所の講演資料より。問いの例は本メディアの編集方針。
 */
export const SHIFTS = [
  {
    key: 'diversify',
    name: '多角化',
    en: 'Diversified',
    theme: '場所の拡張',
    y2030: '医療提供は医療機関だけでなく「家庭」へ',
    y2040: '「病院」から「社会インフラ」へ。職場・家庭・都市のすべてが医療の接点になる。',
    meaning: '医療との接点が医療機関の外にも広がり、場所や方法が多様になる。',
    keys: 'オンライン診療|在宅|訪問|薬局|遠隔|介護',
    question: '生活の中で、どのように医療へアクセスできるか。',
  },
  {
    key: 'personalize',
    name: '個別化',
    en: 'Personalized',
    theme: '対象の解像度',
    y2030: '医療ビッグデータは多数でなく「個人」へ',
    y2040: '平均値から「あなた」への最適化。ゲノムやライフログで一人ひとりに合わせた設計が可能に。',
    meaning: '個人の状態やデータに応じた医療が提供される。',
    keys: 'AI|検査|診断|ゲノム|遺伝子|データ',
    question: '一人ひとりに合う医療を、どう実現するか。',
  },
  {
    key: 'empower',
    name: '主体化',
    en: 'Participatory',
    theme: '役割の転換',
    y2030: '医療の中心が医師でなく「患者・生活者」へ',
    y2040: '受動的な「患者」から能動的な「設計者」へ。医師はそのパートナーになる。',
    meaning: '患者・生活者自身が医療や健康に主体的に関わる。',
    keys: 'アプリ|予防|健康|健診|検診|セルフ|PHR',
    question: '本人の理解・選択・行動を、どう支えるか。',
  },
] as const;

/** 医療1.0〜4.0（同じ講演資料より） */
export const ERAS = [
  { v: '1.0', y: '1960年代', t: '医療体制の礎', d: '国民皆保険制度、医療提供' },
  { v: '2.0', y: '1980年代', t: '介護政策が進む', d: '老人保健法、ゴールドプラン' },
  { v: '3.0', y: '2000年代', t: '医療のICT化', d: 'インターネットの普及、電子カルテ' },
  { v: '4.0', y: '2020年代', t: '第4次産業革命×医療', d: 'デジタルで医療が大変革（DX）' },
];

/** 2040年、医療産業はこう変わる（同じ講演資料より） */
export const IMPACTS = [
  { who: '製薬企業', from: '治療薬の開発', to: '健康ソリューションの提供' },
  { who: '医療機器', from: '治療機器の開発', to: '健康モニタリング・設計デバイス' },
  { who: '保険会社', from: '治療費のカバー', to: '予防行動へのインセンティブ設計' },
  { who: '医療機関', from: '治療の場', to: '健康設計のハブ・データ分析の拠点' },
  { who: '医師', from: '診断・治療の専門家', to: '健康設計の支援者' },
];

export const SOURCE_MOF = {
  label: '加藤浩晃「2040年の医療・ヘルスケア市場の展望と戦略的アプローチ」財務省 財務総合政策研究所 講演（2026年2月19日）',
  url: 'https://www.mof.go.jp/pri/research/seminar/fy2025/lm20260219.pdf',
};

/** カテゴリのアイコンメニュー（ヘッダーとフッター）。id はニュースの category と一致させる */
export const MENU = [
  { id: 'news', label: 'ニュース', href: '/news/' },
  { id: 'dx', label: '医療DX', href: '/category/dx/' },
  { id: 'device', label: '医療機器', href: '/category/device/' },
  { id: 'digital', label: 'デジタルヘルス', href: '/category/digital/' },
  { id: 'drug', label: '製薬・創薬', href: '/category/drug/' },
  { id: 'service', label: 'ヘルスケアサービス', href: '/category/service/' },
  { id: 'policy', label: '政策・規制', href: '/category/policy/' },
  { id: 'insight', label: '解説・特集', href: '/insights/' },
] as const;

/**
 * 加藤浩晃のプロフィール（本人の確定版。HealthtechDB の src/content/profile.ts の PROFILE_200 をそのまま使う。書き換えない）
 */
export const PROFILE_TITLE = '医師・医療戦略家';
export const PROFILE_200 =
  '医師、MBA。元厚生労働省医系技官。アイリス株式会社共同創業者・取締役副社長CSOとして、日本初のAI新医療機器「nodoca」の承認・保険適用を実現。厚労省MEDISO・経産省Healthcare Innovation Hubアドバイザー。ヘルスケアビジネス研究会主宰。共同創業したアイリス株式会社はStartup World Cup 2023世界大会優勝、日本医療研究開発大賞などを受賞。著書に『医療4.0』『医療4.0 実践編』『医療と算盤』『0次予防から始まる健康国家戦略』。';

/**
 * 医療DXのいま（2026年秋）。
 * 加藤浩晃「経営戦略としての医療DX」講演（2026年11月26日 第18回 国家公務員共済組合連合会 経営戦略会）の言葉より。
 */
export const NOW_SHIFTS = [
  { no: '01', title: '患者体験の再定義', lead: 'AIが医療の「新しい入り口」になる', items: ['受診前のAI問診・診断', 'AIエージェントによる自動予約', 'カルテを患者の言葉に翻訳'] },
  { no: '02', title: 'ウェアラブルの進化', lead: '「測る」から「診る」へ', items: ['病棟のインフラになるウェアラブル血圧計', '指輪型・時計型デバイスと健康相談', 'デバイスのデータとAIの結合'] },
  { no: '03', title: '医師と病院の役割変化', lead: 'AIの自律化と、医師・病院の進化', items: ['画面を操作するAIが医療事務を担う', '定型の再診をAIエージェントが準備', '病院が「会社を生む場所」へ'] },
];

export const JOURNEY = [
  { step: '予約', who: 'AIエージェント', text: '保険を確かめ、スケジュールを調整する' },
  { step: '事前問診', who: '対話型AI', text: '受診の数日前にAIと会話し、鑑別診断の要約をつくる' },
  { step: '診察・定型再診', who: '電子カルテのAI', text: '手順書に沿ってAIが検査を準備。医師は最終確認と意思決定' },
  { step: '情報翻訳', who: '医療AI', text: '検査結果や紹介状を患者の言葉に翻訳し、情報の非対称性をなくす' },
];

export const DX_MAP = [
  { tag: '入口', title: 'AIエージェント', text: '情報の非対称性を埋め、予約と事前の問診を完了させる。' },
  { tag: 'インフラ', title: 'ウェアラブル', text: '日常のバイタルを自動で電子カルテにつなぎ、診療の起点になる。' },
  { tag: '現場', title: '裏側のAI', text: '医師の役割は「ゼロからの聴取」から「検証・意思決定」へ。定型業務は裏側でAIが自律的に処理する。' },
  { tag: '組織', title: '病院がベンチャースタジオに', text: '病院自体が課題を見つけ、企業を生み出すイノベーションの発信地になる。' },
];

export const SOURCE_KKR = {
  label: '加藤浩晃「経営戦略としての医療DX」第18回 国家公務員共済組合連合会 経営戦略会 講演（2026年11月26日）',
};

/** 実践・対談：加藤浩晃の医療ビジネスチャンネル（YouTube）の対談。新しい順に足していく */
export const TALKS: { videoId: string; series: string; title: string; guest: string }[] = [
  { videoId: 'kfPraQCUO-A', series: 'ヘルスケアトーク', title: '医療DXで「身近な医療」はどう変わる？', guest: 'レイヤード・毛塚牧人 × 加藤浩晃' },
];

/** 本の出版記念対談（メディカルレビュー社のYouTube）。#1 は公開されていないので #2 から。サムネは対談の場面（frame：YouTube が動画の途中から作る画像）*/
export const BOOK_TALKS = {
  title: '出版記念対談『0次予防から始まる健康国家戦略』',
  who: '加藤浩晃 × 鴨下一郎（元環境大臣・元厚生労働副大臣）',
  channel: 'メディカルレビュー社',
  book: 'zero-prevention',
  videos: [
    { videoId: 'ZsOwAcMOpWk', frame: 'maxres3', no: '#2', title: '自然と歩きたくなる街づくり ～0次予防の環境へのアプローチ～' },
    { videoId: 'efZIJcCaikE', frame: 'maxres2', no: '#3', title: '0次予防における医師の在り方 ～「健康設計医」という新しい役割～' },
    { videoId: 'zVzQLrfMmFw', frame: 'maxres3', no: '#4', title: '0次予防が持つ医療費へのインパクト ～課題先進国からソリューション先進国へ～' },
    { videoId: '2m7H2pbcxIs', frame: 'maxres3', no: '#5・最終回', title: '高齢者の健康に対する0次予防のポテンシャル' },
  ],
};

/** 解説記事をテーマで分ける（本ごとではなく、医療4.0の柱に沿って）。解説・特集の一覧とトップで使う */
export const INSIGHT_GROUPS: { title: string; lead: string; color: string; slugs: string[] }[] = [
  { title: '医療4.0と0次予防', lead: '3つの変化と、2040年に向けた設計医療', color: '#1f9ad9', slugs: ['iryo40-towa', 'three-changes-toward-design', 'what-is-zero-prevention', 'future-of-healthcare-2030-2045', 'iryo-2040-tenbou', 'iryo-to-soroban-summary', 'designing-medicine-2100'] },
  { title: '2040年、医療と産業はこう変わる', lead: '医療機関・製薬・医療機器・卸・産業界', color: '#00a89c', slugs: ['healthcare-industries-2040', 'medical-institutions-2040', 'pharma-to-health-design-company', 'medical-device-mdaas', 'pharmaceutical-wholesaler-redefined', 'industry-health-as-strategy', 'doctors-three-layers-ai-era'] },
  { title: '健康国家戦略と制度', lead: '医療費・KPI・規制と民間の役割', color: '#2fa85a', slugs: ['health-nation-strategy-overview', 'kpi-shift-and-basic-law', 'iryo-2025-mondai', 'private-sector-led-reform'] },
  { title: '医療DXとデジタルヘルス', lead: 'オンライン診療、AI、PHR、新規事業', color: '#f29100', slugs: ['digital-health-iryo-dx', 'online-shinryo-seido', 'program-iryo-kiki-saishin', 'healthcare-shinki-jigyo-susumekata', 'healthcare-business-rule-monetize', 'iryo-innovation-ryoukiki'] },
  { title: '医療者の思考法とキャリア', lead: 'お金、キャリア、価値提供、生き方', color: '#e8505b', slugs: ['ishi-os-update-kigyo', 'doctor-money-mindset', 'doctor-career-design', 'doctor-business-collaboration', 'medical-marketing-basics', 'medical-business-model-pricing', 'reach-over-differentiation', 'healthcare-professional-way-of-thinking'] },
];

/** カテゴリのアイコン（線画。currentColor で色を受ける） */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function CatIcon({ id, size = 30 }: { id: string; size?: number }) {
  const s = { width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': true };
  switch (id) {
    case 'news':
      return (
        <svg {...s} {...P}>
          <path d="M6 6h17v20H8a2 2 0 0 1-2-2z" />
          <path d="M23 11h3v13a2 2 0 0 1-2 2h-1" />
          <path d="M9.5 10.5h10M9.5 14.5h4.5M9.5 18h10M9.5 21.5h10" />
          <rect x="15.5" y="13.5" width="4" height="2.5" />
        </svg>
      );
    case 'dx':
      return (
        <svg {...s} {...P}>
          <rect x="5" y="7" width="22" height="15" rx="1.5" />
          <path d="M12 26h8M16 22v4" />
          <path d="M14.5 11.5h3v2.5H20v3h-2.5v2.5h-3V17H12v-3h2.5z" />
        </svg>
      );
    case 'device':
      return (
        <svg {...s} {...P}>
          <path d="M9 5v7a5 5 0 0 0 10 0V5" />
          <path d="M7.5 5H10M18 5h2.5" />
          <path d="M14 17v3a6 6 0 0 0 12 0v-2" />
          <circle cx="26" cy="15.5" r="2.5" />
        </svg>
      );
    case 'digital':
      return (
        <svg {...s} {...P}>
          <rect x="9" y="4" width="14" height="24" rx="2.5" />
          <path d="M14.5 24.5h3" />
          <path d="M11.5 15h2.5l1.5-3.5 2 6 1.5-2.5h1.5" />
        </svg>
      );
    case 'drug':
      return (
        <svg {...s} {...P}>
          <rect x="4.5" y="11" width="18" height="9" rx="4.5" transform="rotate(-40 13.5 15.5)" />
          <path d="m10.6 12.1 5.8 6.9" />
          <circle cx="23.5" cy="22.5" r="4.5" />
          <path d="M20.5 25.5l6-6" />
        </svg>
      );
    case 'service':
      return (
        <svg {...s} {...P}>
          <path d="M16 13.5c-1.6-3.4-6.5-2.6-6.5 1 0 2.8 3.8 5.4 6.5 7.3 2.7-1.9 6.5-4.5 6.5-7.3 0-3.6-4.9-4.4-6.5-1z" />
          <path d="M4 22.5c2.5 0 4.5.6 6.5 2h6c1.2 0 1.2-1.8 0-1.8H13" />
          <path d="M16.5 24.5l7.5-3c1.3-.5 2.1 1.2.9 1.9L17.5 28h-11" />
        </svg>
      );
    case 'policy':
      return (
        <svg {...s} {...P}>
          <path d="M5 11.5 16 5l11 6.5z" />
          <path d="M5 11.5h22M7.5 25V14.5M12.5 25V14.5M19.5 25V14.5M24.5 25V14.5M4.5 25.5h23" />
        </svg>
      );
    case 'insight':
      return (
        <svg {...s} {...P}>
          <path d="M5 7.5c3.5-1 7.5-1 11 1.5 3.5-2.5 7.5-2.5 11-1.5v17c-3.5-1-7.5-1-11 1.5-3.5-2.5-7.5-2.5-11-1.5z" />
          <path d="M16 9v17" />
          <path d="M8.5 12h4M8.5 15.5h4M19.5 12h4M19.5 15.5h4" />
        </svg>
      );
    case 'db':
      return (
        <svg {...s} {...P}>
          <ellipse cx="16" cy="8" rx="9" ry="3.2" />
          <path d="M7 8v16c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2V8" />
          <path d="M7 13.5c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2M7 19c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...s} {...P}>
          <rect x="4.5" y="8" width="23" height="16" rx="1.5" />
          <path d="m5 9 11 8.5L27 9" />
        </svg>
      );
    case 'search':
      return (
        <svg {...s} {...P} strokeWidth={2.2}>
          <circle cx="14" cy="14" r="8" />
          <path d="m20 20 6.5 6.5" />
        </svg>
      );
    default:
      return null;
  }
}

import type { BadgeDef } from '../data/badges';

interface BadgeIconProps {
  icon: BadgeDef['icon'];
  accentHex: string;
  unlocked: boolean;
  size?: number;
}

export function BadgeIcon({ icon, accentHex, unlocked, size = 44 }: BadgeIconProps) {
  const stroke = unlocked ? accentHex : '#94A3B8';
  const fillSoft = unlocked ? `${accentHex}20` : '#F1F5F9';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Medallion base */}
      <circle cx="24" cy="24" r="21" fill={fillSoft} stroke={stroke} strokeWidth="2.2" />
      <circle cx="24" cy="24" r="16.5" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" opacity={unlocked ? 0.55 : 0.35} />

      {icon === 'angle' && (
        <g stroke={stroke} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 31 L34 31" />
          <path d="M14 31 L29 14" />
          <path d="M22.5 31 A8.5 8.5 0 0 0 19.6 24.6" fill="none" strokeWidth="2.2" />
          <circle cx="14" cy="31" r="2.2" fill={stroke} />
        </g>
      )}

      {icon === 'polygon' && (
        <g stroke={stroke} strokeWidth="2.5" strokeLinejoin="round">
          <polygon points="24,11 36,33 12,33" fill={unlocked ? `${accentHex}28` : 'none'} />
          <circle cx="24" cy="11" r="2" fill={stroke} />
          <circle cx="36" cy="33" r="2" fill={stroke} />
          <circle cx="12" cy="33" r="2" fill={stroke} />
        </g>
      )}

      {icon === 'chart' && (
        <g>
          <rect x="13" y="25" width="5.5" height="9" rx="1.5" fill={stroke} opacity="0.7" />
          <rect x="21.2" y="15" width="5.5" height="19" rx="1.5" fill={stroke} />
          <rect x="29.5" y="20" width="5.5" height="14" rx="1.5" fill={stroke} opacity="0.85" />
          <line x1="11" y1="34" x2="37" y2="34" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {icon === 'number' && (
        <g fill={stroke}>
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontSize="14"
            fontWeight="800"
          >
            1M
          </text>
        </g>
      )}

      {icon === 'star' && (
        <polygon
          points="24,11 27.6,18.4 35.8,19.6 29.9,25.4 31.3,33.5 24,29.7 16.7,33.5 18.1,25.4 12.2,19.6 20.4,18.4"
          fill={unlocked ? accentHex : 'none'}
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}

      {icon === 'compass' && (
        <g stroke={stroke} strokeWidth="2.3" strokeLinejoin="round">
          <circle cx="24" cy="24" r="11" fill="none" />
          <polygon points="24,15 27.5,24 24,22 20.5,24" fill={stroke} />
          <polygon points="24,33 27.5,24 24,26 20.5,24" fill="none" />
        </g>
      )}

      {icon === 'crown' && (
        <path
          d="M12 31 L14 17 L20 23 L24 14 L28 23 L34 17 L36 31 Z"
          fill={unlocked ? `${accentHex}38` : 'none'}
          stroke={stroke}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      )}

      {icon === 'trophy' && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 14 H32 V21 C32 25.4 28.4 29 24 29 C19.6 29 16 25.4 16 21 Z" fill={unlocked ? `${accentHex}30` : 'none'} />
          <path d="M16 16 H13 C13 20 14.2 22 16 22" fill="none" />
          <path d="M32 16 H35 C35 20 33.8 22 32 22" fill="none" />
          <line x1="24" y1="29" x2="24" y2="33" />
          <line x1="18" y1="34" x2="30" y2="34" strokeWidth="2.6" />
        </g>
      )}
    </svg>
  );
}

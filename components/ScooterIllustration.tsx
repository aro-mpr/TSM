'use client';

// Stylized electric scooter SVG illustration
// Matches the floating 3D-style object aesthetic from the Intuit Prosperity Quest reference

interface Props {
  size?: number;
  color?: string;
  accentColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function ScooterIllustration({
  size = 180,
  color = '#E22332',
  accentColor = '#111111',
  className = '',
  style,
}: Props) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 240 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Rear wheel */}
      <circle cx="52" cy="132" r="30" fill={accentColor} />
      <circle cx="52" cy="132" r="22" fill="#f0f0f0" />
      <circle cx="52" cy="132" r="8" fill={accentColor} />
      {/* Spokes */}
      <line x1="52" y1="110" x2="52" y2="154" stroke={accentColor} strokeWidth="2.5" />
      <line x1="30" y1="132" x2="74" y2="132" stroke={accentColor} strokeWidth="2.5" />
      <line x1="36" y1="116" x2="68" y2="148" stroke={accentColor} strokeWidth="1.5" opacity="0.5" />
      <line x1="68" y1="116" x2="36" y2="148" stroke={accentColor} strokeWidth="1.5" opacity="0.5" />

      {/* Front wheel */}
      <circle cx="192" cy="132" r="30" fill={accentColor} />
      <circle cx="192" cy="132" r="22" fill="#f0f0f0" />
      <circle cx="192" cy="132" r="8" fill={accentColor} />
      {/* Spokes */}
      <line x1="192" y1="110" x2="192" y2="154" stroke={accentColor} strokeWidth="2.5" />
      <line x1="170" y1="132" x2="214" y2="132" stroke={accentColor} strokeWidth="2.5" />
      <line x1="176" y1="116" x2="208" y2="148" stroke={accentColor} strokeWidth="1.5" opacity="0.5" />
      <line x1="208" y1="116" x2="176" y2="148" stroke={accentColor} strokeWidth="1.5" opacity="0.5" />

      {/* Deck / footboard */}
      <rect x="48" y="122" width="148" height="14" rx="7" fill={color} />

      {/* Stem / neck */}
      <rect x="180" y="50" width="14" height="80" rx="7" fill={accentColor} transform="rotate(-8 180 50)" />

      {/* Handlebar */}
      <rect x="158" y="44" width="60" height="10" rx="5" fill={accentColor} />
      {/* Handlebar grips */}
      <rect x="156" y="40" width="8" height="18" rx="4" fill={color} />
      <rect x="214" y="40" width="8" height="18" rx="4" fill={color} />

      {/* Body / deck body */}
      <path
        d="M52 122 C52 100 70 76 100 72 L150 68 C168 66 178 80 180 100 L180 122 Z"
        fill={color}
        opacity="0.92"
      />

      {/* Body highlight */}
      <path
        d="M70 95 C75 84 90 78 108 76 L148 72 C158 71 165 80 166 90"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Battery indicator light */}
      <circle cx="130" cy="95" r="5" fill="#00E5B4" />
      <circle cx="130" cy="95" r="3" fill="#00FFD1" />

      {/* Headlight */}
      <ellipse cx="196" cy="94" rx="8" ry="5" fill="#FFF176" opacity="0.9" />
      <ellipse cx="196" cy="94" rx="5" ry="3" fill="#FFFFFF" />

      {/* Small shadow underneath */}
      <ellipse cx="120" cy="163" rx="72" ry="5" fill="rgba(0,0,0,0.08)" />
    </svg>
  );
}

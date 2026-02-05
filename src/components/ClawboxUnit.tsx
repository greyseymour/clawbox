"use client";

interface ClawboxUnitProps {
  tier: "cub" | "prowl" | "apex";
  size?: number;
}

const tierColors = {
  cub: { primary: "#c8ff00", secondary: "#88cc00", accent: "#e0ff66", shell: "#1a1a24", stripe: "#c8ff00" },
  prowl: { primary: "#ff6b2b", secondary: "#ff8f5e", accent: "#ffb899", shell: "#1a1418", stripe: "#ff6b2b" },
  apex: { primary: "#a855f7", secondary: "#c084fc", accent: "#e0b3ff", shell: "#15121a", stripe: "#a855f7" },
};

export default function ClawboxUnit({ tier, size = 280 }: ClawboxUnitProps) {
  const c = tierColors[tier];
  const w = size;
  const h = size * 0.85;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 280 238"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-2xl"
    >
      {/* Glow underneath */}
      <ellipse cx="140" cy="220" rx="100" ry="14" fill={c.primary} opacity="0.12" />
      <ellipse cx="140" cy="220" rx="60" ry="8" fill={c.primary} opacity="0.2" />

      {/* Shadow */}
      <ellipse cx="140" cy="218" rx="110" ry="10" fill="#000" opacity="0.4" />

      {/* Main body - Mac mini form factor */}
      <rect x="40" y="100" width="200" height="110" rx="16" fill={c.shell} />
      <rect x="40" y="100" width="200" height="110" rx="16" fill="url(#bodyGrad)" />

      {/* Top surface */}
      <rect x="40" y="80" width="200" height="30" rx="12" fill={c.shell} />
      <rect x="40" y="80" width="200" height="30" rx="12" fill="url(#topGrad)" />

      {/* Edge highlight */}
      <rect x="40" y="96" width="200" height="2" fill={c.primary} opacity="0.15" />

      {/* CLAW marks / decorative scratches */}
      <g opacity="0.7">
        <line x1="75" y1="120" x2="90" y2="180" stroke={c.primary} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="85" y1="118" x2="100" y2="178" stroke={c.primary} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="95" y1="122" x2="110" y2="182" stroke={c.primary} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Front accent stripe */}
      <rect x="60" y="195" width="160" height="3" rx="1.5" fill={c.primary} opacity="0.6" />

      {/* Logo area - circle emblem */}
      <circle cx="180" cy="150" r="22" fill="none" stroke={c.primary} strokeWidth="1.5" opacity="0.4" />
      <circle cx="180" cy="150" r="16" fill="none" stroke={c.primary} strokeWidth="1" opacity="0.3" />

      {/* Paw icon in center */}
      <g transform="translate(172, 142)">
        {/* Main pad */}
        <ellipse cx="8" cy="10" rx="6" ry="5" fill={c.primary} opacity="0.8" />
        {/* Toe pads */}
        <circle cx="2" cy="3" r="2.5" fill={c.primary} opacity="0.8" />
        <circle cx="8" cy="1" r="2.5" fill={c.primary} opacity="0.8" />
        <circle cx="14" cy="3" r="2.5" fill={c.primary} opacity="0.8" />
      </g>

      {/* Status LED */}
      <circle cx="140" cy="205" r="2.5" fill={c.primary} opacity="0.9" />
      <circle cx="140" cy="205" r="5" fill={c.primary} opacity="0.2" />

      {/* Top surface texture lines */}
      <line x1="70" y1="90" x2="210" y2="90" stroke={c.primary} strokeWidth="0.5" opacity="0.1" />
      <line x1="65" y1="95" x2="215" y2="95" stroke={c.primary} strokeWidth="0.5" opacity="0.08" />

      {/* Rear ports hint */}
      <g opacity="0.3">
        <rect x="60" y="208" width="8" height="4" rx="1" fill="#444" />
        <rect x="74" y="208" width="8" height="4" rx="1" fill="#444" />
        <rect x="88" y="208" width="12" height="4" rx="1" fill="#444" />
        <rect x="106" y="208" width="8" height="4" rx="1" fill="#444" />
      </g>

      {/* Gradients */}
      <defs>
        <linearGradient id={`bodyGrad-${tier}`} x1="140" y1="100" x2="140" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.primary} stopOpacity="0.06" />
          <stop offset="1" stopColor={c.primary} stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`topGrad-${tier}`} x1="140" y1="80" x2="140" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.primary} stopOpacity="0.1" />
          <stop offset="0.5" stopColor={c.primary} stopOpacity="0.04" />
          <stop offset="1" stopColor={c.primary} stopOpacity="0.01" />
        </linearGradient>
        <linearGradient id="bodyGrad" x1="140" y1="100" x2="140" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.primary} stopOpacity="0.06" />
          <stop offset="1" stopColor={c.primary} stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="topGrad" x1="140" y1="80" x2="140" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.primary} stopOpacity="0.1" />
          <stop offset="0.5" stopColor={c.primary} stopOpacity="0.04" />
          <stop offset="1" stopColor={c.primary} stopOpacity="0.01" />
        </linearGradient>
      </defs>
    </svg>
  );
}

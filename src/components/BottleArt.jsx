import { useId } from "react";

// A photorealistic perfume-bottle render built from layered SVG gradients —
// glass refraction, a true liquid fill, a brushed-metal cap, and specular
// highlights — standing in for real product photography without relying on
// licensed stock images.
export default function BottleArt({ accent = "#cba968", className = "" }) {
  // Multiple bottles can share the same accent color on one page (e.g. two
  // products both using gold), so we key gradient/clip ids on a per-instance
  // id rather than the color itself to avoid SVG id collisions in the DOM.
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* soft contact shadow under the bottle */}
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>

        {/* liquid fill — rich, saturated, slightly translucent */}
        <linearGradient id={`liquid-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="45%" stopColor={accent} stopOpacity="0.75" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.92" />
        </linearGradient>

        {/* glass body — cool, clear, with a warm interior cast from the liquid */}
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="14%" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="38%" stopColor={accent} stopOpacity="0.10" />
          <stop offset="62%" stopColor={accent} stopOpacity="0.16" />
          <stop offset="86%" stopColor="#000" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>

        {/* glossy vertical highlight streak on the glass */}
        <linearGradient id={`streak-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* cap — brushed metal in the fragrance's accent tone */}
        <linearGradient id={`cap-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="12%" stopColor="#efefef" />
          <stop offset="24%" stopColor="#8a8a8a" />
          <stop offset="40%" stopColor={accent} />
          <stop offset="58%" stopColor="#efe6cf" />
          <stop offset="76%" stopColor={accent} />
          <stop offset="100%" stopColor="#3a3a3a" />
        </linearGradient>

        <linearGradient id={`capTop-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdfaf0" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>

        <linearGradient id={`label-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f4ea" />
          <stop offset="100%" stopColor="#e9e1cc" />
        </linearGradient>

        <filter id={`blur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* contact shadow */}
      <ellipse cx="100" cy="300" rx="52" ry="10" fill={`url(#shadow-${uid})`} filter={`url(#blur-${uid})`} />

      {/* cap top */}
      <rect x="80" y="14" width="40" height="10" rx="3" fill={`url(#capTop-${uid})`} stroke="#000" strokeOpacity="0.15" strokeWidth="0.5" />
      {/* cap body */}
      <rect x="76" y="22" width="48" height="34" rx="4" fill={`url(#cap-${uid})`} stroke="#000" strokeOpacity="0.2" strokeWidth="0.5" />
      <rect x="76" y="34" width="48" height="1.4" fill="#000" opacity="0.18" />
      <rect x="76" y="44" width="48" height="1.4" fill="#000" opacity="0.12" />

      {/* neck */}
      <rect x="88" y="56" width="24" height="14" fill={`url(#glass-${uid})`} stroke={accent} strokeOpacity="0.4" strokeWidth="0.6" />

      {/* bottle body */}
      <path
        d="M64 70 H136 L150 96 V270 Q150 286 134 286 H66 Q50 286 50 270 V96 L64 70 Z"
        fill={`url(#glass-${uid})`}
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      {/* liquid fill, clipped to bottle silhouette */}
      <clipPath id={`clip-${uid}`}>
        <path d="M64 70 H136 L150 96 V270 Q150 286 134 286 H66 Q50 286 50 270 V96 L64 70 Z" />
      </clipPath>
      <g clipPath={`url(#clip-${uid})`}>
        <rect x="50" y="150" width="100" height="140" fill={`url(#liquid-${uid})`} />
        <path d="M50 150 Q100 142 150 150 V156 Q100 148 50 156 Z" fill={accent} opacity="0.5" />
      </g>

      {/* glossy highlight streak */}
      <rect x="66" y="80" width="14" height="196" fill={`url(#streak-${uid})`} opacity="0.8" />
      <rect x="118" y="90" width="6" height="170" fill="#fff" opacity="0.10" />

      {/* label */}
      <rect x="66" y="178" width="68" height="46" rx="1.5" fill={`url(#label-${uid})`} stroke="#000" strokeOpacity="0.08" strokeWidth="0.6" />
      <line x1="76" y1="192" x2="124" y2="192" stroke="#8a7a52" strokeWidth="0.8" opacity="0.8" />
      <line x1="76" y1="200" x2="112" y2="200" stroke="#8a7a52" strokeWidth="0.6" opacity="0.55" />
      <line x1="76" y1="207" x2="118" y2="207" stroke="#8a7a52" strokeWidth="0.5" opacity="0.4" />
      <rect x="94" y="212" width="12" height="6" rx="1" fill="none" stroke="#8a7a52" strokeWidth="0.5" opacity="0.5" />

      {/* rim highlight */}
      <path d="M64 70 H136 L150 96" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

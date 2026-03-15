type BrandIconProps = {
  className?: string;
};

export function BrandIcon({ className = "" }: BrandIconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="buildingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E0C58F" />
          <stop offset="100%" stopColor="#C6A15B" />
        </linearGradient>
        <filter id="logoShadow">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2" />
        </filter>
      </defs>
      
      {/* Background with gradient */}
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F1A2B" />
          <stop offset="100%" stopColor="#1a2844" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="12" fill="url(#bgGrad)" stroke="#C6A15B" strokeWidth="1.5" />
      
      {/* Main building structure - modern skyline */}
      <g filter="url(#logoShadow)">
        {/* Left building - residential */}
        <rect x="10" y="20" width="7" height="16" rx="0.5" fill="url(#buildingGrad)" />
        {/* Center building - tall commercial */}
        <rect x="19" y="12" width="7" height="24" rx="0.5" fill="url(#buildingGrad)" />
        {/* Right building - mid-rise */}
        <rect x="28" y="16" width="7" height="20" rx="0.5" fill="url(#buildingGrad)" opacity="0.9" />
      </g>
      
      {/* Window details - grid pattern */}
      <g fill="#0F1A2B" opacity="0.4">
        {/* Left building windows */}
        <rect x="12" y="23" width="1.5" height="1.5" />
        <rect x="12" y="27" width="1.5" height="1.5" />
        <rect x="12" y="31" width="1.5" height="1.5" />
        <rect x="16" y="23" width="1.5" height="1.5" />
        <rect x="16" y="27" width="1.5" height="1.5" />
        <rect x="16" y="31" width="1.5" height="1.5" />
        
        {/* Center building windows */}
        <rect x="21" y="15" width="1.5" height="1.5" />
        <rect x="21" y="19" width="1.5" height="1.5" />
        <rect x="21" y="23" width="1.5" height="1.5" />
        <rect x="21" y="27" width="1.5" height="1.5" />
        <rect x="21" y="31" width="1.5" height="1.5" />
        <rect x="25" y="15" width="1.5" height="1.5" />
        <rect x="25" y="19" width="1.5" height="1.5" />
        <rect x="25" y="23" width="1.5" height="1.5" />
        <rect x="25" y="27" width="1.5" height="1.5" />
        <rect x="25" y="31" width="1.5" height="1.5" />
        
        {/* Right building windows */}
        <rect x="30" y="19" width="1.5" height="1.5" />
        <rect x="30" y="23" width="1.5" height="1.5" />
        <rect x="30" y="27" width="1.5" height="1.5" />
        <rect x="34" y="19" width="1.5" height="1.5" />
        <rect x="34" y="23" width="1.5" height="1.5" />
        <rect x="34" y="27" width="1.5" height="1.5" />
      </g>
      
      {/* Subtle roof accent lines */}
      <line x1="10" y1="20" x2="17" y2="20" stroke="#E0C58F" strokeWidth="0.5" opacity="0.6" />
      <line x1="19" y1="12" x2="26" y2="12" stroke="#E0C58F" strokeWidth="0.5" opacity="0.6" />
      <line x1="28" y1="16" x2="35" y2="16" stroke="#E0C58F" strokeWidth="0.5" opacity="0.6" />
      
      {/* Ground line */}
      <line x1="8" y1="36.5" x2="40" y2="36.5" stroke="#C6A15B" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

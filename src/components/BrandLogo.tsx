interface BrandLogoProps {
  className?: string;
}

/**
 * Minimalist Bi-LED headlight projector & optical beam emblem.
 */
export function BrandLogo({ className = "h-9 w-9" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="logo-bg"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#171d2c" />
          <stop offset="100%" stopColor="#0b0e16" />
        </linearGradient>
        <linearGradient
          id="logo-beam"
          x1="15"
          y1="20"
          x2="35"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f5a623" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Badge container */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="url(#logo-bg)"
        stroke="#f5a623"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Headlight housing silhouette (left half-dome) */}
      <path
        d="M17.5 11.5C12.25 11.5 8 15.3 8 20C8 24.7 12.25 28.5 17.5 28.5H19.5V11.5H17.5Z"
        stroke="#f5a623"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Inner Bi-LED projector lens */}
      <circle cx="15" cy="20" r="3.4" fill="#f5a623" />
      <circle cx="15" cy="20" r="1.4" fill="#0b0e16" />

      {/* Three crisp optical beam rays (low-beam cutoff aesthetic) */}
      <path
        d="M23 14.5L32.5 12"
        stroke="url(#logo-beam)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23 20H33.5"
        stroke="url(#logo-beam)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23 25.5L32.5 28"
        stroke="url(#logo-beam)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

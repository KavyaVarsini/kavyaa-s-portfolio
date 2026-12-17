interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Botanical Emerald Leaf + KV Seal brand mark.
 * Combines a split emerald/sage botanical leaf motif with crisp KV letterforms.
 */
export default function BrandLogo({ size = 38, className = "" }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer Seal Ring */}
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      <circle
        cx="24"
        cy="24"
        r="19.5"
        fill="var(--accent-emerald-soft)"
      />

      {/* Botanical Split Leaf Silhouette (Top-Right Accent) */}
      <path
        d="M35.5 9.5C28.8 9.6 24.4 13.1 24.2 18.8C29.8 18.7 35.1 15.2 35.5 9.5Z"
        fill="var(--accent-emerald)"
      />
      <path
        d="M35.5 9.5C32.2 13.8 28.4 16.7 24.2 18.8"
        stroke="var(--bg-elevated)"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M24.2 18.8C21.8 17.8 20.1 15.8 19.7 13.2C22.4 13.3 24.4 15.4 24.2 18.8Z"
        fill="var(--accent-sage)"
        fillOpacity="0.85"
      />

      {/* Crisp KV Monogram Seal */}
      {/* Letter K */}
      <path
        d="M12.5 19.5V33.5M12.5 26.8L19.4 20.5M15.4 24.2L20.1 33.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Letter V */}
      <path
        d="M23.5 21.8L27.9 33.5L32.3 21.8"
        stroke="var(--accent-emerald)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

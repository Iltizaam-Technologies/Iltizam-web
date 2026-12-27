/** The Google Play mark, in its own four colours. */
export function GooglePlayLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#00c3ff" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
      <path fill="#00e676" d="M325.3 234.3L47 0c14-6 34-7 57.6 13l280.8 161.2-60.1 60.1z" />
      <path fill="#ff3a44" d="M325.3 277.7L47 511.9c14 6 34 7 57.6-12.9l280.8-161.2-60.1-60.1z" />
      <path
        fill="#ffd500"
        d="M472.2 225.6l-86.8-51.4-81.8 81.7 81.8 81.9 88-51.4c18-14.3 18-46.5-1.2-60.8z"
      />
    </svg>
  )
}

/** The App Store icon: a white A made of three bars, on blue. */
export function AppStoreLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#1a86f7" />
      <g fill="none" stroke="#ffffff" strokeWidth="3.9" strokeLinecap="round">
        <path d="M26.3 11.5L15.3 30.5M12.9 34.7L12.1 36" />
        <path d="M21.7 11.5L35.9 36" />
        <path d="M9.5 30.5H26M33.5 30.5H38.5" />
      </g>
    </svg>
  )
}

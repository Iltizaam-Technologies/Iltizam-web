/** The logo's outline as a large background shape, with its triangle filled in. */
export function LogoShape({
  className = "",
  color,
  triangle,
}: {
  className?: string
  color: string
  triangle: string
}) {
  return (
    <svg viewBox="0 0 775 775" className={className} aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M0 0H655A120 120 0 0 1 775 120V775H545Q470 775 414 719L52 356Q0 302 0 232Z"
        fill={color}
      />
      <path d="M235 0L775 540H235Z" fill={triangle} />
    </svg>
  )
}

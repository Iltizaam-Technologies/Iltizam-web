import { createElement } from "react"
import type Add01Icon from "@hugeicons/core-free-icons/Add01Icon"

export type HugeiconProps = { size?: number; strokeWidth?: number; filled?: boolean; className?: string }

/** Draws one Hugeicons icon. The public pages and the admin area each list their own icons. */
export function Hugeicon({
  drawing,
  size = 24,
  strokeWidth = 1.8,
  filled = false,
  className,
}: HugeiconProps & { drawing: typeof Add01Icon }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      className={className}
      aria-hidden="true"
    >
      {drawing.map(([tag, { key, fill, ...attrs }], index) =>
        createElement(tag, {
          ...attrs,
          key: key ?? index,
          ...(attrs.stroke ? { strokeWidth } : null),
          ...(fill && !filled ? { fill } : null),
        })
      )}
    </svg>
  )
}

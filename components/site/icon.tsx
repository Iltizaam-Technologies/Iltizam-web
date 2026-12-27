import { createElement } from "react"
import Add01Icon from "@hugeicons/core-free-icons/Add01Icon"
import Call02Icon from "@hugeicons/core-free-icons/Call02Icon"
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon"
import FireIcon from "@hugeicons/core-free-icons/FireIcon"
import InLoveIcon from "@hugeicons/core-free-icons/InLoveIcon"
import Location01Icon from "@hugeicons/core-free-icons/Location01Icon"
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon"
import Menu01Icon from "@hugeicons/core-free-icons/Menu01Icon"
import Moon02Icon from "@hugeicons/core-free-icons/Moon02Icon"
import NeutralIcon from "@hugeicons/core-free-icons/NeutralIcon"
import Notification03Icon from "@hugeicons/core-free-icons/Notification03Icon"
import PlayIcon from "@hugeicons/core-free-icons/PlayIcon"
import SleepingIcon from "@hugeicons/core-free-icons/SleepingIcon"
import SmileIcon from "@hugeicons/core-free-icons/SmileIcon"
import Sun03Icon from "@hugeicons/core-free-icons/Sun03Icon"
import Tick02Icon from "@hugeicons/core-free-icons/Tick02Icon"
import WorryIcon from "@hugeicons/core-free-icons/WorryIcon"

const ICONS = {
  bell: Notification03Icon,
  check: Tick02Icon,
  close: Cancel01Icon,
  fire: FireIcon,
  location: Location01Icon,
  mail: Mail01Icon,
  menu: Menu01Icon,
  moon: Moon02Icon,
  "mood-excited": InLoveIcon,
  "mood-happy": SmileIcon,
  "mood-neutral": NeutralIcon,
  "mood-stressed": WorryIcon,
  "mood-tired": SleepingIcon,
  phone: Call02Icon,
  play: PlayIcon,
  plus: Add01Icon,
  sun: Sun03Icon,
}

export type IconName = keyof typeof ICONS

type Props = { name: IconName; size?: number; strokeWidth?: number; filled?: boolean; className?: string }

/** Every icon on the public pages is a Hugeicons drawing, the same set as the app. Decorative: label what holds it. */
export function Icon({ name, size = 24, strokeWidth = 1.8, filled = false, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      className={className}
      aria-hidden="true"
    >
      {ICONS[name].map(([tag, { key, fill, ...attrs }], index) =>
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

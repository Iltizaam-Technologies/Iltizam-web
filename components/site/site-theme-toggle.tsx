"use client"

import { useRef } from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { prefersStill } from "./effects"

/** Changes the theme with a circle that opens from the button. Browsers without view transitions just switch. */
export function SiteThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const button = useRef<HTMLButtonElement>(null)

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    const root = document.documentElement
    if (!button.current || !document.startViewTransition || prefersStill()) return setTheme(next)

    const box = button.current.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    root.dataset.themeWipe = ""
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next))
      // next-themes does this too, but in an effect that can land after the new picture is taken.
      root.classList.remove("light", "dark")
      root.classList.add(next)
      root.style.colorScheme = next
    })
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.5, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      // A second press skips the first transition. The theme has still changed.
      .catch(() => {})
    transition.finished.finally(() => delete root.dataset.themeWipe)
  }

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg hover:bg-muted"
    >
      <Sun
        size={20}
        aria-hidden="true"
        className="transition-transform duration-500 dark:-rotate-180 dark:scale-0"
      />
      <Moon
        size={20}
        aria-hidden="true"
        className="absolute rotate-180 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100"
      />
    </button>
  )
}

/** Small one-off effects, drawn on top of the page and removed when they end. */

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function piece(x: number, y: number, css: string) {
  const el = document.createElement("span")
  el.setAttribute("aria-hidden", "true")
  el.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:70;pointer-events:none;${css}`
  document.body.append(el)
  return el
}

/** The little lines around ZAAM's hands, thrown out from a point. */
export function sparks(x: number, y: number, count = 7) {
  if (prefersStill()) return
  for (let i = 0; i < count; i++) {
    const angle = (360 / count) * i - 90
    const el = piece(x, y, "width:4px;height:13px;margin:-6px -2px;border-radius:4px;background:#eaa12b")
    el.animate(
      [
        { transform: `rotate(${angle}deg) translateY(-10px) scaleY(0.3)`, opacity: 1 },
        { transform: `rotate(${angle}deg) translateY(-34px) scaleY(1)`, opacity: 1, offset: 0.55 },
        { transform: `rotate(${angle}deg) translateY(-46px) scaleY(0)`, opacity: 0 },
      ],
      { duration: 480, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }
    ).onfinish = () => el.remove()
  }
}

const COLOURS = ["#f3c64b", "#bb6e27", "#eaa12b", "#fff3d6"]

/** Confetti with the logo's cut corner, for a promise kept. */
export function celebrate(from: Element | null) {
  if (!from || prefersStill()) return
  const box = from.getBoundingClientRect()
  for (let i = 0; i < 34; i++) {
    const size = 8 + Math.random() * 9
    const el = piece(
      box.left + box.width * (0.2 + Math.random() * 0.6),
      box.top + box.height / 2,
      `width:${size}px;height:${size}px;background:${COLOURS[i % COLOURS.length]};clip-path:polygon(0 0,100% 0,100% 100%,40% 100%,0 60%)`
    )
    const drift = (Math.random() - 0.5) * 420
    const height = 140 + Math.random() * 220
    const turn = (Math.random() - 0.5) * 900
    el.animate(
      [
        { transform: "none", opacity: 1, easing: "cubic-bezier(0.1, 0.7, 0.4, 1)" },
        {
          transform: `translate(${drift * 0.7}px, ${-height}px) rotate(${turn * 0.5}deg)`,
          opacity: 1,
          offset: 0.4,
          easing: "cubic-bezier(0.5, 0, 0.9, 0.6)",
        },
        { transform: `translate(${drift}px, ${160 + Math.random() * 120}px) rotate(${turn}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 600 }
    ).onfinish = () => el.remove()
  }
}

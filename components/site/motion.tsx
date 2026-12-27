"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { celebrate, prefersStill, sparks } from "./effects"

/** What comes in as you scroll. Something inside another match moves with it, not on its own. */
const REVEAL =
  "h2, .lead, ol > li, ul > li, details, tbody tr, fieldset, .group, .rounded-3xl, .app[role=img]"

/** Pages people come to read or to sign in on: nothing there waits for a scroll. */
const STILL_PAGES = ["/privacy-policy", "/privacy-terms", "/delete-account", "/account"]

const SPRING = "cubic-bezier(0.2, 1.2, 0.35, 1)"
const PRESSABLE = ".btn, .chip, .app button, summary, fieldset label"

function entrance(el: Element): Keyframe {
  if (el.matches("h2")) return { opacity: 0, translate: "0 2.75rem", rotate: "2deg" }
  if (el.matches("tr, ul > li")) return { opacity: 0, translate: "-1.25rem 0" }
  if (el.matches(".app")) return { opacity: 0, translate: "0 3rem", rotate: "-4deg", scale: "0.94" }
  if (el.matches(".rounded-3xl, .group")) return { opacity: 0, translate: "0 3.5rem", scale: "0.96" }
  return { opacity: 0, translate: "0 2rem" }
}

/** Bars fill, the timer ring draws and habit ticks pop once their picture is on screen. */
function playPieces(el: Element) {
  const timing = { duration: 1100, delay: 250, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" as const }
  el.querySelectorAll("[role=img] .app-track > span").forEach((bar) =>
    bar.animate([{ transform: "scaleX(0)" }, {}], timing)
  )
  el.querySelectorAll("[role=img] circle[stroke-dasharray]").forEach((ring) =>
    ring.animate([{ strokeDashoffset: ring.getAttribute("stroke-dasharray") }, {}], timing)
  )
  el.querySelectorAll("[role=img] .grid span").forEach((day, index) =>
    day.animate([{ scale: "0" }, { scale: "1" }], {
      duration: 420,
      delay: 250 + index * 80,
      easing: "cubic-bezier(0.2, 1.7, 0.4, 1)",
      fill: "backwards",
    })
  )
}

function revealOnScroll(): () => void {
  const waiting = new Map<Element, Animation>()
  const show = (el: Element) => {
    observer.unobserve(el)
    waiting.get(el)?.play()
    waiting.delete(el)
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (boundingClientRect.bottom < 0) {
          // Already scrolled past, for example by a link further down the page.
          waiting.get(target)?.finish()
          waiting.delete(target)
          observer.unobserve(target)
        } else if (isIntersecting) {
          show(target)
          playPieces(target)
        }
      }
    },
    { rootMargin: "0px 0px -7% 0px" }
  )

  for (const el of document.querySelectorAll(`#main :is(${REVEAL})`)) {
    if (el.parentElement?.closest(`#main :is(${REVEAL})`) || el.closest("nav")) continue
    // Only what is still below the screen, so nothing people can already see disappears.
    if (el.getBoundingClientRect().top < window.innerHeight) continue
    const place = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
    // The waiting state lives in a paused animation, so without JavaScript the page is simply visible.
    const animation = el.animate([entrance(el), { opacity: 1, translate: "0 0", rotate: "0deg", scale: "1" }], {
      duration: 750,
      delay: el.matches("li, tr, details, .group, .rounded-3xl") ? Math.min(place, 6) * 80 : 0,
      easing: SPRING,
      fill: "backwards",
    })
    animation.pause()
    waiting.set(el, animation)
    observer.observe(el)
  }

  const showAll = () => waiting.forEach((animation) => animation.finish())
  window.addEventListener("beforeprint", showAll)
  return () => {
    observer.disconnect()
    window.removeEventListener("beforeprint", showAll)
    waiting.forEach((animation) => animation.cancel())
  }
}

function hop(zaam: Element, big: boolean) {
  if (zaam.getAnimations().some(({ id }) => id === "hop")) return
  const frames = big
    ? { scale: ["1 1", "1.06 0.9", "0.96 1.08", "1 1"], rotate: ["0deg", "0deg", "-3deg", "0deg"] }
    : { rotate: ["0deg", "-2.5deg", "2deg", "0deg"] }
  zaam.animate(frames, { id: "hop", duration: big ? 520 : 600, easing: "ease-in-out" })
}

/** All movement that follows scrolling, pointing and clicking on the public pages. */
export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersStill() || STILL_PAGES.includes(pathname)) return
    return revealOnScroll()
  }, [pathname])

  useEffect(() => {
    if (pathname !== "/checkout/success") return
    const timer = setTimeout(() => celebrate(document.querySelector("#main [data-zaam]")), 600)
    return () => clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || prefersStill()) return
      const zaam = event.target.closest("[data-zaam]")
      if (zaam) hop(zaam, true)
      // Choosing a radio button fires a second click on the input itself.
      const pressed = event.target.matches("input") ? null : event.target.closest(`.site :is(${PRESSABLE})`)
      if (!zaam && !pressed) return
      if (event.detail > 0) return sparks(event.clientX, event.clientY)
      // Pressed with the keyboard: there is no pointer, so start from the control.
      const box = (pressed ?? zaam)!.getBoundingClientRect()
      sparks(box.left + box.width / 2, box.top + box.height / 2)
    }
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element) || prefersStill()) return
      if (event.target.matches("[data-zaam]")) hop(event.target, false)
    }
    document.addEventListener("click", onClick)
    document.addEventListener("pointerover", onPointerOver)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("pointerover", onPointerOver)
    }
  }, [])

  return null
}

"use client"

import { useEffect, useState } from "react"

const TOTAL = 25 * 60
const START = 18 * 60
const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** The Lock In timer, counting down. It stands still for people who ask for less motion. */
export function LockInClock() {
  const [left, setLeft] = useState(START)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setLeft((now) => (now > 0 ? now - 1 : TOTAL)), 1000)
    return () => window.clearInterval(id)
  }, [])

  const minutes = String(Math.floor(left / 60)).padStart(2, "0")
  const seconds = String(left % 60).padStart(2, "0")

  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 120 120" className="size-28 shrink-0 -rotate-90">
        <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="#2f2f35" strokeWidth="9" />
        <circle
          cx="60"
          cy="60"
          r={RADIUS}
          fill="none"
          stroke="#bb6e27"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - left / TOTAL)}
        />
      </svg>
      <div>
        <p className="text-3xl font-extrabold tabular-nums tracking-tight">
          {minutes}:{seconds}
        </p>
        <p className="mt-1 text-[#c9ced8]">Stay with it.</p>
      </div>
    </div>
  )
}

"use client"

import { useRef, useState } from "react"
import { Check } from "lucide-react"
import { celebrate } from "./effects"
import { LogoShape } from "./logo-shape"
import { Zaam } from "./zaam"

/** The app's own promise categories. */
const PROMISES = [
  { category: "Study", title: "Read 20 pages before bed" },
  { category: "Career", title: "Send the application I keep putting off" },
  { category: "Health", title: "Walk for 30 minutes" },
  { category: "Ibadah", title: "Pray Fajr on time" },
  { category: "Personal", title: "Call my mum" },
]

const zaamClass = "absolute inset-x-0 bottom-0 mx-auto h-full w-auto max-w-none object-contain object-bottom"
const zaamSizes = "(min-width: 64rem) 400px, 300px"

/** A taste of the app: choose a promise, keep it, and ZAAM reacts. Nothing is saved or sent. */
export function PromiseDemo() {
  const [chosen, setChosen] = useState(0)
  const [kept, setKept] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const promise = PROMISES[chosen]

  function choose(index: number) {
    setChosen(index)
    setKept(false)
  }

  function keep() {
    setKept(true)
    celebrate(card.current)
  }

  return (
    <div className="relative mx-auto w-full max-w-[29rem]">
      <LogoShape
        color="var(--panel)"
        triangle="var(--bronze)"
        className="drift absolute left-[5%] top-10 h-[23rem] w-[90%] sm:h-[28rem]"
      />
      <div className="relative h-64 overflow-hidden sm:h-80 lg:h-[21rem]">
        <div className="zaam-rise absolute inset-0">
          <Zaam
            pose="confident"
            priority
            sizes={zaamSizes}
            alt={kept ? "" : "ZAAM, the coach in the app, in a marigold hoodie with folded arms"}
            className={`${zaamClass} ${kept ? "invisible" : ""}`}
          />
          <Zaam
            pose="excited"
            priority
            sizes={zaamSizes}
            alt={kept ? "ZAAM punching the air with stars for eyes" : ""}
            className={`${zaamClass} ${kept ? "zaam-pop" : "invisible"}`}
          />
        </div>
      </div>

      <div ref={card} className="app relative p-5 shadow-2xl shadow-black/30 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="app-label">Today&apos;s promise</p>
          <p className="app-label tabular-nums">{kept ? 1 : 0}/1 kept</p>
        </div>
        <p className="mt-2 min-h-[4rem] text-[1.625rem] font-extrabold leading-tight tracking-tight">
          <span key={promise.title} className="swap block">
            {promise.title}
          </span>
        </p>
        <div className="app-track mt-3" aria-hidden="true">
          <span style={{ transform: `scaleX(${kept ? 1 : 0})` }} />
        </div>

        <div role="group" aria-label="Choose a promise to try" className="mt-5 flex flex-wrap gap-2">
          {PROMISES.map(({ category }, index) => (
            <button
              key={category}
              type="button"
              className="chip"
              aria-pressed={index === chosen}
              onClick={() => choose(index)}
            >
              {category}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => (kept ? choose((chosen + 1) % PROMISES.length) : keep())}
          className="mt-5 flex min-h-[3.25rem] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#eaa12b] px-4 font-extrabold text-black hover:bg-[#ffb84a]"
        >
          {kept ? (
            "Make another promise"
          ) : (
            <>
              <Check size={20} strokeWidth={3} aria-hidden="true" />I kept it
            </>
          )}
        </button>
        <p role="status" className="mt-3 min-h-6 text-center text-[#c9ced8]">
          {kept ? (
            <strong className="stamp inline-block text-[#ffc863]">Promise kept. You kept your word!</strong>
          ) : (
            "Try it. Nothing here is saved."
          )}
        </p>
      </div>
    </div>
  )
}

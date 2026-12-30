import type { ReactNode } from "react"
import { Icon } from "./icon"
import { LockInClock } from "./lock-in-clock"

/**
 * Small pictures of the app, drawn in HTML from its real screens and wording.
 * The goals and promises in them are examples.
 */

function Piece({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`app flex w-full flex-col justify-center p-5 ${className}`}>
      <div aria-hidden="true">{children}</div>
    </div>
  )
}

export function PromisePiece() {
  return (
    <Piece label="Making a promise in the app: Read 20 pages before bed, repeating daily">
      <p className="app-label">What will you keep your word on today?</p>
      <p className="mt-3 rounded-xl border border-[#3c3c44] bg-[#0a0a0c] px-4 py-3 text-base font-semibold">
        Read 20 pages before bed
      </p>
      <div className="mt-3 flex gap-2 text-sm font-semibold">
        <span className="rounded-full border border-[#bb6e27] bg-[#bb6e27]/15 px-3 py-1 text-[#f8f2ec]">Study</span>
        <span className="rounded-full border border-[#3c3c44] px-3 py-1">Daily</span>
      </div>
    </Piece>
  )
}

export function LockInPiece() {
  return (
    <Piece label="A 25 minute Lock In session, with the timer counting down">
      <LockInClock />
    </Piece>
  )
}

const CHECK_INS = {
  morning: { time: "9:00 AM", title: "Daily goal check-in", text: "Your goals for today are ready to review." },
  evening: {
    time: "6:00 PM",
    title: "Stay Consistent",
    text: "You haven't worked on your goals today. Small progress still counts.",
  },
}

/** A check-in as it arrives on the phone. The wording is what the server sends. */
export function CheckInPiece({ when = "evening" }: { when?: keyof typeof CHECK_INS }) {
  const { time, title, text } = CHECK_INS[when]
  return (
    <Piece label={`A check-in at ${time}. ${title}: ${text}`}>
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#bb6e27] text-black">
          <Icon name="bell" size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="app-label flex justify-between gap-3">
            <span>Check-in</span>
            <span className="tabular-nums">{time}</span>
          </p>
          <p className="mt-1 font-bold">{title}</p>
          <p className="mt-0.5 text-[#c9ced8]">{text}</p>
        </div>
      </div>
    </Piece>
  )
}

function Tick({ done, children }: { done: boolean; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 rounded-xl bg-[#1f1f23] px-3.5 py-2.5">
      <span
        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
          done ? "bg-[#bb6e27] text-black" : "border-2 border-[#6b6b75]"
        }`}
      >
        {done && <Icon name="check" size={13} strokeWidth={4} />}
      </span>
      {children}
    </li>
  )
}

export function KeptPiece() {
  return (
    <Piece label="The promise Read 20 pages before bed, ticked off as kept">
      <p className="app-label">Today&apos;s promise</p>
      <ul className="mt-3">
        <Tick done>
          <span className="font-semibold">Read 20 pages before bed</span>
        </Tick>
      </ul>
      <p className="mt-3 font-bold text-[#bb6e27]">Promise kept. You kept your word!</p>
    </Piece>
  )
}

const BREAKDOWNS = {
  run: {
    goal: "Run 5 km without stopping",
    steps: ["Walk 20 minutes, three times this week", "Jog 1 km, then walk 1 km", "Jog 3 km at an easy pace"],
  },
  weight: {
    goal: "Lose weight",
    steps: ["Walk for 30 minutes", "Drink water instead of soda", "Cook dinner at home", "Be in bed by 10:30 PM"],
  },
}

export function BreakdownPiece({ example = "run" }: { example?: keyof typeof BREAKDOWNS }) {
  const { goal, steps } = BREAKDOWNS[example]
  return (
    <Piece label={`The goal ${goal}, broken down by AI into: ${steps.join("; ")}`}>
      <p className="app-label">Goal</p>
      <p className="text-lg font-bold">{goal}</p>
      <ul className="mt-3 space-y-2">
        {steps.map((step, index) => (
          <Tick key={step} done={index === 0}>
            {step}
          </Tick>
        ))}
      </ul>
    </Piece>
  )
}

export function BlockPiece() {
  return (
    <Piece label="Block Apps running: Instagram, TikTok and X are blocked, with 2 days left">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-bold">Block apps</p>
        <p className="app-label">2 days left</p>
      </div>
      <ul className="mt-3 space-y-2">
        {["Instagram", "TikTok", "X"].map((app) => (
          <li key={app} className="flex items-center justify-between gap-3 rounded-xl bg-[#1f1f23] px-3.5 py-2.5">
            <span className="font-semibold">{app}</span>
            <span className="rounded-full bg-[#bb6e27] px-3 py-0.5 text-sm font-bold text-black">Blocked</span>
          </li>
        ))}
      </ul>
    </Piece>
  )
}

export function CommunityPiece() {
  return (
    <Piece label="Writing a post in the community">
      <p className="text-lg font-bold">Celebrate together</p>
      <p className="mt-3 min-h-20 rounded-xl border border-[#3c3c44] bg-[#0a0a0c] px-4 py-3 text-[#a9afbb]">
        What win do you want to celebrate?
      </p>
      <p className="mt-3 rounded-xl bg-[#bb6e27] py-2.5 text-center font-extrabold text-black">Post to Community</p>
    </Piece>
  )
}

export function ScorePiece() {
  return (
    <Piece label="Today's promise score: 3 of 4 promises kept, 75 percent">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="app-label">Promise Score</p>
          <p className="mt-1 text-lg font-bold">3/4 promises kept</p>
        </div>
        <p className="text-4xl font-extrabold tabular-nums tracking-tight text-[#bb6e27]">75%</p>
      </div>
      <div className="app-track mt-4">
        <span style={{ transform: "scaleX(0.75)" }} />
      </div>
    </Piece>
  )
}

import type { ReactNode } from "react"
import { Icon, type IconName } from "./icon"

/**
 * Small pictures of the app, drawn in HTML from its real screens and wording.
 * The goals, habits and amounts in them are examples.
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
  const circumference = 2 * Math.PI * 52
  return (
    <Piece label="A 25 minute Lock In session running, with 18 minutes left">
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 120 120" className="size-28 shrink-0 -rotate-90">
          <circle cx="60" cy="60" r="52" fill="none" stroke="#2f2f35" strokeWidth="9" />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#bb6e27"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.28}
          />
        </svg>
        <div>
          <p className="text-3xl font-extrabold tabular-nums tracking-tight">18:00</p>
          <p className="mt-1 text-[#c9ced8]">Stay with it.</p>
        </div>
      </div>
    </Piece>
  )
}

export function ReminderPiece() {
  return (
    <Piece label="A reminder: You haven't worked on your goals today. Small progress still counts.">
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#bb6e27] text-black">
          <Icon name="bell" size={20} />
        </span>
        <div>
          <p className="font-bold">Stay Consistent</p>
          <p className="mt-0.5 text-[#c9ced8]">
            You haven&apos;t worked on your goals today. Small progress still counts.
          </p>
        </div>
      </div>
    </Piece>
  )
}

const MOODS: IconName[] = ["mood-stressed", "mood-tired", "mood-neutral", "mood-happy", "mood-excited"]

export function JournalPiece() {
  return (
    <Piece label="A journal entry in the app, with five moods to choose from">
      <p className="app-label">How are you feeling?</p>
      <div className="mt-3 flex justify-between gap-1">
        {MOODS.map((mood, index) => (
          <span
            key={mood}
            className={`flex aspect-square w-full max-w-12 items-center justify-center rounded-xl border ${
              index === 3 ? "border-[#bb6e27] bg-[#bb6e27]/15 text-[#bb6e27]" : "border-[#3c3c44]"
            }`}
          >
            <Icon name={mood} size={26} />
          </span>
        ))}
      </div>
      <p className="mt-4 text-[#c9ced8]">What made you feel proud today?</p>
    </Piece>
  )
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function Streak({ days }: { days: number }) {
  return (
    <p className="flex items-center gap-1.5 font-semibold text-[#bb6e27]">
      <Icon name="fire" size={18} />
      {days} in a row
    </p>
  )
}

export function HabitPiece() {
  return (
    <Piece label="Two habits: Read for 10 minutes, kept 6 days in a row, and Stretch before Fajr, kept 2 in a row">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-lg font-bold">Read for 10 minutes</p>
        <Streak days={6} />
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[0.8125rem] text-[#a9afbb]">
        {DAYS.map((day, index) => (
          <div key={day}>
            <span
              className={`mx-auto mb-1.5 flex aspect-square max-w-11 items-center justify-center rounded-lg ${
                index < 6 ? "bg-[#bb6e27] text-black" : "border-2 border-dashed border-[#4a4a52]"
              }`}
            >
              {index < 6 && <Icon name="check" size={18} strokeWidth={3} />}
            </span>
            {day}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-[#2f2f35] pt-4">
        <p className="text-lg font-bold">Stretch before Fajr</p>
        <Streak days={2} />
      </div>
    </Piece>
  )
}

export function BreakdownPiece() {
  return (
    <Piece label="The goal Run 5 km, broken down into three tasks">
      <p className="app-label">Goal</p>
      <p className="text-lg font-bold">Run 5 km without stopping</p>
      <ul className="mt-3 space-y-2">
        {["Walk 20 minutes, three times this week", "Jog 1 km, then walk 1 km", "Jog 3 km at an easy pace"].map(
          (task, index) => (
            <li key={task} className="flex items-start gap-3 rounded-xl bg-[#1f1f23] px-3.5 py-2.5">
              <span
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                  index === 0 ? "bg-[#bb6e27] text-black" : "border-2 border-[#6b6b75]"
                }`}
              >
                {index === 0 && <Icon name="check" size={13} strokeWidth={4} />}
              </span>
              {task}
            </li>
          )
        )}
      </ul>
    </Piece>
  )
}

export function MoneyPiece() {
  return (
    <Piece label="A savings goal called Emergency fund, with 320 of 500 dollars saved">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-bold">Emergency fund</p>
        <p className="app-label">Savings</p>
      </div>
      <p className="mt-3 text-3xl font-extrabold tabular-nums tracking-tight">
        $320 <span className="text-base font-semibold text-[#a9afbb]">of $500</span>
      </p>
      <div className="app-track mt-3">
        <span style={{ transform: "scaleX(0.64)" }} />
      </div>
      <p className="mt-4 rounded-xl border border-[#bb6e27] py-2.5 text-center font-bold text-[#bb6e27]">Add savings</p>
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

export function RecapPiece() {
  return (
    <Piece label="The year-end recap, ready to play">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-bold">Your year in focus</p>
          <p className="mt-0.5 text-[#c9ced8]">Tasks, habits, moods, and wins.</p>
        </div>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#bb6e27] text-black">
          <Icon name="play" size={20} filled />
        </span>
      </div>
      <ul className="mt-4 space-y-2 border-t border-[#2f2f35] pt-4 font-semibold">
        <li>The habit hero</li>
        <li>Your mood landscape</li>
        <li>Goal crusher</li>
      </ul>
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

export function ProTag() {
  return (
    <span className="inline-block rounded-md bg-marigold px-2 py-0.5 align-middle text-[0.9375rem] font-bold tracking-normal text-ink [font-family:var(--font-archivo)]">
      Pro
    </span>
  )
}

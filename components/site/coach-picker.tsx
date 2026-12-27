"use client"

import { useState } from "react"
import { Zaam, type ZaamPose } from "./zaam"

/** The coaching styles and greetings, word for word from the app (app/ai-coach-chat/ai-personalization.ts). */
const STYLES: { name: string; pose: ZaamPose; greeting: string }[] = [
  {
    name: "Gentle & kind",
    pose: "waving",
    greeting:
      "Assalamu Alaikum! 👋 I'm your ILTIZAAM AI Coach. I'm here to support you with kindness and understanding on your journey to becoming more committed and accountable.",
  },
  {
    name: "Playful & funny",
    pose: "wink",
    greeting:
      "Hey there! 👋 I'm your ILTIZAAM AI Coach, and I'm here to make your journey to commitment fun and engaging! Let's do this together! 🚀",
  },
  {
    name: "Strict & disciplined",
    pose: "angry",
    greeting:
      "Assalamu Alaikum. I'm your ILTIZAAM AI Coach. I'm here to hold you accountable and push you to achieve your goals. No excuses—let's get to work.",
  },
  {
    name: "Islamic + motivational",
    pose: "encouraging",
    greeting:
      "Assalamu Alaikum wa Rahmatullahi wa Barakatuh! 👋 I'm your ILTIZAAM AI Coach. I'm here to support you on your journey of commitment, grounded in faith and seeking Allah's pleasure.",
  },
  {
    name: "A mix of everything",
    pose: "thumbsUp",
    greeting:
      "Assalamu Alaikum! 👋 I'm your ILTIZAAM AI Coach. I'm here to support you in whatever way works best for you—whether that's gentle encouragement, firm accountability, or a mix of both.",
  },
]

export function CoachPicker() {
  const [chosen, setChosen] = useState(2)
  const style = STYLES[chosen]

  return (
    <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <fieldset className="self-center">
        <legend className="mb-3 font-bold">How should your coach talk to you?</legend>
        {STYLES.map(({ name }, index) => (
          <label
            key={name}
            className="group flex min-h-16 cursor-pointer items-center gap-4 border-b border-border text-muted-foreground has-[:checked]:text-foreground hover:text-foreground has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
          >
            <input
              type="radio"
              name="coach-style"
              checked={index === chosen}
              onChange={() => setChosen(index)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="size-5 shrink-0 rounded-full border-2 border-input peer-checked:border-[6px] peer-checked:border-primary"
            />
            <span className="display display-md leading-none">{name}</span>
          </label>
        ))}
      </fieldset>

      <div className="relative pt-8">
        <div className="cut absolute inset-x-0 bottom-0 h-[62%] bg-bronze sm:h-[78%]" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-0 px-5 sm:flex-row sm:items-end sm:gap-0 sm:px-8">
          <div aria-live="polite" className="app z-10 w-full p-5 sm:mb-10 sm:w-[56%] sm:shrink-0 sm:p-6">
            <p className="app-label">AI coach, first message</p>
            <p key={style.name} className="swap mt-2 text-[1.0625rem] leading-relaxed">{style.greeting}</p>
          </div>
          <div className="relative flex h-64 items-end sm:-ml-8 sm:h-80">
            {/* All poses are there from the start, so choosing another one never waits for a download. */}
            {STYLES.map(({ name, pose }, index) => (
              <Zaam
                key={name}
                pose={pose}
                sizes="280px"
                className={`h-full w-auto max-w-none object-contain object-bottom ${
                  index === chosen ? "zaam-pop" : "invisible absolute bottom-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

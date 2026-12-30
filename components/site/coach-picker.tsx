"use client"

import { useState } from "react"
import { Zaam, type ZaamPose } from "./zaam"

/** The coaching styles from the app, each with an example of how it answers a missed promise. */
const STYLES: { name: string; pose: ZaamPose; reply: string }[] = [
  {
    name: "Gentle & kind",
    pose: "waving",
    reply:
      "That happens, and it doesn't undo what you've built. What got in the way? Let's pick a smaller version you can keep today.",
  },
  {
    name: "Playful & funny",
    pose: "wink",
    reply:
      "Your book called. It misses you! Give it five pages tonight and we'll call it even. Deal?",
  },
  {
    name: "Strict & disciplined",
    pose: "angry",
    reply:
      "You said 20 pages. You read none. No excuses. Lock in for 25 minutes now and keep your word before you sleep.",
  },
  {
    name: "Islamic + motivational",
    pose: "encouraging",
    reply:
      "One missed day is not the end. Renew your intention, start with Bismillah and read five pages tonight. Small and steady counts.",
  },
  {
    name: "A mix of everything",
    pose: "thumbsUp",
    reply:
      "It's okay, but let's not make it two days. Read five pages tonight, and tell me when it's done. I'll check in.",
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
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#bb6e27] px-4 py-2.5 font-semibold text-black">
              <span className="sr-only">You: </span>I missed my promise yesterday. I didn&apos;t read.
            </p>
            <p className="app-label mt-4">ZAAM</p>
            <p key={style.name} className="swap mt-1 text-[1.0625rem] leading-relaxed">{style.reply}</p>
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

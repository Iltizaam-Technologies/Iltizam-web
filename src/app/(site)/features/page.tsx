import Link from "next/link"
import type { ReactNode } from "react"
import {
  BreakdownPiece,
  CommunityPiece,
  HabitPiece,
  JournalPiece,
  LockInPiece,
  MoneyPiece,
  PromisePiece,
  ProTag,
  RecapPiece,
  ReminderPiece,
  ScorePiece,
} from "../../../../components/site/app-pieces"
import { ClosingBand } from "../../../../components/site/closing-band"
import { PageHero } from "../../../../components/site/page-hero"
import { Zaam } from "../../../../components/site/zaam"

export const metadata = {
  title: "Features - ILTIZAAM",
  description:
    "Discover the powerful features of ILTIZAAM that help you build consistency, achieve goals, and stay emotionally balanced through smart goal setting, AI coaching, focus mode, and more.",
  alternates: { canonical: "/features" },
}

type Feature = {
  id: string
  name: string
  title: string
  pro?: boolean
  text: string
  points: string[]
  pieces: ReactNode
}

const FEATURES: Feature[] = [
  {
    id: "promises",
    name: "Goals and promises",
    title: "Say it, then do it",
    text: "Name a goal, choose what part of life it belongs to, and turn it into promises you can keep today.",
    points: [
      "Study, career, health, ibadah and personal promises",
      "One-time promises, or ones that repeat daily, weekly or monthly, or on days you pick",
      "A Promise Score that shows how much of today you kept",
    ],
    pieces: (
      <>
        <PromisePiece />
        <ScorePiece />
      </>
    ),
  },
  {
    id: "breakdowns",
    name: "AI goal breakdowns",
    title: "Big goals, broken down",
    pro: true,
    text: "Not sure where to start? AI reads your goal and suggests step-by-step tasks. Edit them, delete them or add your own.",
    points: ["Works from your goal's title, description and category", "Skips tasks you already have"],
    pieces: <BreakdownPiece />,
  },
  {
    id: "coach",
    name: "AI coach",
    title: "Someone to answer to",
    text: "Talk to your coach when you are stuck, tired or tempted to skip. It knows your goals, habits and streaks, and the answers you gave when you joined.",
    points: [
      "Gentle, playful, strict, Islamic, or a mix of everything",
      "Type, or speak and let your phone turn it into text",
      "Your chats are kept on your phone",
    ],
    pieces: (
      <div className="cut flex justify-center bg-bronze px-6 pt-8">
        <Zaam pose="encouraging" sizes="280px" className="h-auto w-64 max-w-full" />
      </div>
    ),
  },
  {
    id: "focus",
    name: "Focus",
    title: "Lock in, or lock them out",
    text: "Lock In keeps you in ILTIZAAM until the time is up. Block App lets you use your phone, but keeps the apps you choose shut.",
    points: [
      "25, 45 or 60 minutes, or a time you set",
      "On Android, Block App also silences notifications while the timer runs",
      "On iPhone, Lock In uses Apple's Guided Access. App blocking and silencing are not available there",
    ],
    pieces: <LockInPiece />,
  },
  {
    id: "habits",
    name: "Habits",
    title: "Small things, every day",
    text: "Pick a habit and the days you want to do it. Tick it off and your streak grows.",
    points: ["Every day, or only on the days you choose", "A daily reminder so it does not slip"],
    pieces: <HabitPiece />,
  },
  {
    id: "journal",
    name: "Journal and moods",
    title: "Notice how you are doing",
    text: "Write about your day, your wins and your struggles, and log how you feel. Look back whenever you need to.",
    points: ["Five moods, from stressed to excited", "Prompts for days when the page feels empty"],
    pieces: <JournalPiece />,
  },
  {
    id: "reminders",
    name: "Reminders",
    title: "A nudge at the right moment",
    text: "Reminders arrive as phone notifications. Add your number and turn on WhatsApp to get them there too.",
    points: ["Switch either one off in your profile"],
    pieces: <ReminderPiece />,
  },
  {
    id: "community",
    name: "Community",
    title: "Celebrate together",
    text: "Share wins and stay inspired with others on ILTIZAAM.",
    points: ["Post, like and comment", "Report a post or block a person when you need to"],
    pieces: <CommunityPiece />,
  },
  {
    id: "money",
    name: "Financial tracker",
    title: "Money goals you can see",
    pro: true,
    text: "Set a target and a deadline for savings, an investment or something you want to buy, and record what you put aside.",
    points: ["You enter the amounts yourself. The app does not connect to your bank"],
    pieces: <MoneyPiece />,
  },
  {
    id: "recap",
    name: "Year-end recap",
    title: "Your year, played back",
    pro: true,
    text: "The tasks you finished, the habits you held, your moods and the goals you completed, told as a story you can share.",
    points: [],
    pieces: <RecapPiece />,
  },
]

export default function FeaturesPage() {
  return (
    <>
      <PageHero title="Tools for a more disciplined you" pose="thumbsUp">
        <p>Everything in ILTIZAAM does one job: it helps you do what you said you would do.</p>
      </PageHero>

      <div className="wrap grid gap-x-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Features on this page" className="hidden pt-24 lg:block">
          <ul className="sticky top-28 border-l-4 border-marigold">
            {FEATURES.map(({ id, name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block py-1.5 pl-5 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 divide-y divide-border">
          {FEATURES.map(({ id, name, title, pro, text, points, pieces }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-20"
            >
              <div>
                <p className="font-semibold text-primary">
                  {name} {pro && <ProTag />}
                </p>
                <h2 id={`${id}-title`} className="display display-lg mt-2">
                  {title}
                </h2>
                <p className="mt-4 text-muted-foreground">{text}</p>
                {points.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {points.map((point) => (
                      <li key={point} className="relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2.5 before:rounded-[3px] before:rounded-bl-none before:bg-bronze">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="grid gap-4">{pieces}</div>
            </section>
          ))}
        </div>
      </div>

      <section className="pb-20 lg:pb-28">
        <div className="wrap">
          <p className="lead rounded-3xl bg-muted p-6 sm:p-8">
            Anything marked <ProTag /> comes with the paid plan. Everything else is free.{" "}
            <Link href="/pricing" className="link">
              See pricing
            </Link>
          </p>
        </div>
      </section>

      <ClosingBand
        title="Your disciplined future starts with one step"
        text="Make a promise today and let ZAAM hold you to it."
      />
    </>
  )
}

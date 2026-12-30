import Link from "next/link"
import type { ReactNode } from "react"
import {
  BlockPiece,
  BreakdownPiece,
  CheckInPiece,
  CommunityPiece,
  LockInPiece,
  PromisePiece,
  ScorePiece,
} from "../../../../components/site/app-pieces"
import { ClosingBand } from "../../../../components/site/closing-band"
import { PageHero } from "../../../../components/site/page-hero"
import { Zaam } from "../../../../components/site/zaam"

export const metadata = {
  title: "Features - ILTIZAAM",
  description:
    "Promises, AI goal breakdowns, ZAAM your AI Accountability Coach, Lock In, Block Apps, check-ins and a community that takes commitments seriously.",
  alternates: { canonical: "/features" },
}

type Feature = {
  id: string
  name: string
  title: string
  /** One entry for each paragraph. */
  text: string[]
  points?: string[]
  /** What a phone can and cannot do. */
  note?: string
  pieces: ReactNode
}

const FEATURES: Feature[] = [
  {
    id: "promises",
    name: "Promises",
    title: "Say it. Commit to it. Keep your promise.",
    text: [
      "Every promise you make to yourself is an opportunity to build self-trust. Create promises, decide when you'll keep them, and let Iltizaam hold you accountable.",
    ],
    points: [
      "One-time promises.",
      "Daily, weekly and monthly promises.",
      "A Promise Score that shows how consistently you follow through.",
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
    text: [
      "Not sure where to start? AI reads your goal and suggests step-by-step tasks. Edit them, delete them or add your own.",
    ],
    points: ["Works from your goal's title, description and category", "Skips tasks you already have"],
    pieces: <BreakdownPiece />,
  },
  {
    id: "coach",
    name: "AI coach",
    title: "Someone in your corner. Someone who holds you accountable.",
    text: [
      "Meet ZAAM, your AI Accountability Coach. Whether you're struggling to start, losing momentum or tempted to abandon a commitment, ZAAM helps you get back on track.",
    ],
    points: [
      "Personalised guidance.",
      "Support when motivation disappears.",
      "Accountability that adapts to your needs.",
    ],
    pieces: (
      <div className="cut flex justify-center bg-bronze px-6 pt-8">
        <Zaam pose="encouraging" sizes="280px" className="h-auto w-64 max-w-full" />
      </div>
    ),
  },
  {
    id: "lock-in",
    name: "Lock in",
    title: "Make time for what you promised.",
    text: [
      "Distractions can wait. When it's time to execute, Lock In helps you stay focused on the commitment you made.",
      "Set your timer and get to work. Lock In keeps you focused until your session ends.",
    ],
    note: "On iPhone, Lock In uses Apple's Guided Access.",
    pieces: <LockInPiece />,
  },
  {
    id: "block-apps",
    name: "Block Apps",
    title: "Your distractions don't have to be one tap away.",
    text: [
      "Want to stay off social media for a few hours, a day or even a few weeks?",
      "Choose the apps you want to block and set how long you want them out of reach.",
    ],
    note: "App blocking works on Android. It is not available on iPhone.",
    pieces: <BlockPiece />,
  },
  {
    id: "check-ins",
    name: "Check-ins",
    title: "Accountability that doesn't leave you to figure it out alone.",
    text: [
      "ZAAM checks in with you throughout the day, helping you stay on track, reflect on your progress and follow through on the promises you made.",
    ],
    note: "Check-ins arrive as phone notifications, and on WhatsApp if you turn that on.",
    pieces: (
      <>
        <CheckInPiece when="morning" />
        <CheckInPiece />
      </>
    ),
  },
  {
    id: "community",
    name: "Community",
    title: "You don't have to do it alone.",
    text: [
      "The journey can get tough and feel lonely. You're not doing this alone. Get a breather with fellow Executors.",
      "Share your struggles, celebrate your wins, share your progress and surround yourself with people who take their commitments seriously.",
    ],
    pieces: <CommunityPiece />,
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
          {FEATURES.map(({ id, name, title, text, points, note, pieces }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-20"
            >
              <div>
                <p className="font-semibold text-primary">{name}</p>
                <h2 id={`${id}-title`} className="display display-lg mt-2">
                  {title}
                </h2>
                {text.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                {points && (
                  <ul className="mt-5 space-y-2.5">
                    {points.map((point) => (
                      <li key={point} className="point">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {note && <p className="mt-5 text-base text-muted-foreground">{note}</p>}
              </div>
              <div className="grid gap-4">{pieces}</div>
            </section>
          ))}
        </div>
      </div>

      <section className="pb-20 lg:pb-28">
        <div className="wrap">
          <p className="lead rounded-3xl bg-muted p-6 sm:p-8">
            21 days. Full access. Every feature. After the trial, a subscription is required to continue.{" "}
            <Link href="/pricing" className="link">
              See pricing
            </Link>
          </p>
        </div>
      </section>

      <ClosingBand
        title="Your disciplined future starts with one step"
        text="Make a promise today and let ZAAM hold you to it."
        action="Start Keeping Your Promises"
      />
    </>
  )
}

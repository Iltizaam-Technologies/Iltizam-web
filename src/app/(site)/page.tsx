import type { Metadata } from "next"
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
} from "../../../components/site/app-pieces"
import { ClosingBand } from "../../../components/site/closing-band"
import { CoachPicker } from "../../../components/site/coach-picker"
import { PromiseDemo } from "../../../components/site/promise-demo"
import { Zaam } from "../../../components/site/zaam"
import { LEGAL } from "../../../components/privacy-terms/legal-constants"
import { PRO_PLANS } from "@/lib/pro-plans"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ILTIZAAM | Keep the promises you make to yourself",
  description:
    "ILTIZAAM turns your goals into daily promises, reminds you to keep them, and gives you an AI coach to talk to when it gets hard. Free to start.",
  alternates: { canonical: "/" },
}

/** Tells search engines whose website this is. */
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ILTIZAAM",
      legalName: LEGAL.company,
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-512.png`,
      email: LEGAL.email,
    },
    {
      "@type": "WebSite",
      name: "ILTIZAAM",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
}

const DAY = [
  {
    time: "Morning",
    title: "Make a promise",
    text: "One thing you will do today, or something that repeats every day, week or month.",
    piece: <PromisePiece />,
  },
  {
    time: "Midday",
    title: "Lock in",
    text: "Pick 25, 45 or 60 minutes, or your own time. No pause, no stop.",
    piece: <LockInPiece />,
  },
  {
    time: "Evening",
    title: "Get a nudge",
    text: "Reminders come as phone notifications, and on WhatsApp if you turn that on.",
    piece: <ReminderPiece />,
  },
  {
    time: "Night",
    title: "Look back",
    text: "Mark it kept, note your mood and write down what the day taught you.",
    piece: <JournalPiece />,
  },
]

function Tool({
  title,
  text,
  pro,
  children,
  className = "",
}: {
  title: string
  text: string
  pro?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-6 rounded-3xl bg-muted p-6 sm:p-8 ${className}`}>
      <div>
        <h3 className="display display-md">
          {title} {pro && <ProTag />}
        </h3>
        <p className="mt-2 max-w-md text-muted-foreground">{text}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-field text-field-foreground">
        <div className="wrap grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:pb-20 lg:pt-10">
          <div>
            <h1 className="display display-xl">Keep the promises you make to yourself</h1>
            <p className="lead mt-6 max-w-xl">
              ILTIZAAM is your committed companion: a phone app that turns your goals into daily promises, reminds you
              to keep them, and gives you an AI coach to talk to when it gets hard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/download" className="btn">
                Get the app
              </Link>
              <Link href="/features" className="btn btn-line">
                See what it does
              </Link>
            </div>
            <p className="mt-6 max-w-md text-base">Free to start. Go Pro when you are ready.</p>
          </div>
          <PromiseDemo />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display display-lg max-w-3xl">One promise, from morning to night</h2>
          <ol className="mt-12 grid gap-x-6 gap-y-12 border-l-4 border-marigold pl-6 md:grid-cols-2 md:border-l-0 md:pl-0 xl:grid-cols-4">
            {DAY.map(({ time, title, text, piece }) => (
              <li key={time} className="relative flex flex-col md:border-t-4 md:border-marigold md:pt-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.125rem] top-1 size-4 rounded-full border-4 border-background bg-foreground ring-4 ring-marigold md:-top-2.5 md:left-0"
                />
                <p className="font-semibold text-primary">{time}</p>
                <h3 className="display display-md mt-1">{title}</h3>
                <p className="mb-6 mt-2 text-muted-foreground">{text}</p>
                <div className="mt-auto flex md:[&>*]:min-h-[11.5rem]">{piece}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band bg-muted">
        <div className="wrap">
          <h2 className="display display-lg max-w-3xl">A coach who talks the way you need</h2>
          <p className="lead mb-12 mt-5 max-w-2xl text-muted-foreground">
            Meet ZAAM. Tell the app who you are and what you struggle with, and your AI coach answers with that in mind.
            Islamic motivation is there if you want it, and general motivation if you don&apos;t.
          </p>
          <CoachPicker />
        </div>
      </section>

      <section className="on-dark overflow-hidden bg-background">
        <div className="wrap grid items-end gap-4 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div className="pt-20 lg:py-32">
            <h2 className="display display-lg">Your phone is the distraction. Lock it.</h2>
            <p className="lead mt-6 max-w-xl text-muted-foreground">
              Lock In keeps you on your promise until the timer ends. Block App keeps chosen apps shut and silences
              notifications while you work.
            </p>
            <p className="mt-6 max-w-xl text-muted-foreground">
              App blocking and silencing work on Android. On iPhone, Lock In uses Apple&apos;s Guided Access.
            </p>
            <Link href="/features#focus" className="btn mt-8">
              How focus works
            </Link>
          </div>
          <Zaam
            pose="focus"
            sizes="(min-width: 64rem) 480px, 340px"
            className="climb mx-auto h-auto w-[21rem] max-w-full self-end lg:w-[30rem]"
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display display-lg max-w-3xl">Everything else that keeps you steady</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            <Tool
              title="Habits that add up"
              text="Tick off each day and watch your streak grow."
              className="lg:col-span-3"
            >
              <HabitPiece />
            </Tool>
            <Tool
              title="Big goals, small steps"
              text="Write the goal. AI breaks it into tasks you can start on."
              pro
              className="lg:col-span-3"
            >
              <BreakdownPiece />
            </Tool>
            <Tool
              title="Money goals"
              text="Set a target and a deadline, and add to it as you save."
              pro
              className="lg:col-span-2"
            >
              <MoneyPiece />
            </Tool>
            <Tool
              title="Community"
              text="Share wins and stay inspired with others on ILTIZAAM."
              className="lg:col-span-2"
            >
              <CommunityPiece />
            </Tool>
            <Tool
              title="Year-end recap"
              text="Your year of wins, ready to share."
              pro
              className="md:col-span-2 lg:col-span-2"
            >
              <RecapPiece />
            </Tool>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-32">
        <div className="wrap">
          <div className="grid gap-8 rounded-3xl border-2 border-foreground p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-center">
            <div className="sm:col-span-2 lg:col-span-1">
              <h2 className="display display-lg">Start free</h2>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Promises, reminders, habits, your journal and the AI coach cost nothing.
              </p>
              <Link href="/pricing" className="btn mt-6">
                Compare plans
              </Link>
            </div>
            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-bold">Free</p>
              <p className="display display-lg mt-1">$0</p>
              <p className="mt-1 text-muted-foreground">forever</p>
            </div>
            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-bold">Pro</p>
              <p className="display display-lg mt-1">{PRO_PLANS.monthly.price}</p>
              <p className="mt-1 text-muted-foreground">per month, or {PRO_PLANS.yearly.price} per year</p>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand title="Start with one promise today" text="Become the version of you you've always dreamt of." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
    </>
  )
}

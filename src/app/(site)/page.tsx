import type { Metadata } from "next"
import Link from "next/link"
import {
  BlockPiece,
  BreakdownPiece,
  CheckInPiece,
  CommunityPiece,
  KeptPiece,
  LockInPiece,
  PromisePiece,
} from "../../../components/site/app-pieces"
import { ClosingBand } from "../../../components/site/closing-band"
import { CoachPicker } from "../../../components/site/coach-picker"
import { PromiseDemo } from "../../../components/site/promise-demo"
import { Zaam } from "../../../components/site/zaam"
import { LEGAL } from "../../../components/privacy-terms/legal-constants"
import { PRO_PLANS } from "@/lib/pro-plans"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ILTIZAAM | Keep those promises you make to yourself",
  description:
    "Iltizaam helps you turn the promises you make to yourself into action, with ZAAM, your AI Accountability Coach. Start with a 21-day free trial.",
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
    text: "What promises are you keeping to yourself today?",
    piece: <PromisePiece />,
  },
  {
    time: "Midday",
    title: "Lock in",
    text: "Stay focused for 10 minutes, 30, one hour, etc. No distractions.",
    piece: <LockInPiece />,
  },
  {
    time: "Evening",
    title: "ZAAM checks in",
    text: "ZAAM checks in with you throughout the day, helping you stay on track, reflect on your progress and follow through on the promises you made.",
    piece: <CheckInPiece />,
  },
  {
    time: "Night",
    title: "Account to ZAAM",
    piece: <KeptPiece />,
  },
]

const COACH_POINTS = [
  "Personalised guidance.",
  "Support when motivation disappears.",
  "Accountability that adapts to your needs.",
]

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-field text-field-foreground">
        <div className="wrap grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:pb-20 lg:pt-10">
          <div>
            <h1 className="display display-xl">It&apos;s time to keep those promises you make to YOURSELF</h1>
            <div className="lead mt-6 max-w-xl space-y-4">
              <p>
                You know what you want to accomplish. You&apos;ve made the plans. You&apos;ve written the lists:
                &ldquo;I&apos;ll hit the gym. I will 10x my income. I&apos;ll become an Hafiz. I am going to lock
                in&hellip;&rdquo;
              </p>
              <p>But somehow, the things you promise yourself keep getting pushed to tomorrow.</p>
              <p>
                Iltizaam helps you turn those promises into action and build the self-trust that comes from doing what
                you said you would do.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/download" className="btn">
                Start Executing
              </Link>
              <Link href="/features" className="btn btn-line">
                See what it does
              </Link>
            </div>
          </div>
          <PromiseDemo />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display display-lg max-w-3xl">Say it. Commit to it. Keep it.</h2>
          <ol className="mt-12 grid gap-x-6 gap-y-12 border-l-4 border-marigold pl-6 md:grid-cols-2 md:border-l-0 md:pl-0 xl:grid-cols-4">
            {DAY.map(({ time, title, text, piece }) => (
              <li key={time} className="relative flex flex-col md:border-t-4 md:border-marigold md:pt-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.125rem] top-1 size-4 rounded-full border-4 border-background bg-foreground ring-4 ring-marigold md:-top-2.5 md:left-0"
                />
                <p className="font-semibold text-primary">{time}</p>
                <h3 className="display display-md mt-1">{title}</h3>
                {text && <p className="mt-2 text-muted-foreground">{text}</p>}
                <div className="mt-auto flex pt-6 md:[&>*]:min-h-[11.5rem]">{piece}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-20 lg:pb-32">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="display display-lg">Big goals, small steps</h2>
            <p className="lead mt-5 text-muted-foreground">
              Set a Goal. AI breaks it down into promises you can keep daily.
            </p>
          </div>
          <BreakdownPiece example="weight" />
        </div>
      </section>

      <section className="band bg-muted">
        <div className="wrap">
          <h2 className="display display-lg max-w-3xl">Someone in your corner. Someone who holds you accountable.</h2>
          <p className="lead mt-5 max-w-2xl text-muted-foreground">
            Meet ZAAM, your AI Accountability Coach. Whether you&apos;re struggling to start, losing momentum or tempted
            to abandon a commitment, ZAAM helps you get back on track.
          </p>
          <ul className="mb-12 mt-6 space-y-2.5">
            {COACH_POINTS.map((point) => (
              <li key={point} className="point">
                {point}
              </li>
            ))}
          </ul>
          <CoachPicker />
        </div>
      </section>

      <section className="on-dark overflow-hidden bg-background">
        <div className="wrap grid items-end gap-4 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div className="pt-20 lg:py-32">
            <p className="font-semibold text-primary">Lock In</p>
            <h2 className="display display-lg mt-2">Make time for what you promised.</h2>
            <p className="lead mt-6 max-w-xl text-muted-foreground">
              Distractions can wait. When it&apos;s time to execute, Lock In helps you stay focused on the commitment
              you made.
            </p>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Set your timer and get to work. Lock In keeps you focused until your session ends.
            </p>
            <div className="mt-8 max-w-sm">
              <LockInPiece />
            </div>
          </div>
          <Zaam
            pose="focus"
            sizes="(min-width: 64rem) 480px, 340px"
            className="climb mx-auto h-auto w-[21rem] max-w-full self-end lg:w-[30rem]"
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="font-semibold text-primary">Block Apps</p>
            <h2 className="display display-lg mt-2">Your distractions don&apos;t have to be one tap away.</h2>
            <p className="lead mt-5 text-muted-foreground">
              Want to stay off social media for a few hours, a day or even a few weeks? Choose the apps you want to block
              and set how long you want them out of reach.
            </p>
            <p className="mt-5 text-base text-muted-foreground">App blocking works on Android.</p>
          </div>
          <BlockPiece />
        </div>
      </section>

      <section className="band bg-muted">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="font-semibold text-primary">Check-ins</p>
            <h2 className="display display-lg mt-2">Personalised <span className="whitespace-nowrap">check-ins</span> just for you.</h2>
            <p className="lead mt-5 text-muted-foreground">
              Accountability that doesn&apos;t leave you to figure it out alone.
            </p>
          </div>
          <div className="grid gap-4">
            <CheckInPiece when="morning" />
            <CheckInPiece />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="font-semibold text-primary">Community</p>
            <h2 className="display display-lg mt-2">You don&apos;t have to do it alone.</h2>
            <div className="lead mt-5 space-y-4 text-muted-foreground">
              <p>
                The journey can get tough and feel lonely. You&apos;re not doing this alone. Get a breather with fellow
                Executors.
              </p>
              <p>
                Share your struggles, celebrate your wins, share your progress and surround yourself with people who take
                their commitments seriously.
              </p>
            </div>
          </div>
          <CommunityPiece />
        </div>
      </section>

      <section className="pb-20 lg:pb-32">
        <div className="wrap">
          <div className="rounded-3xl border-2 border-foreground p-6 sm:p-10">
            <h2 className="display display-lg max-w-3xl">
              Give us 21 days. Experience what keeping your promises feels like.
            </h2>
            <p className="lead mt-5 font-bold">21 days. Full access. Every feature.</p>
            <p className="mt-2 text-muted-foreground">
              After the trial, a subscription is required to continue: {PRO_PLANS.monthly.price} per month or{" "}
              {PRO_PLANS.yearly.price} per year.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/download" className="btn">
                Start Your 21-Day Free Trial
              </Link>
              <Link href="/pricing" className="btn btn-line">
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand
        title="Your next promise starts here."
        text="Become the version of you you've always dreamt of."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
    </>
  )
}

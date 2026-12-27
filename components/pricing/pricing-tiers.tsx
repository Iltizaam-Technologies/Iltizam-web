import Link from "next/link"
import { Check, Minus } from "lucide-react"
import { Faq } from "../site/faq"
import { PRO_PLANS } from "@/lib/pro-plans"

const freeFeatures = [
  "Goal and promise tracking",
  "Daily reminders (push and WhatsApp)",
  "AI coach conversations",
  "Journal, habits, and progress insights",
]

const proFeatures = [
  "Everything in Free",
  "AI goal breakdowns into step-by-step tasks",
  "Financial tracker for money goals and savings",
  "Year-end recap of your wins",
]

const comparison = [
  { feature: "Goals and promises", free: true },
  { feature: "Habits and streaks", free: true },
  { feature: "Journal and moods", free: true },
  { feature: "Progress insights", free: true },
  { feature: "Phone and WhatsApp reminders", free: true },
  { feature: "AI coach", free: true },
  { feature: "Lock In and Block App", free: true },
  { feature: "Community", free: true },
  { feature: "AI goal breakdowns", free: false },
  { feature: "Financial tracker", free: false },
  { feature: "Year-end recap", free: false },
]

const questions = [
  {
    question: "How do I get Pro?",
    answer:
      "Sign in on this website with your ILTIZAAM account, choose a plan and pay on Whop, our payment provider. Pro turns on in the app automatically.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, at any time, from your Whop account. Both plans renew automatically until you cancel, and you keep Pro until the end of the period you paid for.",
  },
  {
    question: "Do you offer refunds?",
    answer: (
      <>
        No. You can cancel anytime, and access continues until the end of the billing cycle. See our{" "}
        <Link href="/privacy-terms#terms" className="link">
          Terms of Use
        </Link>
        .
      </>
    ),
  },
  {
    question: "Which currency will I pay in?",
    answer: "Our prices are in US dollars. Whop shows you the price in your own currency before you pay.",
  },
]

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <Check className="mt-1 size-5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

function Included({ yes }: { yes: boolean }) {
  const Icon = yes ? Check : Minus
  return (
    <>
      <Icon
        className={`mx-auto size-5 ${yes ? "text-primary" : "text-muted-foreground"}`}
        strokeWidth={3}
        aria-hidden="true"
      />
      <span className="sr-only">{yes ? "Included" : "Not included"}</span>
    </>
  )
}

export function PricingTiers() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-56 bg-field" aria-hidden="true" />
        <div className="wrap relative grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-10">
            <h2 className="display display-md">Free</h2>
            <p className="mt-2 text-muted-foreground">
              Start building discipline with core accountability tools and the AI coach.
            </p>
            <p className="my-8 flex items-baseline gap-2">
              <span className="display text-7xl">$0</span>
              <span className="text-muted-foreground">forever</span>
            </p>
            <FeatureList features={freeFeatures} />
            <div className="mt-auto pt-10">
              <Link href="/download" className="btn btn-line w-full">
                Get the app
              </Link>
            </div>
          </div>

          <div className="on-dark flex flex-col rounded-3xl bg-background p-6 sm:p-10 dark:border dark:border-border">
            <h2 className="display display-md">Pro</h2>
            <p className="mt-2 text-muted-foreground">
              Go further with AI goal planning, money goals, and your year-end recap.
            </p>
            <div className="my-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {(["monthly", "yearly"] as const).map((interval) => (
                <div key={interval} className="bg-background p-5 sm:p-6">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="display text-6xl">{PRO_PLANS[interval].price}</span>
                    <span className="text-muted-foreground">{PRO_PLANS[interval].period}</span>
                  </p>
                  <Link href={`/account?plan=${interval}`} className={`btn mt-5 w-full ${interval === "yearly" ? "btn-line" : ""}`}>
                    Subscribe {interval}
                  </Link>
                </div>
              ))}
            </div>
            <FeatureList features={proFeatures} />
            <p className="mt-8 border-t border-border pt-5 text-base text-muted-foreground">
              Sign in with your ILTIZAAM account, then pay securely on Whop. Pro turns on in the app automatically.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap max-w-4xl">
          <h2 className="display display-lg">What is in each plan</h2>
          <table className="mt-10 w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th scope="col" className="py-3 font-bold">
                  Feature
                </th>
                <th scope="col" className="w-20 py-3 text-center font-bold sm:w-32">
                  Free
                </th>
                <th scope="col" className="w-20 py-3 text-center font-bold sm:w-32">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ feature, free }) => (
                <tr key={feature} className="border-b border-border">
                  <th scope="row" className="py-3.5 pr-3 font-normal">
                    {feature}
                  </th>
                  <td className="py-3.5 text-center">
                    <Included yes={free} />
                  </td>
                  <td className="py-3.5 text-center">
                    <Included yes />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="display display-lg mb-8 mt-24">Before you pay</h2>
          <Faq items={questions} />
        </div>
      </section>
    </>
  )
}

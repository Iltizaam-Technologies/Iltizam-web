import Link from "next/link"
import { Check } from "lucide-react"
import { Faq } from "../site/faq"
import { PRO_PLANS } from "@/lib/pro-plans"

const trialFeatures = [
  "Every Pro feature unlocked",
  "Three weeks to build the habit",
  "Choose monthly or yearly Pro to carry on after that",
]

const proFeatures = [
  "Goals, promises, habits and your journal",
  "AI coach and AI goal breakdowns",
  "Phone and WhatsApp reminders",
  "Financial tracker and year-end recap",
]

const everything = [
  "Goals and promises",
  "Habits and streaks",
  "Journal and moods",
  "Progress insights",
  "Phone and WhatsApp reminders",
  "AI coach",
  "AI goal breakdowns",
  "Lock In and Block App",
  "Community",
  "Financial tracker",
  "Year-end recap",
]

const questions = [
  {
    question: "Is there a free version?",
    answer:
      "No. ILTIZAAM is a paid app with a three-week free trial. The trial unlocks every Pro feature. After that, you need Pro to carry on.",
  },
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

export function PricingTiers() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-56 bg-field" aria-hidden="true" />
        <div className="wrap relative grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-10">
            <h2 className="display display-md">Free trial</h2>
            <p className="mt-2 text-muted-foreground">
              Try the whole app before you pay.
            </p>
            <p className="my-8 flex items-baseline gap-2">
              <span className="display text-7xl">$0</span>
              <span className="text-muted-foreground">for three weeks</span>
            </p>
            <FeatureList features={trialFeatures} />
            <div className="mt-auto pt-10">
              <Link href="/download" className="btn btn-line w-full">
                Get the app
              </Link>
            </div>
          </div>

          <div className="on-dark flex flex-col rounded-3xl bg-background p-6 sm:p-10 dark:border dark:border-border">
            <h2 className="display display-md">Pro</h2>
            <p className="mt-2 text-muted-foreground">
              Keep everything after your trial, on the plan that suits you.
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
          <h2 className="display display-lg">Everything you get</h2>
          <p className="mt-4 text-muted-foreground">The same in your free trial and in Pro.</p>
          <ul className="mt-10 grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-10">
            {everything.map((feature) => (
              <li key={feature} className="flex items-center gap-3 border-b border-border py-3.5">
                <Check className="size-5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <h2 className="display display-lg mb-8 mt-24">Before you pay</h2>
          <Faq items={questions} />
        </div>
      </section>
    </>
  )
}

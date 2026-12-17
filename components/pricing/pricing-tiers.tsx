import Link from "next/link"
import { Check } from "lucide-react"

/**
 * Pro checkout runs on Whop. Plan ids are public; override links and price labels with
 * NEXT_PUBLIC_WHOP_MONTHLY_CHECKOUT_URL / NEXT_PUBLIC_WHOP_YEARLY_CHECKOUT_URL and
 * NEXT_PUBLIC_PRO_MONTHLY_PRICE / NEXT_PUBLIC_PRO_YEARLY_PRICE (keep them in sync with the Whop plans).
 */
const MONTHLY_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_WHOP_MONTHLY_CHECKOUT_URL || "https://whop.com/checkout/plan_O49ysIW0mc2op"
const YEARLY_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_WHOP_YEARLY_CHECKOUT_URL || "https://whop.com/checkout/plan_RvJHTHbYA1Fmq"
const MONTHLY_PRICE = process.env.NEXT_PUBLIC_PRO_MONTHLY_PRICE || "$4.99"
const YEARLY_PRICE = process.env.NEXT_PUBLIC_PRO_YEARLY_PRICE || ""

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

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-3 mb-8">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-foreground/80">
          <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

export function PricingTiers() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Pricing</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Simple plans for individuals who want to stay consistent. Start free, upgrade to Pro when
            you are ready for the full subscription experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border p-8 bg-card flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Free</h2>
              <p className="mt-2 text-foreground/70">
                Start building discipline with core accountability tools and the AI coach.
              </p>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-bold text-foreground">$0</span>
              <span className="ml-2 text-foreground/60">forever</span>
            </div>
            <FeatureList features={freeFeatures} />
            <Link
              href="/download"
              className="mt-auto inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors border border-border text-foreground hover:border-primary hover:text-primary"
            >
              Get the app
            </Link>
          </div>

          <div className="rounded-2xl border border-primary shadow-lg p-8 bg-card flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Pro</h2>
              <p className="mt-2 text-foreground/70">
                Go further with AI goal planning, money goals, and your year-end recap.
              </p>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-bold text-foreground">{MONTHLY_PRICE}</span>
              <span className="ml-2 text-foreground/60">per month</span>
              <p className="mt-1 text-sm text-foreground/60">
                {YEARLY_PRICE ? `or ${YEARLY_PRICE} per year` : "Yearly billing also available"}
              </p>
            </div>
            <FeatureList features={proFeatures} />
            <div className="mt-auto space-y-3">
              <a
                href={MONTHLY_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors bg-primary text-primary-foreground hover:opacity-90"
              >
                Subscribe monthly
              </a>
              <a
                href={YEARLY_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors border border-primary text-primary hover:bg-primary/10"
              >
                Subscribe yearly
              </a>
              <p className="text-xs text-foreground/60 text-center">
                Secure checkout by Whop. Use the same email as your ILTIZAM app account so Pro unlocks
                automatically. You can also subscribe from the app.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

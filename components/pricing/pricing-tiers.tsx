import Link from "next/link"
import { Check } from "lucide-react"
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
              <span className="text-4xl font-bold text-foreground">{PRO_PLANS.monthly.price}</span>
              <span className="ml-2 text-foreground/60">per month</span>
              <p className="mt-1 text-sm text-foreground/60">
                or {PRO_PLANS.yearly.price} per year
              </p>
            </div>
            <FeatureList features={proFeatures} />
            <div className="mt-auto space-y-3">
              <Link
                href="/account?plan=monthly"
                className="inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors bg-primary text-primary-foreground hover:opacity-90"
              >
                Subscribe monthly
              </Link>
              <Link
                href="/account?plan=yearly"
                className="inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors border border-primary text-primary hover:bg-primary/10"
              >
                Subscribe yearly
              </Link>
              <p className="text-xs text-foreground/60 text-center">
                Sign in with your ILTIZAAM account, then pay securely on Whop. Pro turns on in the app
                automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

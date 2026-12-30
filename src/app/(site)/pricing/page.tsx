import { PricingTiers } from "../../../../components/pricing/pricing-tiers"
import { PageHero } from "../../../../components/site/page-hero"

export const metadata = {
  title: "Pricing - Iltizaam Technologies LLC",
  description:
    "ILTIZAAM pricing: a three-week free trial of every feature, then Pro at $15 per month or $160 per year.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <>
      <PageHero title="Three weeks free. Then go Pro.">
        <p>Every feature is unlocked from the start.</p>
      </PageHero>
      <PricingTiers />
    </>
  )
}

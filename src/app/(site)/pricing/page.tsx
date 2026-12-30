import { PricingTiers } from "../../../../components/pricing/pricing-tiers"
import { ClosingBand } from "../../../../components/site/closing-band"
import { PageHero } from "../../../../components/site/page-hero"

export const metadata = {
  title: "Pricing - Iltizaam Technologies LLC",
  description:
    "ILTIZAAM pricing: a 21-day free trial with full access to every feature, then $15 per month or $160 per year.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <>
      <PageHero title="Give us 21 days. Experience what keeping your promises feels like.">
        <p>No free plans. No <span className="whitespace-nowrap">watered-down</span> experience.</p>
        <p>Everyone gets the opportunity to experience the complete Iltizaam system.</p>
      </PageHero>
      <PricingTiers />
      <ClosingBand
        title="Your commitments deserve more than good intentions."
        text="21 days. Full access. Every feature."
        action="Start Your 21-Day Free Trial"
      />
    </>
  )
}

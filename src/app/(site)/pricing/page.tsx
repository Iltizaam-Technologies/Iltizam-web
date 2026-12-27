import { PricingTiers } from "../../../../components/pricing/pricing-tiers"
import { PageHero } from "../../../../components/site/page-hero"

export const metadata = {
  title: "Pricing - Iltizaam Technologies LLC",
  description:
    "ILTIZAAM pricing: Free plan and $15 monthly Pro subscription for accountability coaching, reminders, and focus tools.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <>
      <PageHero title="Start free. Go Pro when you are ready.">
        <p>Simple plans for individuals who want to stay consistent.</p>
      </PageHero>
      <PricingTiers />
    </>
  )
}

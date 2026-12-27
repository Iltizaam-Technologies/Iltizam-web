import type { Metadata } from "next"
import { AccountContent } from "../../../../components/account/account-content"
import { Zaam } from "../../../../components/site/zaam"
import { toPlanInterval } from "@/lib/pro-plans"

export const metadata: Metadata = {
  title: "Your account | ILTIZAAM",
  description: "Sign in to buy or manage ILTIZAAM Pro.",
  robots: { index: false, follow: false },
}

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams
  return (
    <section className="relative min-h-full overflow-hidden bg-muted">
      {/* The form comes first on phones, so the picture only shows where there is room beside it. */}
      <div className="absolute inset-y-0 left-0 hidden w-[42%] bg-field lg:block" aria-hidden="true" />
      <div className="wrap relative grid items-end lg:min-h-[44rem] lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div className="hidden self-end text-field-foreground lg:block">
          <p className="display display-lg pt-16">Your word, your plan</p>
          <Zaam pose="waving" sizes="380px" className="mt-8 h-auto w-[23rem]" />
        </div>
        <div className="mx-auto w-full max-w-lg self-center py-8 sm:py-16">
          <AccountContent initialPlan={toPlanInterval(plan)} />
        </div>
      </div>
    </section>
  )
}

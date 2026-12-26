import type { Metadata } from "next"
import { AccountContent } from "../../../components/account/account-content"
import { Footer } from "../../../components/footer"
import { Header } from "../../../components/header"
import { toPlanInterval } from "@/lib/pro-plans"

export const metadata: Metadata = {
  title: "Your account | ILTIZAAM",
  description: "Sign in to buy or manage ILTIZAAM Pro.",
  robots: { index: false, follow: false },
}

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AccountContent initialPlan={toPlanInterval(plan)} />
      <Footer />
    </main>
  )
}

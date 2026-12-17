import { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { PrivacyTermsFooter } from "../../../../components/privacy-terms/privacy-terms-footer"
import { PrivacyTermsHeader } from "../../../../components/privacy-terms/privacy-terms-header"

export const metadata: Metadata = {
  title: "Payment received | ILTIZAAM Pro",
  description: "Your ILTIZAAM Pro checkout is complete.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/checkout/success",
  },
}

/** Whop redirects here after checkout (WHOP_CHECKOUT_REDIRECT_URL on the backend). */
export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <PrivacyTermsHeader />
      <section className="container mx-auto max-w-2xl px-4 py-16 md:py-24 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <CheckCircle2 className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Payment received</h1>
        <p className="mt-4 text-lg text-foreground/70">
          Thank you for subscribing to ILTIZAAM Pro. Return to the app: Pro unlocks automatically within a
          minute. If it doesn&apos;t, open the upgrade screen and tap <strong>Restore purchases</strong>.
        </p>
        <p className="mt-3 text-sm text-foreground/60">
          Make sure you checked out with the same email as your ILTIZAAM account.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/download"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-primary text-primary-foreground hover:opacity-90"
          >
            Open the app
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold border border-border text-foreground hover:border-primary hover:text-primary"
          >
            Contact support
          </Link>
        </div>
      </section>
      <PrivacyTermsFooter />
    </main>
  )
}

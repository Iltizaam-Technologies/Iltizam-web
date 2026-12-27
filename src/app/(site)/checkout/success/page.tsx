import { Metadata } from "next"
import Link from "next/link"
import { Zaam } from "../../../../../components/site/zaam"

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
    <section className="overflow-hidden bg-field text-field-foreground">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="pt-14 lg:py-28">
          <h1 className="display display-xl">Payment received</h1>
          <p className="lead mt-6 max-w-xl">
            Thank you for subscribing to ILTIZAAM Pro. Return to the app: Pro unlocks automatically within a
            minute. If it doesn&apos;t, open the upgrade screen and tap <strong>Restore purchases</strong>.
          </p>
          <p className="mt-4 max-w-xl">Make sure you checked out with the same email as your ILTIZAAM account.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/download" className="btn">
              Open the app
            </Link>
            <Link href="/contact" className="btn btn-line">
              Contact support
            </Link>
          </div>
        </div>
        <Zaam
          pose="cheering"
          priority
          sizes="(min-width: 64rem) 440px, 320px"
          className="zaam-rise mx-auto h-auto w-[19rem] self-end lg:w-[27rem]"
        />
      </div>
    </section>
  )
}

"use client"

import { useCallback, useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  getAccount,
  getCheckoutUrl,
  getManageUrl,
  getSignInEnd,
  getSubscription,
  hasAccountToken,
  signInFromApp,
  signInToAccount,
  signOutOfAccount,
  type Subscription,
} from "@/lib/account-api"
import { ApiRequestError } from "@/lib/admin-api"
import { PRO_PLANS, type PlanInterval } from "@/lib/pro-plans"

type View = "loading" | "signed-out" | "signed-in" | "failed"
type Account = { name?: string; email: string; subscription: Subscription }

const TIME_UP =
  "Your 10 minutes are up. If you have already paid, just open the app. If not, choose your plan again in the app, or sign in here."

const primaryButton = "w-full bg-primary text-primary-foreground hover:bg-primary/90"

function messageFrom(err: unknown): string {
  return err instanceof Error ? err.message : "Something went wrong. Please try again."
}

export function AccountContent({ initialPlan }: { initialPlan: PlanInterval }) {
  const [view, setView] = useState<View>("loading")
  const [account, setAccount] = useState<Account | null>(null)
  const [plan, setPlan] = useState<PlanInterval>(initialPlan)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [endsAt, setEndsAt] = useState<number | null>(null)

  const signOut = useCallback((message: string | null) => {
    signOutOfAccount()
    setAccount(null)
    setEndsAt(null)
    setError(message)
    setView("signed-out")
  }, [])

  const handleTimeUp = useCallback(() => signOut(TIME_UP), [signOut])

  const load = useCallback(async () => {
    await signInFromApp()
    if (!hasAccountToken()) {
      setView("signed-out")
      return
    }
    try {
      const [me, subscription] = await Promise.all([getAccount(), getSubscription()])
      setAccount({ name: me.name, email: me.email, subscription })
      setEndsAt(getSignInEnd())
      setError(null)
      setView("signed-in")
    } catch (err) {
      if (err instanceof ApiRequestError && err.statusCode === 401) {
        signOut(getSignInEnd() ? TIME_UP : null)
      } else {
        setError(messageFrom(err))
        setView("failed")
      }
    }
  }, [signOut])

  useEffect(() => {
    void Promise.resolve().then(load)
    // The app can open this page again while it is still open, with a new code.
    const onHashChange = () => void load()
    window.addEventListener("hashchange", onHashChange)
    // Coming back from Whop with the browser's back button can show the page exactly as it was left.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setBusy(false)
        void load()
      }
    }
    window.addEventListener("pageshow", onShow)
    return () => {
      window.removeEventListener("pageshow", onShow)
      window.removeEventListener("hashchange", onHashChange)
    }
  }, [load])

  async function handleSignIn(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await signInToAccount(email, password)
      setPassword("")
      await load()
    } catch (err) {
      setError(messageFrom(err))
    } finally {
      setBusy(false)
    }
  }

  async function goTo(getUrl: () => Promise<string>) {
    setBusy(true)
    setError(null)
    try {
      window.location.assign(await getUrl())
    } catch (err) {
      setBusy(false)
      if (err instanceof ApiRequestError && err.statusCode === 401) {
        signOut(getSignInEnd() ? TIME_UP : "Please sign in again.")
      } else {
        setError(messageFrom(err))
      }
    }
  }

  const errorLine = error && (
    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
      {error}
    </p>
  )

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
        {view === "loading" && <p className="text-center text-muted-foreground">Loading…</p>}

        {view === "failed" && (
          <div className="space-y-4 text-center">
            {errorLine}
            <Button className={primaryButton} onClick={() => void load()}>
              Try again
            </Button>
          </div>
        )}

        {view === "signed-out" && (
          <>
            <h1 className="text-2xl font-semibold text-foreground">Sign in to your account</h1>
            <p className="mb-6 mt-2 text-sm text-muted-foreground">
              Use the same email and password as in the ILTIZAAM app.
            </p>
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={busy}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={busy}
                />
              </div>
              {errorLine}
              <Button type="submit" disabled={busy} className={primaryButton}>
                {busy ? "Please wait…" : "Sign in"}
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Forgot your password? Reset it from the app&apos;s sign-in screen. No account yet?{" "}
              <Link href="/download" className="font-medium text-primary hover:underline">
                Get the app
              </Link>
            </p>
          </>
        )}

        {view === "signed-in" && account && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                {account.subscription.premium ? "You have Pro" : "Get ILTIZAAM Pro"}
              </h1>
              <p className="mt-2 break-words text-sm text-muted-foreground">Signed in as {account.email}</p>
            </div>

            {endsAt && (
              <Countdown
                endsAt={endsAt}
                label={account.subscription.premium ? "You will be signed out here in" : "Continue to payment within"}
                onEnd={handleTimeUp}
              />
            )}

            {account.subscription.premium ? (
              <CurrentPlan subscription={account.subscription} />
            ) : (
              <>
                {account.subscription.subscriptionStatus === "past_due" && (
                  <p className="text-sm text-foreground">
                    Your last payment did not go through. Update your card under Manage subscription.
                  </p>
                )}
                <fieldset className="space-y-3" disabled={busy}>
                  <legend className="mb-3 text-sm font-medium text-foreground">Choose a plan</legend>
                  {(Object.keys(PRO_PLANS) as PlanInterval[]).map((interval) => (
                    <label
                      key={interval}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                        plan === interval ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        value={interval}
                        checked={plan === interval}
                        onChange={() => setPlan(interval)}
                        className="accent-primary"
                      />
                      <span className="flex-1 font-medium text-foreground">{PRO_PLANS[interval].name}</span>
                      <span className="text-right text-foreground">
                        <strong>{PRO_PLANS[interval].price}</strong>{" "}
                        <span className="text-sm text-muted-foreground">{PRO_PLANS[interval].period}</span>
                      </span>
                    </label>
                  ))}
                </fieldset>
                <Button className={primaryButton} disabled={busy} onClick={() => void goTo(() => getCheckoutUrl(plan))}>
                  {busy ? "Opening payment…" : "Continue to payment"}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  You pay on Whop, our payment provider. Enter {account.email} there too, so Pro turns on for this account.
                </p>
              </>
            )}

            {errorLine}

            {account.subscription.provider === "whop" && (
              <button
                type="button"
                className="w-full rounded border border-border px-4 py-2 text-foreground hover:border-primary hover:text-primary"
                disabled={busy}
                onClick={() => void goTo(getManageUrl)}
              >
                Manage subscription
              </button>
            )}
            <button
              type="button"
              onClick={() => signOut(null)}
              className="w-full text-center text-sm text-primary hover:underline"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function Countdown({ endsAt, label, onEnd }: { endsAt: number; label: string; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now())
  const seconds = Math.max(0, Math.ceil((endsAt - now) / 1000))

  useEffect(() => {
    // Read from the clock each time, because phones pause timers while the page is in the background.
    const tick = () => {
      setNow(Date.now())
      if (Date.now() >= endsAt) onEnd()
    }
    const timer = setInterval(tick, 1000)
    document.addEventListener("visibilitychange", tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [endsAt, onEnd])

  return (
    <p role="timer" className="rounded-xl bg-primary/10 px-4 py-3 text-center text-sm text-foreground">
      {label}{" "}
      <strong className="tabular-nums">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </strong>
    </p>
  )
}

function CurrentPlan({ subscription }: { subscription: Subscription }) {
  const { planInterval, subscriptionPeriodEnd } = subscription
  return (
    <p className="text-foreground">
      {planInterval ? `Your ${PRO_PLANS[planInterval].name.toLowerCase()} plan is active` : "Your plan is active"}
      {subscriptionPeriodEnd &&
        `. This period ends on ${new Date(subscriptionPeriodEnd).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}`}
      . Open the app to use Pro.
    </p>
  )
}

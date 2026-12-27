"use client"

import { useCallback, useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { CircleAlert, Clock } from "lucide-react"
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

  const isTimeUp = error === TIME_UP
  const errorLine = error && (
    <p role="alert" className={`notice ${isTimeUp ? "" : "notice-error"}`}>
      {isTimeUp ? <Clock size={20} aria-hidden="true" /> : <CircleAlert size={20} aria-hidden="true" />}
      {error}
    </p>
  )

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/10 sm:p-10">
      {view === "loading" && (
        <div role="status">
          <p className="display display-md">Loading…</p>
          <div aria-hidden="true" className="mt-6 space-y-4 motion-safe:animate-pulse">
            <div className="h-5 w-2/3 rounded-lg bg-muted" />
            <div className="h-20 rounded-xl bg-muted" />
            <div className="h-20 rounded-xl bg-muted" />
            <div className="h-13 rounded-xl bg-muted" />
          </div>
        </div>
      )}

      {view === "failed" && (
        <div className="space-y-5">
          <h1 className="display display-md">We could not open your account</h1>
          {errorLine}
          <button type="button" className="btn w-full" onClick={() => void load()}>
            Try again
          </button>
        </div>
      )}

      {view === "signed-out" && (
        <>
          <h1 className="display display-md">Sign in to your account</h1>
          <p className="mt-2 text-muted-foreground">Use the same email and password as in the ILTIZAAM app.</p>
          <form onSubmit={handleSignIn} className="mt-6 space-y-5">
            {isTimeUp && errorLine}
            <div>
              <label htmlFor="email" className="mb-2 block font-bold">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={busy}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block font-bold">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={busy}
                className="field-input"
              />
            </div>
            {!isTimeUp && errorLine}
            <button type="submit" disabled={busy} className="btn w-full">
              {busy ? "Please wait…" : "Sign in"}
            </button>
          </form>
          <p className="mt-6 border-t border-border pt-5 text-base text-muted-foreground">
            Forgot your password? Reset it from the app&apos;s sign-in screen. No account yet?{" "}
            <Link href="/download" className="link">
              Get the app
            </Link>
          </p>
        </>
      )}

      {view === "signed-in" && account && (
        <div className="space-y-6">
          <div>
            <h1 className="display display-md">
              {account.subscription.premium ? "You have Pro" : "Get ILTIZAAM Pro"}
            </h1>
            <p className="mt-2 break-words text-muted-foreground">Signed in as {account.email}</p>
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
                <p className="notice notice-error">
                  <CircleAlert size={20} aria-hidden="true" />
                  Your last payment did not go through. Update your card under Manage subscription.
                </p>
              )}
              <fieldset className="space-y-3" disabled={busy}>
                <legend className="mb-3 font-bold">Choose a plan</legend>
                {(Object.keys(PRO_PLANS) as PlanInterval[]).map((interval) => (
                  <label
                    key={interval}
                    className={`flex min-h-20 cursor-pointer items-center gap-4 rounded-xl border-2 px-5 py-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ring ${
                      plan === interval ? "border-bronze bg-bronze/10" : "border-border hover:border-input"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value={interval}
                      checked={plan === interval}
                      onChange={() => setPlan(interval)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className="size-5 shrink-0 rounded-full border-2 border-input peer-checked:border-[6px] peer-checked:border-primary"
                    />
                    <span className="flex-1 font-bold">{PRO_PLANS[interval].name}</span>
                    <span className="flex flex-wrap items-baseline justify-end gap-x-2 text-right">
                      <strong className="display text-3xl">{PRO_PLANS[interval].price}</strong>{" "}
                      <span className="text-base text-muted-foreground">{PRO_PLANS[interval].period}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
              <button
                type="button"
                className="btn w-full"
                disabled={busy}
                onClick={() => void goTo(() => getCheckoutUrl(plan))}
              >
                {busy ? "Opening payment…" : "Continue to payment"}
              </button>
              <p className="break-words text-base text-muted-foreground">
                You pay on Whop, our payment provider. Enter {account.email} there too, so Pro turns on for this account.
              </p>
            </>
          )}

          {errorLine}

          {account.subscription.provider === "whop" && (
            <button type="button" className="btn btn-line w-full" disabled={busy} onClick={() => void goTo(getManageUrl)}>
              Manage subscription
            </button>
          )}
          <div className="border-t border-border pt-4 text-center">
            <button type="button" onClick={() => signOut(null)} className="link min-h-11 cursor-pointer px-4">
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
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
    <p
      role="timer"
      className="flex items-center justify-between gap-4 rounded-xl bg-marigold px-5 py-3 font-semibold leading-snug text-ink"
    >
      {label}{" "}
      <strong className="display text-4xl tabular-nums">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </strong>
    </p>
  )
}

function CurrentPlan({ subscription }: { subscription: Subscription }) {
  const { planInterval, subscriptionPeriodEnd } = subscription
  return (
    <p>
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

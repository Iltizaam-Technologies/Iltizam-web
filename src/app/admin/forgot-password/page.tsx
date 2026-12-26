"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { requestPasswordCode, resetPasswordWithCode } from "@/lib/admin-api"

export default function AdminForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "code" | "done">("email")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      if (step === "email") {
        await requestPasswordCode(email.trim())
        setStep("code")
      } else {
        await resetPasswordWithCode({ email: email.trim(), code, password })
        setPassword("")
        setStep("done")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-lg">
        <div className="mb-4 flex justify-center">
          <div className="rounded-lg bg-primary p-3">
            <Lock className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>
        <h1 className="mb-2 text-center text-2xl font-semibold text-foreground">
          {step === "done" ? "Password changed" : "Forgot password?"}
        </h1>
        <p className="mb-6 text-center text-sm text-muted-foreground" role="status">
          {step === "email" && "Enter your email and we'll send you a code."}
          {step === "code" && `If ${email.trim()} has an account, an 8-digit code is on its way. It works for 15 minutes.`}
          {step === "done" && "You can now sign in with your new password."}
        </p>

        {step !== "done" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === "email" ? (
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
            ) : (
              <>
                <div className="space-y-2">
                  <label htmlFor="code" className="text-sm font-medium text-foreground">
                    Code from the email
                  </label>
                  <Input
                    id="code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                    disabled={busy}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="new-password" className="text-sm font-medium text-foreground">
                    New password, at least 8 characters
                  </label>
                  <Input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={busy}
                  />
                </div>
              </>
            )}
            {error && (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            <Button type="submit" disabled={busy} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              {busy ? "Please wait…" : step === "email" ? "Send code" : "Change password"}
            </Button>
            {step === "code" && (
              <button
                type="button"
                onClick={() => {
                  setStep("email")
                  setCode("")
                  setError(null)
                }}
                className="w-full text-sm text-primary hover:underline"
              >
                Use another email or get a new code
              </button>
            )}
          </form>
        )}

        <Link href="/admin/login" className="mt-6 block text-center text-sm font-medium text-primary hover:underline">
          Back to login
        </Link>
      </div>
    </div>
  )
}

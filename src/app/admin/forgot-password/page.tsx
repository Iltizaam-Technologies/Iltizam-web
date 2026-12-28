"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { SignInFrame } from "../../../../components/admin/sign-in-frame"
import { ErrorNote, Field, PasswordInput, TextLink } from "../../../../components/admin/ui"
import { requestPasswordCode, resetPasswordWithCode } from "@/lib/admin-api"

export default function AdminForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "code" | "done">("email")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(event: FormEvent) {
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

  if (step === "done") {
    return (
      <SignInFrame title="Password changed" note="You can now sign in with your new password." pose="thumbsUp">
        <Link href="/admin/login" className="btn btn-main">
          Go to sign in
        </Link>
      </SignInFrame>
    )
  }

  return (
    <SignInFrame
      title={step === "email" ? "Forgot password?" : "Check your email"}
      note={
        step === "email"
          ? "Enter your email and we'll send you a code."
          : `If ${email.trim()} has an account, an 8-digit code is on its way. It works for 15 minutes.`
      }
      pose="thinking"
    >
      <form onSubmit={submit} className="space-y-5">
        {error && <ErrorNote>{error}</ErrorNote>}
        {step === "email" ? (
          <Field label="Email">
            {(ids) => (
              <input
                {...ids}
                type="email"
                autoComplete="email"
                className="field"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                disabled={busy}
              />
            )}
          </Field>
        ) : (
          <>
            <Field label="Code from the email">
              {(ids) => (
                <input
                  {...ids}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  className="field"
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  required
                  disabled={busy}
                />
              )}
            </Field>
            <Field label="New password" hint="At least 8 characters.">
              {(ids) => (
                <PasswordInput
                  {...ids}
                  value={password}
                  onChange={setPassword}
                  autoComplete="new-password"
                  minLength={8}
                  disabled={busy}
                />
              )}
            </Field>
          </>
        )}
        <button type="submit" className="btn btn-main w-full" disabled={busy}>
          {busy && <span className="spinner" />}
          {busy ? "Please wait…" : step === "email" ? "Send code" : "Change password"}
        </button>
        {step === "code" && (
          <button
            type="button"
            className="btn btn-line w-full"
            onClick={() => {
              setStep("email")
              setCode("")
              setError(null)
            }}
          >
            Use another email or get a new code
          </button>
        )}
      </form>
      <p className="mt-6 text-center">
        <TextLink href="/admin/login">Back to sign in</TextLink>
      </p>
    </SignInFrame>
  )
}

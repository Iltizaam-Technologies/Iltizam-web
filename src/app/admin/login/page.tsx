"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { SignInFrame } from "../../../../components/admin/sign-in-frame"
import { ErrorNote, Field, PasswordInput, TextLink } from "../../../../components/admin/ui"
import { loginAdmin } from "@/lib/admin-api"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await loginAdmin(email, password)
      router.replace("/admin/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      setBusy(false)
    }
  }

  return (
    <SignInFrame title="Welcome back" note="Sign in to the admin area." pose="waving">
      <form onSubmit={submit} className="space-y-5">
        {error && <ErrorNote>{error}</ErrorNote>}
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
        <Field label="Password">
          {(ids) => (
            <PasswordInput
              {...ids}
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              disabled={busy}
            />
          )}
        </Field>
        <button type="submit" className="btn btn-main w-full" disabled={busy}>
          {busy && <span className="spinner" />}
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-center">
        <TextLink href="/admin/forgot-password">Forgot your password?</TextLink>
      </p>
      <p className="mt-6 text-center text-sm text-muted-foreground">Only authorized people can use this area.</p>
    </SignInFrame>
  )
}

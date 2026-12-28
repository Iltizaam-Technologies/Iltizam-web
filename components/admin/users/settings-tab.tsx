"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { updateAdminUser } from "@/lib/admin-api"
import { useAdmin } from "../admin-shell"
import { readable } from "../format"
import { Confirm } from "../overlay"
import { ErrorNote, Field } from "../ui"

const ROLES = ["user", "admin", "super_admin"]

type Account = { name: string; email: string; role: string }

export function SettingsTab({ user, onSaved }: { user: Account & { id: string }; onSaved: (next: Account) => void }) {
  const admin = useAdmin()
  const [form, setForm] = useState<Account>({ name: user.name, email: user.email, role: user.role })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirming, setConfirming] = useState(false)

  const canEditRole = admin.role === "super_admin"
  const roles = ROLES.includes(form.role) ? ROLES : [form.role, ...ROLES]
  const changed = form.name !== user.name || form.email !== user.email || form.role !== user.role
  const change = (part: Partial<Account>) => {
    setForm((last) => ({ ...last, ...part }))
    setError(null)
  }

  async function save() {
    const payload = { name: form.name.trim(), email: form.email.trim(), ...(canEditRole ? { role: form.role } : null) }
    const saved = await updateAdminUser(user.id, payload)
    const next: Account = {
      name: typeof saved.name === "string" ? saved.name : payload.name,
      email: typeof saved.email === "string" ? saved.email : payload.email,
      role: typeof saved.role === "string" ? saved.role : form.role,
    }
    setForm(next)
    onSaved(next)
    toast.success("Account saved.")
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    // A role decides what someone can see and change here, so it is never saved by accident.
    if (form.role !== user.role) return setConfirming(true)
    setBusy(true)
    setError(null)
    try {
      await save()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this account.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      <Field label="Full name">
        {(ids) => (
          <input {...ids} className="field" value={form.name} onChange={(e) => change({ name: e.target.value })} />
        )}
      </Field>
      <Field label="Email">
        {(ids) => (
          <input
            {...ids}
            type="email"
            className="field"
            value={form.email}
            onChange={(e) => change({ email: e.target.value })}
          />
        )}
      </Field>
      <Field label="Role" hint={canEditRole ? "Admins can open this admin area." : "Only a super admin can change roles."}>
        {(ids) => (
          <select
            {...ids}
            className="field"
            value={form.role}
            disabled={!canEditRole}
            onChange={(e) => change({ role: e.target.value })}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {readable(role)}
              </option>
            ))}
          </select>
        )}
      </Field>
      {error && <ErrorNote>{error}</ErrorNote>}
      <button type="submit" className="btn btn-main max-sm:w-full" disabled={busy || !changed}>
        {busy && <span className="spinner" />}
        {busy ? "Saving…" : "Save changes"}
      </button>

      <Confirm
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Change this person's role?"
        confirmLabel="Change role"
        busyLabel="Saving…"
        onConfirm={save}
      >
        <p>
          {user.name} goes from {readable(user.role)} to {readable(form.role)}.{" "}
          {form.role === "user"
            ? "They will no longer be able to open this admin area."
            : "They will be able to see everyone's accounts and change things here."}
        </p>
      </Confirm>
    </form>
  )
}

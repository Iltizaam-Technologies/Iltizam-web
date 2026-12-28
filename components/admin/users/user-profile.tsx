"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { getUserActivity, resetAdminUserPassword, type UserOverviewStats } from "@/lib/admin-api"
import { DataTable } from "../data-table"
import { ACCOUNT_TONES, formatDate, formatDateTime, readable, type AccountStatus } from "../format"
import { Icon } from "../icon"
import { Popup } from "../overlay"
import { Avatar, ErrorNote, Facts, Field, PasswordInput, Pill, Stat, StatGrid, Tabs } from "../ui"
import { useLoad } from "../use-load"
import { GoalsTab } from "./goals-tab"
import { SavingsTab } from "./savings-tab"
import { SettingsTab } from "./settings-tab"

export type ProfileUser = {
  id: string
  name: string
  email: string
  role: string
  status: AccountStatus
  joined: string
  location: string
}

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "goals", label: "Goals" },
  { key: "activity", label: "Activity" },
  { key: "savings", label: "Savings" },
  { key: "settings", label: "Settings" },
] as const

export function UserProfile({
  user,
  stats,
  onSaved,
}: {
  user: ProfileUser
  stats: UserOverviewStats | null
  onSaved: (next: { name: string; email: string; role: string }) => void
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("overview")
  const [resetting, setResetting] = useState(false)

  return (
    <>
      <header className="panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        <Avatar name={user.name} large />
        <div className="min-w-0 flex-1">
          <h1 className="title break-words text-[clamp(1.5rem,1.3rem+1vw,2rem)]">{user.name}</h1>
          <p className="break-all text-muted-foreground">{user.email}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Pill tone={ACCOUNT_TONES[user.status]}>{user.status}</Pill>
            <Pill>{readable(user.role)}</Pill>
          </div>
        </div>
        <button type="button" className="btn btn-line" onClick={() => setResetting(true)}>
          <Icon name="lock" />
          Reset password
        </button>
      </header>

      <section className="panel p-5 sm:p-6" aria-label="Account">
        <Tabs label="Account" items={TABS} value={tab} onChange={setTab}>
          {tab === "overview" && <Overview user={user} stats={stats} />}
          {tab === "goals" && <GoalsTab userId={user.id} />}
          {tab === "activity" && <Activity userId={user.id} />}
          {tab === "savings" && <SavingsTab userId={user.id} />}
          {tab === "settings" && <SettingsTab user={user} onSaved={onSaved} />}
        </Tabs>
      </section>

      <ResetPassword open={resetting} onClose={() => setResetting(false)} user={user} />
    </>
  )
}

function Overview({ user, stats }: { user: ProfileUser; stats: UserOverviewStats | null }) {
  const goals = stats?.goalsCount ?? 0
  const completed = stats?.goalsCompleted ?? 0
  const streak = stats?.highestHabitStreak
  return (
    <div className="space-y-6">
      <StatGrid>
        <Stat icon="goal" label="Goals" value={goals} />
        <Stat
          icon="check"
          label="Goals completed"
          value={completed}
          note={goals > 0 && `${Math.round((completed / goals) * 100)}% of their goals`}
        />
        <Stat icon="activity" label="Tasks completed" value={stats?.taskCompletions ?? 0} />
        <Stat
          icon="fire"
          label="Longest habit streak"
          value={streak ?? null}
          suffix={streak === 1 ? " day" : " days"}
        />
      </StatGrid>
      <div className="grid gap-6 lg:grid-cols-2">
        <Facts
          items={[
            ["Joined", formatDate(user.joined)],
            ["Location", user.location],
            ["Habits", stats?.habitsCount ?? 0],
            ["Journal entries", stats?.journalsCount ?? 0],
          ]}
        />
        <div className="self-start rounded-xl bg-muted p-5">
          <p className="text-sm text-muted-foreground">Latest activity</p>
          <p className="mt-1 break-words font-semibold">
            {stats?.lastActivityText || "No journal, completed task or goal yet."}
          </p>
          {stats?.lastActivityAt && (
            <p className="mt-1 text-sm text-muted-foreground">{formatDateTime(stats.lastActivityAt)}</p>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        The status comes from the subscription and active goals or habits. It cannot be set by hand.
      </p>
    </div>
  )
}

function Activity({ userId }: { userId: string }) {
  const { data, error, loading, reload } = useLoad(userId, () => getUserActivity(userId))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  return (
    <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
      <DataTable
        label="Activity"
        rows={data ?? []}
        rowKey={(item) => item.id}
        columns={[
          { head: "Activity", cell: (item) => item.activity },
          { head: "When", cell: (item) => formatDateTime(item.time), className: "whitespace-nowrap text-muted-foreground" },
          {
            head: "Status",
            cell: (item) => (
              <Pill tone={item.status === "failed" ? "bad" : item.status === "pending" ? "warn" : "good"}>
                {readable(item.status)}
              </Pill>
            ),
          },
        ]}
        loading={loading}
        empty="No activity yet."
        emptyIcon="activity"
      />
    </div>
  )
}

function ResetPassword({ open, onClose, user }: { open: boolean; onClose: () => void; user: ProfileUser }) {
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function close() {
    if (busy) return
    setPassword("")
    setError(null)
    onClose()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await resetAdminUserPassword(user.id, password)
      setPassword("")
      onClose()
      toast.success(`${user.name} has a new password. It is not shown again.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reset the password.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Popup
      open={open}
      onClose={close}
      title="Reset password"
      note={`Sets a new password for ${user.name}. Their old one stops working.`}
      footer={
        <>
          <button type="button" className="btn btn-line" onClick={close} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="reset-password" className="btn btn-main" disabled={busy || password.length < 8}>
            {busy && <span className="spinner" />}
            {busy ? "Saving…" : "Set password"}
          </button>
        </>
      }
    >
      <form id="reset-password" onSubmit={submit} className="space-y-4">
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
        {error && <ErrorNote>{error}</ErrorNote>}
      </form>
    </Popup>
  )
}

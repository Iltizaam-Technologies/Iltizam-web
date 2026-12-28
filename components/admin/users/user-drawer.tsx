"use client"

import Link from "next/link"
import { getUserById, type UserOverviewStats } from "@/lib/admin-api"
import { ACCOUNT_TONES, formatDate, formatDateTime, readable, type AccountStatus } from "../format"
import { Icon } from "../icon"
import { Popup, useLast } from "../overlay"
import { Avatar, Bones, ErrorNote, Facts, Pill } from "../ui"
import { useLoad } from "../use-load"

export type UserRow = {
  id: string
  name: string
  email: string
  role: string
  status: AccountStatus
  joined?: string
}

export function readStats(value: unknown): UserOverviewStats | null {
  if (!value || typeof value !== "object") return null
  const stats = value as Record<string, unknown>
  return {
    goalsCount: Number(stats.goalsCount) || 0,
    goalsCompleted: Number(stats.goalsCompleted) || 0,
    habitsCount: Number(stats.habitsCount) || 0,
    journalsCount: Number(stats.journalsCount) || 0,
    taskCompletions: Number(stats.taskCompletions) || 0,
    highestHabitStreak: stats.highestHabitStreak == null ? null : Number(stats.highestHabitStreak),
    lastActivityText: typeof stats.lastActivityText === "string" ? stats.lastActivityText : null,
    lastActivityAt: stats.lastActivityAt ? String(stats.lastActivityAt) : null,
  }
}

/** A quick look at someone from the users list. */
export function UserDrawer({ user, onClose }: { user: UserRow | null; onClose: () => void }) {
  const shown = useLast(user)
  return (
    <Popup
      kind="drawer"
      open={user !== null}
      onClose={onClose}
      title={shown?.name ?? ""}
      note={<span className="break-all">{shown?.email}</span>}
      footer={
        <Link href={`/admin/users/${shown?.id}`} className="btn btn-main">
          Open full profile
          <Icon name="next" />
        </Link>
      }
    >
      {shown && <Details key={shown.id} user={shown} />}
    </Popup>
  )
}

function Details({ user }: { user: UserRow }) {
  const { data, error, reload } = useLoad(user.id, () => getUserById(user.id))
  const stats = readStats(data?.stats)
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar name={user.name} large />
        <div className="flex flex-wrap gap-2">
          <Pill tone={ACCOUNT_TONES[user.status]}>{user.status}</Pill>
          <Pill>{readable(user.role)}</Pill>
        </div>
      </div>
      <Facts items={[["Joined", formatDate(user.joined)]]} />
      <section>
        <h3 className="font-bold">In the app</h3>
        {error ? (
          <ErrorNote className="mt-3" onRetry={reload}>
            {error}
          </ErrorNote>
        ) : !data ? (
          <div className="mt-4">
            <Bones rows={4} />
          </div>
        ) : (
          <div className="fade-in">
            <Facts
              items={[
                ["Goals", stats?.goalsCount ?? 0],
                ["Goals completed", stats?.goalsCompleted ?? 0],
                ["Habits", stats?.habitsCount ?? 0],
                ["Tasks completed", stats?.taskCompletions ?? 0],
                ["Longest habit streak", stats?.highestHabitStreak == null ? "—" : `${stats.highestHabitStreak} days`],
              ]}
            />
            <div className="mt-4 rounded-xl bg-muted p-4 text-[0.9375rem]">
              <p className="text-sm text-muted-foreground">Latest activity</p>
              <p className="mt-1 break-words font-semibold">{stats?.lastActivityText ?? "Nothing yet"}</p>
              {stats?.lastActivityAt && (
                <p className="mt-1 text-sm text-muted-foreground">{formatDateTime(stats.lastActivityAt)}</p>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

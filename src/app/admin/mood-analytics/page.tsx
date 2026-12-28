"use client"

import { useState } from "react"
import { ChartPanel } from "../../../../components/admin/charts"
import { DataTable } from "../../../../components/admin/data-table"
import { accountStatus, type Tone } from "../../../../components/admin/format"
import { Icon, type AdminIconName } from "../../../../components/admin/icon"
import { Bones, Empty, ErrorNote, PageHeader, Panel, Pill, Progress, Stat, StatGrid } from "../../../../components/admin/ui"
import { useLoad } from "../../../../components/admin/use-load"
import { UserDrawer, type UserRow } from "../../../../components/admin/users/user-drawer"
import {
  getMoodDistribution,
  getMoodRiskFlags,
  getMoodSummary,
  getMoodTrends,
  getUserById,
  type MoodRiskFlag,
} from "@/lib/admin-api"

const MOOD_ICONS: Record<string, AdminIconName> = {
  Low: "mood-low",
  Neutral: "mood-neutral",
  Good: "mood-good",
  "Very Happy": "mood-great",
}

const RISK_TONES: Record<MoodRiskFlag["riskLevel"], Tone> = { Low: "good", Medium: "warn", High: "bad" }

/** Server days are in UTC, so they are read as UTC to stay on the same day. */
const shortDay = (date: string) => {
  const day = new Date(`${date}T00:00:00Z`)
  return Number.isNaN(day.getTime()) ? date : day.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
}

export default function MoodPage() {
  const summary = useLoad("summary", getMoodSummary)
  const trends = useLoad("trends", getMoodTrends)
  const spread = useLoad("spread", getMoodDistribution)
  const flags = useLoad("flags", () => getMoodRiskFlags(20))
  const [opened, setOpened] = useState<UserRow | null>(null)
  const [openError, setOpenError] = useState<string | null>(null)

  const waiting = summary.loading && !summary.data
  const worrying = flags.data?.filter((flag) => flag.riskLevel !== "Low").length
  const moods = spread.data ?? []
  const positive = moods
    .filter((mood) => mood.label === "Good" || mood.label === "Very Happy")
    .reduce((sum, mood) => sum + mood.percentage, 0)

  async function open(flag: MoodRiskFlag) {
    setOpenError(null)
    try {
      const user = await getUserById(flag.userId)
      setOpened({
        id: flag.userId,
        name: flag.user,
        email: typeof user.email === "string" ? user.email : "—",
        role: typeof user.role === "string" ? user.role : "user",
        status: accountStatus(user.adminAccountStatus),
        joined: typeof user.createdAt === "string" ? user.createdAt : undefined,
      })
    } catch (err) {
      setOpenError(err instanceof Error ? err.message : "Could not open this person.")
    }
  }

  return (
    <>
      <PageHeader title="Mood" note="How people say they feel, and who may need some care." />
      {summary.error && <ErrorNote onRetry={summary.reload}>{summary.error}</ErrorNote>}
      <StatGrid>
        <Stat
          icon="mood-good"
          label="Average mood"
          value={summary.data ? `${summary.data.averageMood ?? "—"} / 5` : null}
          loading={waiting}
          note="Across everyone"
        />
        <Stat
          icon="calendar"
          label="Happiest day"
          value={summary.data?.happiestDay ?? null}
          loading={waiting}
          note="Highest average mood"
        />
        <Stat
          icon="alert"
          label="May need care"
          value={worrying ?? null}
          loading={flags.loading && !flags.data}
          note="Medium or high risk, listed below"
        />
        <Stat
          icon="activity"
          label="People logging moods"
          value={summary.data ? (summary.data.engagementRate ?? 0) : null}
          suffix="%"
          loading={waiting}
          note="Of all users"
        />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartPanel
          title="Mood over 30 days"
          note="Daily average, from 1 (low) to 5 (very happy)"
          kind="line"
          names={["Day", "Average mood"]}
          points={(trends.data ?? []).map((point) => ({ label: point.date, value: point.mood }))}
          loading={trends.loading}
          error={trends.error}
          onRetry={trends.reload}
          empty="Nobody logged a mood in the last 30 days."
          domain={[0, 5]}
          formatLabel={shortDay}
        />
        <Panel title="How moods are spread" note="Share of all logged moods">
          {spread.error ? (
            <ErrorNote onRetry={spread.reload}>{spread.error}</ErrorNote>
          ) : !spread.data ? (
            <Bones rows={4} />
          ) : !moods.some((mood) => mood.percentage > 0) ? (
            <Empty icon="heart">No moods logged yet.</Empty>
          ) : (
            <>
              <ul className="space-y-5">
                {moods.map((mood) => (
                  <li key={mood.label}>
                    <p className="mb-1.5 flex items-center gap-2 font-semibold">
                      <Icon name={MOOD_ICONS[mood.label] ?? "heart"} className="text-primary" />
                      {mood.label === "Very Happy" ? "Very happy" : mood.label}
                    </p>
                    <Progress value={mood.percentage} label={mood.label} />
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-muted p-4 text-sm">
                <strong>{positive}%</strong> of moods are good or very happy.
              </p>
            </>
          )}
        </Panel>
      </div>

      <Panel title="People to look out for" note="Based on the moods they logged in the last 14 days" flush>
        {(flags.error || openError) && (
          <ErrorNote onRetry={flags.error ? flags.reload : undefined} className="mx-5 mb-5 sm:mx-6">
            {flags.error ?? openError}
          </ErrorNote>
        )}
        {!flags.error && (
          <DataTable
            label="People to look out for"
            rows={flags.data ?? []}
            rowKey={(flag) => flag.userId}
            onOpen={(flag) => void open(flag)}
            columns={[
              { head: "Name", cell: (flag) => flag.user },
              // The server puts an emoji in front of the number.
              { head: "Average mood", cell: (flag) => `${flag.lastMood.replace(/[^\d.]/g, "") || "—"} / 5` },
              { head: "Trend", cell: (flag) => flag.trend },
              {
                head: "Risk",
                cell: (flag) => <Pill tone={RISK_TONES[flag.riskLevel] ?? "plain"}>{flag.riskLevel}</Pill>,
              },
            ]}
            loading={flags.loading}
            empty="Nobody logged a mood in the last 14 days."
            emptyIcon="heart"
          />
        )}
      </Panel>
      <UserDrawer user={opened} onClose={() => setOpened(null)} />
    </>
  )
}

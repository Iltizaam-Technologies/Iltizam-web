"use client"

import { useState } from "react"
import { MonthlyReviews, WeeklyReports, YearlyWraps } from "../../../../components/admin/reports/tables"
import { Icon } from "../../../../components/admin/icon"
import { Bones, Empty, ErrorNote, PageHeader, Panel, Stat, StatGrid, Tabs } from "../../../../components/admin/ui"
import { useLoad } from "../../../../components/admin/use-load"
import { getReportsInsights, getReportsSummary } from "@/lib/admin-api"

const TABS = [
  { key: "weekly", label: "By week" },
  { key: "monthly", label: "By month" },
  { key: "yearly", label: "By year" },
] as const

export default function ReportsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("weekly")
  const { data: summary, error, loading, reload } = useLoad("summary", getReportsSummary)
  const insights = useLoad("insights", getReportsInsights)
  const waiting = loading && !summary
  /** A number the server left out counts as none, but only once it has answered. */
  const count = (value?: number) => (summary ? (value ?? 0) : null)

  return (
    <>
      <PageHeader title="Reports" note="What people get done, by week, month and year." />
      {error && <ErrorNote onRetry={reload}>{error}</ErrorNote>}
      <StatGrid>
        <Stat
          icon="report"
          label="Journals, last 7 days"
          value={count(summary?.journalsLast7Days)}
          loading={waiting}
          note={
            summary &&
            `${summary.taskCompletionsLast7Days ?? 0} tasks completed, ${summary.activeUsersLast7Days ?? 0} people active`
          }
        />
        <Stat icon="calendar" label="Journals, last 30 days" value={count(summary?.journalsLast30Days)} loading={waiting} />
        <Stat icon="check" label="Tasks completed this year" value={count(summary?.taskCompletionsThisYear)} loading={waiting} />
        <Stat
          icon="chart"
          label="Tasks marked complete"
          value={count(summary?.averageTaskCompletionRate)}
          suffix="%"
          loading={waiting}
          note={summary && `${summary.goalsCompleted ?? 0} of ${summary.goalsTotal ?? 0} goals completed`}
        />
      </StatGrid>

      <section className="panel overflow-hidden p-5 sm:p-6" aria-label="Reports">
        <Tabs label="Reports" items={TABS} value={tab} onChange={setTab}>
          {tab === "weekly" ? <WeeklyReports /> : tab === "monthly" ? <MonthlyReviews /> : <YearlyWraps />}
        </Tabs>
      </section>

      <Panel title="What the records show">
        {insights.error ? (
          <ErrorNote onRetry={insights.reload}>{insights.error}</ErrorNote>
        ) : !insights.data ? (
          <Bones rows={4} />
        ) : !insights.data.length ? (
          <Empty icon="idea">There is not enough activity to say anything yet.</Empty>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {insights.data.map((insight, index) => (
              <li key={index} className="flex gap-3 rounded-xl bg-muted p-4">
                <Icon name="idea" size={22} className="mt-0.5 flex-none text-primary" />
                <div className="min-w-0">
                  <p className="break-words font-semibold">{insight.text}</p>
                  {insight.impact && <p className="mt-1 text-sm text-muted-foreground">{insight.impact}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  )
}

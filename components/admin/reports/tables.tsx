"use client"

import type { ReactNode } from "react"
import {
  getReportsMonthly,
  getReportsWeekly,
  getReportsYearly,
  type MonthlyReportItem,
  type WeeklyReportItem,
} from "@/lib/admin-api"
import { DataTable, type Column } from "../data-table"
import type { Tone } from "../format"
import { Bones, Empty, ErrorNote, Facts, Pill } from "../ui"
import { useLoad } from "../use-load"

/** Lets a table reach the edges of the panel its tab is in. */
function Edges({ note, children }: { note: ReactNode; children: ReactNode }) {
  return (
    <>
      <p className="mb-5 text-sm text-muted-foreground">{note}</p>
      <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">{children}</div>
    </>
  )
}

const WEEK_TONES: Record<string, Tone> = { Journaled: "good", Completed: "good", Skipped: "bad" }

const WEEKLY: [Column<WeeklyReportItem>, ...Column<WeeklyReportItem>[]] = [
  { head: "Name", cell: (row) => row.user },
  { head: "Week", cell: (row) => row.weekRange, className: "whitespace-nowrap" },
  { head: "Tasks completed", cell: (row) => row.tasksCompleted, className: "tabular-nums" },
  { head: "Average mood", cell: (row) => row.averageMood },
  { head: "Status", cell: (row) => <Pill tone={WEEK_TONES[row.status]}>{row.status}</Pill> },
]

export function WeeklyReports() {
  const { data, error, loading, reload } = useLoad("weekly", () => getReportsWeekly({ page: 1, limit: 20 }))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  return (
    <Edges note="One row for each person and week, Monday to Sunday, with a journal entry or a completed task.">
      <DataTable
        label="By week"
        rows={data?.items ?? []}
        rowKey={(row) => row.id}
        columns={WEEKLY}
        loading={loading}
        empty="No journal entries or completed tasks yet."
        emptyIcon="report"
      />
    </Edges>
  )
}

const MOOD_TONES: Record<string, Tone> = { Improving: "good", Declining: "bad" }

const MONTHLY: [Column<MonthlyReportItem>, ...Column<MonthlyReportItem>[]] = [
  { head: "Name", cell: (row) => row.user },
  { head: "Month", cell: (row) => row.month, className: "whitespace-nowrap" },
  { head: "Goals completed", cell: (row) => row.goalsAchieved, className: "tabular-nums" },
  { head: "Mood", cell: (row) => <Pill tone={MOOD_TONES[row.moodTrend]}>{row.moodTrend}</Pill> },
  { head: "AI summary", cell: (row) => row.aiSummary },
]

export function MonthlyReviews() {
  const { data, error, loading, reload } = useLoad("monthly", () => getReportsMonthly({ page: 1, limit: 20 }))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  return (
    <Edges note={data?.note ?? "Worked out from journals, completed tasks and completed goals."}>
      <DataTable
        label="By month"
        rows={data?.items ?? []}
        rowKey={(row) => row.id}
        columns={MONTHLY}
        loading={loading}
        empty="No monthly activity yet."
        emptyIcon="report"
      />
    </Edges>
  )
}

export function YearlyWraps() {
  const { data, error, reload } = useLoad("yearly", () => getReportsYearly({ page: 1, limit: 24 }))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <Bones rows={5} />
  return (
    <>
      <p className="mb-5 text-sm text-muted-foreground">{data.note ?? "Completed tasks and journal moods, by year."}</p>
      {!data.items?.length ? (
        <Empty icon="report">No yearly activity yet.</Empty>
      ) : (
        <ul className="arrive grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.items.map((wrap) => (
            <li key={wrap.id} className="panel panel-lift p-5">
              <p className="title text-3xl text-primary">{wrap.year}</p>
              <p className="mt-1 break-words text-lg font-bold">{wrap.user}</p>
              <div className="mt-3 border-t border-border">
                <Facts
                  items={[
                    ["Activity", wrap.topStat],
                    ["Mood", wrap.moodHighlight],
                  ]}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

"use client"

import { useState } from "react"
import { DataTable, FilterBar } from "../../../../components/admin/data-table"
import { GOAL_CATEGORIES, GOAL_TONES, formatDate, goalStatus, readable } from "../../../../components/admin/format"
import { GoalDrawer } from "../../../../components/admin/goals/goal-drawer"
import { ErrorNote, PageHeader, Pill, Progress, Stat, StatGrid } from "../../../../components/admin/ui"
import { useLoad } from "../../../../components/admin/use-load"
import { getAdminGoals, getAdminStats } from "@/lib/admin-api"
import { useDebounced } from "@/lib/use-debounced"

export default function GoalsPage() {
  const [searchText, setSearchText] = useState("")
  const search = useDebounced(searchText.trim())
  const [category, setCategory] = useState("all")
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)
  const [openedId, setOpenedId] = useState<string | null>(null)

  const stats = useLoad("stats", getAdminStats)
  const { data, error, loading, reload } = useLoad([page, category, status, search].join("|"), () =>
    getAdminGoals({
      page,
      limit: 10,
      status: status === "all" ? undefined : status,
      category: category === "all" ? undefined : category,
      search: search || undefined,
    })
  )

  /** Every filter starts again from the first page. */
  const from1 = (set: (value: string) => void) => (value: string) => {
    setPage(1)
    set(value)
  }
  const content = stats.data?.content
  const waiting = stats.loading && !content

  return (
    <>
      <PageHeader title="Goals" note="Every goal people have set. Open one to see its tasks and progress." />
      {stats.error && <ErrorNote onRetry={stats.reload}>{stats.error}</ErrorNote>}
      <StatGrid>
        <Stat icon="goal" label="All goals" value={content?.goals ?? null} loading={waiting} />
        <Stat icon="activity" label="In progress" value={content ? (content.goalsActive ?? 0) : null} loading={waiting} />
        <Stat icon="check" label="Completed" value={content ? (content.goalsCompleted ?? 0) : null} loading={waiting} />
        <Stat icon="archive" label="Archived" value={content ? (content.goalsPaused ?? 0) : null} loading={waiting} />
      </StatGrid>
      {error && <ErrorNote onRetry={reload}>{error}</ErrorNote>}
      <section className="panel overflow-hidden pt-5" aria-label="Goals">
        <div className="pb-5">
          <FilterBar
            search={searchText}
            onSearch={from1(setSearchText)}
            placeholder="Goal or person"
            filters={[
              {
                label: "Category",
                value: category,
                onChange: from1(setCategory),
                options: [["all", "All categories"], ...GOAL_CATEGORIES.map((c): [string, string] => [c, readable(c)])],
              },
              {
                label: "Status",
                value: status,
                onChange: from1(setStatus),
                options: [["all", "All statuses"], ["active", "In Progress"], ["completed", "Completed"], ["paused", "Archived"]],
              },
            ]}
          />
        </div>
        {!error && (
          <DataTable
            label="Goals"
            rows={data?.items ?? []}
            rowKey={(goal) => goal._id}
            onOpen={(goal) => setOpenedId(goal._id)}
            columns={[
              { head: "Goal", cell: (goal) => <span className="break-words">{goal.title || "—"}</span> },
              {
                head: "Owner",
                cell: (goal) => goal.userName ?? (typeof goal.userId === "object" ? goal.userId?.name : null) ?? "—",
              },
              { head: "Category", cell: (goal) => readable(goal.category || "personal") },
              {
                head: "Progress",
                cell: (goal) => <Progress value={goal.progress ?? 0} label={`Progress on ${goal.title}`} />,
                className: "min-w-36",
              },
              {
                head: "Status",
                cell: (goal) => <Pill tone={GOAL_TONES[goalStatus(goal.status)]}>{goalStatus(goal.status)}</Pill>,
              },
              {
                head: "Created",
                cell: (goal) => formatDate(goal.createdAt),
                className: "whitespace-nowrap text-muted-foreground",
              },
            ]}
            loading={loading}
            empty="No goals match this search."
            emptyIcon="goal"
            pager={{ page, totalPages: data?.pagination?.totalPages ?? 1, onChange: setPage }}
          />
        )}
      </section>
      <GoalDrawer goalId={openedId} onClose={() => setOpenedId(null)} />
    </>
  )
}

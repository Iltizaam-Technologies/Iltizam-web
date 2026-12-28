"use client"

import { ChartPanel } from "../../../../components/admin/charts"
import { DataTable } from "../../../../components/admin/data-table"
import { formatTimeAgo } from "../../../../components/admin/format"
import { ErrorNote, PageHeader, Panel, Stat, StatGrid } from "../../../../components/admin/ui"
import { useLoad } from "../../../../components/admin/use-load"
import { getActivityMetrics, getAdminStats, getRecentActivity, getUserGrowth } from "@/lib/admin-api"

export default function AdminDashboard() {
  const stats = useLoad("stats", getAdminStats)
  const growth = useLoad("growth", getUserGrowth)
  const activity = useLoad("activity", getActivityMetrics)
  const recent = useLoad("recent", () => getRecentActivity(20))

  const users = stats.data?.users
  const content = stats.data?.content

  return (
    <>
      <PageHeader title="Dashboard" note="How many people use ILTIZAAM, and what they have been doing." />

      {stats.error && <ErrorNote onRetry={stats.reload}>{stats.error}</ErrorNote>}
      <StatGrid>
        <Stat
          icon="users"
          label="Total users"
          value={users?.total ?? null}
          loading={stats.loading && !users}
          note={users?.signupsThisWeek != null && `${users.signupsThisWeek.toLocaleString()} new this week`}
        />
        <Stat
          icon="activity"
          label="Active users"
          value={users?.active ?? null}
          loading={stats.loading && !users}
          note="On a trial or paid plan, or with an active goal or habit"
        />
        <Stat icon="goal" label="Goals" value={content?.goals ?? null} loading={stats.loading && !content} />
        <Stat icon="repeat" label="Habits" value={content?.habits ?? null} loading={stats.loading && !content} />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartPanel
          title="New users"
          note="People who joined, by month"
          kind="bars"
          names={["Month", "New users"]}
          points={(growth.data ?? []).map((g) => ({ label: g.month, value: g.usersRegistered ?? 0 }))}
          loading={growth.loading}
          error={growth.error}
          onRetry={growth.reload}
          empty="Nobody has joined in the last 12 months."
        />
        <ChartPanel
          title="Activity this week"
          note="Goals created and tasks completed, by day"
          kind="bars"
          names={["Day", "Activity"]}
          points={(activity.data ?? []).map((a) => ({ label: a.day, value: a.activity ?? 0 }))}
          loading={activity.loading}
          error={activity.error}
          onRetry={activity.reload}
          empty="No activity in the last 7 days."
        />
      </div>

      <Panel title="Recent activity" flush>
        {recent.error ? (
          <ErrorNote onRetry={recent.reload} className="mx-5 mb-5 sm:mx-6 sm:mb-6">
            {recent.error}
          </ErrorNote>
        ) : (
          <DataTable
            label="Recent activity"
            rows={(recent.data ?? []).map((item, index) => ({ ...item, key: String(index) }))}
            rowKey={(item) => item.key}
            columns={[
              { head: "User", cell: (item) => item.user ?? "—" },
              { head: "Activity", cell: (item) => item.description ?? "—" },
              { head: "When", cell: (item) => formatTimeAgo(item.time), className: "whitespace-nowrap text-muted-foreground" },
            ]}
            loading={recent.loading}
            empty="No recent activity."
            emptyIcon="activity"
          />
        )}
      </Panel>
    </>
  )
}

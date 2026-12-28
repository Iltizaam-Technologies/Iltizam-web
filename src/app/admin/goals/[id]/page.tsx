"use client"

import { useParams } from "next/navigation"
import { GOAL_TONES, formatDate, formatDateTime, goalStatus, readable } from "../../../../../components/admin/format"
import { AdminNotes } from "../../../../../components/admin/goals/admin-notes"
import { TaskList, goalOwner } from "../../../../../components/admin/goals/goal-parts"
import { Icon } from "../../../../../components/admin/icon"
import { Avatar, Bones, ErrorNote, Facts, Panel, Pill, Progress, TextLink } from "../../../../../components/admin/ui"
import { useLoad } from "../../../../../components/admin/use-load"
import { getAdminGoalById, getGoalActivity } from "@/lib/admin-api"

export default function GoalPage() {
  const { id } = useParams<{ id: string }>()
  const { data: goal, error, reload } = useLoad(id, () => getAdminGoalById(id))

  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!goal) {
    return (
      <div className="panel p-6">
        <Bones rows={8} />
      </div>
    )
  }

  const status = goalStatus(goal.status)
  const owner = goalOwner(goal)
  const tasks = goal.tasks ?? []

  return (
    <>
      <header className="panel p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <Pill tone={GOAL_TONES[status]}>{status}</Pill>
          <Pill>{readable(goal.category || "personal")}</Pill>
        </div>
        <h1 className="title mt-3 break-words text-[clamp(1.6rem,1.3rem+1.2vw,2.25rem)]">{goal.title ?? "—"}</h1>
        <p className="mt-2 max-w-3xl whitespace-pre-wrap break-words text-muted-foreground">
          {goal.description || "No description."}
        </p>
        <div className="mt-5 max-w-xl">
          <Progress value={goal.progress ?? 0} label="Progress" />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel title="Tasks" note={`${tasks.filter((task) => task.completed).length} of ${tasks.length} done`}>
            <TaskList tasks={tasks} />
          </Panel>
          <AdminNotes goalId={id} />
        </div>
        <div className="space-y-6">
          <Panel title="Owner">
            <div className="flex items-center gap-3">
              <Avatar name={owner.name} />
              <div className="min-w-0">
                <p className="break-words font-semibold">
                  {owner.id ? <TextLink href={`/admin/users/${owner.id}`}>{owner.name}</TextLink> : owner.name}
                </p>
                {owner.email && <p className="break-all text-sm text-muted-foreground">{owner.email}</p>}
              </div>
            </div>
            <div className="mt-4 border-t border-border">
              <Facts
                items={[
                  ["Started", formatDate(goal.createdAt)],
                  ["Target date", formatDate(goal.targetDate)],
                ]}
              />
            </div>
          </Panel>
          <Timeline goalId={id} />
        </div>
      </div>
    </>
  )
}

const EVENT_ICONS = { created: "goal", updated: "plus", progress: "check" } as const

function Timeline({ goalId }: { goalId: string }) {
  const { data, error, reload } = useLoad(goalId, () => getGoalActivity(goalId))
  return (
    <Panel title="Timeline">
      {error ? (
        <ErrorNote onRetry={reload}>{error}</ErrorNote>
      ) : !data ? (
        <Bones rows={4} />
      ) : !data.length ? (
        <p className="text-muted-foreground">Nothing has happened on this goal yet.</p>
      ) : (
        <ol className="arrive">
          {data.map((event) => (
            <li key={event.id} className="relative flex gap-3 pb-6 last:pb-0">
              {/* The line down to the next one. */}
              <span aria-hidden="true" className="absolute bottom-0 left-[1.1rem] top-9 w-px bg-border [li:last-child>&]:hidden" />
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-muted">
                <Icon name={EVENT_ICONS[event.type] ?? "plus"} size={18} />
              </span>
              <div className="min-w-0 pt-1 text-[0.9375rem]">
                <p className="break-words font-semibold">{event.text}</p>
                <p className="text-sm text-muted-foreground">{formatDateTime(event.timestamp)}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}

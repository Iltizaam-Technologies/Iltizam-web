"use client"

import Link from "next/link"
import { getAdminGoalById } from "@/lib/admin-api"
import { GOAL_TONES, formatDate, goalStatus, readable } from "../format"
import { Icon } from "../icon"
import { Popup, useLast } from "../overlay"
import { Bones, ErrorNote, Facts, Pill, Progress } from "../ui"
import { useLoad } from "../use-load"
import { TaskList, goalOwner } from "./goal-parts"

/** A quick look at a goal from a list. */
export function GoalDrawer({ goalId, onClose }: { goalId: string | null; onClose: () => void }) {
  const shown = useLast(goalId)
  return (
    <Popup
      kind="drawer"
      open={goalId !== null}
      onClose={onClose}
      title="Goal"
      footer={
        <Link href={`/admin/goals/${shown}`} className="btn btn-main">
          Open full details
          <Icon name="next" />
        </Link>
      }
    >
      {shown && <Details key={shown} goalId={shown} />}
    </Popup>
  )
}

function Details({ goalId }: { goalId: string }) {
  const { data: goal, error, reload } = useLoad(goalId, () => getAdminGoalById(goalId))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!goal) return <Bones rows={7} />
  const status = goalStatus(goal.status)
  return (
    <div className="fade-in space-y-6">
      <div>
        <h3 className="title break-words text-2xl">{goal.title}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill tone={GOAL_TONES[status]}>{status}</Pill>
          <Pill>{readable(goal.category || "personal")}</Pill>
        </div>
      </div>
      {goal.description && <p className="whitespace-pre-wrap break-words">{goal.description}</p>}
      <Progress value={goal.progress ?? 0} label="Progress" />
      <Facts
        items={[
          ["Owner", goalOwner(goal).name],
          ["Started", formatDate(goal.createdAt)],
          ["Target date", formatDate(goal.targetDate)],
        ]}
      />
      <section>
        <h4 className="mb-3 font-bold">Tasks</h4>
        <TaskList tasks={goal.tasks ?? []} />
      </section>
    </div>
  )
}

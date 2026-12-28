import type { AdminGoalDetail } from "@/lib/admin-api"
import { formatDate } from "../format"
import { Icon } from "../icon"

/** Who a goal belongs to. Servers of different ages send this in different places. */
export function goalOwner(goal: AdminGoalDetail): { id?: string; name: string; email?: string } {
  const user = typeof goal.userId === "object" ? goal.userId : undefined
  return {
    id: typeof goal.userId === "string" ? goal.userId : (user?._id ?? goal.owner?._id),
    name: goal.userName ?? goal.owner?.name ?? user?.name ?? "—",
    email: goal.userEmail ?? goal.owner?.email ?? user?.email,
  }
}

export function TaskList({ tasks }: { tasks: AdminGoalDetail["tasks"] }) {
  if (!tasks.length) return <p className="text-muted-foreground">No tasks for this goal.</p>
  return (
    <ul className="divide-y divide-border">
      {tasks.map((task) => (
        <li key={task._id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
          <Icon
            name={task.completed ? "check" : "circle"}
            className={`mt-0.5 flex-none ${task.completed ? "text-[var(--good)]" : "text-muted-foreground"}`}
          />
          <div className="min-w-0 text-[0.9375rem]">
            <p className={`break-words font-semibold ${task.completed ? "text-muted-foreground line-through" : ""}`}>
              {task.title ?? "—"}
            </p>
            <p className="text-sm text-muted-foreground">
              {task.completed ? "Done" : "Not done"}
              {task.dueDate && `, due ${formatDate(task.dueDate)}`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

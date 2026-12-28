"use client"

import { getUserFinancialGoals } from "@/lib/admin-api"
import { formatDate, formatMoney } from "../format"
import { Bones, Empty, ErrorNote, Progress } from "../ui"
import { useLoad } from "../use-load"

export function SavingsTab({ userId }: { userId: string }) {
  const { data, error, reload } = useLoad(userId, () => getUserFinancialGoals(userId))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <Bones rows={5} />
  if (!data.items?.length) return <Empty icon="wallet">No savings goals yet.</Empty>

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-x-10 gap-y-4 rounded-xl bg-muted p-5">
        {(data.totalsByCurrency ?? []).map((total) => (
          <div key={total.currency}>
            <p className="text-sm text-muted-foreground">Saved in {total.currency}</p>
            <p className="text-2xl font-bold tabular-nums">{formatMoney(total.currentSaved, total.currency)}</p>
            <p className="text-sm text-muted-foreground">of {formatMoney(total.targetAmount, total.currency)}</p>
          </div>
        ))}
      </div>
      <ul className="arrive grid gap-4 lg:grid-cols-2">
        {data.items.map((goal) => {
          const target = Number(goal.targetAmount) || 0
          const saved = Number(goal.currentSaved) || 0
          return (
            <li key={goal.id} className="panel p-5">
              <p className="break-words font-semibold">{goal.title}</p>
              <p className="mb-3 mt-1 text-sm text-muted-foreground">
                {formatMoney(saved, goal.currency)} of {formatMoney(target, goal.currency)}
                {goal.deadline && `, by ${formatDate(goal.deadline)}`}
              </p>
              <Progress value={target > 0 ? (saved / target) * 100 : 0} label={`Saved for ${goal.title}`} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

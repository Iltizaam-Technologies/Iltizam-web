"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { createUserGoal, getUserGoals } from "@/lib/admin-api"
import { GOAL_CATEGORIES, GOAL_TONES, goalStatus, readable } from "../format"
import { GoalDrawer } from "../goals/goal-drawer"
import { Icon } from "../icon"
import { Popup } from "../overlay"
import { Bones, Empty, ErrorNote, Field, Pill, Progress } from "../ui"
import { useLoad } from "../use-load"

export function GoalsTab({ userId }: { userId: string }) {
  const { data, error, reload } = useLoad(userId, () => getUserGoals(userId, { page: 1, limit: 100 }))
  const [adding, setAdding] = useState(false)
  const [openedId, setOpenedId] = useState<string | null>(null)
  const goals = data?.items ?? []

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">People can have as many goals as they need.</p>
        <button type="button" className="btn btn-main" onClick={() => setAdding(true)}>
          <Icon name="plus" />
          Add a goal
        </button>
      </div>

      {error ? (
        <ErrorNote onRetry={reload}>{error}</ErrorNote>
      ) : !data ? (
        <Bones rows={5} />
      ) : goals.length === 0 ? (
        <Empty icon="goal">No goals yet.</Empty>
      ) : (
        <ul className="arrive grid gap-4 lg:grid-cols-2">
          {goals.map((goal) => {
            const status = goalStatus(goal.status)
            return (
              <li key={goal._id}>
                <button
                  type="button"
                  onClick={() => setOpenedId(goal._id)}
                  className="panel panel-lift block h-full w-full cursor-pointer p-5 text-left"
                >
                  <span className="block break-words font-semibold">{goal.title}</span>
                  <span className="mb-4 mt-2 flex flex-wrap gap-2">
                    <Pill tone={GOAL_TONES[status]}>{status}</Pill>
                    <Pill>{readable(goal.category || "personal")}</Pill>
                  </span>
                  <Progress value={goal.progress ?? 0} label={`Progress on ${goal.title}`} />
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <AddGoal open={adding} onClose={() => setAdding(false)} userId={userId} onAdded={reload} />
      <GoalDrawer goalId={openedId} onClose={() => setOpenedId(null)} />
    </div>
  )
}

const BLANK = { title: "", description: "", category: "personal", targetDate: "" }

function AddGoal({
  open,
  onClose,
  userId,
  onAdded,
}: {
  open: boolean
  onClose: () => void
  userId: string
  onAdded: () => void
}) {
  const [goal, setGoal] = useState(BLANK)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const change = (part: Partial<typeof BLANK>) => setGoal((last) => ({ ...last, ...part }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    const title = goal.title.trim()
    if (!title) return setError("Give the goal a title.")
    setBusy(true)
    setError(null)
    try {
      await createUserGoal(userId, {
        title,
        description: goal.description.trim() || undefined,
        category: goal.category,
        targetDate: goal.targetDate || undefined,
        status: "active",
      })
      setGoal(BLANK)
      onClose()
      onAdded()
      toast.success("Goal added.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add the goal.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Popup
      kind="drawer"
      open={open}
      onClose={() => !busy && onClose()}
      title="Add a goal"
      note="It is added to this person's account."
      footer={
        <>
          <button type="button" className="btn btn-line" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="add-goal" className="btn btn-main" disabled={busy}>
            {busy && <span className="spinner" />}
            {busy ? "Adding…" : "Add goal"}
          </button>
        </>
      }
    >
      <form id="add-goal" onSubmit={submit} className="space-y-5">
        <Field label="Title">
          {(ids) => (
            <input
              {...ids}
              className="field"
              value={goal.title}
              onChange={(event) => change({ title: event.target.value })}
              required
            />
          )}
        </Field>
        <Field label="Description (optional)">
          {(ids) => (
            <textarea
              {...ids}
              className="field"
              rows={4}
              value={goal.description}
              onChange={(event) => change({ description: event.target.value })}
            />
          )}
        </Field>
        <Field label="Category">
          {(ids) => (
            <select
              {...ids}
              className="field"
              value={goal.category}
              onChange={(event) => change({ category: event.target.value })}
            >
              {GOAL_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {readable(category)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Target date (optional)">
          {(ids) => (
            <input
              {...ids}
              type="date"
              className="field"
              value={goal.targetDate}
              onChange={(event) => change({ targetDate: event.target.value })}
            />
          )}
        </Field>
        {error && <ErrorNote>{error}</ErrorNote>}
      </form>
    </Popup>
  )
}

"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { getCommunityReports, resolveCommunityReport, type CommunityReportItem } from "@/lib/admin-api"
import { formatDateTime } from "../format"
import { Icon } from "../icon"
import { Confirm, useLast } from "../overlay"
import { Bones, Empty, ErrorNote, Pager, Pill } from "../ui"
import { useLoad } from "../use-load"

export function CommunityReports() {
  const [page, setPage] = useState(1)
  const { data, error, loading, reload } = useLoad(String(page), () => getCommunityReports(page))
  const [removing, setRemoving] = useState<CommunityReportItem | null>(null)
  const [keepingId, setKeepingId] = useState<string | null>(null)
  const [keepError, setKeepError] = useState<string | null>(null)
  const asked = useLast(removing)
  const items = data?.items ?? []

  useEffect(() => {
    // Dealing with the last item on a page leaves it empty.
    if (!loading && data && data.items.length === 0 && page > 1) setPage(page - 1)
  }, [data, loading, page])

  async function keep(item: CommunityReportItem) {
    setKeepingId(item.itemId)
    setKeepError(null)
    try {
      await resolveCommunityReport(item.type, item.itemId, "keep")
      toast.success(`The ${item.type} stays, and its reports are closed.`)
      reload()
    } catch (err) {
      setKeepError(err instanceof Error ? err.message : "Could not save. Try again.")
    } finally {
      setKeepingId(null)
    }
  }

  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <Bones rows={6} />

  return (
    <div>
      {keepError && <ErrorNote className="mb-4">{keepError}</ErrorNote>}
      {items.length === 0 ? (
        <Empty icon="check">No reports waiting.</Empty>
      ) : (
        <ul className="arrive grid gap-4 xl:grid-cols-2" aria-busy={loading}>
          {items.map((item) => (
            <li key={item.itemId} className="panel flex flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <Pill tone="brand">{item.type === "post" ? "Post" : "Comment"}</Pill>
                <span>
                  by <span className="font-semibold text-foreground">{item.author.name}</span>
                </span>
              </div>
              <h2 className="mt-3 break-words font-bold">
                {item.type === "post" ? item.title : <>On “{item.title}”</>}
              </h2>
              <p className="mt-1 whitespace-pre-wrap break-words">{item.content}</p>
              <div className="mb-5 mt-4 rounded-xl bg-muted p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <Icon name="flag" size={18} />
                  {item.reports.length === 1 ? "1 report" : `${item.reports.length} reports`}
                </p>
                <ul className="mt-2 space-y-2">
                  {item.reports.map((report, index) => (
                    <li key={index} className="break-words">
                      <span className="font-semibold">{report.reason}</span>
                      {report.details && <>: “{report.details}”</>}
                      <span className="block text-muted-foreground">{formatDateTime(report.createdAt)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-danger-soft flex-1 whitespace-nowrap"
                  onClick={() => setRemoving(item)}
                  disabled={keepingId !== null}
                >
                  <Icon name="trash" />
                  Remove {item.type}
                </button>
                <button
                  type="button"
                  className="btn btn-line flex-1 whitespace-nowrap"
                  onClick={() => void keep(item)}
                  disabled={keepingId !== null}
                >
                  {keepingId === item.itemId ? <span className="spinner" /> : <Icon name="check" />}
                  Keep {item.type}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 empty:hidden">
        <Pager page={page} totalPages={data.pagination.totalPages} onChange={setPage} />
      </div>

      <Confirm
        open={removing !== null}
        onClose={() => setRemoving(null)}
        title={`Remove this ${asked?.type ?? "post"}?`}
        confirmLabel={`Remove ${asked?.type ?? "post"}`}
        busyLabel="Removing…"
        danger
        onConfirm={async () => {
          if (!asked) return
          await resolveCommunityReport(asked.type, asked.itemId, "remove")
          toast.success(`The ${asked.type} was removed.`)
          reload()
        }}
      >
        <p>It disappears for everyone, and its reports are closed.</p>
        <p className="line-clamp-4 whitespace-pre-wrap break-words rounded-xl bg-muted p-3 text-foreground">{asked?.content}</p>
      </Confirm>
    </div>
  )
}

"use client"

import { useCallback, useEffect, useState } from "react"
import { getCommunityReports, resolveCommunityReport, type CommunityReportItem } from "@/lib/admin-api"

export function CommunityReports() {
  const [items, setItems] = useState<CommunityReportItem[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [savingId, setSavingId] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await getCommunityReports(page)
      setItems(res.items)
      setTotalPages(Math.max(1, res.pagination.totalPages))
      setError(null)
      // Dealing with the last item on a page leaves it empty.
      if (res.items.length === 0 && page > 1) setPage(page - 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load reports")
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    void load()
  }, [load])

  async function handleResolve(item: CommunityReportItem, action: "remove" | "keep") {
    if (action === "remove" && !confirm(`Remove this ${item.type} for everyone?`)) return
    setSavingId(item.itemId)
    try {
      await resolveCommunityReport(item.type, item.itemId, action)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save. Try again.")
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div>
      {error && (
        <div role="alert" className="mb-4 p-4 rounded-lg bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-400 text-sm">
          {error}
        </div>
      )}
      {loading ? (
        <div className="py-12 text-center text-muted-foreground">Loading reports…</div>
      ) : items.length === 0 ? (
        !error && (
          <div className="p-12 text-center text-muted-foreground bg-card rounded-lg border border-border">
            No reports waiting.
          </div>
        )
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.itemId} className="bg-card rounded-lg border border-border shadow-sm p-6">
              <p className="text-sm text-muted-foreground">
                {item.type === "post" ? "Post" : "Comment"} by{" "}
                <span className="font-medium text-foreground">{item.author.name}</span>
                {item.type === "comment" && <> on “{item.title}”</>}
              </p>
              {item.type === "post" && <h2 className="mt-2 font-semibold text-foreground">{item.title}</h2>}
              <p className="mt-2 text-foreground whitespace-pre-wrap break-words">{item.content}</p>
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground">
                  {item.reports.length === 1 ? "1 report" : `${item.reports.length} reports`}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {item.reports.map((report, index) => (
                    <li key={index} className="break-words">
                      {report.reason}
                      {report.details && <>: “{report.details}”</>} · {new Date(report.createdAt).toLocaleString()}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => void handleResolve(item, "remove")}
                  disabled={savingId !== null}
                  className="px-4 py-2 text-sm font-medium bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-400 rounded-lg hover:bg-red-100 disabled:opacity-50"
                >
                  Remove {item.type}
                </button>
                <button
                  onClick={() => void handleResolve(item, "keep")}
                  disabled={savingId !== null}
                  className="px-4 py-2 text-sm font-medium border border-border text-foreground rounded-lg hover:bg-muted disabled:opacity-50"
                >
                  Keep {item.type}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {totalPages > 1 && (
        <div className="p-4 flex justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-2 border border-border rounded-lg text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-3 py-2 text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-2 border border-border rounded-lg text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

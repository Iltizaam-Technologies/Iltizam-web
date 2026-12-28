"use client"

import { useState } from "react"
import { getNotificationLogs } from "@/lib/admin-api"
import { DataTable } from "../data-table"
import { formatDateTime, readable, type Tone } from "../format"
import { ErrorNote, Pill } from "../ui"
import { useLoad } from "../use-load"

const TONES: Record<string, Tone> = { delivered: "good", read: "good", sent: "brand", failed: "bad", queued: "warn" }

export function DeliveryLog() {
  const [page, setPage] = useState(1)
  const { data, error, loading, reload } = useLoad(String(page), () => getNotificationLogs({ page, limit: 10 }))
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  return (
    <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
      <DataTable
        label="Delivery log"
        rows={data?.items ?? []}
        rowKey={(log) => log.id}
        columns={[
          { head: "Name", cell: (log) => log.user },
          { head: "Sent", cell: (log) => formatDateTime(log.sentAt), className: "whitespace-nowrap text-muted-foreground" },
          { head: "Status", cell: (log) => <Pill tone={TONES[log.status] ?? "plain"}>{readable(log.status || "unknown")}</Pill> },
          {
            head: "Problem",
            cell: (log) => (log.error ? <span className="break-words text-[var(--bad)]">{log.error}</span> : "—"),
          },
        ]}
        loading={loading}
        empty="Nothing has been sent yet."
        emptyIcon="send"
        pager={{ page, totalPages: data?.pagination?.totalPages ?? 1, onChange: setPage }}
      />
    </div>
  )
}

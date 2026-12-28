"use client"

import { useState } from "react"
import { getAdminNotifications, type AdminNotificationItem } from "@/lib/admin-api"
import { DataTable } from "../data-table"
import { formatDateTime } from "../format"
import { Popup, useLast } from "../overlay"
import { ErrorNote, Facts } from "../ui"
import { useLoad } from "../use-load"

export function NotificationHistory() {
  const { data, error, loading, reload } = useLoad("history", () => getAdminNotifications({ page: 1, limit: 50 }))
  const [opened, setOpened] = useState<AdminNotificationItem | null>(null)
  const shown = useLast(opened)
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>

  return (
    <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
      <DataTable
        label="Sent notifications"
        rows={(data?.items ?? []).map((item, index) => ({ ...item, key: item.broadcastId ?? String(index) }))}
        rowKey={(item) => item.key}
        onOpen={setOpened}
        columns={[
          { head: "Title", cell: (item) => <span className="line-clamp-2 break-words">{item.title}</span> },
          { head: "Sent to", cell: (item) => item.totalRecipients ?? "—", className: "tabular-nums" },
          { head: "Confirmed", cell: (item) => item.deliveredCount ?? "—", className: "tabular-nums" },
          { head: "Sent", cell: (item) => formatDateTime(item.createdAt), className: "whitespace-nowrap text-muted-foreground" },
        ]}
        loading={loading}
        empty="No notifications sent yet."
        emptyIcon="bell"
      />
      <Popup kind="drawer" open={opened !== null} onClose={() => setOpened(null)} title={shown?.title ?? ""}>
        {shown && (
          <div className="space-y-6">
            <p className="whitespace-pre-wrap break-words">{shown.body}</p>
            <Facts
              items={[
                ["Sent", formatDateTime(shown.createdAt)],
                ["Sent to", shown.totalRecipients ?? "—"],
                ["Confirmed", shown.deliveredCount ?? "—"],
              ]}
            />
            <p className="text-sm text-muted-foreground">
              Confirmed counts the messages that were reported as delivered or read. Until then, the delivery log says Sent.
            </p>
          </div>
        )}
      </Popup>
    </div>
  )
}

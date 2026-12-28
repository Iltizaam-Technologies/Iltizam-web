"use client"

import { useState } from "react"
import { DataTable, FilterBar } from "../../../../components/admin/data-table"
import { ACCOUNT_TONES, accountStatus, formatDate, readable } from "../../../../components/admin/format"
import { Avatar, ErrorNote, PageHeader, Pill } from "../../../../components/admin/ui"
import { useLoad } from "../../../../components/admin/use-load"
import { UserDrawer, type UserRow } from "../../../../components/admin/users/user-drawer"
import { getUsers } from "@/lib/admin-api"
import { useDebounced } from "@/lib/use-debounced"

type StatusFilter = "active" | "inactive" | "suspended"

export default function UsersPage() {
  const [searchText, setSearchText] = useState("")
  const search = useDebounced(searchText.trim())
  const [status, setStatus] = useState("all")
  const [role, setRole] = useState("all")
  const [page, setPage] = useState(1)
  const [opened, setOpened] = useState<UserRow | null>(null)

  const { data, error, loading, reload } = useLoad([page, status, role, search].join("|"), () =>
    getUsers({
      page,
      limit: 20,
      role: role === "all" ? undefined : role,
      userFilter: status === "all" ? undefined : (status as StatusFilter),
      search: search || undefined,
    })
  )

  const rows: UserRow[] = (data?.items ?? []).map((user) => ({
    id: user._id,
    name: user.name ?? "—",
    email: user.email ?? "—",
    role: user.role ?? "user",
    status: accountStatus(user.adminAccountStatus, user.subscriptionStatus),
    joined: user.createdAt,
  }))

  /** Every filter starts again from the first page. */
  const from1 = (set: (value: string) => void) => (value: string) => {
    setPage(1)
    set(value)
  }

  return (
    <>
      <PageHeader title="Users" note="Everyone with an account. Open someone to see how they are doing." />
      {error && <ErrorNote onRetry={reload}>{error}</ErrorNote>}
      <section className="panel overflow-hidden pt-5" aria-label="Users">
        <div className="pb-5">
          <FilterBar
            search={searchText}
            onSearch={from1(setSearchText)}
            placeholder="Name or email"
            filters={[
              {
                label: "Role",
                value: role,
                onChange: from1(setRole),
                options: [["all", "All roles"], ["user", "User"], ["admin", "Admin"], ["super_admin", "Super admin"]],
              },
              {
                label: "Status",
                value: status,
                onChange: from1(setStatus),
                options: [["all", "All statuses"], ["active", "Active"], ["inactive", "Inactive"], ["suspended", "Suspended"]],
              },
            ]}
          />
        </div>
        {!error && (
          <DataTable
            label="Users"
            rows={rows}
            rowKey={(user) => user.id}
            onOpen={setOpened}
            columns={[
              {
                head: "Name",
                cell: (user) => (
                  <span className="flex items-center gap-3">
                    <Avatar name={user.name} />
                    <span className="min-w-0">
                      <span className="block break-words">{user.name}</span>
                      <span className="block break-all text-sm font-normal text-muted-foreground">{user.email}</span>
                    </span>
                  </span>
                ),
              },
              { head: "Role", cell: (user) => readable(user.role) },
              { head: "Joined", cell: (user) => formatDate(user.joined), className: "whitespace-nowrap text-muted-foreground" },
              { head: "Status", cell: (user) => <Pill tone={ACCOUNT_TONES[user.status]}>{user.status}</Pill> },
            ]}
            loading={loading}
            empty="No users match this search."
            emptyIcon="users"
            pager={{ page, totalPages: data?.pagination?.totalPages ?? 1, onChange: setPage }}
          />
        )}
      </section>
      <UserDrawer user={opened} onClose={() => setOpened(null)} />
    </>
  )
}

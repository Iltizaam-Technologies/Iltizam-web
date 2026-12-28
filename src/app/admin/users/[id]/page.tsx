"use client"

import { useParams } from "next/navigation"
import { useState } from "react"
import { accountStatus } from "../../../../../components/admin/format"
import { Bones, ErrorNote } from "../../../../../components/admin/ui"
import { useLoad } from "../../../../../components/admin/use-load"
import { readStats } from "../../../../../components/admin/users/user-drawer"
import { UserProfile, type ProfileUser } from "../../../../../components/admin/users/user-profile"
import { getUserById } from "@/lib/admin-api"

export default function UserPage() {
  const { id } = useParams<{ id: string }>()
  const { data, error, reload } = useLoad(id, () => getUserById(id))
  /** What was just saved on the Settings tab, without loading everything again. */
  const [saved, setSaved] = useState<Partial<ProfileUser>>({})

  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) {
    return (
      <div className="panel p-6">
        <Bones rows={8} />
      </div>
    )
  }

  const text = (value: unknown, otherwise: string) => (typeof value === "string" && value ? value : otherwise)
  const user: ProfileUser = {
    id: text(data._id, id),
    name: text(data.name, "—"),
    email: text(data.email, "—"),
    role: text(data.role, "user"),
    status: accountStatus(text(data.adminAccountStatus, "inactive")),
    joined: text(data.createdAt, ""),
    location: text(data.location, "Not stored"),
    ...saved,
  }
  return <UserProfile user={user} stats={readStats(data.stats)} onSaved={setSaved} />
}

/** Dates, names and labels, written the same way on every admin page. */

function format(value: string | null | undefined, options: Intl.DateTimeFormatOptions): string {
  if (!value) return "—"
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("en-US", options)
}

export const formatDate = (value?: string | null) =>
  format(value, { month: "short", day: "numeric", year: "numeric" })

export const formatDateTime = (value?: string | null) =>
  format(value, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })

export function formatTimeAgo(value: string): string {
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60000)
  if (Number.isNaN(minutes)) return "—"
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes} min ago`
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`
  if (days < 7) return days === 1 ? "1 day ago" : `${days} days ago`
  return formatDate(value)
}

export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount)
  } catch {
    return `${currency} ${amount.toLocaleString()}`
  }
}

export function initials(name: string): string {
  const letters = name.trim().split(/\s+/).map((part) => part[0]).join("")
  return letters.toUpperCase().slice(0, 2) || "?"
}

/** "super_admin" becomes "Super admin". */
export function readable(value?: string | null): string {
  if (!value) return "—"
  const text = value.replace(/_/g, " ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export type Tone = "good" | "warn" | "bad" | "brand" | "plain"

export type AccountStatus = "Active" | "Inactive" | "Suspended"

export const ACCOUNT_TONES: Record<AccountStatus, Tone> = { Active: "good", Inactive: "plain", Suspended: "bad" }

/** Older servers send only the subscription, so the status is worked out from that. */
export function accountStatus(status?: unknown, subscription?: string): AccountStatus {
  if (typeof status === "string") {
    return status === "active" ? "Active" : status === "suspended" ? "Suspended" : "Inactive"
  }
  const paid = subscription?.toLowerCase() ?? ""
  if (["suspended", "banned", "canceled"].includes(paid)) return "Suspended"
  return ["active", "trial", "subscribed"].includes(paid) ? "Active" : "Inactive"
}

export type GoalStatus = "In Progress" | "Completed" | "Archived"

export const GOAL_TONES: Record<GoalStatus, Tone> = { "In Progress": "warn", Completed: "good", Archived: "plain" }

/** The server calls an archived goal "paused". */
export function goalStatus(status?: string): GoalStatus {
  return status === "completed" ? "Completed" : status === "paused" ? "Archived" : "In Progress"
}

export const GOAL_CATEGORIES = ["health", "career", "spiritual", "financial", "personal"] as const

import { TrendingUp } from "lucide-react"

interface SidebarProps {
  signupsThisWeek?: number | null
}

export function Sidebar({ signupsThisWeek }: SidebarProps) {
  const signups = signupsThisWeek?.toLocaleString() ?? "—"

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-6 shadow-sm text-white">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold">New Signups</h3>
          <TrendingUp size={20} />
        </div>
        <p className="text-3xl font-bold">{signups}</p>
        <p className="text-sm text-primary-foreground/80 mt-1">This week</p>
      </div>
    </div>
  )
}

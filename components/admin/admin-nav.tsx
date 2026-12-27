"use client"

import { LayoutDashboard, Users, Target, Heart, FileText, MessageSquare, MessageCircle, LogOut } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { logoutAdmin } from "@/lib/admin-api"
import { BrandLogo } from "@/components/brand-logo"
import { ThemeToggle } from "@/components/theme-toggle"

const PAGES = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/goals", label: "Goals", icon: Target },
  { href: "/admin/community", label: "Community", icon: MessageCircle },
  { href: "/admin/mood-analytics", label: "Mood Analytics", icon: Heart },
  { href: "/admin/reports", label: "Reports", icon: FileText },
  { href: "/admin/whatsapp-notifications", label: "Notifications", icon: MessageSquare },
]

export function AdminNav() {
  const router = useRouter()
  const pathname = usePathname()
  const [logoutFailed, setLogoutFailed] = useState(false)

  const links = PAGES.map(({ href, label, icon: Icon }) => {
    const current = pathname === href || pathname.startsWith(`${href}/`)
    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        className={`flex flex-shrink-0 items-center gap-2 whitespace-nowrap hover:text-primary transition ${
          current ? "text-foreground font-medium" : "text-muted-foreground"
        }`}
      >
        <Icon size={18} />
        <span className="text-sm">{label}</span>
      </Link>
    )
  })

  async function handleLogout() {
    try {
      await logoutAdmin()
      router.replace("/admin/login")
    } catch {
      // Only the server can remove the login, so never look logged out when it was not reached.
      setLogoutFailed(true)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <BrandLogo
              href="/admin/dashboard"
              size={32}
              label="ILTIZAAM"
              textClassName="font-semibold text-foreground hidden sm:inline"
            />

            <div className="hidden lg:flex items-center gap-6">{links}</div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition"
            title="Log out"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
        {logoutFailed && (
          <p role="alert" className="mt-3 text-right text-sm text-red-600 dark:text-red-400">
            You are still logged in. Check your connection and try again.
          </p>
        )}
        {/* Smaller screens: the same links in a row that scrolls sideways */}
        <div className="lg:hidden mt-4 flex items-center gap-6 overflow-x-auto pb-1">{links}</div>
      </div>
    </nav>
  )
}

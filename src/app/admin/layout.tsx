"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { ApiRequestError, getAdminMe } from "@/lib/admin-api"

function getToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("admin_token")
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [allowed, setAllowed] = useState<boolean | null>(null)

  const [failed, setFailed] = useState(false)

  const isPublicPage = pathname === "/admin/login" || pathname === "/admin/forgot-password"

  useEffect(() => {
    if (isPublicPage) {
      setAllowed(true)
      return
    }

    const token = getToken()
    if (!token) {
      router.replace("/admin/login")
      return
    }

    getAdminMe()
      .then(() => setAllowed(true))
      .catch((err) => {
        // Only a refused login signs the admin out, not a dropped connection.
        if (err instanceof ApiRequestError && (err.statusCode === 401 || err.statusCode === 403)) {
          localStorage.removeItem("admin_token")
          router.replace("/admin/login")
        } else {
          setFailed(true)
        }
      })
  }, [isPublicPage, pathname, router])

  if (isPublicPage) {
    return <>{children}</>
  }

  if (allowed === null && failed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-foreground">Could not reach the server. Check your connection and try again.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Try again
        </button>
      </div>
    )
  }

  if (allowed === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  return <>{children}</>
}

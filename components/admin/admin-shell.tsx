"use client"

import * as Dialog from "@radix-ui/react-dialog"
import * as Tooltip from "@radix-ui/react-tooltip"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { Toaster } from "sonner"
import { ApiRequestError, forgetOldAdminLogin, getAdminMe, logoutAdmin } from "@/lib/admin-api"
import { BrandLogo } from "../brand-logo"
import { SiteThemeToggle } from "../site/site-theme-toggle"
import { readable } from "./format"
import { Icon, type AdminIconName } from "./icon"
import { overlayRoot, useReturnFocus } from "./overlay"
import { Avatar, ErrorNote } from "./ui"

const PAGES: { href: string; label: string; icon: AdminIconName; detail?: string }[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/users", label: "Users", icon: "users", detail: "Profile" },
  { href: "/admin/goals", label: "Goals", icon: "goal", detail: "Goal details" },
  { href: "/admin/community", label: "Community", icon: "chat" },
  { href: "/admin/mood-analytics", label: "Mood", icon: "heart" },
  { href: "/admin/reports", label: "Reports", icon: "report" },
  { href: "/admin/whatsapp-notifications", label: "Notifications", icon: "bell" },
]

const PUBLIC_PAGES = ["/admin/login", "/admin/forgot-password"]
const SIDEBAR_KEY = "iltizam.admin.sidebar"

type Admin = { name: string; role: string }

const AdminContext = createContext<Admin | null>(null)

/** The admin who is signed in. */
export function useAdmin(): Admin {
  const admin = useContext(AdminContext)
  if (!admin) throw new Error("useAdmin is only for pages behind the admin login")
  return admin
}

/** Lets only signed-in admins in, and puts the sidebar and top bar around every page behind the login. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [failed, setFailed] = useState(false)
  const isPublicPage = PUBLIC_PAGES.includes(pathname)

  useEffect(() => {
    forgetOldAdminLogin()
    if (isPublicPage) {
      // Whoever signs in next may be someone else.
      setAdmin(null)
      return
    }
    getAdminMe()
      .then((me) => {
        setFailed(false)
        setAdmin({
          name: typeof me.name === "string" && me.name ? me.name : "Admin",
          role: typeof me.role === "string" ? me.role : "",
        })
      })
      .catch((err) => {
        // Only a refused login signs the admin out, not a dropped connection.
        if (err instanceof ApiRequestError && (err.statusCode === 401 || err.statusCode === 403)) {
          router.replace("/admin/login")
        } else {
          setFailed(true)
        }
      })
  }, [isPublicPage, pathname, router])

  if (isPublicPage) return children

  if (!admin) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 px-6 text-center">
        <BrandLogo size={56} href={null} showText={false} priority />
        {failed ? (
          <>
            <p role="alert">Could not reach the server. Check your connection and try again.</p>
            <button type="button" className="btn btn-main" onClick={() => window.location.reload()}>
              <Icon name="refresh" />
              Try again
            </button>
          </>
        ) : (
          <p role="status" className="text-2xl text-primary">
            <span className="spinner block" />
            <span className="sr-only">Loading</span>
          </p>
        )}
      </div>
    )
  }

  return (
    <AdminContext.Provider value={admin}>
      <Frame pathname={pathname}>{children}</Frame>
      <Toaster
        position="top-center"
        visibleToasts={1}
        // Under the top bar, and never over the buttons at the bottom of a phone.
        offset="4.75rem"
        mobileOffset="4.75rem"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: "flex w-full items-center gap-3 rounded-xl bg-foreground px-4 py-3.5 text-[0.9375rem] font-semibold text-background shadow-lg",
          },
        }}
        icons={{ success: <Icon name="check" className="flex-none" /> }}
      />
    </AdminContext.Provider>
  )
}

/** Only drawn after the login check, which runs in the browser, so it can read the saved choice right away. */
function Frame({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [open, setOpen] = useState(() => localStorage.getItem(SIDEBAR_KEY) !== "closed")
  const [menuOpen, setMenuOpen] = useState(false)
  const returnFocus = useReturnFocus()
  const page = PAGES.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
  const onDetail = page && pathname !== page.href

  const toggle = useCallback(() => {
    setOpen((was) => {
      localStorage.setItem(SIDEBAR_KEY, was ? "closed" : "open")
      return !was
    })
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    // The phone menu has no button on wide screens, so it closes when the window becomes one.
    const wide = window.matchMedia("(min-width: 64rem)")
    const onWide = () => wide.matches && setMenuOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (wide.matches) toggle()
      else setMenuOpen((was) => !was)
    }
    wide.addEventListener("change", onWide)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      wide.removeEventListener("change", onWide)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [toggle])

  return (
    <Tooltip.Provider delayDuration={150}>
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-primary focus:px-6 focus:py-3 focus:font-bold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <aside
        id="admin-sidebar"
        className="sidebar fixed inset-y-0 left-0 z-40 hidden overflow-hidden transition-[width] duration-300 ease-[var(--move)] lg:block"
        style={{ width: open ? "var(--sidebar)" : "var(--rail)" }}
      >
        <SidebarContent current={page?.href} open={open} />
      </aside>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal container={overlayRoot()}>
          <Dialog.Overlay className="shade lg:hidden" />
          <Dialog.Content
            data-panel=""
            aria-describedby={undefined}
            className="popup popup-left sidebar lg:hidden"
            onCloseAutoFocus={returnFocus.onCloseAutoFocus}
            onOpenAutoFocus={(event) => {
              returnFocus.onOpenAutoFocus()
              // Otherwise the first button gets the focus, and that is "Log out".
              event.preventDefault()
              if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus()
            }}
          >
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <SidebarContent current={page?.href} open onNavigate={() => setMenuOpen(false)} />
            <Dialog.Close className="btn btn-icon absolute right-2.5 top-2.5" aria-label="Close menu">
              <Icon name="close" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <div
        className={`transition-[padding] duration-300 ease-[var(--move)] ${open ? "lg:pl-[var(--sidebar)]" : "lg:pl-[var(--rail)]"}`}
      >
        <div className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-[color-mix(in_srgb,var(--background)_88%,transparent)] px-3 backdrop-blur-md sm:px-5">
          <button type="button" className="btn btn-icon lg:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" size={22} />
          </button>
          <button
            type="button"
            className="btn btn-icon max-lg:hidden!"
            aria-label={open ? "Close sidebar" : "Open sidebar"}
            title={open ? "Close sidebar" : "Open sidebar"}
            aria-expanded={open}
            aria-controls="admin-sidebar"
            onClick={toggle}
          >
            <Icon name="sidebar" size={22} />
          </button>
          <nav aria-label="Where you are" className="min-w-0 flex-1">
            <ol className="flex items-center gap-1.5 text-[0.9375rem]">
              <li className={onDetail ? "" : "truncate font-semibold"}>
                {onDetail ? (
                  <Link href={page.href} className="flex min-h-11 items-center text-muted-foreground hover:text-foreground">
                    {page.label}
                  </Link>
                ) : (
                  <span aria-current="page">{page?.label ?? "Admin"}</span>
                )}
              </li>
              {onDetail && (
                <li className="flex min-w-0 items-center gap-1.5 font-semibold">
                  <Icon name="next" size={16} className="flex-none text-muted-foreground" />
                  <span aria-current="page" className="truncate">
                    {page.detail}
                  </span>
                </li>
              )}
            </ol>
          </nav>
          <SiteThemeToggle />
        </div>

        <main id="admin-main" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div key={pathname} className="arrive space-y-6">
            {children}
          </div>
          <p className="mt-12 text-center text-[0.8125rem] text-muted-foreground">
            © 2026 Iltizaam Technologies LLC. All rights reserved.
          </p>
        </main>
      </div>
    </Tooltip.Provider>
  )
}

/** Shows the name of an icon that has no room for it. */
function Tip({ label, on, children }: { label: string; on: boolean; children: ReactNode }) {
  return (
    <Tooltip.Root open={on ? undefined : false}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal container={overlayRoot()}>
        <Tooltip.Content side="right" sideOffset={10} className="tip">
          {label}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

const ITEM =
  "relative flex h-12 w-full cursor-pointer items-center gap-3.5 whitespace-nowrap rounded-xl px-3.5 text-[0.9375rem] font-semibold transition-colors"

function SidebarContent({ current, open, onNavigate }: { current?: string; open: boolean; onNavigate?: () => void }) {
  const admin = useAdmin()
  const router = useRouter()
  const [leaving, setLeaving] = useState(false)
  const [logoutFailed, setLogoutFailed] = useState(false)
  const at = PAGES.findIndex(({ href }) => href === current)
  // Hidden words stay in the page, so screen readers still get every name.
  const words = `transition-opacity duration-200 ${open ? "" : "opacity-0"}`

  async function logOut() {
    setLeaving(true)
    setLogoutFailed(false)
    try {
      await logoutAdmin()
      router.replace("/admin/login")
    } catch {
      // Only the server can remove the login, so never look logged out when it was not reached.
      setLogoutFailed(true)
      setLeaving(false)
    }
  }

  return (
    <div className="flex h-full flex-col px-3.5">
      <Link
        href="/admin/dashboard"
        onClick={onNavigate}
        className="flex h-16 flex-none items-center gap-3 overflow-hidden whitespace-nowrap rounded-xl px-1.5"
      >
        <BrandLogo size={40} href={null} showText={false} label="" priority />
        <span className={`font-bold tracking-wide ${words}`}>ILTIZAAM</span>
        <span className="sr-only">Admin dashboard</span>
      </Link>

      <nav aria-label="Admin pages" className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-4 [scrollbar-width:none]">
        <ul className="relative space-y-1">
          {/* Slides to the page that is open. Every row is 3rem high, 0.25rem apart. */}
          <li
            aria-hidden="true"
            className={`cut absolute inset-x-0 top-0 h-12 bg-[#bb6e27] transition-transform duration-300 ease-[var(--move)] ${at < 0 ? "hidden" : ""}`}
            style={{ transform: `translateY(${at * 3.25}rem)` }}
          />
          {PAGES.map(({ href, label, icon }) => {
            const active = href === current
            return (
              <li key={href}>
                <Tip label={label} on={!open}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`${ITEM} -outline-offset-2! ${
                      active ? "text-[#1d1411] focus-visible:outline-white!" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon name={icon} size={24} className="flex-none" />
                    <span className={words}>{label}</span>
                  </Link>
                </Tip>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex-none border-t border-border py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {logoutFailed && open && (
          <ErrorNote className="mb-2">You are still logged in. Check your connection and try again.</ErrorNote>
        )}
        <div className="flex h-14 items-center gap-3 overflow-hidden whitespace-nowrap px-1.5">
          <Avatar name={admin.name} />
          <div className={`min-w-0 ${words}`}>
            <p className="truncate text-[0.9375rem] font-semibold">{admin.name}</p>
            <p className="truncate text-[0.8125rem] text-muted-foreground">{readable(admin.role)}</p>
          </div>
        </div>
        <Tip label={logoutFailed ? "Still logged in. Try again" : "Log out"} on={!open}>
          <button
            type="button"
            onClick={() => void logOut()}
            disabled={leaving}
            className={`${ITEM} -outline-offset-2! text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-60`}
          >
            {leaving ? <span className="spinner size-6!" /> : <Icon name="logout" size={24} className="flex-none" />}
            <span className={words}>Log out</span>
          </button>
        </Tip>
        {/* With the sidebar closed there is no room for the message, so it is only read out. */}
        {logoutFailed && !open && (
          <span role="alert" className="sr-only">
            You are still logged in. Check your connection and try again.
          </span>
        )}
      </div>
    </div>
  )
}

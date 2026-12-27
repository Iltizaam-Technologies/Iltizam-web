"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { ThemeToggle } from "@/components/theme-toggle"

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      menuButton.current?.focus()
    }
    // The menu button is hidden on wide screens, so an open menu must not stay behind.
    const wide = window.matchMedia("(min-width: 64rem)")
    const onWide = () => wide.matches && setIsOpen(false)
    window.addEventListener("keydown", onKeyDown)
    wide.addEventListener("change", onWide)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      wide.removeEventListener("change", onWide)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const current = (href: string) => (pathname === href ? "page" : undefined)

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <div onClick={close} className="flex">
          <BrandLogo size={36} priority textClassName="text-xl font-extrabold tracking-tight text-foreground" />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="rounded-lg px-4 py-2.5 font-semibold decoration-marigold decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 lg:gap-3">
          <ThemeToggle className="min-h-11 min-w-11" />
          <Link
            href="/account"
            aria-current={current("/account")}
            className="hidden rounded-lg px-3 py-2.5 font-semibold decoration-marigold decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline lg:block"
          >
            My account
          </Link>
          <Link href="/download" className="btn hidden min-h-11 px-5 py-2 sm:inline-flex">
            Get the app
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="-mr-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg lg:hidden"
          >
            {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto bg-background pb-8 pt-4 lg:hidden"
        >
          <ul>
            {[...LINKS, { href: "/account", label: "My account" }].map(({ href, label }) => (
              <li key={href} className="border-b border-border">
                <Link
                  href={href}
                  onClick={close}
                  aria-current={current(href)}
                  className="display block py-4 text-[2.25rem] aria-[current=page]:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/download" onClick={close} className="btn mt-8 w-full">
            Get the app
          </Link>
        </nav>
      )}
    </header>
  )
}

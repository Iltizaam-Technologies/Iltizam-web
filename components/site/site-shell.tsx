import type { ReactNode } from "react"
import { archivo, lora } from "../fonts"
import { Motion } from "./motion"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"
import "./site.css"

/** Header, footer and design system around every public page. The admin area does not use it. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${archivo.variable} ${lora.variable}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-ink focus:px-6 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      <Motion />
    </div>
  )
}

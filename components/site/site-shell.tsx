import type { ReactNode } from "react"
import { Archivo, Lora } from "next/font/google"
import { Motion } from "./motion"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"
import "./site.css"

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
})

/** Headlines only. */
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: "700",
})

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

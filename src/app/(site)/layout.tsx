import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SiteShell } from "../../../components/site/site-shell"

/** How links look when shared. Titles, descriptions and pictures come from each page. */
export const metadata: Metadata = {
  openGraph: { type: "website", siteName: "ILTIZAAM", locale: "en_US" },
  twitter: { card: "summary_large_image" },
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>
}

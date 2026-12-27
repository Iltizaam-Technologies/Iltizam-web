import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import { LEGAL } from "../privacy-terms/legal-constants"

const GROUPS = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/account", label: "My account" },
      { href: "/download", label: "Download" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/privacy-terms#terms", label: "Terms of Use" },
      { href: "/delete-account", label: "Delete Account" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="on-dark bg-background">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-[1.4fr_2fr]">
        <div>
          <BrandLogo size={40} textClassName="text-2xl font-extrabold tracking-tight text-foreground" />
          <p className="mt-4 max-w-xs text-muted-foreground">
            Your committed companion for productivity and accountability.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="font-bold">{group.title}</h2>
              <ul className="mt-2">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block py-1.5 text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap">
        <p className="border-t border-border py-6 text-[0.9375rem] text-muted-foreground">
          © {new Date().getFullYear()} {LEGAL.company}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

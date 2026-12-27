import type { PropsWithChildren, ReactNode } from "react"

/**
 * Plain reading layout for the legal pages. The names match the shared card components,
 * so the text of the documents did not have to change with their look.
 */

type Part = PropsWithChildren<{ className?: string }>

/** "4. Sharing Your Information" becomes "sharing-your-information". */
export function sectionId(title: string): string {
  return title
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function Card({ children }: Part) {
  return <div className="border-t border-border pt-8">{children}</div>
}

export function CardHeader({ children }: Part) {
  return <div className="mb-4">{children}</div>
}

export function CardTitle({ children, as: Heading = "h3" }: { children: ReactNode; as?: "h2" | "h3" }) {
  return (
    <Heading
      id={typeof children === "string" ? sectionId(children) : undefined}
      className="display display-md"
    >
      {children}
    </Heading>
  )
}

export function CardDescription({ children }: Part) {
  return <p className="mt-2 text-muted-foreground">{children}</p>
}

export function CardContent({ children, className = "" }: Part) {
  return <div className={className}>{children}</div>
}

type Contents = { title: string; href: string; sections: string[] }

function Links({ documents }: { documents: Contents[] }) {
  return documents.map(({ title, href, sections }) => (
    <div key={title} className="mb-6 last:mb-0">
      <a href={href} className="block py-1.5 font-bold underline-offset-4 hover:underline">
        {title}
      </a>
      <ul>
        {sections.map((section) => (
          <li key={section}>
            <a
              href={`#${sectionId(section)}`}
              className="block py-1.5 text-base leading-snug text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {section}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ))
}

/** The document with its contents beside it, or folded above it on small screens. */
export function LegalLayout({ documents, children }: { documents: Contents[]; children: ReactNode }) {
  return (
    <div className="wrap grid gap-x-16 gap-y-10 py-12 lg:grid-cols-[17rem_minmax(0,46rem)] lg:py-20">
      <details className="faq rounded-2xl bg-muted px-5 lg:hidden">
        <summary>On this page</summary>
        <nav aria-label="On this page" className="pb-5">
          <Links documents={documents} />
        </nav>
      </details>
      <div className="hidden lg:block">
        <nav
          aria-label="On this page"
          className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto border-l-4 border-marigold pl-5"
        >
          <Links documents={documents} />
        </nav>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

/** Keep in step with the headings in the two documents. */
export const PRIVACY_CONTENTS: Contents = {
  title: "Privacy Policy",
  href: "#privacy",
  sections: [
    "1. Introduction",
    "2. Information We Collect",
    "3. How We Use Your Information",
    "4. Sharing Your Information",
    "5. Data Security",
    "6. User Rights",
    "7. Data Storage and Retention",
    "8. Cookies and Device Storage",
    "9. Changes to This Policy",
  ],
}

export const TERMS_CONTENTS: Contents = {
  title: "Terms of Use",
  href: "#terms",
  sections: [
    "1. Acceptance of Terms",
    "2. Description of Service",
    "3. User Accounts",
    "4. User Responsibilities",
    "5. Community Guidelines",
    "6. Payments & Subscriptions",
    "7. Intellectual Property",
    "8. User-Generated Content",
    "9. Content Removal and Account Deletion",
    "10. Limitation of Liability",
    "11. Governing Law",
    "12. Contact",
  ],
}

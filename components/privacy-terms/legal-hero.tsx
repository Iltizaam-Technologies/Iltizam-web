import type { ReactNode } from "react"
import { LEGAL } from "./legal-constants"

type LegalHeroProps = {
  title?: string
  subtitle?: string
  showBadges?: boolean
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-bold">{label}</dt>
      <dd className="mt-1 break-words">{children}</dd>
    </div>
  )
}

export function LegalHero({
  title = "Privacy Policy & Terms of Use",
  subtitle = LEGAL.appName,
  showBadges = true,
}: LegalHeroProps) {
  return (
    <section className="bg-field text-field-foreground">
      <div className="wrap py-14 md:py-20">
        <h1 className="display display-xl max-w-4xl">{title}</h1>
        <p className="lead mt-5">
          {subtitle}. Effective {LEGAL.effectiveDate} · {LEGAL.jurisdiction}
        </p>
        <dl className="mt-10 grid gap-6 border-t-2 border-current pt-6 text-base sm:grid-cols-2 lg:grid-cols-4">
          <Fact label="Company">
            {LEGAL.company}
            <br />
            {LEGAL.state}, {LEGAL.country}
            <br />
            {LEGAL.address}
          </Fact>
          <Fact label="Contact">
            <a href={`mailto:${LEGAL.email}`} className="font-semibold underline underline-offset-4">
              {LEGAL.email}
            </a>
          </Fact>
          <Fact label="Payments">Secured via Whop</Fact>
          {showBadges && (
            <Fact label="At a glance">
              Hashed passwords
              <br />
              Community posts & comments
            </Fact>
          )}
        </dl>
      </div>
    </section>
  )
}

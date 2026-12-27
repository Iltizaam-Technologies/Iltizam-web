import type { Metadata } from "next"
import Link from "next/link"
import { SiteShell } from "../../components/site/site-shell"
import { Zaam } from "../../components/site/zaam"

export const metadata: Metadata = {
  title: "Page not found | ILTIZAAM",
}

export default function NotFound() {
  return (
    <SiteShell>
      <section className="h-full overflow-hidden bg-field text-field-foreground">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="pt-14 lg:py-28">
            <h1 className="display display-xl">This page is not here</h1>
            <p className="lead mt-6 max-w-xl">
              The address may be mistyped, or the page may have moved. You can start again from one of these.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn">
                Go to the home page
              </Link>
              <Link href="/contact" className="btn btn-line">
                Contact us
              </Link>
            </div>
          </div>
          <Zaam
            pose="thinking"
            priority
            sizes="(min-width: 64rem) 400px, 300px"
            className="zaam-rise mx-auto h-auto w-[18rem] self-end lg:w-[25rem]"
          />
        </div>
      </section>
    </SiteShell>
  )
}

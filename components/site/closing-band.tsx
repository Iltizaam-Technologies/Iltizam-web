import Link from "next/link"
import { Zaam } from "./zaam"

/** The last band before the footer: one line, one action, and ZAAM. */
type ClosingBandProps = {
  title: string
  text: string
  /** What the button says. Each page has its own. */
  action?: string
}

export function ClosingBand({ title, text, action = "Start Executing" }: ClosingBandProps) {
  return (
    <section className="overflow-hidden bg-bronze text-white">
      <div className="wrap grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
        <div className="pt-16 md:py-24">
          <h2 className="display display-lg">{title}</h2>
          <p className="mt-5 max-w-lg text-xl font-bold leading-snug">{text}</p>
          <Link
            href="/download"
            className="btn mt-8 [--button-foreground:#fff] [--button-hover:#3a2a23] [--button:var(--ink)] [--ring:#fff]"
          >
            {action}
          </Link>
        </div>
        <Zaam
          pose="cheering"
          sizes="(min-width: 48rem) 380px, 300px"
          className="climb mx-auto h-auto w-[18rem] self-end md:w-[23rem]"
        />
      </div>
    </section>
  )
}

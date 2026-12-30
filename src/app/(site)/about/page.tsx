import { Alexandria } from "next/font/google"
import { ClosingBand } from "../../../../components/site/closing-band"
import { LogoShape } from "../../../../components/site/logo-shape"
import { PageHero } from "../../../../components/site/page-hero"
import { Zaam } from "../../../../components/site/zaam"
import { LEGAL } from "../../../../components/privacy-terms/legal-constants"

/** Only for the one Arabic word below. */
const arabic = Alexandria({ subsets: ["arabic"], weight: "700", preload: false })

export const metadata = {
  title: "About ILTIZAAM",
  description:
    "We believe your word should mean something. Even to yourself. Iltizaam helps people bridge the gap between intention and execution.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero title="We believe your word should mean something. Even to YOURSELF.">
        <p>Everyone has ambitions. Everyone has things they want to accomplish.</p>
      </PageHero>

      <section className="band">
        <div className="wrap">
          <p className="lead max-w-3xl text-muted-foreground">
            But somewhere between making plans and taking action, promises get postponed, commitments get abandoned and
            self-trust begins to disappear.
          </p>
          <h2 className="display display-lg mt-6">We believe there&apos;s a better way.</h2>
        </div>
      </section>

      <section className="on-dark bg-background">
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-24">
          <p
            lang="ar"
            dir="rtl"
            className={`${arabic.className} text-center text-[clamp(5rem,16vw,11rem)] font-bold leading-[1.4] text-marigold md:text-right`}
          >
            التزام
          </p>
          <div>
            <h2 className="display display-md">Iltizam, Arabic for commitment</h2>
            <p className="lead mt-4 text-muted-foreground">
              It&apos;s about binding yourself to something and honouring that commitment.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="display display-md max-w-4xl leading-snug">
            We built Iltizaam to help people bridge the gap between intention and execution through daily promises,
            intelligent accountability and a community that believes in following through.
          </p>
        </div>
      </section>

      <section className="bg-muted">
        <div className="wrap grid items-end gap-12 md:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="relative order-last mx-auto w-full max-w-sm pt-10 md:order-first md:pt-16">
            <LogoShape
              color="var(--marigold)"
              triangle="var(--ink)"
              className="absolute inset-x-0 bottom-0 h-[80%] w-full"
            />
            <Zaam
              pose="confident"
              sizes="(min-width: 48rem) 320px, 260px"
              alt="ZAAM, the coach in the app"
              className="relative mx-auto h-auto w-[16rem] md:w-[19rem]"
            />
          </div>
          <div className="pt-16 md:py-24">
            <h2 className="display display-lg">Our mission</h2>
            <p className="lead mt-5">
              To help people become individuals who can trust themselves to do what they said they would do.
            </p>
            <p className="mt-5 text-muted-foreground">We are not here to help you collect more goals.</p>
            <p className="mt-2 text-xl font-bold">We&apos;re here to help you keep your promises.</p>
            <p className="mt-8 border-t border-border pt-5 text-base text-muted-foreground">
              ILTIZAAM is operated by {LEGAL.company}, {LEGAL.state}, {LEGAL.country}.
            </p>
          </div>
        </div>
      </section>

      <ClosingBand
        title="Ready to build a better you?"
        text="Start with one promise today, and keep it."
        action="Join the Committed"
      />
    </>
  )
}

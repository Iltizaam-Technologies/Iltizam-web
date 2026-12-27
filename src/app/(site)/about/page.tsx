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
    "Learn about ILTIZAAM, our mission to help you stay committed to your goals through discipline, focus, and personal growth.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero title="Commitment is the whole idea">
        <p>Your journey to discipline, focus, and personal growth starts here.</p>
      </PageHero>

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
              It means binding yourself to something and staying with it. That is what the app is for: the promises you
              make to yourself, kept one day at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div>
            <h2 className="display display-lg">The problem</h2>
            <p className="lead mt-5 text-muted-foreground">
              In today&apos;s world, distraction is everywhere. We set ambitious goals but struggle with inconsistency.
              Without accountability, even the best intentions fade.
            </p>
          </div>
          <div>
            <h2 className="display display-lg">Our answer</h2>
            <p className="lead mt-5 text-muted-foreground">
              An AI-powered companion that combines smart routines, personalized motivation, and accountability. No
              judgment, just support. No excuses, just progress.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="wrap grid items-end gap-12 md:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="relative order-last mx-auto w-full max-w-sm pt-10 md:order-first md:pt-16">
            <LogoShape
              color="var(--marigold)"
              triangle="var(--bronze)"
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
              ILTIZAAM is built to help individuals stay committed to their goals, improve productivity, and develop
              strong personal discipline through AI-guided routines, emotional support, and consistent accountability.
            </p>
            <p className="mt-5 text-muted-foreground">
              We believe that commitment is not just about willpower. It&apos;s about having a trusted companion that
              understands your challenges and guides you toward sustainable success.
            </p>
            <p className="mt-8 border-t border-border pt-5 text-base text-muted-foreground">
              ILTIZAAM is operated by {LEGAL.company}, {LEGAL.state}, {LEGAL.country}.
            </p>
          </div>
        </div>
      </section>

      <ClosingBand title="Ready to build a better you?" text="Start with one promise today, and keep it." />
    </>
  )
}

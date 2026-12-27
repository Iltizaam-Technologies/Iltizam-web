import Link from "next/link"
import type { ReactNode } from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { ContactForm } from "../../../../components/contact/contact-form"
import { LEGAL } from "../../../../components/privacy-terms/legal-constants"
import { ClosingBand } from "../../../../components/site/closing-band"
import { Faq } from "../../../../components/site/faq"
import { PageHero } from "../../../../components/site/page-hero"

export const metadata = {
  title: "Contact ILTIZAAM",
  description: "Get in touch with ILTIZAAM. We're here to answer your questions and guide your ILTIZAAM journey.",
  alternates: { canonical: "/contact" },
}

const questions = [
  {
    question: "How does ILTIZAAM work?",
    answer:
      "ILTIZAAM is your committed companion that helps you build discipline through intelligent tracking, personalized insights, and accountability features. It uses advanced AI to understand your goals and provide guidance tailored to your unique journey.",
  },
  {
    question: "Is the app free?",
    answer: (
      <>
        Yes. The free plan covers goals, promises, habits, journaling, reminders and the AI coach. Pro adds AI goal
        breakdowns, the financial tracker and your year-end recap. See the{" "}
        <Link href="/pricing" className="link">
          Pricing page
        </Link>{" "}
        for details.
      </>
    ),
  },
  {
    question: "Can I sync across multiple devices?",
    answer:
      "Your goals, habits and journal are saved to your account, so you can sign in on another phone and carry on. ILTIZAAM is a phone app; there is no desktop version.",
  },
  {
    question: "How is my data protected?",
    answer:
      "Your connection to our servers is encrypted and passwords are stored hashed. We do not sell your data. Some features, such as payments and the AI coach, use other companies' services to work.",
  },
]

function Detail({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-border py-6 first:pt-0 last:border-b-0">
      <span className="mt-0.5 text-primary">{icon}</span>
      <div className="min-w-0">
        <h3 className="font-bold">{title}</h3>
        <div className="mt-1 break-words text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <PageHero title="Talk to us" pose="waving">
        <p>We&apos;re here to answer your questions and guide your ILTIZAAM journey.</p>
      </PageHero>

      <section className="band">
        <div className="wrap grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div>
            <h2 className="display display-lg mb-8">Send a message</h2>
            <ContactForm />
          </div>
          <div>
            <h2 className="display display-md mb-8 lg:mt-5">Contact information</h2>
            <Detail icon={<Mail size={24} aria-hidden="true" />} title="Business email">
              <a href={`mailto:${LEGAL.email}`} className="link">
                {LEGAL.email}
              </a>
            </Detail>
            <Detail icon={<Phone size={24} aria-hidden="true" />} title="Phone">
              <a href="tel:+13072162518" className="link">
                {LEGAL.phone}
              </a>
            </Detail>
            <Detail icon={<MapPin size={24} aria-hidden="true" />} title="Business address">
              {LEGAL.company}
              <br />
              {LEGAL.address}
            </Detail>
          </div>
        </div>
      </section>

      <section className="band bg-muted">
        <div className="wrap max-w-4xl">
          <h2 className="display display-lg mb-8">Common questions</h2>
          <Faq items={questions} />
        </div>
      </section>

      <ClosingBand title="Start building discipline today" text="One small promise a day is enough to begin." />
    </>
  )
}

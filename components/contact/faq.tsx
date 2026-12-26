"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "How does ILTIZAAM work?",
      answer:
        "ILTIZAAM is your committed companion that helps you build discipline through intelligent tracking, personalized insights, and accountability features. It uses advanced AI to understand your goals and provide guidance tailored to your unique journey.",
    },
    {
      question: "Is the app free?",
      answer:
        "Yes. The free plan covers goals, promises, habits, journaling, reminders and the AI coach. Pro adds AI goal breakdowns, the financial tracker and your year-end recap. See the Pricing page for details.",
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

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-foreground/70">Find answers to common questions about ILTIZAAM</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 bg-card hover:bg-card/80 transition-colors"
              >
                <h3 className="font-semibold text-foreground text-left">{faq.question}</h3>
                <ChevronDown
                  className={`flex-shrink-0 w-5 h-5 text-primary transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-background border-t border-border">
                  <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

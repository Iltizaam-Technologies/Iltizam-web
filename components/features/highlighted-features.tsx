import { BarChart3, BellOff, MessageCircle } from "lucide-react"

const highlightedFeatures = [
  {
    title: "Your AI Companion that Understands You",
    description:
      "Get personalized guidance from an AI that learns your patterns, goals, and challenges. Your ILTIZAAM companion provides contextual motivation and strategies tailored specifically to your needs.",
    icon: MessageCircle,
    order: "normal",
  },
  {
    title: "Stay Focused with Distraction Blocking",
    description:
      "Eliminate app distractions during focus sessions. ILTIZAAM helps you maintain deep work by blocking notifications and apps that interrupt productivity.",
    icon: BellOff,
    order: "reverse",
  },
  {
    title: "Visual Reports to Track Your Growth",
    description:
      "See your progress at a glance with beautiful, comprehensive dashboards. Track goal completion, mood trends, and financial progress with intuitive charts and visualizations.",
    icon: BarChart3,
    order: "normal",
  },
]

export function HighlightedFeatures() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-20">
        {highlightedFeatures.map((feature, index) => (
          <div
            key={index}
            className={`grid lg:grid-cols-2 gap-12 items-center ${
              feature.order === "reverse" ? "lg:auto-cols-max" : ""
            }`}
          >
            {/* Content */}
            <div className={`space-y-6 ${feature.order === "reverse" ? "lg:order-last" : ""}`}>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground text-balance">{feature.title}</h3>
              <p className="text-lg text-foreground/70 leading-relaxed">{feature.description}</p>
            </div>

            {/* Icon */}
            <div className={`flex justify-center ${feature.order === "reverse" ? "lg:order-first" : ""}`}>
              <div className="w-full max-w-sm aspect-square bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl overflow-hidden flex items-center justify-center">
                <feature.icon className="w-28 h-28 text-primary" strokeWidth={1.25} aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

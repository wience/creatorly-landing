"use client"

import {
  IconMessageBolt,
  IconReceipt,
  IconLayoutKanban,
  IconUserPlus,
} from "@tabler/icons-react"

const features = [
  {
    icon: IconMessageBolt,
    title: "AI Negotiation Engine",
    description: "Set your max CPM. AI negotiates until the deal closes or gracefully declines.",
  },
  {
    icon: IconReceipt,
    title: "Revenue Attribution",
    description: "Unique links, codes, and pixels. Know exactly what each creator drove.",
  },
  {
    icon: IconLayoutKanban,
    title: "Visual Pipeline",
    description: "Every conversation in one view. From first touch to payment.",
  },
  {
    icon: IconUserPlus,
    title: "Human Escalation",
    description: "AI handles the routine. Complex deals route to your team.",
  },
]

export function Features() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Built for <span className="text-gradient-primary">Performance Marketers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to scale creator partnerships profitably.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 animate-fade-in-up stagger-${index + 1}`}
            >
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-primary-subtle flex items-center justify-center group-hover:shadow-glow-sm transition-all duration-300">
                  <feature.icon size={24} className="text-primary" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

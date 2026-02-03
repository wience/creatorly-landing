"use client"

import { IconClock, IconMessages, IconChartBar } from "@tabler/icons-react"

const problems = [
  {
    icon: IconClock,
    title: "Endless Cold Outreach",
    description: "Your team spends 20+ hours/week on emails and DMs that get ignored.",
  },
  {
    icon: IconMessages,
    title: "Negotiation Chaos",
    description: "Every creator wants something different. Rates are all over the map. Margins suffer.",
  },
  {
    icon: IconChartBar,
    title: "Zero ROI Visibility",
    description: "You're spending thousands but can't tie a single sale to a specific creator.",
  },
]

export function Problem() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            The <span className="text-gradient-primary">$20B</span> Black Box Problem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Influencer marketing is broken. Here&apos;s why:
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`group relative p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 animate-fade-in-up stagger-${index + 1}`}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-primary-subtle flex items-center justify-center mb-5 group-hover:shadow-glow-sm transition-all duration-300">
                <problem.icon size={24} className="text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

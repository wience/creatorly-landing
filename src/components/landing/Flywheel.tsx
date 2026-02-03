"use client"

import {
  IconUpload,
  IconRobot,
  IconSparkles,
  IconTrendingUp,
  IconRefresh,
} from "@tabler/icons-react"

const steps = [
  {
    icon: IconUpload,
    title: "Import",
    description: "Upload your creator list or let us find matches",
    badge: null,
  },
  {
    icon: IconRobot,
    title: "Outreach",
    description: "AI sends personalized messages at scale",
    badge: null,
  },
  {
    icon: IconSparkles,
    title: "Negotiate",
    description: "AI handles pricing and terms within your guardrails",
    badge: "The Magic",
  },
  {
    icon: IconTrendingUp,
    title: "Track",
    description: "See real revenue per creator, not vanity views",
    badge: null,
  },
  {
    icon: IconRefresh,
    title: "Re-engage",
    description: "Automatically bring back top performers",
    badge: null,
  },
]

export function Flywheel() {
  return (
    <section className="py-24 sm:py-32 relative bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Creatorly <span className="text-gradient-primary">Flywheel</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload leads. Let AI close deals. Track what actually works.
          </p>
        </div>

        {/* Flywheel steps */}
        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`relative text-center animate-fade-in-up stagger-${index + 1}`}
              >
                {/* Step number connector (mobile/tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-border" />
                )}

                {/* Icon */}
                <div className={`relative mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${step.badge ? 'bg-gradient-primary shadow-glow' : 'bg-card border border-border'}`}>
                  <step.icon
                    size={28}
                    className={step.badge ? 'text-primary-foreground' : 'text-primary'}
                  />

                  {/* Badge */}
                  {step.badge && (
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
                      {step.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

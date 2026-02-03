"use client"

const steps = [
  { label: "Upload", active: false },
  { label: "Outreach", active: false },
  { label: "Negotiate", active: true },
  { label: "Track", active: false },
  { label: "Repeat", active: false },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Horizontal flow */}
        <div className="mb-12 animate-fade-in">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-lg sm:text-xl lg:text-2xl">
            {steps.map((step, index) => (
              <span key={step.label} className="flex items-center gap-2 sm:gap-4">
                <span
                  className={
                    step.active
                      ? "text-gradient-warm font-semibold"
                      : "text-foreground-secondary"
                  }
                >
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <span className="text-foreground-muted">→</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-12" />

        {/* The magic callout */}
        <div className="text-center space-y-6 animate-fade-in-up stagger-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
            <span className="text-sm text-primary font-medium">↑ The magic</span>
          </div>

          <p className="text-xl sm:text-2xl text-foreground-secondary max-w-2xl mx-auto leading-relaxed">
            Our AI handles the back-and-forth until deals close or walk away gracefully.{" "}
            <span className="text-foreground">You set the rules.</span>
          </p>
        </div>
      </div>
    </section>
  )
}

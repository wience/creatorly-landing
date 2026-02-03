"use client"

const problems = [
  {
    number: "01",
    title: "You're spending 20+ hours/week on outreach",
    description: "that goes nowhere.",
  },
  {
    number: "02",
    title: "Every creator negotiation is chaos.",
    description: "Rates are all over the map.",
  },
  {
    number: "03",
    title: "You have zero idea what's actually working.",
    description: "$20B industry, total black box.",
  },
]

export function Problem() {
  return (
    <section className="py-24 sm:py-32 relative bg-surface/50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-foreground mb-4">
            Influencer marketing is
            <br />
            <span className="text-gradient-sunset">broken.</span> Here&apos;s why:
          </h2>
        </div>

        {/* Numbered problems */}
        <div className="space-y-12">
          {problems.map((problem, index) => (
            <div
              key={problem.number}
              className={`flex gap-6 sm:gap-10 animate-fade-in-up stagger-${index + 1}`}
            >
              {/* Number */}
              <span className="text-5xl sm:text-6xl font-display text-gradient-warm shrink-0 w-16 sm:w-20">
                {problem.number}
              </span>

              {/* Content */}
              <div className="pt-2">
                <p className="text-xl sm:text-2xl lg:text-3xl text-foreground leading-snug">
                  {problem.title}
                  <br />
                  <span className="text-foreground-secondary">{problem.description}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

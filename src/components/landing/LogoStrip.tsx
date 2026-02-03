"use client"

const companies = [
  "Google",
  "Microsoft",
  "Stripe",
  "Amazon",
  "Shopify",
]

export function LogoStrip() {
  return (
    <div className="text-center">
      <p className="text-sm text-foreground-muted mb-6">
        Trusted by leading names
      </p>

      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12 lg:gap-x-16">
        {companies.map((company) => (
          <span
            key={company}
            className="text-lg sm:text-xl font-medium text-foreground-muted/60 hover:text-foreground-secondary transition-colors"
          >
            {company}
          </span>
        ))}
      </div>
    </div>
  )
}

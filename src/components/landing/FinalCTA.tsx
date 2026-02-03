"use client"

import { WaitlistForm } from "./WaitlistForm"

export function FinalCTA() {
  return (
    <section className="py-24 sm:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-background to-background" />

      {/* Glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
          Put Your Influencer Program
          <br />
          <span className="text-gradient-primary">on Autopilot</span>
        </h2>

        {/* Subheadline */}
        <p className="text-lg text-muted-foreground mb-10">
          Join the waitlist for priority access when we launch.
        </p>

        {/* Waitlist Form */}
        <div className="max-w-lg mx-auto mb-6">
          <WaitlistForm buttonText="Get Early Access" />
        </div>

        {/* Fine print */}
        <p className="text-sm text-muted-foreground">
          No spam. Just launch updates.
        </p>
      </div>
    </section>
  )
}

"use client"

import { WaitlistForm } from "./WaitlistForm"

export function FinalCTA() {
  return (
    <section id="waitlist" className="relative min-h-[80vh] flex items-center justify-center py-24 sm:py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-sunset-radial opacity-40" />

      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-sunset-top opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-foreground mb-6 animate-fade-in">
          Ready to put your
          <br />
          influencer program
          <br />
          <span className="text-gradient-sunset">on autopilot?</span>
        </h2>

        {/* Subheadline */}
        <p className="text-lg text-foreground-secondary mb-10 animate-fade-in-up stagger-1">
          Join the waitlist for priority access when we launch.
        </p>

        {/* Waitlist Form */}
        <div className="max-w-md mx-auto animate-fade-in-up stagger-2">
          <WaitlistForm buttonText="Get Early Access" />
        </div>
      </div>
    </section>
  )
}

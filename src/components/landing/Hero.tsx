"use client"

import { IconSparkles } from "@tabler/icons-react"
import { WaitlistForm } from "./WaitlistForm"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />

      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8 animate-fade-in">
          <IconSparkles size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">Early Access Opening Soon</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 animate-fade-in-up">
          Influencer Marketing
          <br />
          <span className="text-gradient-primary">on Autopilot</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-1">
          AI that finds creators, negotiates deals, and tracks real revenue
          <span className="hidden sm:inline"> — </span>
          <br className="sm:hidden" />
          so you can focus on growth.
        </p>

        {/* Waitlist Form */}
        <div id="waitlist" className="max-w-lg mx-auto mb-8 animate-fade-in-up stagger-2">
          <WaitlistForm />
        </div>

        {/* Trust line */}
        <p className="text-sm text-muted-foreground animate-fade-in-up stagger-3">
          For D2C brands and agencies scaling micro-influencer programs
        </p>
      </div>
    </section>
  )
}

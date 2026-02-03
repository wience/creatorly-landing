"use client"

import { IconRobot, IconChartBar, IconMessages, IconRefresh, IconArrowUpRight, IconPlayerPlay } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { LogoStrip } from "./LogoStrip"

const floatingFeatures = [
  { icon: IconRobot, label: "AI Outreach", position: "top-left" },
  { icon: IconChartBar, label: "Track revenue", position: "top-right" },
  { icon: IconMessages, label: "Auto-negotiate", position: "bottom-left" },
  { icon: IconRefresh, label: "Re-engage top creators", position: "bottom-right" },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Gradient background layers */}
      <div className="absolute inset-0 bg-background" />

      {/* Sunset gradient - bottom */}
      <div className="absolute inset-0 bg-gradient-sunset-radial opacity-60" />

      {/* Top glow */}
      <div className="absolute inset-0 bg-gradient-sunset-top opacity-40" />

      {/* Central orb glow */}
      <div className="absolute inset-0 bg-orb-glow animate-pulse-glow" />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16 max-w-5xl mx-auto">
        {/* Early Access Badge */}
        <div className="glass rounded-full px-4 py-2 mb-8 animate-fade-in">
          <span className="text-sm text-foreground-secondary">
            <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
            Early Access Opening Soon
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-foreground mb-6 animate-fade-in-up">
          The AI that closes
          <br />
          <span className="text-gradient-sunset">deals while you sleep.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-foreground-secondary max-w-2xl mb-10 animate-fade-in-up stagger-1">
          Finally know which creators actually make you money.
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up stagger-2">
          <Button variant="ghost" size="lg" className="gap-2">
            <IconPlayerPlay size={18} />
            Watch Demo
          </Button>
          <Button variant="solid" size="lg" className="gap-2" asChild>
            <a href="#waitlist">
              Get Early Access
              <IconArrowUpRight size={18} />
            </a>
          </Button>
        </div>

        {/* Floating Feature Pills - Desktop only */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          {/* Top Left */}
          <div className="absolute top-[35%] left-[5%] glass rounded-full px-4 py-2.5 flex items-center gap-2 animate-float">
            <IconRobot size={18} className="text-primary" />
            <span className="text-sm text-foreground">AI Outreach</span>
          </div>

          {/* Top Right */}
          <div className="absolute top-[30%] right-[8%] glass rounded-full px-4 py-2.5 flex items-center gap-2 animate-float-delayed">
            <IconChartBar size={18} className="text-primary" />
            <span className="text-sm text-foreground">Track revenue per creator</span>
          </div>

          {/* Bottom Left */}
          <div className="absolute bottom-[35%] left-[10%] glass rounded-full px-4 py-2.5 flex items-center gap-2 animate-float-delayed">
            <IconMessages size={18} className="text-primary" />
            <span className="text-sm text-foreground">Auto-negotiate deals</span>
          </div>

          {/* Bottom Right */}
          <div className="absolute bottom-[30%] right-[5%] glass rounded-full px-4 py-2.5 flex items-center gap-2 animate-float">
            <IconRefresh size={18} className="text-primary" />
            <span className="text-sm text-foreground">Re-engage top performers</span>
          </div>
        </div>

        {/* Mobile Feature Pills */}
        <div className="lg:hidden grid grid-cols-2 gap-3 mb-12 animate-fade-in-up stagger-3">
          {floatingFeatures.map((feature) => (
            <div key={feature.label} className="glass rounded-full px-3 py-2 flex items-center gap-2">
              <feature.icon size={16} className="text-primary shrink-0" />
              <span className="text-xs text-foreground truncate">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Logo Strip - Bottom */}
      <div className="relative z-10 w-full mt-auto pb-12 animate-fade-in-up stagger-4">
        <LogoStrip />
      </div>
    </section>
  )
}

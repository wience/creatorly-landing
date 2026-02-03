"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-sunset flex items-center justify-center">
              <span className="text-sm font-bold text-white">C</span>
            </div>
            <span className="text-lg font-semibold text-foreground tracking-tight">
              Creatorly
            </span>
          </div>

          {/* Center Nav - Desktop */}
          <nav className="hidden md:flex items-center">
            <div className="glass rounded-full px-1 py-1 flex items-center gap-1">
              <a href="#how-it-works" className="px-4 py-1.5 text-sm text-foreground-secondary hover:text-foreground transition-colors rounded-full hover:bg-white/5">
                How it works
              </a>
              <a href="#features" className="px-4 py-1.5 text-sm text-foreground-secondary hover:text-foreground transition-colors rounded-full hover:bg-white/5">
                Features
              </a>
            </div>
          </nav>

          {/* CTA */}
          <Button variant="solid" size="sm" asChild>
            <a href="#waitlist">Get Started</a>
          </Button>
        </div>
      </div>
    </header>
  )
}

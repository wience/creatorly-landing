"use client"

import { IconSparkles } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <IconSparkles size={18} className="text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">Creatorly</span>
          </div>

          {/* CTA */}
          <Button variant="outline" size="sm" asChild>
            <a href="#waitlist">Get Early Access</a>
          </Button>
        </div>
      </div>
    </header>
  )
}

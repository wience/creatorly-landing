"use client"

import { IconSparkles } from "@tabler/icons-react"

export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-primary flex items-center justify-center">
              <IconSparkles size={14} className="text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-foreground">Creatorly</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Creatorly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

"use client"

export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-sunset flex items-center justify-center">
              <span className="text-xs font-bold text-white">C</span>
            </div>
            <span className="text-sm font-medium text-foreground">Creatorly</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-foreground-muted">
            &copy; {new Date().getFullYear()} Creatorly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

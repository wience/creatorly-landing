"use client"

export function SocialProof() {
  return (
    <section className="py-24 sm:py-32 relative bg-surface/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Quote */}
        <div className="text-center animate-fade-in">
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-display text-foreground mb-6 leading-snug">
            &ldquo;This is what we&apos;ve been waiting for.&rdquo;
          </blockquote>
          <cite className="text-foreground-secondary not-italic">
            — Head of Growth, Anonymous D2C Brand
          </cite>
        </div>
      </div>
    </section>
  )
}

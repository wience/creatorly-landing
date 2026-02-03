import { Header } from "@/components/landing/Header"
import { Hero } from "@/components/landing/Hero"
import { Problem } from "@/components/landing/Problem"
import { Flywheel } from "@/components/landing/Flywheel"
import { Features } from "@/components/landing/Features"
import { FinalCTA } from "@/components/landing/FinalCTA"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Flywheel />
        <Features />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

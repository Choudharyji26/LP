import { Navbar } from "@/components/sections/Navbar"
import { Hero } from "@/components/sections/Hero"
import { ProofStrip } from "@/components/sections/ProofStrip"
import { Problem } from "@/components/sections/Problem"
import { MetricsBar } from "@/components/sections/MetricsBar"
import { Bento } from "@/components/sections/Bento"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Trust } from "@/components/sections/Trust"
import { FAQ } from "@/components/sections/FAQ"
import { Pricing } from "@/components/sections/Pricing"
import { CloseCTA } from "@/components/sections/CloseCTA"
import { Footer } from "@/components/sections/Footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProofStrip />
        <Problem />
        <MetricsBar />
        <Bento />
        <HowItWorks />
        <Trust />
        <FAQ />
        <Pricing />
        <CloseCTA />
      </main>
      <Footer />
    </>
  )
}

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { WhyPlaySection } from "@/components/why-play-section"
import { AICoachSection } from "@/components/ai-coach-section"
import { FinalCtaSection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"
import { SuccessModal } from "@/components/success-modal"

export default function ZipPokerLanding() {
  const [showModal, setShowModal] = useState(false)

  const handleFormSuccess = () => {
    setShowModal(true)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <HeroSection onSuccess={handleFormSuccess} />
      <WhyPlaySection />
      <AICoachSection />
      <FinalCtaSection onSuccess={handleFormSuccess} />
      <Footer />
      <SuccessModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}

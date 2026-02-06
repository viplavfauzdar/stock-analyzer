import HeroSection from './landing/HeroSection'
import SocialProofBar from './landing/SocialProofBar'
import FeaturesSection from './landing/FeaturesSection'
import BenefitsSection from './landing/BenefitsSection'
import TestimonialsSection from './landing/TestimonialsSection'
import PricingSection from './landing/PricingSection'
import FinalCTASection from './landing/FinalCTASection'
import Header from './landing/Header'
import Footer from './landing/Footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <SocialProofBar />
        <FeaturesSection />
        <BenefitsSection />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage

import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, TrendingUp, Shield, Zap } from 'lucide-react'

const FinalCTASection = () => {
  const navigate = useNavigate()
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const features = [
    {
      icon: TrendingUp,
      text: "Start with 14-day free trial"
    },
    {
      icon: Shield,
      text: "No credit card required"
    },
    {
      icon: Zap,
      text: "Setup in under 2 minutes"
    }
  ]

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-slate-950"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url(/financial-growth.png)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-slate-950/95"></div>
      </div>

      {/* Animated Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-teal-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-green-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-teal-300 rounded-full animate-pulse opacity-50"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-green-300 rounded-full animate-ping opacity-30"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-400/20 to-green-400/20 border border-teal-400/30 rounded-full px-6 py-3 text-teal-400 mb-8">
          <TrendingUp size={18} />
          <span className="font-medium">Join 50,000+ Successful Traders</span>
        </div>

        {/* Main Headline */}
        <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Make Smarter Investment
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-green-400 to-teal-500 block">
            Decisions Today
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-xl lg:text-2xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
          Stop guessing. Start investing with confidence using AI-powered insights, real-time data, and social sentiment analysis.
        </p>

        {/* Feature List */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="flex items-center space-x-3 text-slate-300">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <IconComponent size={16} className="text-slate-950" />
                </div>
                <span className="font-medium">{feature.text}</span>
              </div>
            )
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-teal-400 to-green-400 text-slate-950 hover:from-teal-300 hover:to-green-300 font-bold px-12 py-6 text-xl rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-400/30 group min-w-[280px]"
            onClick={() => navigate('/app')}
          >
            Start Your Free Trial
            <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={24} />
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            className="border-2 border-teal-400 text-teal-400 hover:bg-teal-400/10 font-semibold px-12 py-6 text-xl rounded-2xl transition-all duration-300 hover:-translate-y-1 min-w-[280px]"
            onClick={() => scrollToSection('features')}
          >
            Watch Demo
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-slate-800/50">
          <div className="flex items-center justify-center space-x-12 text-slate-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-400 mb-1">50,000+</div>
              <div className="text-sm">Active Users</div>
            </div>
            <div className="hidden sm:block h-12 w-px bg-slate-800"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">$2.8B+</div>
              <div className="text-sm">Assets Analyzed</div>
            </div>
            <div className="hidden sm:block h-12 w-px bg-slate-800"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-400 mb-1">94%</div>
              <div className="text-sm">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Final Promise */}
        <p className="text-slate-400 mt-8 text-lg">
          Join thousands of professionals who've already transformed their investment strategy
        </p>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-32 bg-gradient-to-t from-teal-400/5 to-transparent"></div>
    </section>
  )
}

export default FinalCTASection

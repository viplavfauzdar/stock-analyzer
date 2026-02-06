import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, TrendingUp, Brain, Users } from 'lucide-react'

const HeroSection = () => {
  const navigate = useNavigate()
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-slate-950/50"></div>
      
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(100, 255, 218, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column - Content */}
        <div className="space-y-8 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-teal-400/20 rounded-full px-4 py-2 text-sm text-teal-400">
            <TrendingUp size={16} />
            <span>Professional Stock Analysis Platform</span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Professional Stock Analysis
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 block">
                Made Simple
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
              Combine Financial Data, Social Sentiment & AI Insights to Make Informed Investment Decisions. 
              Access real-time Yahoo Finance data, Reddit sentiment analysis, and OpenAI-powered insights in one platform.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button 
              size="lg"
              className="bg-teal-400 text-slate-950 hover:bg-teal-300 font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-400/25 group"
              onClick={() => navigate('/app')}
            >
              Get Started For Free
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-teal-400 text-teal-400 hover:bg-teal-400/10 font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:-translate-y-1"
              onClick={() => scrollToSection('features')}
            >
              View Features
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center lg:justify-start space-x-8 text-sm text-slate-400 pt-6">
            <div className="flex items-center space-x-2">
              <Users size={16} className="text-teal-400" />
              <span>50,000+ Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <Brain size={16} className="text-teal-400" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp size={16} className="text-teal-400" />
              <span>Real-time Data</span>
            </div>
          </div>
        </div>

        {/* Right Column - Hero Image */}
        <div className="relative">
          <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
            <img 
              src="/hero-dashboard.png" 
              alt="Stock Analyzer Pro Dashboard Interface" 
              className="w-full h-auto rounded-xl shadow-2xl border border-slate-700/50"
            />
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-green-400 text-slate-950 px-4 py-2 rounded-lg font-semibold text-sm shadow-lg animate-bounce">
              +24.5% ROI
            </div>
            <div className="absolute -bottom-4 -left-4 bg-teal-400 text-slate-950 px-4 py-2 rounded-lg font-semibold text-sm shadow-lg animate-pulse">
              Live Data
            </div>
          </div>
          
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-green-400/20 rounded-xl blur-2xl transform -rotate-6 scale-110"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-teal-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-teal-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      <style>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </section>
  )
}

export default HeroSection

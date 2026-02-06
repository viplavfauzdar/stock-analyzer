import { CheckCircle, Target, Clock, TrendingUp, Shield, Zap } from 'lucide-react'

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Save 10+ Hours Weekly",
      description: "Automated analysis and real-time alerts eliminate manual research, giving you more time for strategic decisions."
    },
    {
      icon: Target,
      title: "Discover Hidden Opportunities", 
      description: "AI-powered pattern recognition identifies emerging trends and undervalued stocks before the market catches on."
    },
    {
      icon: TrendingUp,
      title: "Reduce Emotional Trading",
      description: "Data-driven insights and sentiment analysis help you make rational decisions based on facts, not feelings."
    },
    {
      icon: Shield,
      title: "Minimize Investment Risk",
      description: "Multi-source analysis and AI recommendations help you identify potential pitfalls before making trades."
    },
    {
      icon: Zap,
      title: "Instant Market Insights",
      description: "Get real-time notifications and analysis delivered instantly to stay ahead of market movements."
    }
  ]

  const stats = [
    { value: "94%", label: "Higher Success Rate" },
    { value: "3.2x", label: "Faster Decisions" },
    { value: "67%", label: "Risk Reduction" }
  ]

  return (
    <section id="benefits" className="relative py-20 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              <img 
                src="/user-success-image.png" 
                alt="Professional trader using Stock Analyzer Pro"
                className="w-full h-auto rounded-2xl shadow-2xl border border-slate-700/50"
              />
              
              {/* Floating Success Metrics */}
              <div className="absolute -top-6 -right-6 bg-green-400 text-slate-950 px-6 py-4 rounded-xl font-bold shadow-lg animate-float">
                <div className="text-2xl font-black">+156%</div>
                <div className="text-sm font-semibold">Portfolio Growth</div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-teal-400 text-slate-950 px-6 py-4 rounded-xl font-bold shadow-lg animate-float-delayed">
                <div className="text-2xl font-black">89%</div>
                <div className="text-sm font-semibold">Accuracy Rate</div>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 via-green-400/20 to-blue-400/20 rounded-2xl blur-3xl transform rotate-3 scale-110"></div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-green-400/20 rounded-full px-4 py-2 text-sm text-green-400">
                <TrendingUp size={16} />
                <span>Proven Results</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                Go Beyond
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 block">
                  the Numbers
                </span>
              </h2>
              
              <p className="text-xl text-slate-300 leading-relaxed">
                Transform your investment approach with intelligent analysis that combines market data, social sentiment, and AI insights for superior returns.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon
                return (
                  <div 
                    key={index}
                    className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-400 to-green-400 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-teal-400/25">
                      <IconComponent size={20} className="text-slate-950" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-teal-400 transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-300 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Success Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800/50">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite 1.5s;
        }
      `}</style>
    </section>
  )
}

export default BenefitsSection

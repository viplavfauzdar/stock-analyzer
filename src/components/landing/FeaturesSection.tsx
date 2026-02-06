import { TrendingUp, Brain, MessageSquare, BarChart3, Zap, Shield } from 'lucide-react'

const FeaturesSection = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-time Stock Data",
      description: "Access comprehensive Yahoo Finance data with live price updates, historical trends, and market indicators for informed decision-making.",
      image: "/realtime-data-feature.png",
      gradient: "from-teal-400 to-blue-500"
    },
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Leverage OpenAI's advanced algorithms to get intelligent insights, predictive analysis, and personalized investment recommendations.",
      image: "/ai-analysis-feature.png",
      gradient: "from-green-400 to-teal-500"
    },
    {
      icon: MessageSquare,
      title: "Reddit Sentiment Tracking",
      description: "Monitor social sentiment across Reddit communities to gauge market mood and identify emerging trends before they hit mainstream.",
      image: "/social-sentiment.png",
      gradient: "from-blue-400 to-green-500"
    },
    {
      icon: BarChart3,
      title: "Interactive Dashboards",
      description: "Visualize complex data through intuitive charts, customizable widgets, and real-time analytics for superior market insights.",
      image: "/hero-dashboard.png",
      gradient: "from-teal-500 to-green-400"
    }
  ]

  const additionalFeatures = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-second data processing and real-time updates"
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "Enterprise security with encrypted data transmission"
    }
  ]

  return (
    <section id="features" className="relative py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-teal-400/20 rounded-full px-4 py-2 text-sm text-teal-400 mb-6">
            <BarChart3 size={16} />
            <span>Advanced Features</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Unlock a New Level of
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 block">
              Market Insight
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Combine real-time financial data, social sentiment analysis, and AI-powered insights to make smarter investment decisions
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div 
                key={index}
                className="group relative bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 hover:border-teal-400/30 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-400/10"
              >
                {/* Feature Content */}
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}>
                      <IconComponent size={28} className="text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-semibold text-white group-hover:text-teal-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Feature Image */}
                <div className="mt-6 relative overflow-hidden rounded-xl">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              </div>
            )
          })}
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-2 gap-8">
          {additionalFeatures.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div 
                key={index}
                className="flex items-center space-x-4 bg-slate-900/30 border border-slate-800/30 rounded-xl p-6 hover:border-teal-400/20 transition-all duration-300 hover:bg-slate-900/50"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-green-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconComponent size={24} className="text-slate-950" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-slate-400 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection

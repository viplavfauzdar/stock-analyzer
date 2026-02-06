import { TrendingUp, Users, Globe, BarChart3 } from 'lucide-react'

const SocialProofBar = () => {
  const metrics = [
    {
      icon: Users,
      value: "50,000+",
      label: "Active Users",
      color: "text-teal-400"
    },
    {
      icon: BarChart3,
      value: "1M+",
      label: "Analyses Run",
      color: "text-green-400"
    },
    {
      icon: TrendingUp,
      value: "94%",
      label: "Success Rate",
      color: "text-teal-400"
    },
    {
      icon: Globe,
      value: "15+",
      label: "Countries",
      color: "text-green-400"
    }
  ]

  return (
    <section className="relative py-12 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon
            return (
              <div 
                key={index}
                className="text-center group hover:scale-105 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-800/50 border border-slate-700/50 mb-3 group-hover:border-teal-400/30 transition-colors ${metric.color}`}>
                  <IconComponent size={24} />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-slate-400 font-medium">
                  {metric.label}
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Trust Badge */}
        <div className="text-center mt-8 pt-8 border-t border-slate-800/50">
          <p className="text-slate-400 text-sm">
            Trusted by professionals in investment firms, hedge funds, and independent traders worldwide
          </p>
        </div>
      </div>
    </section>
  )
}

export default SocialProofBar

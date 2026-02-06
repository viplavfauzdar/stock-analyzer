import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { Check, Star, Crown, Zap } from 'lucide-react'

const PricingSection = () => {
  const navigate = useNavigate()
  const plans = [
    {
      name: "Basic",
      price: "Free",
      period: "Forever",
      icon: Zap,
      gradient: "from-slate-600 to-slate-700",
      borderColor: "border-slate-700",
      popular: false,
      features: [
        "5 Stock analyses per day",
        "Basic AI insights",
        "Limited Reddit sentiment",
        "Standard charts & graphs",
        "Email support"
      ]
    },
    {
      name: "Professional",
      price: "$29",
      period: "per month",
      icon: Star,
      gradient: "from-teal-500 to-green-500",
      borderColor: "border-teal-400",
      popular: true,
      features: [
        "Unlimited stock analyses",
        "Advanced AI predictions",
        "Full Reddit sentiment tracking",
        "Real-time data updates",
        "Interactive dashboards",
        "Custom alerts & notifications",
        "Priority support",
        "Export to Excel/PDF"
      ]
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "per month",
      icon: Crown,
      gradient: "from-yellow-500 to-orange-500",
      borderColor: "border-yellow-400",
      popular: false,
      features: [
        "Everything in Professional",
        "Multi-portfolio management",
        "API access & integrations",
        "Custom AI model training",
        "White-label solutions",
        "Dedicated account manager",
        "Advanced security features",
        "Custom reporting tools",
        "SLA guarantee"
      ]
    }
  ]

  return (
    <section id="pricing" className="relative py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-teal-400/20 rounded-full px-4 py-2 text-sm text-teal-400 mb-6">
            <Crown size={16} />
            <span>Flexible Pricing</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Find the Perfect
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 block">
              Plan for You
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Choose the plan that matches your trading style and investment goals. Upgrade or downgrade anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon
            return (
              <div 
                key={index}
                className={`relative group ${
                  plan.popular 
                    ? 'transform scale-105 z-10' 
                    : 'hover:transform hover:scale-105'
                } transition-all duration-300`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-teal-400 to-green-400 text-slate-950 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className={`bg-slate-900/50 backdrop-blur-sm border-2 ${plan.borderColor} rounded-2xl p-8 h-full flex flex-col hover:shadow-2xl transition-all duration-500 ${plan.popular ? 'shadow-2xl shadow-teal-400/20' : 'hover:shadow-teal-400/10'}`}>
                  
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <IconComponent size={32} className="text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    
                    <div className="space-y-1">
                      <div className="text-4xl font-bold text-white">
                        {plan.price}
                        {plan.price !== "Free" && (
                          <span className="text-lg text-slate-400 font-normal">
                            /{plan.period.split(' ')[1]}
                          </span>
                        )}
                      </div>
                      {plan.price !== "Free" && (
                        <div className="text-slate-400 text-sm">
                          {plan.period}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="flex-1 space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <Check 
                          size={20} 
                          className={`${
                            plan.popular 
                              ? 'text-teal-400' 
                              : 'text-green-400'
                          } flex-shrink-0 mt-0.5`} 
                        />
                        <span className="text-slate-300 leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full py-4 font-semibold text-lg rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      plan.popular
                        ? 'bg-teal-400 text-slate-950 hover:bg-teal-300 hover:shadow-teal-400/25'
                        : plan.name === 'Enterprise'
                        ? 'bg-yellow-400 text-slate-950 hover:bg-yellow-300 hover:shadow-yellow-400/25'
                        : 'bg-slate-700 text-white hover:bg-slate-600 hover:shadow-slate-400/25'
                    }`}
                    onClick={() => navigate('/app')}
                  >
                    {plan.name === 'Basic' ? 'Get Started Free' : 
                     plan.name === 'Enterprise' ? 'Contact Sales' : 
                     'Start Free Trial'}
                  </Button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              </div>
            )
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 space-y-6">
          <div className="text-slate-400">
            All plans include a 14-day free trial. No credit card required for Basic plan.
          </div>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-slate-500">
            <div className="flex items-center space-x-2">
              <Check size={16} className="text-green-400" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check size={16} className="text-green-400" />
              <span>30-day money back</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check size={16} className="text-green-400" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingSection

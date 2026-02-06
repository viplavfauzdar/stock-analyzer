import { Star, Quote } from 'lucide-react'

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Stock Analyzer Pro completely transformed my trading strategy. The AI insights combined with Reddit sentiment analysis helped me identify opportunities I would have never found on my own. My portfolio is up 156% this year.",
      name: "Sarah Chen",
      title: "Professional Day Trader",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b9f9?w=80&h=80&fit=crop&crop=face"
    },
    {
      quote: "As a hedge fund manager, I need reliable data fast. This platform delivers real-time analysis that's actually actionable. The social sentiment feature gives us an edge that traditional tools simply can't match.",
      name: "Marcus Rodriguez",
      title: "Hedge Fund Manager",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
    },
    {
      quote: "I was skeptical about using AI for investment decisions, but the results speak for themselves. The platform's recommendations have consistently outperformed my manual analysis. It's like having a team of analysts working 24/7.",
      name: "Emily Johnson",
      title: "Independent Investor", 
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
    }
  ]

  return (
    <section id="testimonials" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-slate-950"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: 'url(/testimonial-bg.png)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-slate-950/90"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-teal-400/20 rounded-full px-4 py-2 text-sm text-teal-400 mb-6">
            <Star size={16} />
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            What Our Users
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 block">
              Are Saying
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of successful traders and investors who trust Stock Analyzer Pro for their market analysis
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group relative bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 hover:border-teal-400/30 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-400/10"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-green-400 rounded-full flex items-center justify-center shadow-lg">
                  <Quote size={16} className="text-slate-950" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6 pt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className="text-yellow-400 fill-current" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-300 leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-4 border-t border-slate-800/50 pt-6">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-slate-700/50 group-hover:border-teal-400/30 transition-colors"
                />
                <div>
                  <div className="text-white font-semibold">
                    {testimonial.name}
                  </div>
                  <div className="text-teal-400 text-sm font-medium">
                    {testimonial.title}
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/5 to-green-400/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 text-slate-400">
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-br from-teal-400 to-green-400 rounded-full border-2 border-slate-950"></div>
                ))}
              </div>
              <span className="text-sm font-medium">50,000+ Happy Users</span>
            </div>
            <div className="hidden md:block h-6 w-px bg-slate-800"></div>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium">4.9/5 Average Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection

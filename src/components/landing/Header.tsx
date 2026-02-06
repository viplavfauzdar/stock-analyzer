import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/95 backdrop-blur-md h-16 border-b border-slate-800/50' 
          : 'bg-transparent h-20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-green-400 rounded-lg flex items-center justify-center">
            <span className="text-slate-950 font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold text-white">Stock Analyzer Pro</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('features')}
            className="text-slate-300 hover:text-teal-400 transition-colors font-medium"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('benefits')}
            className="text-slate-300 hover:text-teal-400 transition-colors font-medium"
          >
            Benefits
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="text-slate-300 hover:text-teal-400 transition-colors font-medium"
          >
            Pricing
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')}
            className="text-slate-300 hover:text-teal-400 transition-colors font-medium"
          >
            Reviews
          </button>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="text-slate-300 hover:text-teal-400 transition-colors font-medium">
            Login
          </button>
          <Button 
            className="bg-teal-400 text-slate-950 hover:bg-teal-300 font-semibold px-6 py-2 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-400/25"
            onClick={() => navigate('/app')}
          >
            GET STARTED
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300 hover:text-teal-400 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950/98 backdrop-blur-md border-b border-slate-800/50">
          <nav className="px-6 py-6 space-y-4">
            <button 
              onClick={() => scrollToSection('features')}
              className="block text-slate-300 hover:text-teal-400 transition-colors font-medium py-2"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('benefits')}
              className="block text-slate-300 hover:text-teal-400 transition-colors font-medium py-2"
            >
              Benefits
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="block text-slate-300 hover:text-teal-400 transition-colors font-medium py-2"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="block text-slate-300 hover:text-teal-400 transition-colors font-medium py-2"
            >
              Reviews
            </button>
            <hr className="border-slate-800" />
            <button className="block text-slate-300 hover:text-teal-400 transition-colors font-medium py-2">
              Login
            </button>
            <Button 
              className="w-full bg-teal-400 text-slate-950 hover:bg-teal-300 font-semibold"
              onClick={() => navigate('/app')}
            >
              GET STARTED
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header

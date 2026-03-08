import React, { useState, useEffect } from 'react'
import Hero from '../components/landing/Hero'
import Features from '../components/landing/Features.jsx'
import HowItWorks from '../components/landing/HowItWorks.jsx'
import WhyDTCS from '../components/landing/WhyDTCS.jsx'
import Testimonials from '../components/landing/Testimonials.jsx'
import Footer from '../components/landing/Footer.jsx'
import LoginModal from '../components/auth/LoginModal'

const Landing = ({ setIsAuthenticated }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="min-h-screen animated-gradient-bg noise-bg relative">
      {/* Mouse-following glow */}
      <div 
        className="fixed pointer-events-none z-0 w-[500px] h-[500px] rounded-full"
        style={{
          left: mousePos.x - 250,
          top: mousePos.y - 250,
          background: 'radial-gradient(circle, rgba(32,128,145,0.06) 0%, transparent 70%)',
          transition: 'left 0.3s ease-out, top 0.3s ease-out',
        }}
      />

      {/* Floating aurora blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary-500/5 aurora-blob" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-primary-400/5 aurora-blob" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/3 aurora-blob" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />

      <div className="relative z-10">
        <Hero onGetStarted={() => setIsLoginModalOpen(true)} />
        <Features />
        <HowItWorks />
        <WhyDTCS />
        <Testimonials />
        <Footer />
      </div>
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)}
        setIsAuthenticated={setIsAuthenticated}
      />
    </div>
  )
}

export default Landing

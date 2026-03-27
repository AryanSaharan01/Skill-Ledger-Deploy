import React, { useState, lazy, Suspense } from 'react'
import Hero from '../components/landing/Hero'
import LoginModal from '../components/auth/LoginModal'

// Lazy load below-the-fold sections
const Features = lazy(() => import('../components/landing/Features.jsx'))
const HowItWorks = lazy(() => import('../components/landing/HowItWorks.jsx'))
const WhyDTCS = lazy(() => import('../components/landing/WhyDTCS.jsx'))
const Testimonials = lazy(() => import('../components/landing/Testimonials.jsx'))
const Footer = lazy(() => import('../components/landing/Footer.jsx'))

const SectionLoader = () => (
  <div className="flex items-center justify-center py-20">
    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-500/20 border-t-primary-500" />
  </div>
)

const Landing = ({ setIsAuthenticated }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  return (
    <div className="min-h-screen animated-gradient-bg noise-bg relative">
      {/* Floating aurora blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -left-12 w-[520px] h-[520px] bg-primary-500/5 aurora-blob" />
        <div className="absolute bottom-0 -right-24 w-[420px] h-[420px] bg-primary-400/5 aurora-blob" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-primary-600/3 aurora-blob" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />

      <div className="relative z-10">
        <Hero onGetStarted={() => setIsLoginModalOpen(true)} />
        <Suspense fallback={<SectionLoader />}>
          <Features />
          <HowItWorks />
          <WhyDTCS />
          <Testimonials />
          <Footer />
        </Suspense>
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

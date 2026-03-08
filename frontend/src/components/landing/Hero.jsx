import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Lock, TrendingUp, Clock, Shield, Sparkles, ArrowRight, Zap } from 'lucide-react'

// Interactive particle canvas
const ParticleCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let mouse = { x: 0, y: 0 }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.5 + 0.1
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        // Mouse repulsion
        const dx = mouse.x - this.x
        const dy = mouse.y - this.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          this.x -= dx * 0.01
          this.y -= dy * 0.01
        }
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(78, 172, 188, ${this.opacity})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 80; i++) {
      particles.push(new Particle())
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(32, 128, 145, ${0.1 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.update()
        p.draw()
      })
      connectParticles()
      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />
}



const Hero = ({ onGetStarted }) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const statsData = [
    { value: '100%', label: 'Immutable', icon: Shield },
    { value: '0', label: 'Backdating', icon: Lock },
    { value: '∞', label: 'Credibility', icon: Sparkles },
  ]

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Particle Background */}
      <ParticleCanvas />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 z-[1]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-radial from-primary-500/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-gradient-radial from-primary-600/8 via-transparent to-transparent" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 container-custom px-6 py-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-11 h-11 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -inset-1 bg-primary-500/20 rounded-xl blur-md -z-10" />
          </div>
          <span className="text-2xl font-bold gradient-text tracking-tight">Skill Ledger</span>
        </motion.div>
        
        <motion.button
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onGetStarted}
          className="btn btn-primary group"
        >
          Get Started 
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </nav>

      {/* Hero Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 container-custom section-padding pt-16 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass glass-glow mb-8"
            >
              <Zap className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-primary-300">Digital Time Capsule for Skills</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-8 tracking-tight">
              <span className="text-white">Prove </span>
              <span className="gradient-text">Your Real Effort</span>
              <br />
              <span className="text-gray-400 text-4xl md:text-5xl lg:text-5xl font-semibold">Not Just What You Know</span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-lg">
              Capture your learning journey in a time-ordered, tamper-proof capsule. 
              Show employers genuine effort, consistency, and progression—not just certificates.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(32, 128, 145, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={onGetStarted} 
                className="btn btn-primary text-lg group"
              >
                <Sparkles className="w-5 h-5" />
                Start Your Journey
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#how-it-works" 
                className="btn btn-outline text-lg"
              >
                See How It Works
              </motion.a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {statsData.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.5 }}
                  className="glass-card glass-glow p-4 text-center shine-effect"
                >
                  <stat.icon className="w-5 h-5 text-primary-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white counter-glow">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Card with glass effect */}
            <div className="relative glass-card glass-glow p-8 shine-effect">
              {/* Top shimmer bar */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-white">Learning Session</h3>
                  <p className="text-sm text-gray-400">Java — Exception Handling</p>
                </div>
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30"
                >
                  <Shield className="w-6 h-6 text-emerald-400" />
                </motion.div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <Clock className="w-5 h-5 text-primary-400" />
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Time Invested</div>
                    <div className="text-lg font-semibold text-white">45 minutes</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <TrendingUp className="w-5 h-5 text-primary-400" />
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Difficulty</div>
                    <div className="text-lg font-semibold text-white">Medium</div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg p-4 font-mono text-xs text-primary-300/80 bg-black/30 border border-white/5 mb-4">
                <span className="text-gray-500">// </span>
                Learned about checked vs unchecked exceptions. 
                Custom exceptions are powerful for domain-specific error handling...
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="glow-dot" />
                  <span className="text-xs text-gray-400">Locked & Hashed</span>
                </div>
                <div className="text-xs text-gray-500 font-mono">2026-01-31 • 12:30 PM</div>
              </div>
            </div>

            {/* Floating Card - Score */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card glass-glow p-4 w-44 shine-effect"
            >
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Score</span>
              </div>
              <div className="text-3xl font-bold text-white counter-glow">87%</div>
              <div className="text-xs text-primary-400">Consistency Score</div>
              {/* Mini progress bar */}
              <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '87%' }}
                  transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-300 rounded-full" 
                />
              </div>
            </motion.div>

            {/* Floating Card - Sessions */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-6 glass-card glass-glow p-4 shine-effect"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50" />
                <span className="text-sm font-semibold text-white">24 Sessions</span>
              </div>
              <div className="text-xs text-gray-400">42 hours logged</div>
            </motion.div>

            {/* Orbiting dot decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 w-[350px] h-[350px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 glow-dot" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

import React from 'react'
import { motion } from 'framer-motion'
import { UserPlus, FolderPlus, Edit3, Lock, BarChart2, Send } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Sign Up',
    description: 'Create your account using email + OTP authentication. No passwords, no complexity.'
  },
  {
    icon: FolderPlus,
    number: '02',
    title: 'Create Skills',
    description: 'Add skills you want to track: Java, Python, Web Dev, DSA, or any learning goal.'
  },
  {
    icon: Edit3,
    number: '03',
    title: 'Log Sessions',
    description: 'Record learning sessions with topic, time spent, difficulty, and reflection notes.'
  },
  {
    icon: Lock,
    number: '04',
    title: 'Auto-Lock',
    description: 'Sessions are automatically timestamped and hashed. No editing or backdating possible.'
  },
  {
    icon: BarChart2,
    number: '05',
    title: 'Analyze Patterns',
    description: 'View insights on consistency, topic revisits, learning velocity, and progression.'
  },
  {
    icon: Send,
    number: '06',
    title: 'Share Capsule',
    description: 'Generate shareable skill capsules with verification hash. Send to employers or peers.'
  }
]

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      {/* Subtle vertical line accent */}
      <div className="absolute left-1/2 top-40 bottom-40 w-[1px] bg-gradient-to-b from-transparent via-primary-500/20 to-transparent hidden lg:block" />

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-primary-400 glass glass-glow mb-6"
          >
            How It Works
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            <span className="text-white">How </span>
            <span className="gradient-text">Skill Ledger</span>
            <span className="text-white"> Works</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Six simple steps to create an immutable record of your learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group"
            >
              {/* Connector line between cards */}
              {index < steps.length - 1 && index % 3 !== 2 && (
                <div className="hidden lg:block absolute top-16 left-full w-6 z-20">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    className="h-[2px] bg-gradient-to-r from-primary-500/50 to-primary-500/10 origin-left"
                  />
                </div>
              )}
              
              <div className="glass-card glass-glow p-8 h-full shine-effect">
                <div className="flex items-center gap-4 mb-6">
                  {/* Icon with gradient background */}
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow duration-300">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    {/* Pulse ring on hover */}
                    <div className="absolute inset-0 rounded-xl bg-primary-500/30 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300" style={{ animationDuration: '1.5s' }} />
                  </div>
                  {/* Step number */}
                  <div className="text-5xl font-extrabold text-white/5 group-hover:text-primary-500/10 transition-colors duration-500 select-none">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white">
                  {step.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-sm">
                  {step.description}
                </p>

                {/* Step indicator dot */}
                <div className="mt-6 flex items-center gap-2">
                  <div className="glow-dot" />
                  <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Step {step.number}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks

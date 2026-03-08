import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, Quote } from 'lucide-react'

const comparisons = [
  { feature: 'Proves Learning Journey', dtcs: true, traditional: false },
  { feature: 'Tamper-Proof Records', dtcs: true, traditional: false },
  { feature: 'Shows Consistency', dtcs: true, traditional: false },
  { feature: 'Tracks Progression', dtcs: true, traditional: false },
  { feature: 'Prevents Backdating', dtcs: true, traditional: false },
  { feature: 'Reveals Effort', dtcs: true, traditional: false }
]

const WhyDTCS = () => {
  return (
    <section className="section-padding relative overflow-hidden">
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
            Why Choose Us
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            <span className="text-white">Why Choose </span>
            <span className="gradient-text">Skill Ledger</span>
            <span className="text-white">?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Unlike certificates or portfolios, Skill Ledger proves authenticity through time-ordered, immutable evidence
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Comparison Table with glass effect */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="glass-card glass-glow overflow-hidden"
          >
            {/* Table Header */}
            <div className="grid grid-cols-3 p-6 border-b border-white/10 bg-white/5">
              <div className="col-span-1 text-sm font-semibold text-gray-400 uppercase tracking-wider">Feature</div>
              <div className="text-center">
                <div className="font-bold text-lg gradient-text">Skill Ledger</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg text-gray-500">Traditional</div>
              </div>
            </div>

            {/* Table Rows */}
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className={`grid grid-cols-3 p-6 items-center group hover:bg-white/5 transition-colors duration-300 ${
                  index !== comparisons.length - 1 ? 'border-b border-white/5' : ''
                }`}
              >
                <div className="font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                  {item.feature}
                </div>
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.08, type: "spring", stiffness: 200 }}
                  >
                    <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                  </motion.div>
                </div>
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.08, type: "spring", stiffness: 200 }}
                  >
                    <div className="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                      <XCircle className="w-5 h-5 text-red-400/70" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 text-center relative"
          >
            <Quote className="w-12 h-12 text-primary-500/20 mx-auto mb-4" />
            <blockquote className="text-2xl md:text-3xl font-bold text-white/90 leading-snug max-w-3xl mx-auto">
              "Skill Ledger doesn't stop cheating—it makes cheating{' '}
              <span className="gradient-text relative">
                obvious
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-400 to-primary-600"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>."
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyDTCS

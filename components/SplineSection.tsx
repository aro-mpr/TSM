'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-white/20 border-t-[#E22332] rounded-full animate-spin" />
        <span className="text-white/40 text-sm tracking-wider uppercase">Loading</span>
      </div>
    </div>
  ),
})

const cards = [
  {
    emoji: '📍',
    title: 'We Come to You',
    desc: 'Anytime, anywhere. We get to you fast and repair your scooter on the spot — no shop visit needed.',
    accent: 'from-[#E22332]/20 to-transparent',
  },
  {
    emoji: '💰',
    title: 'Competitive Prices',
    desc: 'Original factory parts at fair prices. Transparent quotes upfront — no hidden fees, ever.',
    accent: 'from-[#E22332]/20 to-transparent',
  },
  {
    emoji: '🏆',
    title: 'Certified Experts',
    desc: 'Certified technicians with years of hands-on experience across all major electric scooter brands.',
    accent: 'from-[#E22332]/20 to-transparent',
  },
]

export default function SplineSection() {
  return (
    <section className="bg-[#111111]">

      {/* Spline 3D scene */}
      <div className="w-full h-[460px] md:h-[580px] relative overflow-hidden">
        <Spline scene="https://prod.spline.design/woopapp-y2I8Ivbmh9lHIKOwRljvAmck/scene.splinecode" />
        {/* Bottom fade into section bg */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />
      </div>

      {/* Section heading */}
      <div className="max-w-5xl mx-auto px-6 pt-4 pb-6 text-center">
        <motion.h2
          className="text-white text-3xl md:text-4xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Why choose{' '}
          <span className="text-[#E22332]">The Scooter Man?</span>
        </motion.h2>
        <motion.p
          className="text-white/40 mt-3 text-base max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Professional, fast, and reliable — every single time.
        </motion.p>
      </div>

      {/* Glassmorphism cards */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            className="relative rounded-2xl p-8 overflow-hidden glass group"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.14 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E22332]/0 to-[#E22332]/0 group-hover:from-[#E22332]/8 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

            {/* Emoji icon */}
            <div className="text-4xl mb-5">{card.emoji}</div>

            {/* Title */}
            <h3 className="text-white text-xl font-semibold mb-3 tracking-tight">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-white/55 text-sm leading-relaxed">{card.desc}</p>

            {/* Bottom accent line */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-[#E22332] rounded-full"
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
            />
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center pb-20 px-6">
        <motion.p
          className="text-white/30 text-sm mb-6 tracking-wide uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Ready to get your scooter fixed?
        </motion.p>
        <motion.a
          href="#contact"
          className="inline-block bg-[#E22332] text-white px-11 py-4 rounded-full text-sm md:text-base font-semibold tracking-wide shadow-lg shadow-[#E22332]/25 hover:bg-[#c91d2b] transition-all duration-300"
          whileHover={{ scale: 1.06, boxShadow: '0 16px 40px rgba(226,35,50,0.4)' }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Fix My Scooter
        </motion.a>
      </div>
    </section>
  )
}

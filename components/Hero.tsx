'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

/* ── Scooter SVG illustrations ── */

function ScooterLarge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="210"
      height="140"
      viewBox="0 0 210 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <radialGradient id="whl1" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#555" />
          <stop offset="100%" stopColor="#111" />
        </radialGradient>
        <linearGradient id="deck1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E22332" />
          <stop offset="100%" stopColor="#9e0f1b" />
        </linearGradient>
      </defs>

      {/* Rear wheel */}
      <circle cx="38" cy="108" r="28" fill="url(#whl1)" />
      <circle cx="38" cy="108" r="19" fill="#2a2a2a" />
      <circle cx="38" cy="108" r="7" fill="#777" />
      <line x1="38" y1="82" x2="38" y2="134" stroke="#666" strokeWidth="1.5" opacity="0.4" />
      <line x1="12" y1="108" x2="64" y2="108" stroke="#666" strokeWidth="1.5" opacity="0.4" />

      {/* Front wheel */}
      <circle cx="170" cy="108" r="28" fill="url(#whl1)" />
      <circle cx="170" cy="108" r="19" fill="#2a2a2a" />
      <circle cx="170" cy="108" r="7" fill="#777" />
      <line x1="170" y1="82" x2="170" y2="134" stroke="#666" strokeWidth="1.5" opacity="0.4" />
      <line x1="144" y1="108" x2="196" y2="108" stroke="#666" strokeWidth="1.5" opacity="0.4" />

      {/* Deck */}
      <rect x="26" y="78" width="150" height="11" rx="5.5" fill="url(#deck1)" />

      {/* Battery under deck */}
      <rect x="72" y="87" width="68" height="9" rx="3" fill="#1c1c1c" />
      <rect x="78" y="89" width="10" height="5" rx="1.5" fill="#E22332" opacity="0.6" />
      <rect x="92" y="89" width="10" height="5" rx="1.5" fill="#E22332" opacity="0.4" />
      <rect x="106" y="89" width="10" height="5" rx="1.5" fill="#555" opacity="0.6" />

      {/* Stem */}
      <rect
        x="158"
        y="18"
        width="11"
        height="64"
        rx="5.5"
        fill="#2a2a2a"
        transform="rotate(-9 164 78)"
      />

      {/* Handlebars */}
      <rect x="138" y="16" width="55" height="9" rx="4.5" fill="#1c1c1c" />
      {/* Grips */}
      <rect x="136" y="13" width="12" height="14" rx="4" fill="#333" />
      <rect x="181" y="13" width="12" height="14" rx="4" fill="#333" />

      {/* Brake cable */}
      <path d="M148 20 Q135 45 130 75" stroke="#444" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Mudguard front */}
      <path d="M158 80 Q176 78 183 90" stroke="#555" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Headlight */}
      <ellipse cx="183" cy="34" rx="7" ry="5" fill="white" opacity="0.9" />
      <ellipse cx="183" cy="34" rx="4" ry="3" fill="#fffde0" />

      {/* Rear light */}
      <ellipse cx="28" cy="90" rx="5" ry="3" fill="#E22332" opacity="0.8" />

      {/* Deck grip tape texture */}
      <rect x="50" y="79" width="80" height="9" rx="0" fill="black" opacity="0.08" />
    </svg>
  )
}

function ScooterSmall({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="130"
      height="88"
      viewBox="0 0 210 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <circle cx="38" cy="108" r="28" fill="#1a1a1a" />
      <circle cx="38" cy="108" r="17" fill="#2a2a2a" />
      <circle cx="38" cy="108" r="6" fill="#666" />
      <circle cx="170" cy="108" r="28" fill="#1a1a1a" />
      <circle cx="170" cy="108" r="17" fill="#2a2a2a" />
      <circle cx="170" cy="108" r="6" fill="#666" />
      <rect x="26" y="78" width="150" height="11" rx="5.5" fill="#E22332" />
      <rect
        x="158"
        y="18"
        width="11"
        height="64"
        rx="5.5"
        fill="#2a2a2a"
        transform="rotate(-9 164 78)"
      />
      <rect x="138" y="16" width="55" height="9" rx="4.5" fill="#1c1c1c" />
      <ellipse cx="183" cy="34" rx="7" ry="5" fill="white" opacity="0.85" />
    </svg>
  )
}

/* ── Floating wrapper ── */
function Floater({
  children,
  delay = 0,
  duration = 5,
  yRange = 18,
  rotate = 4,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  duration?: number
  yRange?: number
  rotate?: number
  className?: string
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none select-none ${className}`}
      animate={{ y: [0, -yRange, 0], rotate: [0, rotate, -rotate * 0.5, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  )
}

/* ── Hero ── */
export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden px-6">

      {/* — Floating scooters — */}
      <Floater className="top-6 left-2 md:left-10 opacity-70" delay={0} duration={5.2} yRange={16} rotate={5}>
        <ScooterLarge />
      </Floater>

      <Floater className="top-4 right-0 md:right-6 opacity-60" delay={1.2} duration={6.5} yRange={22} rotate={-4}>
        <ScooterSmall flip />
      </Floater>

      <Floater className="bottom-28 left-0 md:left-6 opacity-55" delay={2} duration={7} yRange={14} rotate={3}>
        <ScooterSmall />
      </Floater>

      <Floater className="bottom-20 right-2 md:right-10 opacity-65" delay={0.6} duration={5.8} yRange={20} rotate={-5}>
        <ScooterLarge flip />
      </Floater>

      {/* — Center content — */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-7 text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <Image
            src="/logo.png"
            alt="The Scooter Man"
            width={340}
            height={340}
            priority
            className="w-56 h-56 md:w-80 md:h-80 object-contain drop-shadow-sm"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-[#444] text-base md:text-lg font-light tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          Miami's Electric Scooter Repair Experts
        </motion.p>

        {/* CTA button */}
        <motion.a
          href="#contact"
          className="mt-2 inline-block bg-[#E22332] text-white px-11 py-4 rounded-full text-sm md:text-base font-semibold tracking-wide shadow-lg shadow-[#E22332]/30 hover:bg-[#c91d2b] transition-all duration-300"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          whileHover={{ scale: 1.06, boxShadow: '0 16px 40px rgba(226,35,50,0.4)' }}
          whileTap={{ scale: 0.97 }}
        >
          Fix My Scooter
        </motion.a>

        {/* Trust badges */}
        <motion.div
          className="flex items-center gap-6 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
        >
          {['⚡ Same Day', '📍 We Come to You', '✓ Certified'].map((badge) => (
            <span key={badge} className="text-[#888] text-xs font-medium tracking-wide">
              {badge}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[10px] tracking-widest uppercase text-[#888]">Scroll</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="#E22332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  )
}

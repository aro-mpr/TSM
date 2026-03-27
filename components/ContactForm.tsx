'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

/* ── Animated delivery van SVG ── */
function VanSVG() {
  return (
    <svg
      viewBox="0 0 620 230"
      width="620"
      height="230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xl"
    >
      <defs>
        <radialGradient id="wg" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#555" />
          <stop offset="100%" stopColor="#0d0d0d" />
        </radialGradient>
        <linearGradient id="vanbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1c1c" />
          <stop offset="100%" stopColor="#111111" />
        </linearGradient>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c91d2b" />
          <stop offset="100%" stopColor="#E22332" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="305" cy="222" rx="250" ry="10" fill="black" opacity="0.12" />

      {/* Van body */}
      <rect x="38" y="68" width="450" height="122" rx="10" fill="url(#vanbody)" filter="url(#shadow)" />

      {/* Cab section */}
      <path d="M 390 68 L 472 68 Q 506 68 516 92 L 516 162 L 390 162 Z" fill="#161616" />

      {/* Windshield */}
      <path d="M 395 76 L 468 76 Q 500 76 508 98 L 508 130 L 395 130 Z" fill="#7EC8E3" opacity="0.45" />
      <path d="M 395 76 L 468 76 Q 500 76 508 98 L 508 110 L 395 110 Z" fill="white" opacity="0.06" />

      {/* Red brand panel */}
      <rect x="52" y="78" width="318" height="96" rx="7" fill="url(#panel)" />

      {/* Subtle horizontal stripe on panel */}
      <rect x="52" y="155" width="318" height="5" rx="0" fill="white" opacity="0.12" />

      {/* Vertical door divider */}
      <line x1="278" y1="78" x2="278" y2="174" stroke="#000" strokeWidth="2.5" opacity="0.25" />

      {/* Door handle */}
      <rect x="288" y="130" width="28" height="5" rx="2.5" fill="#555" />
      <rect x="286" y="128" width="4" height="9" rx="2" fill="#444" />

      {/* Side window on cab */}
      <rect x="398" y="136" width="62" height="30" rx="5" fill="#7EC8E3" opacity="0.4" />
      <rect x="398" y="136" width="62" height="10" rx="5" fill="white" opacity="0.05" />

      {/* Rear vent / details */}
      <rect x="46" y="110" width="5" height="24" rx="2" fill="#E22332" opacity="0.6" />
      <rect x="46" y="140" width="5" height="12" rx="2" fill="#ff3333" opacity="0.4" />

      {/* Front headlight */}
      <rect x="510" y="115" width="16" height="25" rx="4" fill="#FFE87C" opacity="0.88" />
      <rect x="510" y="115" width="16" height="10" rx="4" fill="white" opacity="0.3" />

      {/* Wing mirror */}
      <rect x="512" y="94" width="18" height="12" rx="3" fill="#1a1a1a" />
      <rect x="514" y="96" width="14" height="8" rx="2" fill="#2a2a2a" />

      {/* Electric bolt icon on panel */}
      <path
        d="M 82 100 L 72 122 L 86 122 L 76 144 L 100 116 L 85 116 Z"
        fill="white"
        opacity="0.92"
      />

      {/* Company text on panel */}
      <text
        x="110"
        y="118"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="22"
        fontWeight="900"
        fill="white"
        letterSpacing="1"
      >
        THE SCOOTER MAN
      </text>
      <text
        x="110"
        y="142"
        fontFamily="Arial, sans-serif"
        fontSize="13"
        fill="white"
        opacity="0.8"
        letterSpacing="0.5"
      >
        Miami&apos;s Electric Scooter Experts
      </text>
      <text
        x="110"
        y="160"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fill="white"
        opacity="0.55"
        letterSpacing="0.5"
      >
        ⚡ We come to you — Fast &amp; Certified
      </text>

      {/* Front wheel */}
      <circle cx="430" cy="184" r="38" fill="url(#wg)" />
      <circle cx="430" cy="184" r="26" fill="#1e1e1e" />
      <circle cx="430" cy="184" r="11" fill="#666" />
      <line x1="430" y1="156" x2="430" y2="212" stroke="#888" strokeWidth="2" opacity="0.3" />
      <line x1="402" y1="184" x2="458" y2="184" stroke="#888" strokeWidth="2" opacity="0.3" />
      <circle cx="430" cy="184" r="4" fill="#999" />

      {/* Rear wheel */}
      <circle cx="128" cy="184" r="38" fill="url(#wg)" />
      <circle cx="128" cy="184" r="26" fill="#1e1e1e" />
      <circle cx="128" cy="184" r="11" fill="#666" />
      <line x1="128" y1="156" x2="128" y2="212" stroke="#888" strokeWidth="2" opacity="0.3" />
      <line x1="100" y1="184" x2="156" y2="184" stroke="#888" strokeWidth="2" opacity="0.3" />
      <circle cx="128" cy="184" r="4" fill="#999" />

      {/* Roof rack / detail */}
      <rect x="60" y="62" width="320" height="8" rx="4" fill="#1a1a1a" />
      <rect x="100" y="58" width="8" height="10" rx="2" fill="#222" />
      <rect x="200" y="58" width="8" height="10" rx="2" fill="#222" />
      <rect x="300" y="58" width="8" height="10" rx="2" fill="#222" />

      {/* Antenna */}
      <rect x="348" y="34" width="3" height="28" rx="1.5" fill="#333" />
      <circle cx="349.5" cy="32" r="3" fill="#E22332" opacity="0.8" />
    </svg>
  )
}

/* ── Input component ── */
function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-[#222] tracking-wide">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/60 backdrop-blur-sm text-[#111] placeholder-[#aaa] text-sm focus:border-[#E22332] focus:ring-2 focus:ring-[#E22332]/20 transition-all duration-200"
      />
    </div>
  )
}

/* ── Contact Form ── */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section
      id="contact"
      className="relative bg-white py-24 px-6 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fff5f5] to-white pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-12">

        {/* Section label */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[#E22332] text-xs font-semibold tracking-widest uppercase">
            Request a Repair
          </span>
          <h2 className="text-[#111] text-3xl md:text-4xl font-bold mt-2 tracking-tight">
            We&apos;ll come to{' '}
            <span className="text-[#E22332]">you.</span>
          </h2>
        </motion.div>

        {/* Animated van */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <VanSVG />
          </motion.div>
        </motion.div>

        {/* Form */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          {submitted ? (
            <motion.div
              className="glass-light rounded-3xl p-12 text-center flex flex-col items-center gap-4"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-16 h-16 rounded-full bg-[#E22332] flex items-center justify-center mb-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-[#111] text-2xl font-bold">Request Received!</h3>
              <p className="text-[#555] text-sm max-w-xs">
                Someone will respond to your request in <strong>less than an hour.</strong> Keep your phone handy!
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-light rounded-3xl p-8 md:p-10 flex flex-col gap-5 shadow-xl shadow-[#E22332]/5"
            >
              {/* Name row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput label="First Name" name="firstName" placeholder="John" />
                <FormInput label="Last Name" name="lastName" placeholder="Doe" />
              </div>

              {/* Contact row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput label="Phone" name="phone" type="tel" placeholder="+1 (305) 000-0000" />
                <FormInput label="Email" name="email" type="email" placeholder="john@email.com" />
              </div>

              {/* Scooter info */}
              <FormInput
                label="Scooter Make & Model"
                name="scooterModel"
                placeholder="e.g. Segway Ninebot Max G30"
              />

              {/* What needs fixing */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="issue" className="text-sm font-medium text-[#222] tracking-wide">
                  What needs fixing?
                </label>
                <textarea
                  id="issue"
                  name="issue"
                  rows={4}
                  required
                  placeholder="Describe the issue — e.g. won't turn on, battery not charging, wheel wobble..."
                  className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/60 backdrop-blur-sm text-[#111] placeholder-[#aaa] text-sm focus:border-[#E22332] focus:ring-2 focus:ring-[#E22332]/20 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                className="mt-2 w-full bg-[#E22332] text-white py-4 rounded-full text-base font-semibold tracking-wide shadow-lg shadow-[#E22332]/30 hover:bg-[#c91d2b] transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Fix My Scooter →'
                )}
              </motion.button>

              {/* Response time note */}
              <p className="text-center text-[#999] text-xs mt-1">
                ⚡ Someone will respond to your request in{' '}
                <span className="text-[#E22332] font-medium">less than an hour.</span>
              </p>
            </form>
          )}
        </motion.div>

        {/* Footer */}
        <motion.p
          className="text-[#ccc] text-xs text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} The Scooter Man · Miami, FL ·{' '}
          <a href="tel:+13050000000" className="text-[#E22332] hover:underline">
            (305) 000-0000
          </a>
        </motion.p>
      </div>
    </section>
  )
}

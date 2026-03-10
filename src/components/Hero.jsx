import React from 'react'
import { motion } from 'framer-motion'
import heroImage from '../assets/images/hero_momos.png'
import { useLang } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Steaming hot handmade momos"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-cream to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-brand-red/20 backdrop-blur-sm
                     border border-brand-red/40 text-brand-yellow text-sm font-body
                     font-medium px-4 py-1.5 rounded-full mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
          {h.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-heading font-extrabold text-white leading-tight
                     text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {h.headline1}{' '}
          <span className="text-brand-yellow">{h.headline2}</span>{' '}
          <span className="text-brand-orange">{h.headline3}</span>
          <br />
          {h.headline4}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-5 text-white/80 font-body text-lg sm:text-xl md:text-2xl max-w-xl mx-auto"
        >
          {h.tagline}{' '}
          <strong className="text-brand-yellow font-heading">{h.brand}</strong>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            id="hero-cta-menu"
            onClick={scrollToMenu}
            className="btn-primary text-base sm:text-lg px-10 py-4 shadow-[0_0_30px_rgba(230,57,70,0.5)]"
          >
            {h.ctaMenu}
          </button>
          <button
            onClick={() => document.querySelector('#location')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary text-base sm:text-lg px-10 py-4"
          >
            {h.ctaFind}
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-14 flex justify-center gap-8 sm:gap-14"
        >
          {h.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-yellow">
                {stat.value}
              </div>
              <div className="text-white/60 text-xs sm:text-sm font-body mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  )
}

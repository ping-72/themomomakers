import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { MdOutlineEmojiFoodBeverage } from 'react-icons/md'
import { useLang } from '../context/LanguageContext'
import { langMeta } from '../i18n/translations'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [isOpen,   setIsOpen]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setIsOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t.nav.menu,     href: '#menu'     },
    { label: t.nav.story,    href: '#story'    },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.location, href: '#location' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md shadow-xl' : 'bg-transparent'}`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center shadow-md">
              <MdOutlineEmojiFoodBeverage className="text-white text-lg" />
            </div>
            <span className="font-heading font-extrabold text-white text-lg leading-tight">
              The Momo<br /><span className="text-brand-yellow">Makers</span>
            </span>
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className="text-white/80 hover:text-brand-yellow font-body font-medium text-sm
                             transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-brand-yellow
                                   group-hover:w-full transition-all duration-300 rounded-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                id="lang-switcher"
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 text-white/70 hover:text-brand-yellow
                           font-heading font-semibold text-sm border border-white/20 hover:border-brand-yellow/60
                           px-3 py-1.5 rounded-full transition-all duration-200"
              >
                {langMeta[lang].label}
                <svg className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`}
                     fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-36 bg-brand-dark/95 backdrop-blur-md
                               border border-white/10 rounded-xl shadow-xl overflow-hidden"
                  >
                    {Object.entries(langMeta).map(([code, meta]) => (
                      <button
                        key={code}
                        onClick={() => { setLang(code); setLangOpen(false) }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-body
                                    transition-colors duration-150
                                    ${lang === code
                                      ? 'bg-brand-red/30 text-brand-yellow font-semibold'
                                      : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                      >
                        <span className="font-heading font-bold w-6">{meta.label}</span>
                        <span>{meta.full}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Find Us CTA */}
            <a
              href="#location"
              onClick={(e) => { e.preventDefault(); handleNavClick('#location') }}
              className="btn-primary text-sm py-2.5 px-6"
            >
              {t.nav.findUs}
            </a>
          </div>

          {/* Hamburger – Mobile */}
          <div className="md:hidden flex items-center gap-3">
            {/* Mobile Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="text-white/70 hover:text-brand-yellow font-heading font-semibold
                           text-xs border border-white/20 px-2.5 py-1.5 rounded-full"
              >
                {langMeta[lang].label}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-32 bg-brand-dark/95 backdrop-blur-md
                               border border-white/10 rounded-xl shadow-xl overflow-hidden z-50"
                  >
                    {Object.entries(langMeta).map(([code, meta]) => (
                      <button
                        key={code}
                        onClick={() => { setLang(code); setLangOpen(false) }}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-body
                                    ${lang === code ? 'text-brand-yellow font-semibold bg-brand-red/20' : 'text-white/70 hover:bg-white/10'}`}
                      >
                        <span className="font-heading font-bold">{meta.label}</span>
                        <span>{meta.full}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              id="mobile-menu-toggle"
              className="text-white p-2 rounded-md"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-brand-dark/97 backdrop-blur-md border-t border-white/10"
          >
            <ul className="px-6 pt-4 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="block text-white/90 hover:text-brand-yellow font-body font-medium text-lg
                               transition-colors duration-200 py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#location"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#location') }}
                  className="btn-primary text-sm py-3 mt-2 text-center w-full block"
                >
                  {t.nav.findUs}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

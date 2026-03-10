import React from 'react'
import { FaInstagram, FaFacebook, FaYoutube, FaHeart } from 'react-icons/fa'
import { MdOutlineEmojiFoodBeverage } from 'react-icons/md'
import { useLang } from '../context/LanguageContext'

const MAPS_URL = 'https://www.google.com/maps/dir/?api=1&destination=12.9592671,77.7160572'

const socials = [
  { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FaFacebook />,  href: 'https://facebook.com',  label: 'Facebook'  },
  { icon: <FaYoutube />,   href: 'https://youtube.com',   label: 'YouTube'   },
]

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  const currentYear = new Date().getFullYear()

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-brand-dark text-white" aria-label="Site footer">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-brand-red via-brand-orange to-brand-yellow py-14 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-5xl mb-4">🥟</div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mb-3">
            {f.ctaTitle}
          </h2>
          <p className="font-body text-white/80 text-lg mb-7">{f.ctaBody}</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-brand-red font-heading font-bold
                       px-8 py-3.5 rounded-full hover:bg-brand-dark hover:text-white
                       transition-all duration-300 hover:scale-105 shadow-lg"
          >
            {f.ctaButton}
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center">
                <MdOutlineEmojiFoodBeverage className="text-white text-xl" />
              </div>
              <span className="font-heading font-extrabold text-xl">
                The Momo <span className="text-brand-yellow">Makers</span>
              </span>
            </div>
            <p className="font-body text-white/55 text-sm leading-relaxed max-w-xs">
              {f.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white/80 text-sm tracking-widest uppercase mb-4">
              {f.quickLinks}
            </h3>
            <ul className="space-y-2">
              {f.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                    className="font-body text-sm text-white/55 hover:text-brand-yellow
                               transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading font-bold text-white/80 text-sm tracking-widest uppercase mb-4">
              {f.followUs}
            </h3>
            <div className="flex gap-3 mb-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                             text-white hover:bg-brand-red hover:scale-110
                             transition-all duration-200 text-lg"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <p className="font-body text-white/40 text-xs leading-relaxed">
              {f.tagUs}<br />
              <span className="text-brand-yellow">@themomomakers</span>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row
                        items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-body text-white/35 text-xs">
            {f.copyright.replace('{year}', currentYear)}
          </p>
          <p className="font-body text-white/35 text-xs flex items-center gap-1">
            {f.madeWith} <FaHeart className="text-brand-red text-xs" /> {f.momoLovers}
          </p>
        </div>
      </div>
    </footer>
  )
}

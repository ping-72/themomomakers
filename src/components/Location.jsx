import React from 'react'
import { motion } from 'framer-motion'
import {
  FaMapMarkerAlt, FaClock, FaPhone, FaInstagram,
} from 'react-icons/fa'
import { useLang } from '../context/LanguageContext'

const MAPS_URL = 'https://www.google.com/maps/dir/?api=1&destination=12.9592671,77.7160572'

export default function Location() {
  const { t } = useLang()
  const l = t.location

  return (
    <section
      id="location"
      className="py-20 md:py-28 bg-brand-cream"
      aria-label="Location and opening hours"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-brand-orange/15 text-brand-orange font-heading font-semibold
                           text-sm tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {l.eyebrow}
          </span>
          <h2 className="section-title">
            {l.title1} <span className="text-brand-red">{l.title2}</span>
          </h2>
          <p className="section-subtitle">{l.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-sm flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-brand-red text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-brand-brown text-lg mb-1">{l.address.title}</h3>
                <p className="font-body text-brand-brown/70 text-sm leading-relaxed">
                  {l.address.lines.map((line, i) => (
                    <React.Fragment key={i}>
                      {i === l.address.lines.length - 1 ? <strong>{line}</strong> : line}
                      {i < l.address.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-brand-orange text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-brown text-lg">{l.hours.title}</h3>
                  <span className="inline-block text-xs font-body bg-green-100 text-green-700
                                   px-2 py-0.5 rounded-full mt-0.5">{l.hours.badge}</span>
                </div>
              </div>
              <div className="space-y-2">
                {l.hours.rows.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between
                               border-b border-gray-100 last:border-0 pb-2 last:pb-0"
                  >
                    <span className="font-body text-sm text-brand-brown/70">{row.day}</span>
                    <span className={`font-heading font-semibold text-sm ${
                      row.time === 'Closed' || row.time === 'बंद' || row.time === 'ಮುಚ್ಚಿರುತ್ತದೆ'
                        ? 'text-brand-red'
                        : 'text-brand-brown'
                    }`}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 shadow-sm flex gap-4 items-center">
              <div className="w-11 h-11 rounded-xl bg-brand-yellow/20 flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-brand-brown text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-brand-brown text-lg mb-0.5">{l.phone.title}</h3>
                <a href="tel:+918016724809" className="font-body text-brand-red text-base hover:underline">
                  +91 80167 24809
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 flex gap-4 items-center">
              <FaInstagram className="text-white text-3xl flex-shrink-0" />
              <div>
                <h3 className="font-heading font-bold text-white text-lg mb-0.5">{l.insta.title}</h3>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/80 text-sm hover:text-white transition-colors"
                >
                  {l.insta.handle}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-lg bg-white min-h-[400px] flex flex-col"
          >
            {/* Stylised Map Mockup */}
            <div className="flex-1 relative bg-gradient-to-br from-green-50 to-green-100
                            flex items-center justify-center">
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'linear-gradient(#4A2C2A22 1px, transparent 1px), linear-gradient(90deg, #4A2C2A22 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              {/* Roads */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-3 bg-white/60 rounded" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-full w-3 bg-white/60 rounded" />
              </div>

              {/* Floating Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-red shadow-xl
                                  flex items-center justify-center text-3xl border-4 border-white">
                    🥟
                  </div>
                  <div className="w-3 h-3 rounded-full bg-brand-red/40 mt-1 blur-sm" />
                </motion.div>
                <div className="mt-4 bg-white rounded-xl px-5 py-3 shadow-lg text-center">
                  <div className="font-heading font-bold text-brand-brown text-sm">{l.map.pinLabel}</div>
                  <div className="font-body text-brand-brown/60 text-xs">{l.map.pinSub}</div>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="p-4 bg-white border-t border-gray-100">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-brand-red
                           text-white font-heading font-bold text-sm px-5 py-3 rounded-xl
                           hover:bg-brand-orange transition-colors duration-200"
              >
                <FaMapMarkerAlt /> {l.map.directions}
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

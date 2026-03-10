import React from 'react'
import { motion } from 'framer-motion'
import {
  FaLeaf, FaHandSparkles, FaStar, FaRupeeSign,
} from 'react-icons/fa'
import { MdOutlineTimer } from 'react-icons/md'
import { useLang } from '../context/LanguageContext'

const iconComponents = [
  <FaLeaf className="text-green-500 text-2xl" />,
  <FaHandSparkles className="text-brand-orange text-2xl" />,
  <FaStar className="text-brand-yellow text-2xl" />,
  <FaRupeeSign className="text-brand-red text-2xl" />,
  <MdOutlineTimer className="text-brand-brown text-2xl" />,
]

const bgColors = [
  'bg-green-100',
  'bg-orange-100',
  'bg-yellow-100',
  'bg-red-100',
  'bg-amber-100',
]

export default function Features() {
  const { t } = useLang()
  const f = t.features

  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-white"
      aria-label="Why people love The Momo Makers"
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
          <span className="inline-block bg-brand-yellow/20 text-brand-brown font-heading font-semibold
                           text-sm tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {f.eyebrow}
          </span>
          <h2 className="section-title">
            {f.title1} <span className="text-brand-orange">{f.title2}</span>
          </h2>
          <p className="section-subtitle">{f.subtitle}</p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {f.items.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex gap-4 p-6 rounded-2xl border border-gray-100
                         bg-brand-cream/60 hover:shadow-lg transition-all duration-300"
            >
              <div className={`${bgColors[i]} w-12 h-12 rounded-xl flex-shrink-0
                               flex items-center justify-center shadow-sm`}>
                {iconComponents[i]}
              </div>
              <div>
                <h3 className="font-heading font-bold text-brand-brown text-lg mb-1">{feat.title}</h3>
                <p className="font-body text-sm text-brand-brown/65 leading-relaxed">{feat.description}</p>
              </div>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-brand-red to-brand-orange
                       text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between"
          >
            <div className="text-4xl mb-4">🥟</div>
            <h3 className="font-heading font-extrabold text-2xl mb-2">{f.ctaTitle}</h3>
            <p className="font-body text-white/80 text-sm mb-5 leading-relaxed">{f.ctaBody}</p>
            <a
              href="#location"
              onClick={(e) => { e.preventDefault(); document.querySelector('#location')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 bg-white text-brand-red font-heading font-bold
                         text-sm px-5 py-2.5 rounded-full hover:bg-brand-yellow hover:text-brand-brown
                         transition-all duration-200 w-fit"
            >
              {f.ctaButton}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

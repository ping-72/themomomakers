import React from 'react'
import { motion } from 'framer-motion'
import ownerEnhanced from '../assets/images/owner-enhanced.png'
import ownerReal     from '../assets/images/owner-real-image.jpeg'
import { useLang } from '../context/LanguageContext'

export default function OwnerSection() {
  const { t } = useLang()
  const o = t.owner

  return (
    <section
      id="story"
      className="py-20 md:py-28 bg-brand-brown overflow-hidden"
      aria-label="Meet the Momo Maker"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex-shrink-0 w-72 sm:w-80 md:w-96"
          >
            {/* Decorative rings */}
            <div className="absolute -inset-4 rounded-3xl bg-brand-orange/20 -rotate-3" />
            <div className="absolute -inset-2 rounded-3xl bg-brand-red/20 rotate-2" />

            {/* Side-by-side or stacked real + enhanced images */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Enhanced/AI image as main */}
              <img
                src={ownerEnhanced}
                alt="The Momo Maker - owner at his stall"
                loading="lazy"
                className="w-full h-[420px] object-cover object-center"
              />
              {/* Real photo as inset thumbnail */}
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-2xl overflow-hidden
                              border-3 border-brand-yellow shadow-xl ring-2 ring-brand-yellow/50">
                <img
                  src={ownerReal}
                  alt="Real photo of the owner"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24
                              bg-gradient-to-t from-brand-brown/80 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-5 -right-5 bg-brand-yellow text-brand-dark
                         rounded-2xl px-5 py-3 shadow-xl"
            >
              <div className="font-heading font-extrabold text-2xl leading-none">5+</div>
              <div className="text-xs font-body font-semibold mt-0.5">{o.yearsLabel}</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block bg-brand-red/20 text-brand-yellow font-heading font-semibold
                             text-sm tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
              {o.eyebrow}
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-6">
              {o.title1}{' '}
              <span className="text-brand-yellow">{o.title2}</span>
            </h2>

            <div className="space-y-4 font-body text-white/75 text-base md:text-lg leading-relaxed">
              <p dangerouslySetInnerHTML={{ __html: o.p1 }} />
              <p dangerouslySetInnerHTML={{ __html: o.p2 }} />
              <p>
                <em className="text-brand-orange not-italic font-medium">{o.quote}</em>
              </p>
            </div>

            {/* Founder signature */}
            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-yellow/60 flex-shrink-0">
                <img src={ownerReal} alt="Owner" className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <div className="font-heading font-bold text-white text-lg">Prajal Lama</div>
                <div className="text-white/50 font-body text-sm">{o.founderTitle}</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

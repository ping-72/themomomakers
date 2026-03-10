import React from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

// Image imports – prices stay static across languages
import vegMomos     from '../assets/images/veg_momos.png'
import paneerMomos  from '../assets/images/paneer_momos.png'
import chickenMomos from '../assets/images/chicken_momos.png'
import friedMomos   from '../assets/images/fried_momos.png'
import tandooriMomos from '../assets/images/tandoori_momos.png'

const images  = [vegMomos, paneerMomos, chickenMomos, friedMomos, tandooriMomos]
const prices  = ['₹60', '₹80', '₹90', '₹70', '₹100']
const badgeColors = [
  'bg-green-500',
  'bg-brand-yellow text-brand-brown',
  null,
  'bg-brand-orange',
  'bg-brand-red',
]

/**
 * ProductCard – translated dynamically based on current language
 */
function ProductCard({ item, image, price, badgeColor, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white rounded-3xl shadow-md hover:shadow-2xl
                 transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      {/* Badge */}
      {item.badge && (
        <div className={`absolute top-3 left-3 z-10 ${badgeColor}
                         text-white text-xs font-heading font-bold px-3 py-1 rounded-full shadow-md`}>
          {item.badge}
        </div>
      )}

      {/* Image */}
      <div className="h-52 sm:h-56 overflow-hidden bg-brand-cream">
        <img
          src={image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110
                     transition-transform duration-500 ease-out"
        />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-heading font-bold text-xl text-brand-brown mb-2">{item.name}</h3>
        <p className="font-body text-sm text-brand-brown/65 flex-1 leading-relaxed">{item.description}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="font-heading font-extrabold text-2xl text-brand-red">{price}</span>
          <span className="text-xs font-body text-brand-brown/50 bg-brand-cream px-3 py-1 rounded-full">
            {/* perPlate label from t.products */}
            {item.perPlate}
          </span>
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-3xl ring-2 ring-brand-orange/0
                      group-hover:ring-brand-orange/30 transition-all duration-300 pointer-events-none" />
    </motion.article>
  )
}

export default function Products() {
  const { t } = useLang()
  const p = t.products

  return (
    <section id="menu" className="py-20 md:py-28 bg-brand-cream" aria-label="Our momos menu">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-brand-red/10 text-brand-red font-heading font-semibold
                           text-sm tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {p.eyebrow}
          </span>
          <h2 className="section-title">
            {p.title1} <span className="text-brand-red">{p.title2}</span>
          </h2>
          <p className="section-subtitle">{p.subtitle}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {p.items.map((item, i) => (
            <ProductCard
              key={i}
              item={{ ...item, perPlate: p.perPlate }}
              image={images[i]}
              price={prices[i]}
              badgeColor={badgeColors[i]}
              index={i}
            />
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 text-brand-brown/50 font-body text-sm"
        >
          {p.note}
        </motion.p>
      </div>
    </section>
  )
}

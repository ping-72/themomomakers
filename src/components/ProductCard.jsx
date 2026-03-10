import React from 'react'
import { motion } from 'framer-motion'

/**
 * ProductCard – displays a single momo product with image, name,
 * description, price, and an optional badge.
 */
export default function ProductCard({ product, index }) {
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
      {product.badge && (
        <div
          className={`absolute top-3 left-3 z-10 ${product.badgeColor}
                      text-white text-xs font-heading font-bold px-3 py-1 rounded-full shadow-md`}
        >
          {product.badge}
        </div>
      )}

      {/* Product Image */}
      <div className="h-52 sm:h-56 overflow-hidden bg-brand-cream">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110
                     transition-transform duration-500 ease-out"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-heading font-bold text-xl text-brand-brown mb-2">
          {product.name}
        </h3>
        <p className="font-body text-sm text-brand-brown/65 flex-1 leading-relaxed">
          {product.description}
        </p>

        {/* Price Row */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="font-heading font-extrabold text-2xl text-brand-red">
            {product.price}
          </span>
          <span className="text-xs font-body text-brand-brown/50 bg-brand-cream
                           px-3 py-1 rounded-full">
            per plate
          </span>
        </div>
      </div>

      {/* Hover glow accent */}
      <div className="absolute inset-0 rounded-3xl ring-2 ring-brand-orange/0
                      group-hover:ring-brand-orange/30 transition-all duration-300 pointer-events-none" />
    </motion.article>
  )
}

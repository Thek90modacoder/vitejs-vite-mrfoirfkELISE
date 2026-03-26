import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        to={createPageUrl(`ProductDetail?id=${product.id}`)}
        className="group block"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F3] mb-4">
          <img
            src={
              product.images?.[0] ||
              'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'
            }
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist logic
              }}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#C9A962] hover:text-white transition-colors"
            >
              <Heart size={18} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                // Quick add to cart logic
              }}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#C9A962] hover:text-white transition-colors"
            >
              <ShoppingBag size={18} />
            </button>
          </div>

          {/* Out of Stock Overlay */}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="font-sans text-xs tracking-widest uppercase text-[#1A1A1A]">
                Sold Out
              </span>
            </div>
          )}

          {/* New Badge */}
          {product.featured && (
            <div className="absolute top-4 left-4">
              <span className="inline-block bg-[#1A1A1A] text-white font-sans text-xs tracking-wider uppercase px-3 py-1">
                New
              </span>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <p className="font-sans text-xs tracking-wider uppercase text-[#999]">
            {product.category}
          </p>
          <h3 className="font-serif text-lg text-[#1A1A1A] group-hover:text-[#C9A962] transition-colors">
            {product.name}
          </h3>
          <p className="font-sans text-sm text-[#1A1A1A]">
            ${product.price?.toLocaleString()}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

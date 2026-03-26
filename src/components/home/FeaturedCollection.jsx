import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedCollection({ products }) {
  const featured = products.filter(p => p.featured).slice(0, 4);

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-4">
            Curated Selection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A]">
            Featured Pieces
          </h2>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={createPageUrl(`ProductDetail?id=${product.id}`)}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F3] mb-5">
                  <img
                    src={product.images?.[0] || "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRight size={18} className="text-[#1A1A1A]" />
                  </div>
                </div>
                <div>
                  <p className="font-sans text-xs tracking-wider uppercase text-[#999] mb-2">
                    {product.category}
                  </p>
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-2 group-hover:text-[#C9A962] transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-sans text-sm text-[#1A1A1A]">
                    ${product.price?.toLocaleString()}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            to={createPageUrl("Shop")}
            className="inline-flex items-center gap-2 font-sans text-sm tracking-widest uppercase text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 hover:text-[#C9A962] hover:border-[#C9A962] transition-colors"
          >
            View All Collection
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
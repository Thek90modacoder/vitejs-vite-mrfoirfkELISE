import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1920&q=80"
          alt="Luxury handbag"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/70 via-[#1A1A1A]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-6"
          >
            Spring Collection 2026
          </motion.p>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-8">
            Timeless
            <br />
            <span className="italic font-normal">Elegance</span>
          </h1>
          
          <p className="font-sans text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-md">
            Discover handcrafted luxury bags designed for the woman who appreciates
            the finer things in life. Each piece, a masterwork of artistry.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to={createPageUrl("Shop")}
              className="group inline-flex items-center justify-center gap-3 bg-white text-[#1A1A1A] px-8 py-4 font-sans text-sm tracking-widest uppercase hover:bg-[#C9A962] hover:text-white transition-all duration-500"
            >
              Shop Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to={createPageUrl("About")}
              className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-8 py-4 font-sans text-sm tracking-widest uppercase hover:bg-white/10 transition-all duration-500"
            >
              Our Story
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
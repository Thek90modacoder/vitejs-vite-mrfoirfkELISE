import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&q=80"
                alt="Craftmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-12 w-48 h-48 lg:w-64 lg:h-64 bg-[#E8D5D5] -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-8"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-6">
              Our Philosophy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#1A1A1A] leading-tight mb-8">
              Crafted with
              <br />
              <span className="italic">Intention</span>
            </h2>
            <p className="font-sans text-base text-[#666] leading-relaxed mb-6">
              At ÉLISE, we believe that true luxury lies in the details. Each bag is meticulously
              handcrafted by skilled artisans using only the finest materials sourced from
              sustainable suppliers around the world.
            </p>
            <p className="font-sans text-base text-[#666] leading-relaxed mb-10">
              Our commitment to timeless design means creating pieces that transcend fleeting
              trends—bags that become cherished companions for years to come.
            </p>

            <div className="flex flex-wrap gap-12 mb-10">
              <div>
                <p className="font-serif text-4xl text-[#C9A962]">25+</p>
                <p className="font-sans text-xs tracking-wider uppercase text-[#999] mt-2">
                  Years of Excellence
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-[#C9A962]">100%</p>
                <p className="font-sans text-xs tracking-wider uppercase text-[#999] mt-2">
                  Handcrafted
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-[#C9A962]">50+</p>
                <p className="font-sans text-xs tracking-wider uppercase text-[#999] mt-2">
                  Master Artisans
                </p>
              </div>
            </div>

            <Link
              to={createPageUrl("About")}
              className="group inline-flex items-center gap-3 font-sans text-sm tracking-widest uppercase text-[#1A1A1A] hover:text-[#C9A962] transition-colors"
            >
              Discover Our Story
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
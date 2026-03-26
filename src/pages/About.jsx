import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAF9F7]">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80"
            alt="Atelier"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1A1A1A]/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-6">
              Our Story
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
              The Art of
              <br />
              <span className="italic">Timeless Luxury</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-6">
                Since 2001
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-[#1A1A1A] leading-tight mb-8">
                A Legacy of
                <br />
                Excellence
              </h2>
              <div className="space-y-6 font-sans text-base text-[#666] leading-relaxed">
                <p>
                  ÉLISE was born from a singular vision: to create handbags that embody the perfect
                  union of timeless elegance and modern sophistication. Founded in Paris by
                  designer Élise Moreau, our maison has spent over two decades perfecting the art
                  of luxury craftsmanship.
                </p>
                <p>
                  Every ÉLISE piece begins as a sketch in our Parisian atelier, where our design
                  team draws inspiration from art, architecture, and the confident women who carry
                  our creations. We believe that a truly beautiful bag should feel like an extension
                  of oneself—an effortless expression of personal style.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                  alt="Craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#C9A962] -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-4">
              Our Values
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#1A1A1A]">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Craftsmanship",
                description:
                  "Each bag is meticulously handcrafted by master artisans using techniques passed down through generations.",
                image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80",
              },
              {
                title: "Sustainability",
                description:
                  "We source only the finest ethically-produced materials, ensuring our luxury leaves a lighter footprint.",
                image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
              },
              {
                title: "Timelessness",
                description:
                  "Our designs transcend trends, creating pieces that remain relevant and beautiful for decades.",
                image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="aspect-square overflow-hidden mb-6">
                  <img
                    src={value.image}
                    alt={value.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">{value.title}</h3>
                <p className="font-sans text-sm text-[#666] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 lg:py-32 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-white leading-relaxed italic mb-8">
              "True luxury is not about following trends—it's about creating moments of beauty
              that last forever."
            </p>
            <p className="font-sans text-sm tracking-widest uppercase text-[#C9A962]">
              — Élise Moreau, Founder
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#1A1A1A] mb-6">
              Discover Our Collection
            </h2>
            <p className="font-sans text-base text-[#666] mb-10 max-w-lg mx-auto">
              Explore the full range of ÉLISE creations and find the piece that speaks to you.
            </p>
            <Link
              to={createPageUrl("Shop")}
              className="group inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-10 py-5 font-sans text-sm tracking-widest uppercase hover:bg-[#C9A962] transition-colors"
            >
              Shop Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
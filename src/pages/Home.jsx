import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import Hero from "@/components/home/Hero";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import BrandStory from "@/components/home/BrandStory";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: () => base44.entities.Product.list(),
  });

  return (
    <div className="bg-[#FAF9F7]">
      <Hero />
      <FeaturedCollection products={products} />
      <CategoryShowcase />
      <BrandStory />

      {/* Instagram Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-4">
              @elise.luxury
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#1A1A1A]">
              Follow Our Journey
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            {[
              "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&q=80",
              "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80",
              "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&q=80",
              "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80"
            ].map((img, i) => (
              <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square overflow-hidden group"
              >
                <img
                  src={img}
                  alt={`Instagram ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 lg:py-32 bg-[#1A1A1A]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-4">
              Stay Connected
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-6">
              Join the ÉLISE Circle
            </h2>
            <p className="font-sans text-base text-gray-400 mb-10 max-w-lg mx-auto">
              Be the first to discover new collections, exclusive offers, and the stories behind our creations.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent border border-gray-700 px-6 py-4 text-white font-sans text-sm focus:outline-none focus:border-[#C9A962] transition-colors"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-[#C9A962] text-[#1A1A1A] px-8 py-4 font-sans text-sm tracking-widest uppercase hover:bg-white transition-colors"
              >
                Subscribe
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
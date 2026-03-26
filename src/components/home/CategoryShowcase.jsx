import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Tote Bags",
    slug: "tote",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
    description: "Spacious elegance for everyday luxury"
  },
  {
    name: "Crossbody",
    slug: "crossbody",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80",
    description: "Effortless style, hands-free"
  },
  {
    name: "Clutches",
    slug: "clutch",
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80",
    description: "Evening sophistication"
  }
];

export default function CategoryShowcase() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#C9A962] mb-4">
            Explore
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A]">
            Shop by Style
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link
                to={createPageUrl(`Shop?category=${category.slug}`)}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <p className="font-sans text-xs tracking-wider uppercase text-white/70 mb-2">
                    {category.description}
                  </p>
                  <h3 className="font-serif text-3xl text-white">
                    {category.name}
                  </h3>
                  <div className="mt-4 h-px w-12 bg-[#C9A962] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
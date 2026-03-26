import React, { useState, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/shop/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const categories = [
  { value: "all", label: "All Bags" },
  { value: "tote", label: "Tote Bags" },
  { value: "crossbody", label: "Crossbody" },
  { value: "clutch", label: "Clutches" },
  { value: "shoulder", label: "Shoulder Bags" },
  { value: "mini", label: "Mini Bags" },
];

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "0-1000", label: "Under $1,000" },
  { value: "1000-2000", label: "$1,000 - $2,000" },
  { value: "2000-3000", label: "$2,000 - $3,000" },
  { value: "3000+", label: "$3,000+" },
];

export default function Shop() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get("category") || "all";

  const [category, setCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => base44.entities.Product.list(),
  });

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Price filter
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      if (max) {
        filtered = filtered.filter((p) => p.price >= min && p.price < max);
      } else {
        filtered = filtered.filter((p) => p.price >= min);
      }
    }

    // In stock filter
    if (inStockOnly) {
      filtered = filtered.filter((p) => p.in_stock);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
        break;
      case "featured":
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [products, category, priceRange, sortBy, inStockOnly]);

  return (
    <div className="min-h-screen bg-[#FAF9F7] pt-24 lg:pt-32">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A] mb-4">
            {category === "all" ? "All Collections" : categories.find(c => c.value === category)?.label}
          </h1>
          <p className="font-sans text-sm text-[#666] max-w-lg mx-auto">
            Discover our complete range of handcrafted luxury bags, each designed to accompany you through life's most beautiful moments.
          </p>
        </motion.div>
      </div>

      {/* Filters Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-gray-200">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 font-sans text-sm text-[#1A1A1A]"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          {/* Desktop Category Pills */}
          <div className="hidden lg:flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 font-sans text-xs tracking-wider uppercase transition-colors ${
                  category === cat.value
                    ? "bg-[#1A1A1A] text-white"
                    : "bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort & Results */}
          <div className="flex items-center gap-6">
            <span className="hidden md:block font-sans text-sm text-[#666]">
              {filteredProducts.length} products
            </span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 border-0 bg-transparent font-sans text-sm">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Mobile Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-b border-gray-200"
            >
              <div className="py-6 space-y-6">
                <div>
                  <p className="font-sans text-xs tracking-wider uppercase text-[#999] mb-3">
                    Category
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setCategory(cat.value)}
                        className={`px-3 py-1.5 font-sans text-xs tracking-wider uppercase transition-colors ${
                          category === cat.value
                            ? "bg-[#1A1A1A] text-white"
                            : "bg-white text-[#1A1A1A]"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-sans text-xs tracking-wider uppercase text-[#999] mb-3">
                    Price Range
                  </p>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select price range" />
                    </SelectTrigger>
                    <SelectContent>
                      {priceRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="instock"
                    checked={inStockOnly}
                    onCheckedChange={setInStockOnly}
                  />
                  <label htmlFor="instock" className="font-sans text-sm text-[#1A1A1A]">
                    In Stock Only
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-200 mb-4" />
                <div className="h-3 bg-gray-200 w-1/3 mb-2" />
                <div className="h-4 bg-gray-200 w-2/3 mb-2" />
                <div className="h-3 bg-gray-200 w-1/4" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-[#1A1A1A] mb-2">No products found</p>
            <p className="font-sans text-sm text-[#666]">
              Try adjusting your filters to find what you're looking for.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
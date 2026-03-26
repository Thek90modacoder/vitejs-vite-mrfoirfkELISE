import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, Check, Truck, Shield, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const queryClient = useQueryClient();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      const products = await base44.entities.Product.filter({ id: productId });
      return products[0];
    },
    enabled: !!productId,
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: ["relatedProducts", product?.category],
    queryFn: async () => {
      const products = await base44.entities.Product.filter({ category: product.category });
      return products.filter((p) => p.id !== productId).slice(0, 4);
    },
    enabled: !!product?.category,
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      const isAuth = await base44.auth.isAuthenticated();
      if (!isAuth) {
        base44.auth.redirectToLogin(window.location.href);
        return;
      }
      const user = await base44.auth.me();
      const existingItems = await base44.entities.CartItem.filter({
        product_id: productId,
        user_email: user.email,
      });
      
      if (existingItems.length > 0) {
        await base44.entities.CartItem.update(existingItems[0].id, {
          quantity: existingItems[0].quantity + quantity,
        });
      } else {
        await base44.entities.CartItem.create({
          product_id: productId,
          quantity,
          user_email: user.email,
        });
      }
    },
    onSuccess: () => {
      toast.success("Added to bag", {
        description: `${product.name} has been added to your shopping bag.`,
      });
      queryClient.invalidateQueries(["cart"]);
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pt-32 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#C9A962] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pt-32 flex flex-col items-center justify-center">
        <p className="font-serif text-2xl text-[#1A1A1A] mb-4">Product not found</p>
        <Link
          to={createPageUrl("Shop")}
          className="font-sans text-sm text-[#C9A962] hover:underline"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F7] pt-24 lg:pt-32">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-8">
        <nav className="flex items-center gap-2 font-sans text-xs text-[#999]">
          <Link to={createPageUrl("Home")} className="hover:text-[#1A1A1A]">Home</Link>
          <span>/</span>
          <Link to={createPageUrl("Shop")} className="hover:text-[#1A1A1A]">Shop</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[3/4] bg-[#F5F5F3] overflow-hidden"
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-20 h-24 overflow-hidden transition-all ${
                      selectedImage === i ? "ring-2 ring-[#1A1A1A]" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#C9A962] mb-2">
                  {product.category}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-4">
                  {product.name}
                </h1>
                <p className="font-sans text-2xl text-[#1A1A1A]">
                  ${product.price?.toLocaleString()}
                </p>
              </div>

              <p className="font-sans text-base text-[#666] leading-relaxed">
                {product.description || "A masterpiece of craftsmanship, this piece embodies timeless elegance with its exquisite design and premium materials. Perfect for the modern woman who appreciates luxury."}
              </p>

              {/* Details */}
              <div className="space-y-3 py-6 border-y border-gray-200">
                {product.color && (
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#999]">Color</span>
                    <span className="font-sans text-sm text-[#1A1A1A]">{product.color}</span>
                  </div>
                )}
                {product.material && (
                  <div className="flex justify-between">
                    <span className="font-sans text-sm text-[#999]">Material</span>
                    <span className="font-sans text-sm text-[#1A1A1A]">{product.material}</span>
                  </div>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm text-[#999]">Quantity</span>
                  <div className="flex items-center border border-gray-300">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-12 text-center font-sans text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => addToCartMutation.mutate()}
                    disabled={!product.in_stock || addToCartMutation.isPending}
                    className="flex-1 h-14 bg-[#1A1A1A] hover:bg-[#C9A962] text-white font-sans text-sm tracking-widest uppercase rounded-none transition-colors"
                  >
                    {addToCartMutation.isPending ? "Adding..." : product.in_stock ? "Add to Bag" : "Sold Out"}
                  </Button>
                  <Button
                    variant="outline"
                    className="h-14 w-14 border-gray-300 rounded-none hover:bg-gray-100"
                  >
                    <Heart size={20} />
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center">
                  <Truck size={20} className="mx-auto mb-2 text-[#C9A962]" />
                  <p className="font-sans text-xs text-[#666]">Free Shipping</p>
                </div>
                <div className="text-center">
                  <Shield size={20} className="mx-auto mb-2 text-[#C9A962]" />
                  <p className="font-sans text-xs text-[#666]">2 Year Warranty</p>
                </div>
                <div className="text-center">
                  <RefreshCw size={20} className="mx-auto mb-2 text-[#C9A962]" />
                  <p className="font-sans text-xs text-[#666]">Easy Returns</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  to={createPageUrl(`ProductDetail?id=${p.id}`)}
                  className="group"
                >
                  <div className="aspect-[3/4] bg-[#F5F5F3] overflow-hidden mb-3">
                    <img
                      src={p.images?.[0] || "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80"}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-lg text-[#1A1A1A] group-hover:text-[#C9A962] transition-colors">
                    {p.name}
                  </h3>
                  <p className="font-sans text-sm text-[#1A1A1A]">${p.price?.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
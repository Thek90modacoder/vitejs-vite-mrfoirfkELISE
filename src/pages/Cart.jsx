import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Cart() {
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const auth = await base44.auth.isAuthenticated();
      setIsAuthenticated(auth);
      if (auth) {
        const u = await base44.auth.me();
        setUser(u);
      }
    };
    checkAuth();
  }, []);

  const { data: cartItems = [], isLoading } = useQuery({
    queryKey: ["cart", user?.email],
    queryFn: () => base44.entities.CartItem.filter({ user_email: user.email }),
    enabled: !!user?.email,
  });

  const { data: products = [] } = useQuery({
    queryKey: ["allProducts"],
    queryFn: () => base44.entities.Product.list(),
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }) => {
      if (quantity <= 0) {
        await base44.entities.CartItem.delete(id);
      } else {
        await base44.entities.CartItem.update(id, { quantity });
      }
    },
    onSuccess: () => queryClient.invalidateQueries(["cart"]),
  });

  const removeItemMutation = useMutation({
    mutationFn: (id) => base44.entities.CartItem.delete(id),
    onSuccess: () => queryClient.invalidateQueries(["cart"]),
  });

  const cartWithProducts = cartItems.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.product_id),
  })).filter((item) => item.product);

  const subtotal = cartWithProducts.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pt-32 flex flex-col items-center justify-center px-6">
        <ShoppingBag size={48} className="text-[#C9A962] mb-6" />
        <h1 className="font-serif text-3xl text-[#1A1A1A] mb-4">Your Shopping Bag</h1>
        <p className="font-sans text-[#666] mb-8 text-center">
          Please sign in to view your shopping bag.
        </p>
        <Button
          onClick={() => base44.auth.redirectToLogin(window.location.href)}
          className="bg-[#1A1A1A] hover:bg-[#C9A962] text-white font-sans text-sm tracking-widest uppercase px-8 py-6 rounded-none"
        >
          Sign In
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pt-32 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#C9A962] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (cartWithProducts.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pt-32 flex flex-col items-center justify-center px-6">
        <ShoppingBag size={48} className="text-[#C9A962] mb-6" />
        <h1 className="font-serif text-3xl text-[#1A1A1A] mb-4">Your Bag is Empty</h1>
        <p className="font-sans text-[#666] mb-8 text-center">
          Discover our exquisite collection and find your perfect piece.
        </p>
        <Link
          to={createPageUrl("Shop")}
          className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#C9A962] text-white font-sans text-sm tracking-widest uppercase px-8 py-4 transition-colors"
        >
          Continue Shopping
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] pt-24 lg:pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-12"
        >
          Shopping Bag
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartWithProducts.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="flex gap-6 bg-white p-4 lg:p-6"
                >
                  <Link
                    to={createPageUrl(`ProductDetail?id=${item.product_id}`)}
                    className="w-24 h-32 lg:w-32 lg:h-40 flex-shrink-0 bg-[#F5F5F3] overflow-hidden"
                  >
                    <img
                      src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80"}
                      alt={item.product?.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-sans text-xs tracking-wider uppercase text-[#999] mb-1">
                            {item.product?.category}
                          </p>
                          <Link
                            to={createPageUrl(`ProductDetail?id=${item.product_id}`)}
                            className="font-serif text-lg text-[#1A1A1A] hover:text-[#C9A962] transition-colors"
                          >
                            {item.product?.name}
                          </Link>
                        </div>
                        <button
                          onClick={() => removeItemMutation.mutate(item.id)}
                          className="p-2 text-[#999] hover:text-[#1A1A1A] transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      {item.product?.color && (
                        <p className="font-sans text-sm text-[#666] mt-1">
                          Color: {item.product.color}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-gray-200">
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              id: item.id,
                              quantity: item.quantity - 1,
                            })
                          }
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-sans text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              id: item.id,
                              quantity: item.quantity + 1,
                            })
                          }
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-sans text-lg text-[#1A1A1A]">
                        ${((item.product?.price || 0) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 lg:p-8 sticky top-32">
              <h2 className="font-serif text-xl text-[#1A1A1A] mb-6">Order Summary</h2>

              <div className="space-y-4 pb-6 border-b border-gray-200">
                <div className="flex justify-between font-sans text-sm">
                  <span className="text-[#666]">Subtotal</span>
                  <span className="text-[#1A1A1A]">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-sans text-sm">
                  <span className="text-[#666]">Shipping</span>
                  <span className="text-[#1A1A1A]">
                    {shipping === 0 ? "Complimentary" : `$${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="font-sans text-xs text-[#C9A962]">
                    Free shipping on orders over $500
                  </p>
                )}
              </div>

              <div className="flex justify-between py-6 border-b border-gray-200">
                <span className="font-sans text-base text-[#1A1A1A]">Total</span>
                <span className="font-serif text-xl text-[#1A1A1A]">
                  ${total.toLocaleString()}
                </span>
              </div>

              <Button className="w-full h-14 mt-6 bg-[#1A1A1A] hover:bg-[#C9A962] text-white font-sans text-sm tracking-widest uppercase rounded-none transition-colors">
                Proceed to Checkout
              </Button>

              <Link
                to={createPageUrl("Shop")}
                className="block text-center mt-4 font-sans text-sm text-[#666] hover:text-[#1A1A1A] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
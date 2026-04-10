"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight, Minus, Plus, Trash2, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const formatPrice = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      alert("Please login to place an order.");
      setIsCartOpen(false);
      return;
    }

    setIsCheckingOut(true);
    try {
      const token = localStorage.getItem('vistara_token');
      
      const orderData = {
        items: cartItems.map(item => {
          // Parse price string to number ("₹1,000" -> 1000)
          const numericPrice = parseInt(item.product.price.replace(/[^0-9]/g, ''), 10);
          return {
            product: item.product.id,
            name: item.product.name,
            emoji: '📦',
            image: item.product.image,
            price: numericPrice,
            quantity: item.quantity
          };
        }),
        total: cartTotal,
        address: {
          full_name: "Test User",
          phone: "9999999999",
          line1: "123 Dummy Street",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110001"
        }
      };

      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const data = await res.json();
      if (data.success) {
        clearCart();
        setIsCartOpen(false);
        // Navigate directly to the orders page
        router.push("/profile/orders");
      } else {
        alert(data.message || "Checkout failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong during checkout.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[2000]"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[#0a0a0a] border-l border-white/10 z-[2001] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-8 py-7 border-b border-white/10">
              <div>
                <h2 className="text-xl font-serif italic text-white">Your Bag</h2>
                <p className="text-[10px] uppercase tracking-[3px] text-white/30 mt-1">
                  {cartItems.length === 0 ? "Empty" : `${cartItems.reduce((a, i) => a + i.quantity, 0)} Item${cartItems.reduce((a, i) => a + i.quantity, 0) > 1 ? "s" : ""}`}
                </p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <ShoppingBag size={48} className="text-white/10 mb-5" />
                  <p className="text-[11px] uppercase tracking-[3px] text-white/30 mb-2">Your bag is empty</p>
                  <p className="text-white/20 text-xs">Add something beautiful</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-8 text-[10px] uppercase tracking-widest text-white/50 border-b border-white/20 pb-1 hover:text-white hover:border-white transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {cartItems.map((item, idx) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex gap-4 group"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-24 rounded-xl overflow-hidden bg-black flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] uppercase tracking-widest text-white font-medium truncate">{item.product.name}</p>
                        {item.size && (
                          <p className="text-[10px] text-white/30 tracking-wider mt-0.5">Size: {item.size}</p>
                        )}
                        <p className="text-sm font-bold text-white mt-1">{item.product.price}</p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.size)}
                            className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
                            disabled={isCheckingOut}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-bold text-white w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.size)}
                            className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
                            disabled={isCheckingOut}
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            className="ml-auto text-white/20 hover:text-red-400 transition-colors"
                            disabled={isCheckingOut}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="px-8 py-7 border-t border-white/10 bg-[#0a0a0a]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] uppercase tracking-widest text-white/40">Subtotal</span>
                  <span className="text-base font-bold text-white">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-[10px] text-white/20 tracking-wider mb-6">Taxes & shipping calculated at checkout</p>
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-white text-black text-[11px] font-bold uppercase tracking-[4px] flex items-center justify-center gap-2 hover:bg-white/90 transition-all active:scale-95 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? (
                    <><Loader2 size={14} className="animate-spin" /> Processing...</>
                  ) : (
                    <>Checkout <ArrowRight size={14} /></>
                  )}
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3 text-white/30 text-[10px] uppercase tracking-widest mt-3 hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Star, Shield, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS, type Product } from "@/lib/data";

export default function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  const closeModal = () => setSelectedProduct(null);
  
  return (
    <section className="py-32 px-6 md:px-12 bg-[#050505] relative z-10" id="products">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <p className="text-[#a0a0a0] tracking-[5px] text-[11px] uppercase mb-4 font-bold">New Arrivals</p>
        <h2 className="text-5xl md:text-7xl font-serif italic font-light text-white">The Collection</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 max-w-[1500px] mx-auto">
        {PRODUCTS.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#0a0a0a] border border-white/5 p-4 md:p-6 hover:border-white/20 transition-all duration-500 overflow-hidden rounded-3xl cursor-pointer"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="overflow-hidden mb-8 bg-black relative aspect-[3/4] rounded-2xl">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-[1.5s]" />
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-[13px] uppercase tracking-widest text-white mb-1 font-medium">{product.name}</h4>
                  <p className="text-white/40 text-[10px] tracking-wider">PREMIUM EDITION</p>
                </div>
                <p className="text-[14px] font-bold text-white tracking-widest leading-none mt-1">{product.price}</p>
              </div>
              
              <button 
                className="w-full relative overflow-hidden bg-white text-black py-4 text-[11px] font-bold uppercase tracking-[3px] group/btn transition-all hover:text-white mt-4 active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] rounded-xl"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(
                    { id: product.id, name: product.name, price: product.price, image: product.image },
                    1
                  );
                }}
              >
                 <span className="relative z-10 flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    Add to Cart
                 </span>
                 <div className="absolute inset-0 bg-black scale-y-0 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:scale-y-100 z-0 border border-white"></div>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/80 z-[99999] cursor-zoom-out"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-5xl md:h-[80vh] bg-[#0d0d0d] border border-white/10 rounded-[40px] z-[999999] overflow-hidden flex flex-col md:flex-row shadow-[0_0_80px_rgba(0,0,0,0.8)]"
            >
              {/* Close Button */}
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors z-[102] group"
              >
                <X className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
              </button>

              {/* Left: Image Section */}
              <div className="md:w-1/2 h-64 md:h-full bg-black relative overflow-hidden">
                <motion.img
                  layoutId={`product-image-${selectedProduct.id}`}
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Right: Content Section */}
              <div className="md:w-1/2 h-full p-8 md:p-16 flex flex-col justify-center overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-white/40 text-[10px] tracking-[4px] uppercase font-bold">In Stock</span>
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  
                  <h3 className="text-4xl md:text-6xl font-serif italic text-white mb-6">
                    {selectedProduct.name}
                  </h3>
                  
                  <p className="text-2xl font-bold text-white mb-8 tracking-widest">
                    {selectedProduct.price}
                  </p>

                  <p className="text-white/60 leading-relaxed mb-10 text-sm md:text-base">
                    Discover unparalleled craftsmanship with the {selectedProduct.name}. This premium edition piece embodies Vistara's commitment to timeless elegance and modern sophistication. Each detail is meticulously refined to offer an extraordinary experience in luxury living.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-12">
                    <div className="flex items-center gap-3 text-white/40 text-xs">
                      <Shield className="w-4 h-4" />
                      <span>2 Year Warranty</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/40 text-xs">
                      <Truck className="w-4 h-4" />
                      <span>Express Delivery</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/40 text-xs text-yellow-500/80">
                      <Star className="w-4 h-4 fill-current" />
                      <span>4.9/5 Rating</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => {
                        addToCart(
                          { id: selectedProduct.id, name: selectedProduct.name, price: selectedProduct.price, image: selectedProduct.image },
                          1
                        );
                        closeModal();
                      }}
                      className="flex-1 bg-white text-black py-5 rounded-2xl font-bold uppercase tracking-[3px] text-xs hover:bg-white/90 transition-all active:scale-95 flex items-center justify-center gap-3"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button className="px-8 bg-white/5 text-white py-5 rounded-2xl font-bold uppercase tracking-[3px] text-xs hover:bg-white/10 transition-all active:scale-95 border border-white/10">
                      Wishlist
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function ReachOutSection() {
  return (
    <section id="reach-out" className="relative w-full min-h-screen px-6 md:px-12 bg-[#050505] overflow-hidden flex flex-col items-center justify-center">
      {/* Subtle background glow effect to match Hero/Vistara theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#3ca2fa] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="text-[var(--text-dim)] uppercase tracking-[5px] text-sm font-semibold">
            Stay Connected
          </p>
          <h2 className="text-5xl md:text-7xl font-semibold">
            <span className="font-thin italic">Reach Out &</span> Explore
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Join the Vistara community. Subscribe to receive exclusive updates, early access to new collections, and modern luxury insights.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md flex flex-col sm:flex-row gap-4 relative"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="relative flex-1 group">
             <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS"
              className="w-full bg-transparent border-b border-white/20 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/80 transition-colors duration-300 font-light text-sm tracking-widest pl-0"
              required
            />
            {/* Animated bottom border on focus/hover */}
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-focus-within:w-full group-hover:w-full" />
          </div>
          
          <button 
            type="submit" 
            className="hero-btn primary relative overflow-hidden group px-8 py-3 border border-white/20 bg-white text-black font-medium transition-all hover:scale-105 shrink-0"
          >
            <span className="relative z-10 uppercase text-xs tracking-[2px]">Subscribe</span>
            <div className="absolute inset-0 bg-[#f0f0f0] scale-y-0 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 z-0"></div>
            <span className="absolute inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 uppercase text-xs tracking-[2px]">Subscribe</span>
          </button>
        </motion.form>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center justify-center pt-20 md:pt-28 text-center w-full max-w-3xl border-t border-white/10 mt-32 md:mt-40"
        >
          <div className="space-y-3 flex flex-col items-center">
            <h4 className="text-white font-medium uppercase tracking-widest text-xs">Headquarters</h4>
            <p className="text-white/50 text-sm font-light leading-relaxed">
              Vistara Modern Luxury<br/>
              Rajkot, Gujarat, India
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

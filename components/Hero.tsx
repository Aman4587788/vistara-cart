"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GLSLHills } from "@/components/ui/glsl-hills";

export default function Hero() {
  return (
    <section className="hero relative overflow-hidden w-full h-screen flex flex-col items-center justify-center bg-[#050505]">
      {/* 3D wireframe mountains background */}
      <GLSLHills />

      {/* Subtle ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3ca2fa] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center space-y-6 pointer-events-auto text-center"
      >
        <h1 className="font-semibold text-6xl md:text-7xl whitespace-pre-wrap text-white">
          <span className="italic text-5xl md:text-6xl font-thin">Future Of Shopping <br/> </span>
          Starts With Vistara
        </h1>
        
        <p className="text-sm md:text-base text-white/60 max-w-lg mx-auto">
          Discover a curated collection of premium products, modern design,  <br className="hidden md:block"/>  and seamless experiences crafted just for you.
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hero-buttons pt-6 flex gap-4"
        >
          <Link href="#products" className="hero-btn primary relative overflow-hidden group px-6 py-3 border border-white/20 rounded-full bg-white text-black font-medium transition-all hover:scale-105">
            <span className="relative z-10">Explore Shop</span>
          </Link>
          <Link href="#about" className="hero-btn relative overflow-hidden group px-6 py-3 border border-white/20 rounded-full text-white font-medium transition-all hover:bg-white/10">
            <span className="relative z-10">Our Story</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
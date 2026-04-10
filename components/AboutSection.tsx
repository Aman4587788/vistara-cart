"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} id="about" className="relative w-full py-32 md:py-48 bg-[#050505] text-white flex flex-col items-center overflow-hidden border-t border-white/[0.05]">
      {/* Dynamic Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-gray-500/[0.05] to-white/[0.02] blur-[150px] rounded-[100%] pointer-events-none" />
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-white/[0.02] blur-[100px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1400px] w-full px-6 md:px-12 z-10 flex flex-col items-center justify-center mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-24 lg:mb-40 flex flex-col items-center w-full"
        >
          <div className="inline-flex items-center justify-center gap-3 px-4 py-2 rounded-full border border-white/[0.1] bg-white/[0.03] backdrop-blur-md mb-8 hover:bg-white/[0.08] transition-colors duration-500">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-medium tracking-[0.2em] text-gray-300 uppercase">Our Story</span>
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-8 leading-none text-center">
            Redefining <br className="hidden md:block"/>
            <span className="italic font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-white to-gray-600">Luxury Commerce</span>
          </h2>
          <p className="max-w-2xl mx-auto text-center text-lg md:text-xl text-gray-400 font-light leading-relaxed">
            Vistara Cart is more than a marketplace. We are an ecosystem where premium aesthetics and unparalleled quality converge.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto flex flex-col items-center gap-8 md:gap-12 relative w-full">
          
          {/* Content Cards */}
          <div className="flex flex-col items-center w-full gap-8 md:gap-12">
            
            <motion.div 
              style={{ y: y1 }}
              className="relative w-full max-w-4xl p-10 md:p-14 lg:p-16 rounded-[2.5rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-transparent overflow-hidden group hover:border-white/[0.2] transition-colors duration-700 flex flex-col items-center justify-center text-center mx-auto"
            >
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute -top-32 -left-32 w-64 h-64 bg-white/[0.05] blur-[80px] rounded-full group-hover:bg-white/[0.08] transition-all duration-700" />
              <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-white/[0.05] blur-[80px] rounded-full group-hover:bg-white/[0.08] transition-all duration-700" />
              
              <div className="flex justify-center items-center gap-4 mb-8 w-full">
                <div className="w-8 md:w-12 h-[1px] bg-white/[0.3] group-hover:w-12 md:group-hover:w-20 group-hover:bg-white transition-all duration-700 hidden sm:block" />
                <h3 className="text-2xl md:text-4xl font-light tracking-tight text-center">What We Are Doing</h3>
                <div className="w-8 md:w-12 h-[1px] bg-white/[0.3] group-hover:w-12 md:group-hover:w-20 group-hover:bg-white transition-all duration-700 hidden sm:block" />
              </div>
              
              <p className="max-w-3xl mx-auto text-center text-gray-400 font-light text-lg md:text-xl leading-relaxed relative z-10">
                At Vistara Cart, we are curating a digital experience where elegance seamlessly meets modern technology. Every product you interact with feels like a masterpiece even before it reaches your hands. Our meticulous curation brings you closer to unparalleled quality, bridging the gap between digital convenience and physical luxury.
              </p>
            </motion.div>

            <motion.div 
              style={{ y: y2 }}
              className="relative w-full max-w-4xl p-10 md:p-14 lg:p-16 rounded-[2.5rem] border border-white/[0.08] bg-gradient-to-tr from-white/[0.02] to-white/[0.05] overflow-hidden group hover:border-white/[0.2] transition-colors duration-700 flex flex-col items-center justify-center text-center mx-auto"
            >
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/[0.5] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center" />
              
              <div className="flex justify-center items-center gap-4 mb-8 w-full">
                <div className="w-8 md:w-12 h-[1px] bg-white/[0.3] group-hover:w-12 md:group-hover:w-20 group-hover:bg-white transition-all duration-700 hidden sm:block" />
                <h3 className="text-2xl md:text-4xl font-light tracking-tight text-center">Our Future Plans</h3>
                <div className="w-8 md:w-12 h-[1px] bg-white/[0.3] group-hover:w-12 md:group-hover:w-20 group-hover:bg-white transition-all duration-700 hidden sm:block" />
              </div>
              
              <p className="max-w-3xl mx-auto text-center text-gray-400 font-light text-lg md:text-xl leading-relaxed relative z-10">
                The future of commerce is highly personal and spatial. Our roadmap includes integrating advanced AI-driven spatial commerce and expanding our exclusive curations globally. The journey ahead focuses on bringing uncompromised premium quality directly to you, faster and smoother than ever before.
              </p>
            </motion.div>

          </div>
        </div>

        {/* CEO Photo Section Centered */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative w-full flex flex-col items-center justify-center mx-auto mt-24 md:mt-32"
        >
          <div className="relative w-[300px] h-[380px] lg:w-[350px] lg:h-[450px] rounded-2xl overflow-hidden border border-white/10 group shadow-[0_20px_40px_rgba(0,0,0,0.5)] mx-auto">
            {/* Overlay gradient for text readability and moody effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity duration-700"></div>
            <Image 
              src="/aman_new_profile.jpg.jpg" 
              alt="Aman Raj - CEO & Founder"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 object-top"
            />
            <div className="absolute bottom-6 left-6 z-20 transition-transform duration-500 group-hover:translate-x-2">
              <p className="text-white font-medium text-2xl tracking-wide mb-1 text-left">Aman Raj</p>
              <div className="flex items-center gap-2">
                <div className="w-4 h-[1px] bg-white/50"></div>
                <p className="text-white/60 text-xs tracking-[0.3em] uppercase text-left">CEO & Founder</p>
              </div>
            </div>
          </div>
          
          {/* Decorative background glow behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 blur-[80px] rounded-full pointer-events-none -z-10" />
        </motion.div>

      </div>
    </section>
  );
}

"use client";
import React from "react";
import InfiniteGallery from "@/components/ui/3d-gallery-photography";

export default function GallerySection() {
  const luxuryImages = [
		{ src: 'https://images.unsplash.com/photo-1741332966416-414d8a5b8887?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8', alt: 'Vistara Luxury Collection 1' },
		{ src: 'https://images.unsplash.com/photo-1754769440490-2eb64d715775?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 2' },
		{ src: 'https://images.unsplash.com/photo-1758640920659-0bb864175983?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 3' },
		{ src: 'https://plus.unsplash.com/premium_photo-1758367454070-731d3cc11774?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MXx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 4' },
		{ src: 'https://images.unsplash.com/photo-1746023841657-e5cd7cc90d2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 5' },
		{ src: 'https://images.unsplash.com/photo-1741715661559-6149723ea89a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MHx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 6' },
		{ src: 'https://images.unsplash.com/photo-1725878746053-407492aa4034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OHx8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 7' },
		{ src: 'https://images.unsplash.com/photo-1752588975168-d2d7965a6d64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2M3x8fGVufDB8fHx8fA%3D%3D', alt: 'Vistara Luxury Collection 8' },
  ];

  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden py-32 bg-[#050505]">
      <InfiniteGallery
        images={luxuryImages}
        speed={1.2}
        zSpacing={3}
        visibleCount={12}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full overflow-hidden"
      />
      
      {/* Vistara Centered Overlay Text */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-6 mix-blend-exclusion text-white z-10">
        <h2 className="font-serif text-5xl md:text-7xl font-light tracking-widest uppercase mb-4">
          <span className="italic">VISTARA</span> <br /> Heritage
        </h2>
        <p className="text-sm md:text-base text-white/80 tracking-[4px] uppercase max-w-xl font-sans mt-4">
          Curating the world's most breathtaking luxury items for the modern aesthetic.
        </p>
      </div>

      <div className="absolute bottom-10 left-0 right-0 text-center font-sans tracking-widest uppercase text-[10px] text-white/50 z-10 pointer-events-none">
        <p>Scroll or swipe to explore our collection</p>
      </div>
    </section>
  );
}

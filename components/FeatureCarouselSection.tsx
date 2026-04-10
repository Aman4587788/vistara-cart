"use client";
import React from 'react';
import { HeroSection } from '@/components/ui/feature-carousel';

export default function FeatureCarouselSection() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
      alt: 'Luxury Designer Bag',
    },
    {
      src: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
      alt: 'Premium Perfume Bottle',
    },
    {
      src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
      alt: 'Classic Silver Watch',
    },
    {
      src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      alt: 'Premium Headphones',
    },
    {
      src: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      alt: 'Cartier Love Bracelet',
    },
  ];

  const title = (
    <>
      Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-[#a855f7] to-[#3ca2fa]">Lifestyle</span>
    </>
  );

  return (
    <section className="w-full relative z-20 py-20 bg-[#050505]">
      <HeroSection
        title={title}
        subtitle="Discover a curated selection of premium products designed for modern luxury."
        images={images}
      />
    </section>
  );
}

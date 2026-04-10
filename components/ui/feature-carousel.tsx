"use client";
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface HeroProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  subtitle: string;
  images: { src: string; alt: string; }[];
}

export const HeroSection = React.forwardRef<HTMLDivElement, HeroProps>(
  ({ title, subtitle, images, className, ...props }, ref) => {
    const [currentIndex, setCurrentIndex] = React.useState(Math.floor(images.length / 2));

    const handleNext = React.useCallback(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, [images.length]);

    const handlePrev = () => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };
    
    React.useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 4000);
        return () => clearInterval(timer);
    }, [handleNext]);

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-transparent text-white p-4',
          className
        )}
        {...props}
      >
        {/* Background Gradient matching Vistara Theme */}
        <div className="absolute inset-0 z-0 opacity-30" aria-hidden="true">
            <div className="absolute bottom-[-20%] left-[-10%] right-0 top-[-10%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(168,85,247,0.15),rgba(255,255,255,0))]"></div>
            <div className="absolute top-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(60,162,250,0.15),rgba(255,255,255,0))]"></div>
        </div>

        {/* Content */}
        <div className="z-10 flex w-full flex-col items-center text-center space-y-8 md:space-y-16">
          {/* Header Section */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter max-w-5xl uppercase leading-tight font-sans">
              {title}
            </h1>
            <p className="max-w-2xl mx-auto text-white/60 md:text-lg font-light tracking-wide">
              {subtitle}
            </p>
          </div>

          {/* Main Showcase Section */}
          <div className="relative w-full h-[400px] md:h-[550px] flex items-center justify-center">
            {/* Carousel Wrapper */}
            <div className="relative w-full h-full flex items-center justify-center [perspective:1200px] overflow-visible">
              {images.map((image, index) => {
                const offset = index - currentIndex;
                const total = images.length;
                let pos = (offset + total) % total;
                if (pos > Math.floor(total / 2)) {
                  pos = pos - total;
                }

                const isCenter = pos === 0;
                const isAdjacent = Math.abs(pos) === 1;

                return (
                  <div
                    key={index}
                    className={cn(
                      'absolute w-56 h-[350px] md:w-80 md:h-[500px] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
                      'flex items-center justify-center'
                    )}
                    style={{
                      transform: `
                        translateX(${(pos) * 60}%) 
                        scale(${isCenter ? 1 : isAdjacent ? 0.8 : 0.6})
                        rotateY(${(pos) * -15}deg)
                        translateZ(${isCenter ? '50px' : '0px'})
                      `,
                      zIndex: isCenter ? 20 : isAdjacent ? 10 : 1,
                      opacity: isCenter ? 1 : isAdjacent ? 0.6 : 0,
                      filter: isCenter ? 'blur(0px) brightness(1.1)' : 'blur(4px) brightness(0.6)',
                      visibility: Math.abs(pos) > 1 ? 'hidden' : 'visible',
                    }}
                  >
                    <div className="w-full h-full relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 sm:left-12 top-1/2 -translate-y-1/2 rounded-full h-12 w-12 z-30 bg-black/40 border-white/20 text-white/80 hover:bg-white/10 hover:text-white backdrop-blur-md transition-all hidden md:flex"
              onClick={handlePrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 rounded-full h-12 w-12 z-30 bg-black/40 border-white/20 text-white/80 hover:bg-white/10 hover:text-white backdrop-blur-md transition-all hidden md:flex"
              onClick={handleNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

HeroSection.displayName = 'HeroSection';

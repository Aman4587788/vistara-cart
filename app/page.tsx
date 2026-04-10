import Hero from "@/components/Hero";
import GallerySection from "@/components/GallerySection";
import ProductGrid from "@/components/ProductGrid";
import FeatureCarouselSection from "@/components/FeatureCarouselSection";
import ReachOutSection from "@/components/ReachOutSection";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <Hero />
      
      <GallerySection />
      
      {/* This ID is what makes the Navbar button work */}
      <FeatureCarouselSection />
      
      <section id="products">
        <ProductGrid />
      </section>
      
      <AboutSection />
      
      {/* Reach out / Newsletter section */}
      <ReachOutSection />
      
    </main>
  );
}
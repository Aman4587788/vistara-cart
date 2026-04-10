import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css"; // This link makes the CSS work
import Navbar from "@/components/Navbar";
import VistaraFooter from "@/components/VistaraFooter";
import PreloaderWrapper from "@/components/PreloaderWrapper";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import CartSidebar from "@/components/CartSidebar";

import { Providers } from "./providers";

// Elegant sans-serif for prices and navigation
const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"] 
});

// Luxury serif for high-end headings
const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  variable: "--font-cormorant",
  weight: ["300", "400", "600", "700"],
  style: ['normal', 'italic']
});

export const metadata: Metadata = {
  title: "VISTARA CART | Modern Luxury",
  description: "Luxury reimagined for the modern era.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${cormorant.variable} antialiased`}>
        <Providers>
          <AuthProvider>
            <CartProvider>
            <PreloaderWrapper />
          
          {/* Navbar stays fixed at the top */}
          <Navbar />
          
          {/* All your page content (Hero, Products, Cosmos) goes here */}
          <main>{children}</main>

          <VistaraFooter />
          <CartSidebar />
          </CartProvider>
        </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
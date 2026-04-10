"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sun, Moon, ShoppingCart, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LoginModal from "@/components/LoginModal";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-6 md:px-12 transition-all duration-[800ms] ${
          scrolled
            ? "h-[75px] border-b shadow-lg"
            : "h-[100px] bg-transparent border-b border-transparent"
        }`}
        style={{
          background: scrolled ? 'var(--bg)' : 'transparent',
          borderColor: scrolled ? 'var(--border)' : 'transparent'
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group relative overflow-hidden">
          <motion.div
            whileHover={{ rotate: -15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ShoppingCart size={18} style={{ color: 'var(--text)' }} className="opacity-90" />
          </motion.div>
          <span className="font-serif text-[22px] font-bold tracking-[4px]" style={{ color: 'var(--text)' }}>VISTARA</span>
        </Link>

        {/* Centered Links */}
        <div className="hidden md:flex gap-10">
          {["Home", "Products", "About"].map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                className="group relative text-[10px] uppercase tracking-[3px] font-medium transition-colors duration-300"
                style={{ color: 'var(--text-dim)' }}
              >
                {item}
                <span className="absolute -bottom-[4px] left-0 w-0 h-[1px] transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-full" style={{ background: 'var(--text)' }} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Right Side Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-5"
        >
          {isAuthenticated && user ? (
            <div className="hidden md:flex items-center gap-3 pr-5 border-r" style={{ borderColor: 'var(--border)' }}>
              <span className="font-sans text-[10px] tracking-[2px] uppercase" style={{ color: 'var(--text-dim)' }}>
                {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={logout}
                className="hover:text-red-400 transition-colors"
                style={{ color: 'var(--text-dim)' }}
                title="Log Out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsLoginOpen(true)}
              className="hidden md:flex items-center justify-center font-sans text-[10px] tracking-[3px] uppercase transition-colors border-r pr-5"
              style={{ color: 'var(--text-dim)', borderColor: 'var(--border)', ':hover': { color: 'var(--text)' } } as any}
            >
              Sign In
            </button>
          )}

          {/* Theme toggle */}
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="relative overflow-hidden w-[45px] h-[45px] rounded-full border flex items-center justify-center group"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" style={{ background: 'var(--text)' }} />
            {mounted && theme === "light" ? (
              <Moon size={15} className="relative z-10 transition-colors duration-500" style={{ color: 'inherit' }} />
            ) : (
              <Sun size={15} className="relative z-10 transition-colors duration-500" style={{ color: 'inherit' }} />
            )}
          </button>

          {/* Cart Icon — live count, opens sidebar */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative overflow-hidden w-[45px] h-[45px] rounded-full border flex items-center justify-center group"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" style={{ background: 'var(--text)' }} />
            <ShoppingCart size={15} className="relative z-10 transition-colors duration-500" style={{ color: 'inherit' }} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 z-20 bg-blue-500 text-white text-[9px] w-[20px] h-[20px] rounded-full flex items-center justify-center font-bold tracking-tighter border-2 border-[#050505] shadow-lg group-hover:bg-black group-hover:border-white transition-all duration-300"
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
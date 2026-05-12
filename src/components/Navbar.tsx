"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-8 pointer-events-none"
      >
        <div className="flex items-center justify-between w-full max-w-7xl px-6 md:px-8 py-4 bg-white/90 backdrop-blur-md rounded-2xl pointer-events-auto border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <Link href="/" className="flex items-center group">
            <Logo className="w-12 h-12 md:w-16 md:h-16 transition-all duration-300" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.2em] text-text-muted">
            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-navy transition-colors cursor-pointer">
                SOLUTIONS
                <svg className="w-3 h-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-white rounded-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-slate-200 shadow-xl">
                <div className="p-2 space-y-1">
                  <Link href="/#ecosystem" className="block px-6 py-4 hover:bg-slate-50 rounded-xl transition-colors text-navy">Enterprise</Link>
                  <Link href="/#ecosystem" className="block px-6 py-4 hover:bg-slate-50 rounded-xl transition-colors text-navy">Public Labs</Link>
                  <Link href="/#ecosystem" className="block px-6 py-4 hover:bg-slate-50 rounded-xl transition-colors text-navy">Builders</Link>
                </div>
              </div>
            </div>
            <Link href="/#impact" className="hover:text-navy transition-colors">Impact</Link>
            <Link href="/about" className="hover:text-navy transition-colors">About</Link>
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://wa.me/6285828180535"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block px-6 py-2.5 bg-accent text-white rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-accent/20"
            >
              Book a Call
            </motion.a>
            
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-navy hover:bg-slate-50 rounded-xl transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center p-8 pt-32"
          >
            <div className="flex flex-col items-center gap-12 text-center">
              <Link 
                href="/#ecosystem" 
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold text-navy tracking-tight"
              >
                Solutions
              </Link>
              <Link 
                href="/#impact" 
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold text-navy tracking-tight"
              >
                Impact
              </Link>
              <Link 
                href="/about" 
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold text-navy tracking-tight"
              >
                About
              </Link>
              <a
                href="https://wa.me/6285828180535"
                onClick={() => setIsOpen(false)}
                className="mt-8 px-12 py-5 bg-accent text-white rounded-2xl text-lg font-bold uppercase tracking-widest"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

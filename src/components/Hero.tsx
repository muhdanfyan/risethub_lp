"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle corporate background pattern or simple clean light background */}
      <div className="absolute inset-0 z-0 bg-bg-muted" />

      <div className="relative z-10 w-full max-w-7xl px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-block px-5 py-2 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] mb-12 text-text-muted"
          >
            Strategic Research & Intelligence
          </motion.span>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-14 leading-[1.05] text-navy">
            Bridging Insights with <br />
            <span className="text-accent">Impactful Decisions.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-24 leading-relaxed font-medium opacity-80">
            Risethub Indonesia provides a high-end research ecosystem, combining deep methodology with precision AI for corporate excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              href="https://wa.me/6285828180535"
              target="_blank"
              rel="noopener noreferrer"
              className="px-14 py-6 bg-navy text-white rounded-xl font-bold transition-all duration-300 flex items-center justify-center text-sm"
            >
              Consult an Expert
              <ChevronRight className="w-4 h-4 ml-2" />
            </motion.a>

            <motion.a 
              href="#ecosystem"
              className="px-14 py-6 bg-white border border-slate-200 text-navy rounded-xl font-bold hover:bg-slate-50 transition-all duration-300 flex items-center justify-center text-sm shadow-sm"
            >
              Explore Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-slate-300">Navigate</span>
        <div className="w-[1px] h-12 bg-slate-200" />
      </motion.div>
    </section>
  );
};

export default Hero;

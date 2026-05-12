"use client";

import React from "react";
import { motion } from "framer-motion";

const partners = [
  "Kemendiktiristek", "Evermos", "Telkom", "Tokopedia", "RedDoorz", "UNM", "R8 Group", "RSUD Daya"
];

const LogoWall = () => {
  return (
    <section id="impact" className="py-32 px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-bold tracking-[0.4em] uppercase text-text-muted opacity-60"
          >
            Collaborating with Innovation Leaders Across Sectors
          </motion.h2>
        </div>

        {/* Infinite Scroll Logo Row */}
        <div className="relative flex overflow-x-hidden group">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              duration: 40,
              ease: "linear"
            }}
            className="flex gap-20 items-center whitespace-nowrap py-10"
          >
            {[...partners, ...partners].map((partner, index) => (
              <span
                key={index}
                className="text-2xl md:text-3xl font-bold tracking-tighter text-slate-200 hover:text-[#f59e0b] transition-colors cursor-default select-none"
              >
                {partner}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Testimonial Snippet */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-32 max-w-4xl mx-auto p-16 md:p-24 border border-slate-100 bg-white rounded-2xl relative text-left transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)]"
        >
          <div className="text-6xl font-serif text-accent/20 mb-8 leading-none">“</div>
          <p className="text-2xl md:text-4xl text-navy leading-[1.1] font-bold mb-16 tracking-tight">
            PT Riset Hub Indonesia is a research partner that delivers the most precise market & customer insights.
          </p>
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <div className="w-6 h-6 text-slate-300">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
            </div>
            <div>
              <p className="font-bold text-[11px] uppercase tracking-[0.2em] text-navy">Marketing & Operation Director</p>
              <p className="text-[10px] text-text-muted uppercase tracking-[0.3em] mt-2 font-bold">R8 Group</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LogoWall;

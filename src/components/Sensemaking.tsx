"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, GraduationCap, Zap } from "lucide-react";

interface Differentiator {
  title: string;
  description: string;
  icon: React.ReactElement<{ className?: string }>;
}

const differentiators: Differentiator[] = [
  {
    title: "Rigorous Methodology",
    description: "Metodologi kami dikembangkan dan diawasi langsung oleh pakar dengan pengalaman panjang di bidangnya.",
    icon: <GraduationCap className="w-8 h-8 text-navy" />,
  },
  {
    title: "Ethics & Safety First",
    description: "Memastikan setiap data, inovasi dan AI Anda mematuhi etika dan regulasi Pelindungan Data Pribadi (UU PDP).",
    icon: <ShieldCheck className="w-8 h-8 text-navy" />,
  },
  {
    title: "End-to-End Impact",
    description: "Kami membangun infrastruktur data, melatih tim untuk bertransformasi, serta memantau dampak implementasi.",
    icon: <Zap className="w-8 h-8 text-navy" />,
  },
];

const Sensemaking = () => {
  return (
    <section className="py-48 px-8 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-left mb-32 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold tracking-[0.4em] uppercase text-accent mb-6"
          >
            Built on Trust & Precision
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold tracking-tight text-navy leading-[1.05]"
          >
            Built on Trust, <br />
            Driven by Precision.
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-start text-left group p-12 rounded-2xl bg-slate-50/80 border border-slate-100 transition-all duration-500 hover:border-accent/20 hover:bg-white"
            >
              <div className="mb-10 text-navy group-hover:text-accent transition-colors duration-500">
                {React.cloneElement(item.icon, { className: "w-12 h-12" })}
              </div>
              <h4 className="text-2xl font-bold mb-5 tracking-tight text-navy leading-tight">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm font-medium opacity-90">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-[0.02]">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] border border-navy/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[800px] h-[800px] border border-navy/10 rounded-full translate-x-1/2 -translate-y-1/2" />
      </div>
    </section>
  );
};

export default Sensemaking;

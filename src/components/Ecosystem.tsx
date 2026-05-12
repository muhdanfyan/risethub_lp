"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Cpu, GraduationCap, ArrowUpRight, X, ShieldCheck, Brain, Database } from "lucide-react";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactElement<{ className?: string }>;
  color: string;
  accent: string;
  url?: string;
  upcoming?: boolean;
}

const services: Service[] = [
  {
    id: "ai-native",
    title: "Fundamental & AI-Native Research Services",
    subtitle: "Advanced Methodology & AI Accuracy",
    description: "Transformasi riset strategis melalui integrasi metodologi fundamental yang kokoh dengan akselerator AI. Kami menghadirkan akurasi presisi, efisiensi operasional, dan kedalaman empati dalam setiap pemecahan masalah.",
    icon: <Brain className="w-6 h-6 text-navy" />,
    color: "bg-navy/5",
    accent: "text-navy",
  },
  {
    id: "research-mgmt",
    title: "Research Management Development",
    subtitle: "Organizational Intelligence Scaling",
    description: "Membangun kemandirian intelektual organisasi melalui injeksi kapabilitas riset dan tata kelola manajemen ke dalam unit kerja strategis, memastikan setiap departemen mampu menghasilkan keputusan berbasis bukti yang kredibel.",
    icon: <Database className="w-6 h-6 text-navy" />,
    color: "bg-navy/5",
    accent: "text-navy",
  },
  {
    id: "sinteta",
    title: "Sinteta | Continuous Insights Infrastructure",
    subtitle: "Real-time Decision Navigation",
    description: "Infrastruktur inteligensi berkelanjutan yang mengubah aliran data pasif menjadi navigasi keputusan real-time. Memungkinkan organisasi memantau dinamika pasar dan risiko operasional secara presisi selama 24/7.",
    icon: <LineChart className="w-6 h-6 text-accent" />,
    color: "bg-accent/5",
    accent: "text-accent",
    url: "https://sinteta.space",
  },
  {
    id: "humannext",
    title: "Humannext | Human-AI Transformation",
    subtitle: "Ethics, Governance & Impact",
    description: "Menavigasi perbatasan kolaborasi Manusia-AI melalui desain sistem yang berpusat pada manusia, strategi adopsi etis, dan transformasi alur kerja tim untuk memastikan keunggulan kompetitif yang bertanggung jawab di era kecerdasan buatu.",
    icon: <Cpu className="w-6 h-6 text-navy" />,
    color: "bg-navy/5",
    accent: "text-navy",
    url: "https://humannext.id",
  },
  {
    id: "academic",
    title: "Research for Impact Academy & Community",
    subtitle: "Academy & Research Collaboration",
    description: "Akademi pemberdayaan bagi peneliti dan mahasiswa untuk menciptakan perubahan nyata. Menjembatani teori akademik dengan aplikasi praktis, membekali generasi baru dengan kemampuan riset yang berorientasi pada solusi dan dampak sosial.",
    icon: <GraduationCap className="w-6 h-6 text-accent" />,
    color: "bg-accent/5",
    accent: "text-accent",
    url: "https://academy.risethub",
  },
  {
    id: "thesa",
    title: "Thesa | Scientific Research Partner",
    subtitle: "Next Way for AI-Powered Research",
    description: "The next frontier of scientific orchestration. Platform all-in-one yang mengintegrasikan kecerdasan buatan untuk mentransformasi cara akademisi melakukan riset, menyusun literatur, dan mempublikasikan temuan ilmiah.",
    icon: <ShieldCheck className="w-6 h-6 text-accent" />,
    color: "bg-accent/5",
    accent: "text-accent",
    upcoming: true,
    url: "https://thesa.risethub.com",
  },
];

const Ecosystem = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="ecosystem" className="py-48 px-8 bg-[#f8fafc] relative overflow-hidden">
      {/* Clean corporate background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#020617 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-32 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-6"
          >
            Capabilities
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-navy"
          >
            A Research Ecosystem <br />
            <span className="text-text-muted opacity-40">Built for Impact.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => {
                if (service.url) {
                  window.open(service.url, "_blank", "noopener,noreferrer");
                } else {
                  setSelectedId(service.id);
                }
              }}
              className={`group relative p-12 ${service.color} border border-slate-100 rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-500 hover:border-accent/20 hover:bg-white`}
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-14">
                  <div className={`${service.accent} transition-colors duration-500`}>
                    {React.cloneElement(service.icon, { className: `w-10 h-10` })}
                  </div>
                  {service.upcoming && (
                    <span className="px-4 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold uppercase tracking-widest text-accent-dark">
                      Pipeline
                    </span>
                  )}
                </div>
                <h4 className="text-2xl font-bold mb-5 tracking-tight text-navy group-hover:text-accent transition-colors duration-500 leading-tight">{service.title}</h4>
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-12 text-text-muted`}>{service.subtitle}</p>
                <p className="text-slate-600 leading-relaxed text-sm font-medium max-w-[90%] opacity-90">
                  {service.description}
                </p>

                <div className="mt-auto pt-12 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-navy transition-colors">
                  <span>Explore Solution</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal/Overlay */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-navy/20 backdrop-blur-md"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white p-12 md:p-16 rounded-[2.5rem] relative overflow-hidden border border-slate-200 shadow-2xl"
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors z-20 group"
              >
                <X className="w-5 h-5 text-navy group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {services.find(s => s.id === selectedId) && (
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-navy/5 rounded-[2rem] flex items-center justify-center mb-12 border border-navy/10">
                    {React.cloneElement(services.find(s => s.id === selectedId)!.icon, { className: "w-8 h-8 text-navy" })}
                  </div>
                  <h4 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-[1] text-navy">
                    {services.find(s => s.id === selectedId)?.title}
                  </h4>
                  <p className={`text-[11px] font-bold uppercase tracking-[0.3em] mb-12 text-accent`}>
                    {services.find(s => s.id === selectedId)?.subtitle}
                  </p>
                  <p className="text-xl text-slate-600 leading-relaxed font-medium mb-20 max-w-2xl">
                    {services.find(s => s.id === selectedId)?.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-5">
                    <a
                      href={services.find(s => s.id === selectedId)?.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-4 px-12 py-5 bg-navy text-white rounded-xl font-bold hover:bg-accent transition-all duration-500 shadow-xl shadow-navy/20"
                    >
                      Visit Platform
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Ecosystem;

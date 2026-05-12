"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight } from "lucide-react";

const team = {
  leadership: [
    {
      name: "Muhammad Risal",
      role: "Founder & Lead Strategist",
      bio: "Profesional Researcher dengan pengalaman 10 tahun lintas industri. Memiliki spesialisasi dalam menavigasi kompleksitas data menjadi wawasan strategis yang berdampak bagi pertumbuhan organisasi.",
    }
  ],
  experts: [
    { name: "Fathiah Adiba", title: "Advisor", expertise: "Explainable AI in Healthcare Industry" },
    { name: "Fakhrul Ridha", title: "Advisor", expertise: "Product & Service Design Framework" },
    { name: "Satria Gunawan Zain", title: "Advisor", expertise: "System Intelligence & Academic Discovery" },
    { name: "Ridfan Rifadly Abadi", title: "Advisor", expertise: "People Development Management & Research" },
    { name: "Ahmad Wali Radhi", title: "Expert", expertise: "AI Product Management" },
    { name: "Muhammad Rizky Hatsa", title: "Expert", expertise: "Data Infrastructure & Machine Learning Engineering" },
    { name: "Muhdan Fyan Syah Sofyan", title: "Expert", expertise: "System Infrastructure & Orchestration" },
    { name: "Yolanda Renatha", title: "Expert", expertise: "B2B & Wholesale User & Market Research" },
  ]
};

const sectors = [
  "Healthcare & Hospital Management",
  "Public Policy & Government",
  "Fintech & Banking",
  "Consumer Goods & Retail",
  "EdTech & Academic Research",
  "Product & Software Builders"
];

const AboutPage = () => {
  return (
    <main className="relative min-h-screen bg-white selection:bg-accent/30 selection:text-navy">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-8 overflow-hidden bg-bg-muted">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#020617 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-14 leading-[1.05] text-navy max-w-5xl">
              Who We Are. <br />
              <span className="text-text-muted opacity-40">Transforming Complexity into Strategic Clarity.</span>
            </h1>
            <p className="max-w-3xl text-xl md:text-2xl text-slate-600 leading-relaxed font-medium opacity-80">
              PT Riset Hub Indonesia is a strategic research and data intelligence firm dedicated to helping organizations navigate challenges in the AI era through human-centered approaches.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & McKinsey-style Narrative */}
      <section className="py-32 px-8 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-[11px] font-bold tracking-[0.4em] uppercase text-accent mb-10">Our Philosophy</h2>
            <h3 className="text-3xl font-bold mb-8 tracking-tight text-navy">Vision</h3>
            <p className="text-lg text-slate-700 leading-relaxed mb-12 font-medium">
              To be the gold standard in the data intelligence ecosystem in Southeast Asia, where every organizational decision is based on precise research validity and responsible AI ethics.
            </p>
            <h3 className="text-3xl font-bold mb-8 tracking-tight text-navy">Mission</h3>
            <ul className="space-y-6">
              {[
                "Integrating deep academic methodology with AI technology acceleration.",
                "Building sustainable data infrastructure for real-time decision making.",
                "Bridging the gap between fundamental research and industrial implementation."
              ].map((misi, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                    <ChevronRight className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-slate-800 font-medium">{misi}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-12 md:p-20 rounded-[3rem] border border-slate-100 flex flex-col justify-center shadow-sm">
            <blockquote className="text-2xl font-serif italic text-navy leading-relaxed mb-10">
              &ldquo;We don&apos;t just provide data. We provide meaning. At Risethub, we believe that numbers without human narrative are blind, and narrative without data is just an assumption.&rdquo;
            </blockquote>
            <p className="font-bold text-accent tracking-[0.3em] uppercase text-xs">— RISETHUB PRINCIPLE</p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 px-8 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-[11px] font-bold tracking-[0.4em] uppercase text-accent mb-6">Leadership</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-navy">Guided by Experience.</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {team.leadership.map((leader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-slate-50/50 p-14 rounded-2xl border border-slate-100 relative overflow-hidden group transition-all duration-500 hover:bg-white hover:border-accent/20"
              >
                <h4 className="text-3xl font-bold mb-4 text-navy tracking-tight leading-tight">{leader.name}</h4>
                <p className="text-accent font-bold uppercase tracking-[0.2em] text-[10px] mb-12">{leader.role}</p>
                <p className="text-slate-600 leading-relaxed text-xl font-medium opacity-90">
                  &ldquo;{leader.bio}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Network - Hidden for now
      <section className="py-32 px-8 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[11px] font-bold tracking-[0.4em] uppercase text-accent mb-6">Our Network</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-navy">A Collective of Experts.</h3>
            </div>
            <p className="text-text-muted max-w-md font-medium">
              Setiap solusi didukung dan dieksekusi oleh jaringan eksklusif penasihat akademik, konsultan strategis, dan pakar teknologi untuk memastikan hasil yang berdampak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.experts.map((expert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50/30 p-10 rounded-2xl border border-slate-50 transition-all duration-500 hover:border-accent/20 hover:bg-white"
              >
                <h5 className="text-xl font-bold mb-3 text-navy tracking-tight leading-tight">{expert.name}</h5>
                <p className="text-accent text-[9px] font-bold uppercase tracking-[0.2em] mb-8">{expert.title}</p>
                <p className="text-slate-600 text-sm leading-relaxed font-medium opacity-80">{expert.expertise}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Sectors & Portfolio */}
      <section className="py-32 px-8 relative overflow-hidden bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[11px] font-bold tracking-[0.4em] uppercase text-accent mb-10">Sectors & Portfolio</h2>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tight mb-12 leading-[1.1] text-navy">
              Impact Across <br />
              <span className="text-slate-300">Industries.</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {sectors.map((sector, i) => (
                <div key={i} className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl border border-slate-200 text-sm font-bold text-slate-800 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  {sector}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-accent/5 blur-3xl rounded-full" />
            <div className="relative bg-white p-10 md:p-16 rounded-[4rem] border border-slate-200 shadow-xl shadow-slate-200/50">
              <div className="space-y-12">

                <div>
                  <p className="text-6xl font-bold text-navy mb-2 tracking-tighter">10+</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted">Years of Research Excellence</p>
                </div>
                <div>
                  <p className="text-6xl font-bold text-navy mb-2 tracking-tighter">50+</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted">Industry Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Contact CTA */}
      <section className="py-32 px-8 bg-navy text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-4xl md:text-7xl font-bold tracking-tight mb-8">Ready to define the future?</h3>
          <p className="text-xl md:text-2xl mb-12 opacity-80 max-w-2xl mx-auto font-medium">
            Consult your research and AI transformation needs with our expert team today.
          </p>
          <a
            href="https://wa.me/6285828180535"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-6 bg-accent text-white rounded-2xl text-xl font-bold hover:bg-white hover:text-navy transition-all duration-500 shadow-2xl shadow-navy/50"
          >
            Connect with Our Experts
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;

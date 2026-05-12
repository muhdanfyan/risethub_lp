"use client";

import Link from "next/link";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer id="contact" className="bg-bg-muted border-t border-slate-200 pt-32 pb-12 px-8 relative overflow-hidden">
      {/* Subtle corporate background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.01] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#020617 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Large CTA Section */}
        <div className="text-center mb-32">
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-12 leading-tight text-navy">
            Ready to Move Beyond <br />
            <span className="text-accent">Formal Survey Routines?</span>
          </h3>
          <a
            href="https://wa.me/6285828180535"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-12 py-6 bg-navy text-white rounded-2xl text-lg font-bold hover:bg-accent transition-all duration-500 group shadow-2xl shadow-navy/20"
          >
            Consult Your Needs
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24 pt-24 border-t border-slate-200">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center group mb-6">
              <Logo className="w-16 h-16 transition-all duration-300 group-hover:scale-105" />
            </Link>
            <p className="text-sm md:text-base text-slate-600 max-w-sm leading-relaxed mb-8 font-medium opacity-80">
              PT Riset Hub Indonesia is a research ecosystem combining deep methodology with precision AI for corporate excellence.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-navy mb-10">Product & Solutions</h4>
            <ul className="space-y-4 text-slate-700 font-medium text-sm">
              <li><a href="https://sinteta.space" target="_blank" rel="noopener noreferrer" className="hover:text-navy transition-colors">Sinteta</a></li>
              <li><a href="https://humannext.id" target="_blank" rel="noopener noreferrer" className="hover:text-navy transition-colors">Humannext</a></li>
              <li><a href="https://thesa.risethub.com" target="_blank" rel="noopener noreferrer" className="hover:text-navy transition-colors">Thesa</a></li>
              <li><a href="https://academy.risethub" target="_blank" rel="noopener noreferrer" className="hover:text-navy transition-colors">Research for Impact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-navy mb-10">Contact</h4>
            <ul className="space-y-5 text-slate-600 font-medium text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span className="opacity-80">risethub.connect@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span className="opacity-80">
                  Sulawesi Selatan, Indonesia
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em]">
          <p>© 2026 PT Risethub Indonesia</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-navy transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-navy transition-colors">Legalitas PT</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

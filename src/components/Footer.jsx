import { ArrowUp, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#05070a] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-base shadow-md">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-wider font-mono">
                {personalInfo.name}
              </div>
              <div className="text-xs text-cyan-400 font-mono">
                {personalInfo.brandName} &bull; {personalInfo.brandHandle}
              </div>
            </div>
          </div>

          {/* Center Note */}
          <div className="text-xs text-slate-400 font-mono text-center md:text-left">
            Built with passion, code and creativity.
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4 font-mono">
          <div>
            &copy; 2026 {personalInfo.name}. All Rights Reserved.
          </div>
          <div>
            Full-Stack Web Developer & Founder
          </div>
        </div>
      </div>
    </footer>
  );
}
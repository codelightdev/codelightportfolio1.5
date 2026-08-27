import { educationData } from '../data/portfolioData';
import { Binary, Calculator, GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
            Academic Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            Mathematics at Lagos State University (LASU)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Institution Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-8 border-cyan-500/20 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
                <GraduationCap className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                {educationData.period}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">{educationData.degree}</h3>
              <h4 className="text-base font-semibold text-purple-400 mb-2">{educationData.institution}</h4>
              
              <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mt-2 mb-6">
                Status: {educationData.currentLevel}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                Pursuing a degree in Mathematics has systematically built rigorous thinking patterns, allowing me to approach software development with deep analytical problem solving and logical structure.
              </p>
            </div>
          </div>

          {/* Mathematical Impact on Coding */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Binary className="text-cyan-400 w-5 h-5" />
              How Mathematics Elevates My Software Engineering
            </h3>
            
            <div className="grid grid-cols-1 gap-3">
              {educationData.impact.map((point, index) => (
                <div
                  key={index}
                  className="glass-panel rounded-2xl p-5 flex items-start gap-4 hover:border-cyan-500/40 transition-all"
                >
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 shrink-0">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-cyan-400 text-xs font-mono text-slate-300">
              "Mathematics teaches that every complex problem has structured components; software is simply mathematics made interactive."
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
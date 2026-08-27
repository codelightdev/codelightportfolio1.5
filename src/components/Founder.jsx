import { Award, Compass, GraduationCap, Lightbulb, Rocket, ShieldCheck } from 'lucide-react';

export default function Founder() {
  return (
    <section id="founder" className="py-24 relative bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/50">
            Entrepreneurial Vision
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            Founder & CEO at CodeLight
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Building software platforms and empowering future engineers through practical technology education.
          </p>
        </div>

        {/* Dual Cards: CodeLight vs CodeLight Academy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* CodeLight Main Brand */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Rocket className="w-32 h-32 text-cyan-400" />
            </div>

            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 mb-6">
              <Lightbulb className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Parent Tech Venture</span>
            <h3 className="text-2xl font-bold text-white mt-1 mb-4">CodeLight</h3>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              A technology-oriented organization focused on designing modern digital platforms, web systems, and innovative software solutions. We turn business bottlenecks into fast, reliable software architectures.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Enterprise Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Rapid Execution</span>
              </div>
            </div>
          </div>

          {/* CodeLight Academy */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap className="w-32 h-32 text-purple-400" />
            </div>

            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">Educational Subsidiary</span>
            <h3 className="text-2xl font-bold text-white mt-1 mb-4">CodeLight Academy</h3>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              An educational initiative committed to mentoring individuals in practical, job-ready technology skills. We simplify full-stack web development, logical programming, and software engineering mindsets.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                <span>Practical Mentorship</span>
              </div>
              <div className="flex items-center gap-2">
                <Rocket className="w-4 h-4 text-purple-400" />
                <span>Next-Gen Talent</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
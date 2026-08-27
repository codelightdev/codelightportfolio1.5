import { Award, BookOpen, Briefcase, Code, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const stats = [
    { label: 'Coding Experience', value: '6+ Years', icon: Briefcase },
    { label: 'Academic Training', value: '400L LASU Math', icon: BookOpen },
    { label: 'Founder & CEO', value: 'CodeLight', icon: Award },
    { label: 'Core Competency', value: 'Full-Stack Web', icon: Code },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
            About The Developer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            Turning Complex Ideas Into High-Performance Digital Experiences
          </h2>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Biography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl p-8 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="text-cyan-400 w-5 h-5" />
                Engineering With Mathematical Precision
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {personalInfo.aboutIntro}
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I have engineered digital solutions for diverse organizations, businesses, startups, and personal platforms. Combining my university mathematics training with practical software design gives me an analytical edge in algorithm performance, logic construction, and full-stack structure.
              </p>
              
              <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 to-purple-950/40 border border-cyan-500/20 text-slate-200 text-sm">
                <p className="font-medium flex items-center gap-2 text-cyan-300 mb-1">
                  <Sparkles className="w-4 h-4" /> Startup & Innovation
                </p>
                {personalInfo.startupNotice}
              </div>
            </div>

            {/* Growth Directions */}
            <div className="glass-panel rounded-2xl p-6">
              <h4 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4">
                Continuous Technical Expansion
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'MERN Stack Mastery',
                  'DevOps & CI/CD Pipelines',
                  'Cybersecurity Practices',
                  'Backend Architecture',
                  'Cloud Technologies',
                  'System Optimization'
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800/80 border border-slate-700 text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-white font-mono">{stat.value}</div>
                    <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}